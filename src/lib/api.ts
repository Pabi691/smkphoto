export const API_BASE =
  typeof window !== "undefined" && window.location.port === "5190"
    ? "/api"
    : "http://127.0.0.1/smk-api";

export interface PageRecord {
  id: number;
  slug: string;
  title: string;
  subtitle?: string;
  template: string;
  hero_image?: string;
  content_html?: string;
  sections_json?: string;
  seo_title?: string;
  meta_description?: string;
  focus_keyword?: string;
  canonical_url?: string;
  meta_robots_noindex?: number;
  meta_robots_nofollow?: number;
  og_title?: string;
  og_description?: string;
  og_image?: string;
  twitter_title?: string;
  twitter_description?: string;
  enable_schema?: number;
  schema_type?: string;
  schema_json?: string;
}

export interface PostRecord {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content_html?: string;
  featured_image?: string;
  category: string;
  tags_json?: string;
  author?: string;
  reading_time: number;
  published_at: string;
  seo_title?: string;
  meta_description?: string;
  focus_keyword?: string;
  canonical_url?: string;
  meta_robots_noindex?: number;
  meta_robots_nofollow?: number;
  og_title?: string;
  og_description?: string;
  og_image?: string;
  twitter_title?: string;
  twitter_description?: string;
  enable_schema?: number;
  schema_type?: string;
  schema_json?: string;
}

export interface GalleryRecord {
  id: number;
  title: string;
  category: string;
  image_url: string;
  alt_text?: string;
  location?: string;
  exif?: string;
  caption?: string;
  span_type?: string;
  object_position?: string;
}

export interface TestimonialRecord {
  id: number;
  client_name: string;
  service_label: string;
  venue?: string;
  rating: number;
  quote: string;
}

export interface PackageRecord {
  id: number;
  slug: string;
  kicker: string;
  title: string;
  service_type: string;
  price_label: string;
  base_price: number;
  description: string;
  features_json: string;
  featured: number;
}

export interface SeoSettings {
  site_name: string;
  tagline: string;
  base_url: string;
  default_og_image: string;
  google_verification?: string;
  local_business_schema?: string;
}

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, init);
  if (!res.ok) {
    throw new Error(`API ${res.status}`);
  }
  return res.json();
}

export const api = {
  bootstrap: () =>
    fetchJson<{
      settings: SeoSettings;
      pages: PageRecord[];
      packages: PackageRecord[];
      testimonials: TestimonialRecord[];
      gallery: GalleryRecord[];
    }>("/bootstrap"),
  getPage: (slug: string) => fetchJson<{ page: PageRecord }>(`/page/${encodeURIComponent(slug)}`),
  getPosts: (params: { q?: string; category?: string; page?: number; limit?: number }) => {
    const usp = new URLSearchParams();
    if (params.q) usp.set("q", params.q);
    if (params.category && params.category !== "All") usp.set("category", params.category);
    if (params.page) usp.set("page", String(params.page));
    if (params.limit) usp.set("limit", String(params.limit));
    return fetchJson<{
      items: PostRecord[];
      total: number;
      page: number;
      totalPages: number;
      categories: { category: string; cnt: number }[];
    }>(`/posts?${usp.toString()}`);
  },
  resolveSlug: (path: string) =>
    fetchJson<
      | { type: "redirect"; target: string; status_code: number }
      | { type: "page"; page: PageRecord }
      | { type: "post"; post: PostRecord; related: PostRecord[] }
    >(`/resolve/${encodeURIComponent(path.replace(/^\/+/, ""))}`),
  getGallery: (category = "All") =>
    fetchJson<{ items: GalleryRecord[] }>(
      `/gallery${category && category !== "All" ? `?category=${encodeURIComponent(category)}` : ""}`
    ),
  getTestimonials: () => fetchJson<{ items: TestimonialRecord[] }>("/testimonials"),
  getPackages: () => fetchJson<{ items: PackageRecord[] }>("/packages"),
  submitLead: (payload: {
    full_name: string;
    email: string;
    phone?: string;
    service_type: string;
    event_date?: string;
    venue?: string;
    message?: string;
    source_page?: string;
  }) =>
    fetchJson<{ ok: boolean; id: number; ref_code: string }>("/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
};
