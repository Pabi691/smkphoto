<?php
declare(strict_types=1);

// ============================================================================
// SMK PHOTOGRAPHICS — REST API FOR FRONTEND & CRM (MySQL: smknew)
// ============================================================================

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Config via environment variables, with safe fallbacks for LOCAL development.
// In production set real values: SMK_DB_HOST / SMK_DB_NAME / SMK_DB_USER /
// SMK_DB_PASS / SMK_AUTH_SECRET (e.g. Apache SetEnv, PHP-FPM env, or host panel).
define('DB_HOST', getenv('SMK_DB_HOST') ?: '127.0.0.1');
define('DB_NAME', getenv('SMK_DB_NAME') ?: 'smknew');
define('DB_USER', getenv('SMK_DB_USER') ?: 'root');
define('DB_PASS', getenv('SMK_DB_PASS') !== false ? getenv('SMK_DB_PASS') : '');
define('AUTH_SECRET', getenv('SMK_AUTH_SECRET') ?: 'dev-only-insecure-change-me');

function db(): PDO {
    static $pdo = null;
    if ($pdo === null) {
        $pdo = new PDO(
            'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
            DB_USER,
            DB_PASS,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            ]
        );
    }
    return $pdo;
}

function json_out($data, int $status = 200): void {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function json_body(): array {
    $raw = file_get_contents('php://input');
    if (!$raw) return [];
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function log_activity(string $actor, string $action, string $entityType, string $entityId = '', string $details = ''): void {
    try {
        $stmt = db()->prepare('INSERT INTO smk_activity_log (actor, action, entity_type, entity_id, details) VALUES (?,?,?,?,?)');
        $stmt->execute([$actor, $action, $entityType, $entityId, $details]);
    } catch (Throwable $e) {
        // Non-fatal audit log failure
    }
}

function make_token(array $user): string {
    $payload = base64_encode(json_encode([
        'id' => $user['id'],
        'email' => $user['email'],
        'name' => $user['name'],
        'role' => $user['role'],
        'exp' => time() + 86400 * 7,
    ]));
    $sig = hash_hmac('sha256', $payload, AUTH_SECRET);
    return $payload . '.' . $sig;
}

function verify_token(): ?array {
    $hdr = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
    if ($hdr === '' && function_exists('getallheaders')) {
        foreach (getallheaders() as $k => $v) {
            if (strtolower((string)$k) === 'authorization') {
                $hdr = (string)$v;
                break;
            }
        }
    }
    if (!preg_match('/Bearer\s+(.+)/i', $hdr, $m)) return null;
    $parts = explode('.', trim($m[1]));
    if (count($parts) !== 2) return null;
    [$payload, $sig] = $parts;
    if (!hash_equals(hash_hmac('sha256', $payload, AUTH_SECRET), $sig)) return null;
    $data = json_decode(base64_decode($payload), true);
    if (!is_array($data) || ($data['exp'] ?? 0) < time()) return null;
    return $data;
}

function require_crm_auth(): array {
    $u = verify_token();
    if (!$u) {
        json_out(['error' => 'Authentication required'], 401);
    }
    return $u;
}

function compute_seo_score(array $row, bool $isPost = false): array {
    $title = trim((string)($row['seo_title'] ?: $row['title'] ?: ''));
    $desc = trim((string)($row['meta_description'] ?? ''));
    $kw = strtolower(trim((string)($row['focus_keyword'] ?? '')));
    $slug = strtolower(trim((string)($row['slug'] ?? '')));
    $htmlBody = (string)($row['content_html'] ?? '');
    $plain = trim(preg_replace('/\s+/', ' ', strip_tags($htmlBody)));
    $wordCount = $plain ? str_word_count($plain) : 0;

    $checks = [];
    $score = 0;

    // 1. SEO Title length (15 pts)
    $tLen = mb_strlen($title);
    if ($tLen >= 35 && $tLen <= 65) {
        $score += 15;
        $checks[] = ['label' => 'SEO title length optimal (' . $tLen . ' chars)', 'status' => 'good'];
    } elseif ($tLen > 0) {
        $score += 7;
        $checks[] = ['label' => 'SEO title length (' . $tLen . ' chars, aim 35–65)', 'status' => 'warn'];
    } else {
        $checks[] = ['label' => 'Missing SEO title', 'status' => 'bad'];
    }

    // 2. Meta description length (15 pts)
    $dLen = mb_strlen($desc);
    if ($dLen >= 110 && $dLen <= 160) {
        $score += 15;
        $checks[] = ['label' => 'Meta description length optimal (' . $dLen . ' chars)', 'status' => 'good'];
    } elseif ($dLen > 20) {
        $score += 8;
        $checks[] = ['label' => 'Meta description length (' . $dLen . ' chars, aim 110–160)', 'status' => 'warn'];
    } else {
        $checks[] = ['label' => 'Missing meta description', 'status' => 'bad'];
    }

    // 3. Focus keyword set & presence (40 pts)
    if ($kw !== '') {
        $score += 10;
        $checks[] = ['label' => 'Focus keyword defined: "' . $kw . '"', 'status' => 'good'];
        if (str_contains(strtolower($title), $kw)) {
            $score += 10;
            $checks[] = ['label' => 'Focus keyword appears in SEO title', 'status' => 'good'];
        } else {
            $checks[] = ['label' => 'Add focus keyword to SEO title', 'status' => 'warn'];
        }
        if (str_contains(strtolower($desc), $kw)) {
            $score += 10;
            $checks[] = ['label' => 'Focus keyword appears in meta description', 'status' => 'good'];
        } else {
            $checks[] = ['label' => 'Add focus keyword to meta description', 'status' => 'warn'];
        }
        $kwSlug = str_replace(' ', '-', $kw);
        if ($slug === 'home' || str_contains($slug, $kwSlug) || str_contains($slug, explode(' ', $kw)[0])) {
            $score += 10;
            $checks[] = ['label' => 'Focus keyword aligns with URL slug', 'status' => 'good'];
        } else {
            $checks[] = ['label' => 'Slug does not include focus keyword', 'status' => 'warn'];
        }
    } else {
        $checks[] = ['label' => 'No focus keyword set', 'status' => 'bad'];
    }

    // 4. Content depth + Headings + Schema + Image (30 pts)
    if ($wordCount >= 300 || (!$isPost && $wordCount >= 80)) {
        $score += 10;
        $checks[] = ['label' => 'Content length healthy (' . $wordCount . ' words)', 'status' => 'good'];
    } else {
        $score += 4;
        $checks[] = ['label' => 'Thin content (' . $wordCount . ' words)', 'status' => 'warn'];
    }
    if (!empty($row['enable_schema']) && !empty($row['schema_json'])) {
        $score += 10;
        $checks[] = ['label' => 'Structured JSON-LD Schema enabled', 'status' => 'good'];
    } else {
        $checks[] = ['label' => 'Enable JSON-LD Schema markup', 'status' => 'warn'];
    }
    $imgField = $isPost ? ($row['featured_image'] ?? '') : ($row['hero_image'] ?? '');
    if (!empty($imgField) || !empty($row['og_image'])) {
        $score += 10;
        $checks[] = ['label' => 'Featured / OpenGraph image configured', 'status' => 'good'];
    } else {
        $checks[] = ['label' => 'Missing OpenGraph / featured image', 'status' => 'warn'];
    }

    return [
        'score' => min(100, $score),
        'word_count' => $wordCount,
        'title_length' => $tLen,
        'desc_length' => $dLen,
        'checks' => $checks,
    ];
}

// Parse route
$route = $_GET['route'] ?? '';
if ($route === '') {
    $uriPath = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?: '/';
    $scriptDir = rtrim(dirname($_SERVER['SCRIPT_NAME']), '/\\');
    if ($scriptDir && str_starts_with($uriPath, $scriptDir)) {
        $route = substr($uriPath, strlen($scriptDir));
    } else {
        $route = $uriPath;
    }
}
$route = '/' . ltrim($route, '/');
if ($route === '/index.php') $route = '/';
$method = $_SERVER['REQUEST_METHOD'];
$pdo = db();

// ============================================================================
// PUBLIC WEBSITE ENDPOINTS
// ============================================================================

if ($route === '/health' && $method === 'GET') {
    json_out(['ok' => true, 'db' => DB_NAME, 'time' => date('c')]);
}

if ($route === '/sitemap.xml' && $method === 'GET') {
    header('Content-Type: application/xml; charset=utf-8');
    $settings = $pdo->query('SELECT base_url FROM smk_seo_settings WHERE id=1')->fetch();
    $base = rtrim($settings['base_url'] ?? 'https://www.smkphoto.co.uk', '/');
    echo "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n";
    echo "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n";
    $pages = $pdo->query("SELECT slug, updated_at, sitemap_priority FROM smk_pages WHERE status='publish' AND meta_robots_noindex=0 ORDER BY sort_order ASC")->fetchAll();
    foreach ($pages as $p) {
        $loc = $p['slug'] === 'home' ? $base . '/' : $base . '/' . $p['slug'];
        $mod = date('c', strtotime($p['updated_at']));
        echo "  <url><loc>" . htmlspecialchars($loc) . "</loc><lastmod>{$mod}</lastmod><priority>{$p['sitemap_priority']}</priority></url>\n";
    }
    $posts = $pdo->query("SELECT slug, updated_at FROM smk_posts WHERE status='publish' AND meta_robots_noindex=0 ORDER BY published_at DESC")->fetchAll();
    foreach ($posts as $post) {
        $loc = $base . '/' . $post['slug'];
        $mod = date('c', strtotime($post['updated_at']));
        echo "  <url><loc>" . htmlspecialchars($loc) . "</loc><lastmod>{$mod}</lastmod><priority>0.64</priority></url>\n";
    }
    echo "</urlset>";
    exit;
}

if ($route === '/robots.txt' && $method === 'GET') {
    header('Content-Type: text/plain; charset=utf-8');
    $s = $pdo->query('SELECT robots_txt FROM smk_seo_settings WHERE id=1')->fetch();
    echo $s['robots_txt'] ?? "User-agent: *\nAllow: /\n";
    exit;
}

if ($route === '/bootstrap' && $method === 'GET') {
    $settings = $pdo->query('SELECT * FROM smk_seo_settings WHERE id=1')->fetch();
    $pages = $pdo->query("SELECT id, slug, title, subtitle, template, hero_image, seo_title, meta_description, focus_keyword, canonical_url, meta_robots_noindex, meta_robots_nofollow, og_title, og_description, og_image, enable_schema, schema_type, schema_json, sitemap_priority FROM smk_pages WHERE status='publish' ORDER BY sort_order ASC")->fetchAll();
    $packages = $pdo->query('SELECT * FROM smk_packages WHERE active=1 ORDER BY sort_order ASC')->fetchAll();
    $testimonials = $pdo->query("SELECT * FROM smk_testimonials WHERE status='approved' ORDER BY featured DESC, id ASC")->fetchAll();
    $gallery = $pdo->query('SELECT * FROM smk_gallery ORDER BY featured_hero DESC, sort_order ASC LIMIT 24')->fetchAll();
    $redirects = $pdo->query('SELECT source_path, target_path, status_code FROM smk_seo_redirects WHERE active=1')->fetchAll();
    json_out([
        'settings' => $settings,
        'pages' => $pages,
        'packages' => $packages,
        'testimonials' => $testimonials,
        'gallery' => $gallery,
        'redirects' => $redirects,
    ]);
}

if (preg_match('#^/page/([^/]+)$#', $route, $m) && $method === 'GET') {
    $slug = strtolower(urldecode($m[1]));
    $stmt = $pdo->prepare("SELECT * FROM smk_pages WHERE slug=? AND status='publish' LIMIT 1");
    $stmt->execute([$slug]);
    $page = $stmt->fetch();
    if (!$page) json_out(['error' => 'Page not found'], 404);
    json_out(['page' => $page]);
}

if ($route === '/posts' && $method === 'GET') {
    $q = trim($_GET['q'] ?? '');
    $cat = trim($_GET['category'] ?? '');
    $page = max(1, (int)($_GET['page'] ?? 1));
    $limit = min(150, max(1, (int)($_GET['limit'] ?? 12)));
    $offset = ($page - 1) * $limit;

    $where = ["status='publish'"];
    $params = [];
    if ($q !== '') {
        $where[] = '(title LIKE ? OR excerpt LIKE ? OR focus_keyword LIKE ?)';
        $like = '%' . $q . '%';
        $params[] = $like; $params[] = $like; $params[] = $like;
    }
    if ($cat !== '' && $cat !== 'All') {
        $where[] = 'category = ?';
        $params[] = $cat;
    }
    $whereSql = implode(' AND ', $where);

    $cntStmt = $pdo->prepare("SELECT COUNT(*) FROM smk_posts WHERE $whereSql");
    $cntStmt->execute($params);
    $total = (int)$cntStmt->fetchColumn();

    $listStmt = $pdo->prepare("SELECT id, slug, title, excerpt, featured_image, category, tags_json, author, reading_time, published_at, seo_title, meta_description FROM smk_posts WHERE $whereSql ORDER BY published_at DESC LIMIT $limit OFFSET $offset");
    $listStmt->execute($params);
    $items = $listStmt->fetchAll();

    $cats = $pdo->query("SELECT category, COUNT(*) as cnt FROM smk_posts WHERE status='publish' GROUP BY category ORDER BY cnt DESC")->fetchAll();

    json_out([
        'items' => $items,
        'total' => $total,
        'page' => $page,
        'totalPages' => max(1, (int)ceil($total / $limit)),
        'categories' => $cats,
    ]);
}

if (preg_match('#^/post/([^/]+)$#', $route, $m) && $method === 'GET') {
    $slug = urldecode($m[1]);
    $stmt = $pdo->prepare("SELECT * FROM smk_posts WHERE LOWER(slug)=LOWER(?) AND status='publish' LIMIT 1");
    $stmt->execute([$slug]);
    $post = $stmt->fetch();
    if (!$post) json_out(['error' => 'Post not found'], 404);

    $relStmt = $pdo->prepare("SELECT id, slug, title, excerpt, featured_image, category, reading_time, published_at FROM smk_posts WHERE status='publish' AND id != ? AND category = ? ORDER BY published_at DESC LIMIT 3");
    $relStmt->execute([$post['id'], $post['category']]);
    $related = $relStmt->fetchAll();
    json_out(['post' => $post, 'related' => $related]);
}

if (preg_match('#^/resolve/(.+)$#', $route, $m) && $method === 'GET') {
    $rawPath = '/' . ltrim(urldecode($m[1]), '/');
    $cleanSlug = trim($rawPath, '/');

    // 1. Check redirects (exact or case-insensitive)
    $rStmt = $pdo->prepare("SELECT * FROM smk_seo_redirects WHERE active=1 AND (LOWER(source_path)=LOWER(?) OR LOWER(source_path)=LOWER(?)) LIMIT 1");
    $rStmt->execute([$rawPath, '/' . $cleanSlug]);
    if ($redir = $rStmt->fetch()) {
        $pdo->prepare('UPDATE smk_seo_redirects SET hits = hits + 1 WHERE id=?')->execute([$redir['id']]);
        json_out(['type' => 'redirect', 'target' => $redir['target_path'], 'status_code' => (int)$redir['status_code']]);
    }

    // 2. Check pages
    $pStmt = $pdo->prepare("SELECT * FROM smk_pages WHERE LOWER(slug)=LOWER(?) AND status='publish' LIMIT 1");
    $pStmt->execute([$cleanSlug ?: 'home']);
    if ($page = $pStmt->fetch()) {
        json_out(['type' => 'page', 'page' => $page]);
    }

    // 3. Check posts
    $postStmt = $pdo->prepare("SELECT * FROM smk_posts WHERE LOWER(slug)=LOWER(?) AND status='publish' LIMIT 1");
    $postStmt->execute([$cleanSlug]);
    if ($post = $postStmt->fetch()) {
        $relStmt = $pdo->prepare("SELECT id, slug, title, excerpt, featured_image, category, reading_time, published_at FROM smk_posts WHERE status='publish' AND id != ? AND category = ? ORDER BY published_at DESC LIMIT 3");
        $relStmt->execute([$post['id'], $post['category']]);
        json_out(['type' => 'post', 'post' => $post, 'related' => $relStmt->fetchAll()]);
    }

    json_out(['type' => 'not_found'], 404);
}

if ($route === '/gallery' && $method === 'GET') {
    $cat = trim($_GET['category'] ?? '');
    if ($cat !== '' && $cat !== 'All') {
        $stmt = $pdo->prepare('SELECT * FROM smk_gallery WHERE category=? ORDER BY sort_order ASC, id DESC');
        $stmt->execute([$cat]);
        $items = $stmt->fetchAll();
    } else {
        $items = $pdo->query('SELECT * FROM smk_gallery ORDER BY sort_order ASC, id DESC')->fetchAll();
    }
    json_out(['items' => $items]);
}

if ($route === '/testimonials' && $method === 'GET') {
    $items = $pdo->query("SELECT * FROM smk_testimonials WHERE status='approved' ORDER BY featured DESC, id DESC")->fetchAll();
    json_out(['items' => $items]);
}

if ($route === '/packages' && $method === 'GET') {
    $items = $pdo->query('SELECT * FROM smk_packages WHERE active=1 ORDER BY sort_order ASC')->fetchAll();
    json_out(['items' => $items]);
}

if ($route === '/leads' && $method === 'POST') {
    $in = json_body();
    $name = trim((string)($in['full_name'] ?? $in['name'] ?? 'Website Visitor'));
    $email = trim((string)($in['email'] ?? ''));
    if ($email === '') json_out(['error' => 'Email is required'], 422);

    $ref = 'SMK-' . random_int(1000, 9999);
    $svc = trim((string)($in['service_type'] ?? $in['service'] ?? 'Wedding Photography'));
    $eventDate = !empty($in['event_date']) ? $in['event_date'] : (!empty($in['date']) ? $in['date'] : null);
    $venue = trim((string)($in['venue'] ?? ''));
    $phone = trim((string)($in['phone'] ?? ''));
    $msg = trim((string)($in['message'] ?? ''));
    $source = trim((string)($in['source_page'] ?? '/'));
    $budget = stripos($svc, 'wedding') !== false ? 1450.00 : (stripos($svc, 'booth') !== false ? 350.00 : 250.00);

    $stmt = $pdo->prepare('INSERT INTO smk_leads (ref_code, full_name, email, phone, service_type, event_date, venue, budget_gbp, status, priority, source_page, message) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)');
    $stmt->execute([$ref, $name, $email, $phone, $svc, $eventDate, $venue, $budget, 'new', 'high', $source, $msg]);
    $id = (int)$pdo->lastInsertId();

    log_activity('Website Visitor', 'New Lead Submitted', 'lead', (string)$id, "$name ($svc) from $source");
    json_out(['ok' => true, 'id' => $id, 'ref_code' => $ref], 201);
}

// ============================================================================
// CRM AUTHENTICATION
// ============================================================================

if ($route === '/crm/login' && $method === 'POST') {
    $in = json_body();
    $email = strtolower(trim((string)($in['email'] ?? '')));
    $pass = (string)($in['password'] ?? '');
    $stmt = $pdo->prepare('SELECT * FROM smk_crm_users WHERE LOWER(email)=? LIMIT 1');
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    if (!$user || !password_verify($pass, $user['password_hash'])) {
        json_out(['error' => 'Invalid email or password'], 401);
    }
    $pdo->prepare('UPDATE smk_crm_users SET last_login=NOW() WHERE id=?')->execute([$user['id']]);
    log_activity($user['name'], 'Signed into CRM', 'auth', (string)$user['id']);
    json_out([
        'token' => make_token($user),
        'user' => ['id' => $user['id'], 'name' => $user['name'], 'email' => $user['email'], 'role' => $user['role']],
    ]);
}

if ($route === '/crm/me' && $method === 'GET') {
    $u = require_crm_auth();
    json_out(['user' => $u]);
}

// ============================================================================
// CRM PROTECTED ENDPOINTS
// ============================================================================

if (str_starts_with($route, '/crm/')) {
    $user = require_crm_auth();
    $actor = $user['name'] ?? 'Admin';

    // Dashboard summary
    if ($route === '/crm/dashboard' && $method === 'GET') {
        $leadsTotal = (int)$pdo->query('SELECT COUNT(*) FROM smk_leads')->fetchColumn();
        $leadsNew = (int)$pdo->query("SELECT COUNT(*) FROM smk_leads WHERE status='new'")->fetchColumn();
        $pipelineValue = (float)$pdo->query("SELECT COALESCE(SUM(budget_gbp),0) FROM smk_leads WHERE status NOT IN ('archived','completed')")->fetchColumn();
        $bookingsCount = (int)$pdo->query('SELECT COUNT(*) FROM smk_bookings')->fetchColumn();
        $paidRevenue = (float)$pdo->query("SELECT COALESCE(SUM(deposit_paid),0) FROM smk_invoices")->fetchColumn();
        $outstandingDue = (float)$pdo->query("SELECT COALESCE(SUM(total_due),0) FROM smk_invoices WHERE status != 'paid'")->fetchColumn();
        $pagesCount = (int)$pdo->query('SELECT COUNT(*) FROM smk_pages')->fetchColumn();
        $postsCount = (int)$pdo->query('SELECT COUNT(*) FROM smk_posts')->fetchColumn();
        $avgSeo = (float)$pdo->query('SELECT AVG(seo_score) FROM (SELECT seo_score FROM smk_pages UNION ALL SELECT seo_score FROM smk_posts) t')->fetchColumn();
        $lowSeo = (int)$pdo->query('SELECT COUNT(*) FROM (SELECT seo_score FROM smk_pages UNION ALL SELECT seo_score FROM smk_posts) t WHERE seo_score < 70')->fetchColumn();

        $leadsByStatus = $pdo->query('SELECT status, COUNT(*) as cnt, COALESCE(SUM(budget_gbp),0) as total_gbp FROM smk_leads GROUP BY status')->fetchAll();
        $leadsByService = $pdo->query('SELECT service_type, COUNT(*) as cnt, COALESCE(SUM(budget_gbp),0) as total_gbp FROM smk_leads GROUP BY service_type ORDER BY cnt DESC')->fetchAll();
        $upcomingBookings = $pdo->query('SELECT * FROM smk_bookings ORDER BY shoot_date ASC LIMIT 6')->fetchAll();
        $recentLeads = $pdo->query('SELECT * FROM smk_leads ORDER BY created_at DESC LIMIT 6')->fetchAll();
        $recentActivity = $pdo->query('SELECT * FROM smk_activity_log ORDER BY created_at DESC LIMIT 12')->fetchAll();

        json_out([
            'kpis' => [
                'leadsTotal' => $leadsTotal,
                'leadsNew' => $leadsNew,
                'pipelineValue' => $pipelineValue,
                'bookingsCount' => $bookingsCount,
                'paidRevenue' => $paidRevenue,
                'outstandingDue' => $outstandingDue,
                'pagesCount' => $pagesCount,
                'postsCount' => $postsCount,
                'avgSeoScore' => round($avgSeo),
                'lowSeoCount' => $lowSeo,
            ],
            'leadsByStatus' => $leadsByStatus,
            'leadsByService' => $leadsByService,
            'upcomingBookings' => $upcomingBookings,
            'recentLeads' => $recentLeads,
            'recentActivity' => $recentActivity,
        ]);
    }

    // LEADS CRUD + CONVERT
    if ($route === '/crm/leads' && $method === 'GET') {
        $items = $pdo->query('SELECT * FROM smk_leads ORDER BY created_at DESC')->fetchAll();
        json_out(['items' => $items]);
    }
    if ($route === '/crm/leads' && $method === 'POST') {
        $in = json_body();
        $ref = $in['ref_code'] ?? ('SMK-' . random_int(1000, 9999));
        $stmt = $pdo->prepare('INSERT INTO smk_leads (ref_code, full_name, email, phone, service_type, event_date, venue, budget_gbp, status, priority, source_page, message, internal_notes, follow_up_date) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
        $stmt->execute([
            $ref, $in['full_name'] ?? '', $in['email'] ?? '', $in['phone'] ?? '',
            $in['service_type'] ?? 'Wedding Photography', $in['event_date'] ?: null,
            $in['venue'] ?? '', (float)($in['budget_gbp'] ?? 0), $in['status'] ?? 'new',
            $in['priority'] ?? 'medium', $in['source_page'] ?? 'CRM Manual',
            $in['message'] ?? '', $in['internal_notes'] ?? '', $in['follow_up_date'] ?: null
        ]);
        $id = $pdo->lastInsertId();
        log_activity($actor, 'Created Lead', 'lead', (string)$id, $in['full_name'] ?? '');
        json_out(['ok' => true, 'id' => (int)$id], 201);
    }
    if (preg_match('#^/crm/leads/(\d+)$#', $route, $m)) {
        $id = (int)$m[1];
        if ($method === 'PUT' || $method === 'PATCH') {
            $in = json_body();
            $stmt = $pdo->prepare('UPDATE smk_leads SET full_name=?, email=?, phone=?, service_type=?, event_date=?, venue=?, budget_gbp=?, status=?, priority=?, message=?, internal_notes=?, follow_up_date=? WHERE id=?');
            $stmt->execute([
                $in['full_name'] ?? '', $in['email'] ?? '', $in['phone'] ?? '',
                $in['service_type'] ?? 'Wedding Photography', !empty($in['event_date']) ? $in['event_date'] : null,
                $in['venue'] ?? '', (float)($in['budget_gbp'] ?? 0), $in['status'] ?? 'new',
                $in['priority'] ?? 'medium', $in['message'] ?? '', $in['internal_notes'] ?? '',
                !empty($in['follow_up_date']) ? $in['follow_up_date'] : null, $id
            ]);
            log_activity($actor, 'Updated Lead', 'lead', (string)$id, "Status: " . ($in['status'] ?? ''));
            json_out(['ok' => true]);
        }
        if ($method === 'DELETE') {
            $pdo->prepare('DELETE FROM smk_leads WHERE id=?')->execute([$id]);
            log_activity($actor, 'Deleted Lead', 'lead', (string)$id);
            json_out(['ok' => true]);
        }
    }
    if (preg_match('#^/crm/leads/(\d+)/convert$#', $route, $m) && $method === 'POST') {
        $id = (int)$m[1];
        $lead = $pdo->query("SELECT * FROM smk_leads WHERE id=$id")->fetch();
        if (!$lead) json_out(['error' => 'Lead not found'], 404);

        $clientType = stripos($lead['service_type'], 'family') !== false ? 'Family'
            : (stripos($lead['service_type'], 'baby') !== false || stripos($lead['service_type'], 'newborn') !== false ? 'Newborn'
            : (stripos($lead['service_type'], 'school') !== false ? 'Schools'
            : (stripos($lead['service_type'], 'booth') !== false ? 'Photobooth' : 'Wedding')));
        $portalCode = 'SMK-' . strtoupper(substr(preg_replace('/[^a-z]/i', '', $lead['full_name']) ?: 'VIP', 0, 4)) . '-' . date('y');

        $cStmt = $pdo->prepare('INSERT INTO smk_clients (full_name, partner_or_org, email, phone, address, client_type, portal_code, gallery_url, notes, total_spent) VALUES (?,?,?,?,?,?,?,?,?,?)');
        $cStmt->execute([$lead['full_name'], $lead['venue'] ?: 'Scotland', $lead['email'], $lead['phone'], $lead['venue'] ?: 'Glasgow', $clientType, $portalCode, '/gallery', $lead['message'], $lead['budget_gbp']]);
        $clientId = (int)$pdo->lastInsertId();

        $shootDate = $lead['event_date'] ?: date('Y-m-d', strtotime('+60 days'));
        $bStmt = $pdo->prepare('INSERT INTO smk_bookings (client_id, lead_id, title, service_type, shoot_date, venue, package_amount, deposit_paid, notes) VALUES (?,?,?,?,?,?,?,?,?)');
        $bStmt->execute([$clientId, $id, $lead['full_name'] . ' — ' . $lead['service_type'], $lead['service_type'], $shootDate, $lead['venue'] ?: 'Glasgow Studio', $lead['budget_gbp'], 0, $lead['message']]);
        $bookingId = (int)$pdo->lastInsertId();

        $invNo = 'SMK-INV-' . date('Y') . '-' . random_int(100, 999);
        $itemsJson = json_encode([['desc' => $lead['service_type'] . ($lead['venue'] ? ' @ ' . $lead['venue'] : ''), 'qty' => 1, 'price' => (float)$lead['budget_gbp']]]);
        $iStmt = $pdo->prepare('INSERT INTO smk_invoices (invoice_number, client_id, booking_id, client_name, client_email, items_json, subtotal, deposit_paid, total_due, status, due_date) VALUES (?,?,?,?,?,?,?,?,?,?,?)');
        $iStmt->execute([$invNo, $clientId, $bookingId, $lead['full_name'], $lead['email'], $itemsJson, $lead['budget_gbp'], 0, $lead['budget_gbp'], 'draft', $shootDate]);

        $pdo->prepare("UPDATE smk_leads SET status='booked', client_id=? WHERE id=?")->execute([$clientId, $id]);
        log_activity($actor, 'Converted Lead to Client, Booking & Invoice', 'lead', (string)$id, "Client #$clientId, Invoice $invNo");
        json_out(['ok' => true, 'client_id' => $clientId, 'booking_id' => $bookingId, 'invoice_number' => $invNo]);
    }

    // CLIENTS CRUD
    if ($route === '/crm/clients' && $method === 'GET') {
        json_out(['items' => $pdo->query('SELECT * FROM smk_clients ORDER BY id DESC')->fetchAll()]);
    }
    if ($route === '/crm/clients' && $method === 'POST') {
        $in = json_body();
        $stmt = $pdo->prepare('INSERT INTO smk_clients (full_name, partner_or_org, email, phone, address, client_type, portal_code, gallery_url, notes, total_spent) VALUES (?,?,?,?,?,?,?,?,?,?)');
        $stmt->execute([$in['full_name'] ?? '', $in['partner_or_org'] ?? '', $in['email'] ?? '', $in['phone'] ?? '', $in['address'] ?? '', $in['client_type'] ?? 'Wedding', $in['portal_code'] ?? ('SMK-' . random_int(1000, 9999)), $in['gallery_url'] ?? '/gallery', $in['notes'] ?? '', (float)($in['total_spent'] ?? 0)]);
        log_activity($actor, 'Added Client', 'client', (string)$pdo->lastInsertId(), $in['full_name'] ?? '');
        json_out(['ok' => true, 'id' => (int)$pdo->lastInsertId()], 201);
    }
    if (preg_match('#^/crm/clients/(\d+)$#', $route, $m)) {
        $id = (int)$m[1];
        if ($method === 'PUT') {
            $in = json_body();
            $pdo->prepare('UPDATE smk_clients SET full_name=?, partner_or_org=?, email=?, phone=?, address=?, client_type=?, portal_code=?, gallery_url=?, notes=?, total_spent=? WHERE id=?')->execute([
                $in['full_name'] ?? '', $in['partner_or_org'] ?? '', $in['email'] ?? '', $in['phone'] ?? '', $in['address'] ?? '', $in['client_type'] ?? 'Wedding', $in['portal_code'] ?? '', $in['gallery_url'] ?? '', $in['notes'] ?? '', (float)($in['total_spent'] ?? 0), $id
            ]);
            json_out(['ok' => true]);
        }
        if ($method === 'DELETE') {
            $pdo->prepare('DELETE FROM smk_clients WHERE id=?')->execute([$id]);
            json_out(['ok' => true]);
        }
    }

    // BOOKINGS CRUD
    if ($route === '/crm/bookings' && $method === 'GET') {
        json_out(['items' => $pdo->query('SELECT * FROM smk_bookings ORDER BY shoot_date ASC')->fetchAll()]);
    }
    if ($route === '/crm/bookings' && $method === 'POST') {
        $in = json_body();
        $stmt = $pdo->prepare('INSERT INTO smk_bookings (client_id, title, service_type, shoot_date, start_time, venue, photographer, workflow_stage, package_amount, deposit_paid, notes) VALUES (?,?,?,?,?,?,?,?,?,?,?)');
        $stmt->execute([$in['client_id'] ?: null, $in['title'] ?? '', $in['service_type'] ?? 'Wedding Photography', $in['shoot_date'] ?? date('Y-m-d'), $in['start_time'] ?? '10:00', $in['venue'] ?? '', $in['photographer'] ?? 'Steve & Teresa McKenna', $in['workflow_stage'] ?? 'scheduled', (float)($in['package_amount'] ?? 0), (float)($in['deposit_paid'] ?? 0), $in['notes'] ?? '']);
        log_activity($actor, 'Created Booking', 'booking', (string)$pdo->lastInsertId(), $in['title'] ?? '');
        json_out(['ok' => true, 'id' => (int)$pdo->lastInsertId()], 201);
    }
    if (preg_match('#^/crm/bookings/(\d+)$#', $route, $m)) {
        $id = (int)$m[1];
        if ($method === 'PUT') {
            $in = json_body();
            $pdo->prepare('UPDATE smk_bookings SET title=?, service_type=?, shoot_date=?, start_time=?, venue=?, photographer=?, workflow_stage=?, package_amount=?, deposit_paid=?, notes=? WHERE id=?')->execute([
                $in['title'] ?? '', $in['service_type'] ?? 'Wedding Photography', $in['shoot_date'] ?? date('Y-m-d'), $in['start_time'] ?? '10:00', $in['venue'] ?? '', $in['photographer'] ?? 'Steve & Teresa McKenna', $in['workflow_stage'] ?? 'scheduled', (float)($in['package_amount'] ?? 0), (float)($in['deposit_paid'] ?? 0), $in['notes'] ?? '', $id
            ]);
            log_activity($actor, 'Updated Booking', 'booking', (string)$id, $in['workflow_stage'] ?? '');
            json_out(['ok' => true]);
        }
        if ($method === 'DELETE') {
            $pdo->prepare('DELETE FROM smk_bookings WHERE id=?')->execute([$id]);
            json_out(['ok' => true]);
        }
    }

    // INVOICES CRUD
    if ($route === '/crm/invoices' && $method === 'GET') {
        json_out(['items' => $pdo->query('SELECT * FROM smk_invoices ORDER BY id DESC')->fetchAll()]);
    }
    if ($route === '/crm/invoices' && $method === 'POST') {
        $in = json_body();
        $invNo = $in['invoice_number'] ?? ('SMK-INV-' . date('Y') . '-' . random_int(100, 999));
        $stmt = $pdo->prepare('INSERT INTO smk_invoices (invoice_number, client_id, client_name, client_email, items_json, subtotal, deposit_paid, total_due, status, due_date, notes) VALUES (?,?,?,?,?,?,?,?,?,?,?)');
        $stmt->execute([$invNo, $in['client_id'] ?: null, $in['client_name'] ?? '', $in['client_email'] ?? '', is_string($in['items_json'] ?? null) ? $in['items_json'] : json_encode($in['items'] ?? []), (float)($in['subtotal'] ?? 0), (float)($in['deposit_paid'] ?? 0), (float)($in['total_due'] ?? 0), $in['status'] ?? 'draft', !empty($in['due_date']) ? $in['due_date'] : null, $in['notes'] ?? '']);
        log_activity($actor, 'Created Invoice', 'invoice', $invNo, $in['client_name'] ?? '');
        json_out(['ok' => true, 'id' => (int)$pdo->lastInsertId()], 201);
    }
    if (preg_match('#^/crm/invoices/(\d+)$#', $route, $m)) {
        $id = (int)$m[1];
        if ($method === 'PUT') {
            $in = json_body();
            $pdo->prepare('UPDATE smk_invoices SET client_name=?, client_email=?, items_json=?, subtotal=?, deposit_paid=?, total_due=?, status=?, due_date=?, notes=? WHERE id=?')->execute([
                $in['client_name'] ?? '', $in['client_email'] ?? '', is_string($in['items_json'] ?? null) ? $in['items_json'] : json_encode($in['items'] ?? []), (float)($in['subtotal'] ?? 0), (float)($in['deposit_paid'] ?? 0), (float)($in['total_due'] ?? 0), $in['status'] ?? 'draft', !empty($in['due_date']) ? $in['due_date'] : null, $in['notes'] ?? '', $id
            ]);
            json_out(['ok' => true]);
        }
        if ($method === 'DELETE') {
            $pdo->prepare('DELETE FROM smk_invoices WHERE id=?')->execute([$id]);
            json_out(['ok' => true]);
        }
    }

    // PAGES CRUD (All 16 pages, slug protection & full SEO)
    if ($route === '/crm/pages' && $method === 'GET') {
        json_out(['items' => $pdo->query('SELECT * FROM smk_pages ORDER BY sort_order ASC, id ASC')->fetchAll()]);
    }
    if ($route === '/crm/pages' && $method === 'POST') {
        $in = json_body();
        $score = compute_seo_score($in, false)['score'];
        $stmt = $pdo->prepare('INSERT INTO smk_pages (slug, title, subtitle, template, hero_image, content_html, sections_json, status, sort_order, lock_slug, seo_title, meta_description, focus_keyword, canonical_url, meta_robots_noindex, meta_robots_nofollow, og_title, og_description, og_image, twitter_title, twitter_description, enable_schema, schema_type, schema_json, seo_score, sitemap_priority) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
        $stmt->execute([
            $in['slug'], $in['title'], $in['subtitle'] ?? '', $in['template'] ?? 'standard', $in['hero_image'] ?? '/img/hero.webp',
            $in['content_html'] ?? '', $in['sections_json'] ?? '[]', $in['status'] ?? 'publish', (int)($in['sort_order'] ?? 50),
            (int)($in['lock_slug'] ?? 0), $in['seo_title'] ?? $in['title'], $in['meta_description'] ?? '', $in['focus_keyword'] ?? '',
            $in['canonical_url'] ?? '', (int)($in['meta_robots_noindex'] ?? 0), (int)($in['meta_robots_nofollow'] ?? 0),
            $in['og_title'] ?? '', $in['og_description'] ?? '', $in['og_image'] ?? '', $in['twitter_title'] ?? '', $in['twitter_description'] ?? '',
            (int)($in['enable_schema'] ?? 1), $in['schema_type'] ?? 'WebPage', $in['schema_json'] ?? '{}', $score, (float)($in['sitemap_priority'] ?? 0.80)
        ]);
        log_activity($actor, 'Created Page', 'page', $in['slug'], $in['title']);
        json_out(['ok' => true, 'id' => (int)$pdo->lastInsertId()], 201);
    }
    if (preg_match('#^/crm/pages/(\d+)$#', $route, $m)) {
        $id = (int)$m[1];
        if ($method === 'PUT') {
            $in = json_body();
            $score = compute_seo_score($in, false)['score'];
            $stmt = $pdo->prepare('UPDATE smk_pages SET slug=?, title=?, subtitle=?, template=?, hero_image=?, content_html=?, sections_json=?, status=?, seo_title=?, meta_description=?, focus_keyword=?, canonical_url=?, meta_robots_noindex=?, meta_robots_nofollow=?, og_title=?, og_description=?, og_image=?, twitter_title=?, twitter_description=?, enable_schema=?, schema_type=?, schema_json=?, seo_score=?, sitemap_priority=? WHERE id=?');
            $stmt->execute([
                $in['slug'], $in['title'], $in['subtitle'] ?? '', $in['template'] ?? 'standard', $in['hero_image'] ?? '/img/hero.webp',
                $in['content_html'] ?? '', $in['sections_json'] ?? '[]', $in['status'] ?? 'publish',
                $in['seo_title'] ?? '', $in['meta_description'] ?? '', $in['focus_keyword'] ?? '', $in['canonical_url'] ?? '',
                (int)($in['meta_robots_noindex'] ?? 0), (int)($in['meta_robots_nofollow'] ?? 0),
                $in['og_title'] ?? '', $in['og_description'] ?? '', $in['og_image'] ?? '', $in['twitter_title'] ?? '', $in['twitter_description'] ?? '',
                (int)($in['enable_schema'] ?? 1), $in['schema_type'] ?? 'WebPage', $in['schema_json'] ?? '{}', $score, (float)($in['sitemap_priority'] ?? 0.80), $id
            ]);
            log_activity($actor, 'Updated Page & SEO', 'page', (string)$id, $in['slug'] . " (SEO: $score/100)");
            json_out(['ok' => true, 'seo_score' => $score]);
        }
        if ($method === 'DELETE') {
            $pdo->prepare('DELETE FROM smk_pages WHERE id=? AND lock_slug=0')->execute([$id]);
            json_out(['ok' => true]);
        }
    }

    // BLOG POSTS CRUD (All 123 posts + SEO)
    if ($route === '/crm/posts' && $method === 'GET') {
        $q = trim($_GET['q'] ?? '');
        $cat = trim($_GET['category'] ?? '');
        $where = ['1=1'];
        $params = [];
        if ($q !== '') {
            $where[] = '(title LIKE ? OR slug LIKE ? OR focus_keyword LIKE ?)';
            $l = '%' . $q . '%';
            $params = [$l, $l, $l];
        }
        if ($cat !== '' && $cat !== 'All') {
            $where[] = 'category = ?';
            $params[] = $cat;
        }
        $stmt = $pdo->prepare('SELECT * FROM smk_posts WHERE ' . implode(' AND ', $where) . ' ORDER BY published_at DESC');
        $stmt->execute($params);
        json_out(['items' => $stmt->fetchAll()]);
    }
    if ($route === '/crm/posts' && $method === 'POST') {
        $in = json_body();
        $score = compute_seo_score($in, true)['score'];
        $stmt = $pdo->prepare('INSERT INTO smk_posts (slug, title, excerpt, content_html, featured_image, category, tags_json, author, reading_time, status, published_at, seo_title, meta_description, focus_keyword, canonical_url, meta_robots_noindex, meta_robots_nofollow, og_title, og_description, og_image, twitter_title, twitter_description, enable_schema, schema_type, schema_json, seo_score) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
        $stmt->execute([
            $in['slug'], $in['title'], $in['excerpt'] ?? '', $in['content_html'] ?? '', $in['featured_image'] ?? '/img/boclair-house.jpg',
            $in['category'] ?? 'Weddings', $in['tags_json'] ?? '[]', $in['author'] ?? 'Steve & Teresa McKenna',
            (int)($in['reading_time'] ?? 4), $in['status'] ?? 'publish', $in['published_at'] ?? date('Y-m-d H:i:s'),
            $in['seo_title'] ?? $in['title'], $in['meta_description'] ?? '', $in['focus_keyword'] ?? '', $in['canonical_url'] ?? '',
            (int)($in['meta_robots_noindex'] ?? 0), (int)($in['meta_robots_nofollow'] ?? 0),
            $in['og_title'] ?? '', $in['og_description'] ?? '', $in['og_image'] ?? '', $in['twitter_title'] ?? '', $in['twitter_description'] ?? '',
            (int)($in['enable_schema'] ?? 1), $in['schema_type'] ?? 'BlogPosting', $in['schema_json'] ?? '{}', $score
        ]);
        log_activity($actor, 'Created Blog Post', 'post', $in['slug'], $in['title']);
        json_out(['ok' => true, 'id' => (int)$pdo->lastInsertId()], 201);
    }
    if (preg_match('#^/crm/posts/(\d+)$#', $route, $m)) {
        $id = (int)$m[1];
        if ($method === 'PUT') {
            $in = json_body();
            $score = compute_seo_score($in, true)['score'];
            $stmt = $pdo->prepare('UPDATE smk_posts SET slug=?, title=?, excerpt=?, content_html=?, featured_image=?, category=?, tags_json=?, reading_time=?, status=?, seo_title=?, meta_description=?, focus_keyword=?, canonical_url=?, meta_robots_noindex=?, meta_robots_nofollow=?, og_title=?, og_description=?, og_image=?, twitter_title=?, twitter_description=?, enable_schema=?, schema_type=?, schema_json=?, seo_score=? WHERE id=?');
            $stmt->execute([
                $in['slug'], $in['title'], $in['excerpt'] ?? '', $in['content_html'] ?? '', $in['featured_image'] ?? '/img/boclair-house.jpg',
                $in['category'] ?? 'Weddings', $in['tags_json'] ?? '[]', (int)($in['reading_time'] ?? 4), $in['status'] ?? 'publish',
                $in['seo_title'] ?? '', $in['meta_description'] ?? '', $in['focus_keyword'] ?? '', $in['canonical_url'] ?? '',
                (int)($in['meta_robots_noindex'] ?? 0), (int)($in['meta_robots_nofollow'] ?? 0),
                $in['og_title'] ?? '', $in['og_description'] ?? '', $in['og_image'] ?? '', $in['twitter_title'] ?? '', $in['twitter_description'] ?? '',
                (int)($in['enable_schema'] ?? 1), $in['schema_type'] ?? 'BlogPosting', $in['schema_json'] ?? '{}', $score, $id
            ]);
            log_activity($actor, 'Updated Post & SEO', 'post', (string)$id, $in['slug'] . " (SEO: $score/100)");
            json_out(['ok' => true, 'seo_score' => $score]);
        }
        if ($method === 'DELETE') {
            $pdo->prepare('DELETE FROM smk_posts WHERE id=?')->execute([$id]);
            log_activity($actor, 'Deleted Blog Post', 'post', (string)$id);
            json_out(['ok' => true]);
        }
    }

    // SEO COMMAND CENTER ENDPOINTS
    if ($route === '/crm/seo/audit' && $method === 'GET') {
        $pages = $pdo->query('SELECT * FROM smk_pages ORDER BY sort_order ASC')->fetchAll();
        $posts = $pdo->query('SELECT * FROM smk_posts ORDER BY published_at DESC')->fetchAll();
        $auditRows = [];
        foreach ($pages as $p) {
            $a = compute_seo_score($p, false);
            $auditRows[] = array_merge($p, ['entity_type' => 'page', 'audit' => $a]);
        }
        foreach ($posts as $po) {
            $a = compute_seo_score($po, true);
            $auditRows[] = array_merge($po, ['entity_type' => 'post', 'audit' => $a]);
        }
        $settings = $pdo->query('SELECT * FROM smk_seo_settings WHERE id=1')->fetch();
        $redirects = $pdo->query('SELECT * FROM smk_seo_redirects ORDER BY id DESC')->fetchAll();
        json_out(['rows' => $auditRows, 'settings' => $settings, 'redirects' => $redirects]);
    }

    if ($route === '/crm/seo/bulk' && $method === 'POST') {
        $in = json_body();
        $updates = $in['updates'] ?? [];
        foreach ($updates as $u) {
            $table = ($u['entity_type'] ?? 'post') === 'page' ? 'smk_pages' : 'smk_posts';
            $stmt = $pdo->prepare("UPDATE $table SET seo_title=?, meta_description=?, focus_keyword=?, canonical_url=?, meta_robots_noindex=?, meta_robots_nofollow=?, enable_schema=?, schema_type=?, schema_json=? WHERE id=?");
            $stmt->execute([
                $u['seo_title'] ?? '', $u['meta_description'] ?? '', $u['focus_keyword'] ?? '', $u['canonical_url'] ?? '',
                (int)($u['meta_robots_noindex'] ?? 0), (int)($u['meta_robots_nofollow'] ?? 0),
                (int)($u['enable_schema'] ?? 1), $u['schema_type'] ?? 'WebPage', $u['schema_json'] ?? '{}', (int)$u['id']
            ]);
            // Recompute score
            $row = $pdo->query("SELECT * FROM $table WHERE id=" . (int)$u['id'])->fetch();
            if ($row) {
                $sc = compute_seo_score($row, $table === 'smk_posts')['score'];
                $pdo->prepare("UPDATE $table SET seo_score=? WHERE id=?")->execute([$sc, (int)$u['id']]);
            }
        }
        log_activity($actor, 'Bulk SEO Update', 'seo', (string)count($updates), 'Updated ' . count($updates) . ' entries');
        json_out(['ok' => true, 'updated' => count($updates)]);
    }

    if ($route === '/crm/seo/redirects' && $method === 'GET') {
        json_out(['items' => $pdo->query('SELECT * FROM smk_seo_redirects ORDER BY id DESC')->fetchAll()]);
    }
    if ($route === '/crm/seo/redirects' && $method === 'POST') {
        $in = json_body();
        $stmt = $pdo->prepare('INSERT INTO smk_seo_redirects (source_path, target_path, status_code, active, notes) VALUES (?,?,?,?,?)');
        $stmt->execute(['/' . ltrim($in['source_path'] ?? '', '/'), $in['target_path'] ?? '/', (int)($in['status_code'] ?? 301), (int)($in['active'] ?? 1), $in['notes'] ?? '']);
        log_activity($actor, 'Added Redirect', 'redirect', (string)$pdo->lastInsertId(), ($in['source_path'] ?? '') . ' -> ' . ($in['target_path'] ?? ''));
        json_out(['ok' => true, 'id' => (int)$pdo->lastInsertId()], 201);
    }
    if (preg_match('#^/crm/seo/redirects/(\d+)$#', $route, $m)) {
        $id = (int)$m[1];
        if ($method === 'PUT') {
            $in = json_body();
            $pdo->prepare('UPDATE smk_seo_redirects SET source_path=?, target_path=?, status_code=?, active=?, notes=? WHERE id=?')->execute([
                '/' . ltrim($in['source_path'] ?? '', '/'), $in['target_path'] ?? '/', (int)($in['status_code'] ?? 301), (int)($in['active'] ?? 1), $in['notes'] ?? '', $id
            ]);
            json_out(['ok' => true]);
        }
        if ($method === 'DELETE') {
            $pdo->prepare('DELETE FROM smk_seo_redirects WHERE id=?')->execute([$id]);
            json_out(['ok' => true]);
        }
    }

    if ($route === '/crm/seo/settings' && $method === 'PUT') {
        $in = json_body();
        $stmt = $pdo->prepare('UPDATE smk_seo_settings SET site_name=?, tagline=?, base_url=?, title_separator=?, default_og_image=?, google_verification=?, bing_verification=?, ga4_measurement_id=?, meta_pixel_id=?, robots_txt=?, local_business_schema=?, business_phone=?, business_landline=?, business_email=?, business_address=?, social_facebook=?, social_instagram=?, social_youtube=?, social_pinterest=? WHERE id=1');
        $stmt->execute([
            $in['site_name'] ?? 'SMK Photographics', $in['tagline'] ?? '', $in['base_url'] ?? 'https://www.smkphoto.co.uk',
            $in['title_separator'] ?? '—', $in['default_og_image'] ?? '/img/hero.webp',
            $in['google_verification'] ?? '', $in['bing_verification'] ?? '', $in['ga4_measurement_id'] ?? '',
            $in['meta_pixel_id'] ?? '', $in['robots_txt'] ?? '', $in['local_business_schema'] ?? '{}',
            $in['business_phone'] ?? '', $in['business_landline'] ?? '', $in['business_email'] ?? '', $in['business_address'] ?? '',
            $in['social_facebook'] ?? '', $in['social_instagram'] ?? '', $in['social_youtube'] ?? '', $in['social_pinterest'] ?? ''
        ]);
        log_activity($actor, 'Updated Global SEO & Studio Settings', 'settings', '1');
        json_out(['ok' => true]);
    }

    // GALLERY, MEDIA UPLOAD, TESTIMONIALS, PACKAGES
    if ($route === '/crm/gallery' && $method === 'GET') {
        json_out(['items' => $pdo->query('SELECT * FROM smk_gallery ORDER BY sort_order ASC, id DESC')->fetchAll()]);
    }
    if ($route === '/crm/gallery' && $method === 'POST') {
        $in = json_body();
        $stmt = $pdo->prepare('INSERT INTO smk_gallery (title, category, image_url, alt_text, location, exif, caption, span_type, featured_hero, sort_order) VALUES (?,?,?,?,?,?,?,?,?,?)');
        $stmt->execute([$in['title'] ?? '', $in['category'] ?? 'Weddings', $in['image_url'] ?? '', $in['alt_text'] ?? '', $in['location'] ?? 'Glasgow', $in['exif'] ?? '50mm · f/2.0', $in['caption'] ?? '', $in['span_type'] ?? '', (int)($in['featured_hero'] ?? 0), (int)($in['sort_order'] ?? 99)]);
        json_out(['ok' => true, 'id' => (int)$pdo->lastInsertId()], 201);
    }
    if (preg_match('#^/crm/gallery/(\d+)$#', $route, $m)) {
        $id = (int)$m[1];
        if ($method === 'PUT') {
            $in = json_body();
            $pdo->prepare('UPDATE smk_gallery SET title=?, category=?, alt_text=?, location=?, exif=?, caption=?, span_type=?, featured_hero=? WHERE id=?')->execute([
                $in['title'] ?? '', $in['category'] ?? 'Weddings', $in['alt_text'] ?? '', $in['location'] ?? '', $in['exif'] ?? '', $in['caption'] ?? '', $in['span_type'] ?? '', (int)($in['featured_hero'] ?? 0), $id
            ]);
            json_out(['ok' => true]);
        }
        if ($method === 'DELETE') {
            $pdo->prepare('DELETE FROM smk_gallery WHERE id=?')->execute([$id]);
            json_out(['ok' => true]);
        }
    }

    if ($route === '/crm/upload' && $method === 'POST') {
        if (empty($_FILES['file'])) json_out(['error' => 'No file uploaded'], 400);
        $file = $_FILES['file'];
        $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
        if (!in_array($ext, ['jpg', 'jpeg', 'png', 'webp', 'gif'], true)) {
            json_out(['error' => 'Unsupported image type'], 400);
        }
        $safeName = preg_replace('/[^a-zA-Z0-9_-]/', '-', pathinfo($file['name'], PATHINFO_FILENAME)) . '-' . time() . '.' . $ext;
        $uploadDirApi = __DIR__ . '/uploads/crm/';
        $uploadDirFe = 'D:/UK/adv/smkadv/public/img/uploads/';
        if (!is_dir($uploadDirApi)) mkdir($uploadDirApi, 0775, true);
        if (!is_dir($uploadDirFe)) mkdir($uploadDirFe, 0775, true);

        $destApi = $uploadDirApi . $safeName;
        move_uploaded_file($file['tmp_name'], $destApi);
        @copy($destApi, $uploadDirFe . $safeName);
        log_activity($actor, 'Uploaded Media', 'media', $safeName);
        json_out(['ok' => true, 'url' => '/img/uploads/' . $safeName, 'api_url' => '/smk-api/uploads/crm/' . $safeName]);
    }

    if ($route === '/crm/testimonials' && $method === 'GET') {
        json_out(['items' => $pdo->query('SELECT * FROM smk_testimonials ORDER BY id DESC')->fetchAll()]);
    }
    if ($route === '/crm/testimonials' && $method === 'POST') {
        $in = json_body();
        $stmt = $pdo->prepare('INSERT INTO smk_testimonials (client_name, service_label, venue, rating, quote, featured, status) VALUES (?,?,?,?,?,?,?)');
        $stmt->execute([$in['client_name'] ?? '', $in['service_label'] ?? 'Wedding Photography', $in['venue'] ?? '', (int)($in['rating'] ?? 5), $in['quote'] ?? '', (int)($in['featured'] ?? 1), $in['status'] ?? 'approved']);
        json_out(['ok' => true, 'id' => (int)$pdo->lastInsertId()], 201);
    }
    if (preg_match('#^/crm/testimonials/(\d+)$#', $route, $m)) {
        $id = (int)$m[1];
        if ($method === 'PUT') {
            $in = json_body();
            $pdo->prepare('UPDATE smk_testimonials SET client_name=?, service_label=?, venue=?, rating=?, quote=?, featured=?, status=? WHERE id=?')->execute([
                $in['client_name'] ?? '', $in['service_label'] ?? '', $in['venue'] ?? '', (int)($in['rating'] ?? 5), $in['quote'] ?? '', (int)($in['featured'] ?? 1), $in['status'] ?? 'approved', $id
            ]);
            json_out(['ok' => true]);
        }
        if ($method === 'DELETE') {
            $pdo->prepare('DELETE FROM smk_testimonials WHERE id=?')->execute([$id]);
            json_out(['ok' => true]);
        }
    }

    if ($route === '/crm/packages' && $method === 'GET') {
        json_out(['items' => $pdo->query('SELECT * FROM smk_packages ORDER BY sort_order ASC')->fetchAll()]);
    }
    if ($route === '/crm/packages' && $method === 'POST') {
        $in = json_body();
        $stmt = $pdo->prepare('INSERT INTO smk_packages (slug, kicker, title, service_type, price_label, base_price, description, features_json, featured, sort_order, active) VALUES (?,?,?,?,?,?,?,?,?,?,?)');
        $stmt->execute([$in['slug'], $in['kicker'], $in['title'], $in['service_type'], $in['price_label'], (float)$in['base_price'], $in['description'], is_string($in['features_json']) ? $in['features_json'] : json_encode($in['features'] ?? []), (int)($in['featured'] ?? 0), (int)($in['sort_order'] ?? 10), (int)($in['active'] ?? 1)]);
        json_out(['ok' => true, 'id' => (int)$pdo->lastInsertId()], 201);
    }
    if (preg_match('#^/crm/packages/(\d+)$#', $route, $m)) {
        $id = (int)$m[1];
        if ($method === 'PUT') {
            $in = json_body();
            $pdo->prepare('UPDATE smk_packages SET kicker=?, title=?, service_type=?, price_label=?, base_price=?, description=?, features_json=?, featured=?, active=? WHERE id=?')->execute([
                $in['kicker'], $in['title'], $in['service_type'], $in['price_label'], (float)$in['base_price'], $in['description'], is_string($in['features_json']) ? $in['features_json'] : json_encode($in['features'] ?? []), (int)($in['featured'] ?? 0), (int)($in['active'] ?? 1), $id
            ]);
            json_out(['ok' => true]);
        }
        if ($method === 'DELETE') {
            $pdo->prepare('DELETE FROM smk_packages WHERE id=?')->execute([$id]);
            json_out(['ok' => true]);
        }
    }

    if ($route === '/crm/activity' && $method === 'GET') {
        json_out(['items' => $pdo->query('SELECT * FROM smk_activity_log ORDER BY created_at DESC LIMIT 80')->fetchAll()]);
    }
}

json_out(['error' => 'Endpoint not found', 'route' => $route], 404);
