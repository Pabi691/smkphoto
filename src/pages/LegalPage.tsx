import { useEffect, useState } from "react";
import { SeoHead } from "@/components/seo/SeoHead";
import { PageHeroHeader } from "@/components/sections/PageHeroHeader";
import { api, type PageRecord } from "@/lib/api";
import { useSite } from "@/context/SiteContext";

interface LegalPageProps {
  slug: "privacy-policy" | "terms-and-conditions" | "cookie-policy";
}

const FALLBACK_TITLES: Record<LegalPageProps["slug"], string> = {
  "privacy-policy": "Privacy Policy",
  "terms-and-conditions": "Terms and Conditions",
  "cookie-policy": "Cookie Policy",
};

export function LegalPage({ slug }: LegalPageProps) {
  const { pagesBySlug } = useSite();
  const [page, setPage] = useState<PageRecord | null>(pagesBySlug[slug] || null);

  useEffect(() => {
    api
      .getPage(slug)
      .then((res) => setPage(res.page))
      .catch(() => {});
  }, [slug]);

  const title = page?.title || FALLBACK_TITLES[slug];

  return (
    <>
      <SeoHead
        title={page?.seo_title || `${title} | SMK Photographics`}
        description={page?.meta_description}
        canonical={page?.canonical_url || `https://www.smkphoto.co.uk/${slug}`}
      />
      <PageHeroHeader
        kicker="Studio Policies"
        title={title}
        description="SMK Photographics respects your personal information, photography rights, and online privacy."
        image="/img/hero.webp"
        breadcrumbLabel={title}
      />
      <section className="mx-auto max-w-4xl px-5 sm:px-8 pb-24">
        <div
          className="rounded-3xl bg-white border border-[#E5DDD0] p-7 sm:p-11 shadow-sm prose prose-stone max-w-none prose-headings:font-serif prose-headings:text-espresso prose-p:text-umber prose-a:text-bronze"
          dangerouslySetInnerHTML={{
            __html:
              page?.content_html ||
              `<p>For full details regarding our ${title}, please contact info@smkphoto.co.uk.</p>`,
          }}
        />
      </section>
    </>
  );
}
