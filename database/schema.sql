-- SMK Photographics CMS, SEO & Studio CRM Schema (Database: smknew)
CREATE DATABASE IF NOT EXISTS `smknew` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `smknew`;

CREATE TABLE IF NOT EXISTS `smk_pages` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `wp_id` INT NULL,
  `slug` VARCHAR(255) NOT NULL UNIQUE,
  `title` VARCHAR(255) NOT NULL,
  `subtitle` VARCHAR(500) NULL,
  `template` VARCHAR(80) NOT NULL DEFAULT 'standard',
  `hero_image` VARCHAR(500) NULL,
  `content_html` LONGTEXT NULL,
  `sections_json` LONGTEXT NULL,
  `status` ENUM('publish','draft') NOT NULL DEFAULT 'publish',
  `sort_order` INT NOT NULL DEFAULT 0,
  `lock_slug` TINYINT(1) NOT NULL DEFAULT 1,
  -- Complete Yoast / Technical SEO & Schema fields
  `seo_title` VARCHAR(255) NULL,
  `meta_description` TEXT NULL,
  `focus_keyword` VARCHAR(255) NULL,
  `canonical_url` VARCHAR(500) NULL,
  `meta_robots_noindex` TINYINT(1) NOT NULL DEFAULT 0,
  `meta_robots_nofollow` TINYINT(1) NOT NULL DEFAULT 0,
  `og_title` VARCHAR(255) NULL,
  `og_description` TEXT NULL,
  `og_image` VARCHAR(500) NULL,
  `twitter_title` VARCHAR(255) NULL,
  `twitter_description` TEXT NULL,
  `enable_schema` TINYINT(1) NOT NULL DEFAULT 1,
  `schema_type` VARCHAR(80) NOT NULL DEFAULT 'WebPage',
  `schema_json` LONGTEXT NULL,
  `seo_score` INT NOT NULL DEFAULT 75,
  `readability_score` INT NOT NULL DEFAULT 75,
  `sitemap_priority` DECIMAL(3,2) NOT NULL DEFAULT 0.80,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `smk_posts` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `wp_id` INT NULL,
  `slug` VARCHAR(255) NOT NULL UNIQUE,
  `title` VARCHAR(350) NOT NULL,
  `excerpt` TEXT NULL,
  `content_html` LONGTEXT NULL,
  `featured_image` VARCHAR(500) NULL,
  `category` VARCHAR(120) NOT NULL DEFAULT 'Weddings',
  `tags_json` TEXT NULL,
  `author` VARCHAR(120) NOT NULL DEFAULT 'Steve & Teresa McKenna',
  `reading_time` INT NOT NULL DEFAULT 4,
  `status` ENUM('publish','draft') NOT NULL DEFAULT 'publish',
  `published_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  -- Complete Yoast / Technical SEO & Schema fields
  `seo_title` VARCHAR(255) NULL,
  `meta_description` TEXT NULL,
  `focus_keyword` VARCHAR(255) NULL,
  `canonical_url` VARCHAR(500) NULL,
  `meta_robots_noindex` TINYINT(1) NOT NULL DEFAULT 0,
  `meta_robots_nofollow` TINYINT(1) NOT NULL DEFAULT 0,
  `og_title` VARCHAR(255) NULL,
  `og_description` TEXT NULL,
  `og_image` VARCHAR(500) NULL,
  `twitter_title` VARCHAR(255) NULL,
  `twitter_description` TEXT NULL,
  `enable_schema` TINYINT(1) NOT NULL DEFAULT 1,
  `schema_type` VARCHAR(80) NOT NULL DEFAULT 'BlogPosting',
  `schema_json` LONGTEXT NULL,
  `seo_score` INT NOT NULL DEFAULT 70,
  `readability_score` INT NOT NULL DEFAULT 72,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_posts_category` (`category`),
  INDEX `idx_posts_status_date` (`status`, `published_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `smk_gallery` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `wp_id` INT NULL,
  `title` VARCHAR(255) NOT NULL,
  `category` VARCHAR(100) NOT NULL DEFAULT 'Weddings',
  `image_url` VARCHAR(500) NOT NULL,
  `alt_text` VARCHAR(255) NULL,
  `location` VARCHAR(180) NULL,
  `exif` VARCHAR(120) NULL,
  `caption` TEXT NULL,
  `span_type` VARCHAR(20) NOT NULL DEFAULT '',
  `object_position` VARCHAR(40) NOT NULL DEFAULT '50% 25%',
  `featured_hero` TINYINT(1) NOT NULL DEFAULT 0,
  `sort_order` INT NOT NULL DEFAULT 0,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `smk_testimonials` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `client_name` VARCHAR(180) NOT NULL,
  `service_label` VARCHAR(180) NOT NULL,
  `venue` VARCHAR(180) NULL,
  `rating` TINYINT NOT NULL DEFAULT 5,
  `quote` TEXT NOT NULL,
  `featured` TINYINT(1) NOT NULL DEFAULT 1,
  `status` ENUM('approved','pending') NOT NULL DEFAULT 'approved',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `smk_packages` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `slug` VARCHAR(120) NOT NULL UNIQUE,
  `kicker` VARCHAR(150) NOT NULL,
  `title` VARCHAR(180) NOT NULL,
  `service_type` VARCHAR(120) NOT NULL,
  `price_label` VARCHAR(120) NOT NULL,
  `base_price` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `description` TEXT NOT NULL,
  `features_json` LONGTEXT NOT NULL,
  `featured` TINYINT(1) NOT NULL DEFAULT 0,
  `sort_order` INT NOT NULL DEFAULT 0,
  `active` TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `smk_clients` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `full_name` VARCHAR(180) NOT NULL,
  `partner_or_org` VARCHAR(180) NULL,
  `email` VARCHAR(180) NOT NULL,
  `phone` VARCHAR(60) NULL,
  `address` VARCHAR(255) NULL,
  `client_type` ENUM('Wedding','Family','Newborn','Schools','Photobooth') NOT NULL DEFAULT 'Wedding',
  `portal_code` VARCHAR(40) NULL,
  `gallery_url` VARCHAR(500) NULL,
  `notes` TEXT NULL,
  `total_spent` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `smk_leads` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `ref_code` VARCHAR(40) NULL,
  `client_id` INT NULL,
  `full_name` VARCHAR(180) NOT NULL,
  `email` VARCHAR(180) NOT NULL,
  `phone` VARCHAR(60) NULL,
  `service_type` VARCHAR(120) NOT NULL DEFAULT 'Wedding Photography',
  `event_date` DATE NULL,
  `venue` VARCHAR(255) NULL,
  `budget_gbp` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `status` ENUM('new','contacted','consultation','quoted','booked','completed','archived') NOT NULL DEFAULT 'new',
  `priority` ENUM('low','medium','high') NOT NULL DEFAULT 'medium',
  `source_page` VARCHAR(255) NULL DEFAULT '/',
  `message` TEXT NULL,
  `internal_notes` TEXT NULL,
  `follow_up_date` DATE NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_leads_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `smk_bookings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `client_id` INT NULL,
  `lead_id` INT NULL,
  `title` VARCHAR(255) NOT NULL,
  `service_type` VARCHAR(120) NOT NULL,
  `shoot_date` DATE NOT NULL,
  `start_time` VARCHAR(20) NULL DEFAULT '10:00',
  `venue` VARCHAR(255) NULL,
  `photographer` VARCHAR(120) NOT NULL DEFAULT 'Steve & Teresa McKenna',
  `workflow_stage` ENUM('scheduled','shot','editing','gallery_sent','delivered') NOT NULL DEFAULT 'scheduled',
  `package_amount` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `deposit_paid` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `notes` TEXT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `smk_invoices` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `invoice_number` VARCHAR(40) NOT NULL UNIQUE,
  `client_id` INT NULL,
  `booking_id` INT NULL,
  `client_name` VARCHAR(180) NOT NULL,
  `client_email` VARCHAR(180) NULL,
  `items_json` LONGTEXT NOT NULL,
  `subtotal` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `deposit_paid` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `total_due` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `status` ENUM('draft','sent','partial','paid','overdue') NOT NULL DEFAULT 'draft',
  `due_date` DATE NULL,
  `notes` TEXT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `smk_seo_redirects` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `source_path` VARCHAR(255) NOT NULL UNIQUE,
  `target_path` VARCHAR(255) NOT NULL,
  `status_code` SMALLINT NOT NULL DEFAULT 301,
  `hits` INT NOT NULL DEFAULT 0,
  `active` TINYINT(1) NOT NULL DEFAULT 1,
  `notes` VARCHAR(255) NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `smk_seo_settings` (
  `id` INT PRIMARY KEY DEFAULT 1,
  `site_name` VARCHAR(180) NOT NULL DEFAULT 'SMK Photographics',
  `tagline` VARCHAR(255) NOT NULL DEFAULT 'Best Photographer in Glasgow',
  `base_url` VARCHAR(255) NOT NULL DEFAULT 'https://www.smkphoto.co.uk',
  `title_separator` VARCHAR(10) NOT NULL DEFAULT '—',
  `default_og_image` VARCHAR(500) NOT NULL DEFAULT '/img/hero.webp',
  `google_verification` VARCHAR(180) NULL,
  `bing_verification` VARCHAR(180) NULL,
  `ga4_measurement_id` VARCHAR(60) NULL,
  `meta_pixel_id` VARCHAR(60) NULL,
  `robots_txt` TEXT NOT NULL,
  `local_business_schema` LONGTEXT NOT NULL,
  `business_phone` VARCHAR(60) NOT NULL DEFAULT '07866 649309',
  `business_landline` VARCHAR(60) NOT NULL DEFAULT '0141 634 3741',
  `business_email` VARCHAR(180) NOT NULL DEFAULT 'info@smkphoto.co.uk',
  `business_address` VARCHAR(255) NOT NULL DEFAULT '5 Bolton Dr, Mount Florida, Glasgow, UK',
  `social_facebook` VARCHAR(255) NOT NULL DEFAULT 'https://www.facebook.com/smkphotographicsglasgow',
  `social_instagram` VARCHAR(255) NOT NULL DEFAULT 'https://www.instagram.com/smk_photographics/',
  `social_youtube` VARCHAR(255) NOT NULL DEFAULT 'https://www.youtube.com/@SMKPHOTOGRAPHICS',
  `social_pinterest` VARCHAR(255) NOT NULL DEFAULT 'https://www.pinterest.co.uk/smkphotographicsweddingphotogr',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `smk_crm_users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(180) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('admin','editor') NOT NULL DEFAULT 'admin',
  `last_login` DATETIME NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `smk_activity_log` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `actor` VARCHAR(120) NOT NULL DEFAULT 'System',
  `action` VARCHAR(120) NOT NULL,
  `entity_type` VARCHAR(80) NOT NULL,
  `entity_id` VARCHAR(60) NULL,
  `details` TEXT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
