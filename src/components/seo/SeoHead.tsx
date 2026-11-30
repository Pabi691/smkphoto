import { useEffect } from "react";
import { mediaUrl } from "@/lib/media";

interface SeoHeadProps {
  title?: string;
  description?: string;
  canonical?: string;
  noindex?: boolean;
  nofollow?: boolean;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  schemaJson?: string;
  enableSchema?: boolean;
}

function setMeta(attr: "name" | "property", key: string, value: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

export function SeoHead({
  title,
  description,
  canonical,
  noindex = false,
  nofollow = false,
  ogTitle,
  ogDescription,
  ogImage,
  twitterTitle,
  twitterDescription,
  schemaJson,
  enableSchema = true,
}: SeoHeadProps) {
  useEffect(() => {
    const finalTitle =
      title || "SMK Photographics — Wedding, Family & Newborn Photography in Glasgow";
    document.title = finalTitle;

    const finalDesc =
      description ||
      "SMK Photographics — natural, timeless wedding, family, newborn, school and photobooth photography across Glasgow and all of Scotland.";
    setMeta("name", "description", finalDesc);

    const robots = `${noindex ? "noindex" : "index"}, ${nofollow ? "nofollow" : "follow"}`;
    setMeta("name", "robots", robots);

    setMeta("property", "og:title", ogTitle || finalTitle);
    setMeta("property", "og:description", ogDescription || finalDesc);
    setMeta("property", "og:type", "website");
    if (ogImage) setMeta("property", "og:image", mediaUrl(ogImage) || ogImage);
    if (canonical) setMeta("property", "og:url", canonical);

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", twitterTitle || finalTitle);
    setMeta("name", "twitter:description", twitterDescription || finalDesc);

    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (canonical) {
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.appendChild(link);
      }
      link.href = canonical;
    }

    const existingSchema = document.getElementById("smk-json-ld");
    if (existingSchema) existingSchema.remove();
    if (enableSchema && schemaJson) {
      try {
        JSON.parse(schemaJson);
        const script = document.createElement("script");
        script.id = "smk-json-ld";
        script.type = "application/ld+json";
        script.textContent = schemaJson;
        document.head.appendChild(script);
      } catch {
        // Ignore invalid schema string
      }
    }
  }, [
    title,
    description,
    canonical,
    noindex,
    nofollow,
    ogTitle,
    ogDescription,
    ogImage,
    twitterTitle,
    twitterDescription,
    schemaJson,
    enableSchema,
  ]);

  return null;
}
