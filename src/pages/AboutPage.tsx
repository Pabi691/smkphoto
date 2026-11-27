import { SeoHead } from "@/components/seo/SeoHead";
import { PageHeroHeader } from "@/components/sections/PageHeroHeader";
import { About } from "@/components/sections/About";
import { QuoteBand } from "@/components/sections/QuoteBand";
import { Contact } from "@/components/sections/Contact";
import { useSite } from "@/context/SiteContext";

export function AboutPage() {
  const { pagesBySlug, openBooking } = useSite();
  const page = pagesBySlug["about"];

  return (
    <>
      <SeoHead
        title={page?.seo_title || "About SMK Photographics — Trusted Photographer in Glasgow"}
        description={
          page?.meta_description ||
          "Welcome to SMK Photographics. Husband-and-wife team Steve & Teresa McKenna bring over 30 years of wedding, family, newborn and school photography across Glasgow and Scotland."
        }
        canonical={page?.canonical_url || "https://www.smkphoto.co.uk/about"}
        ogImage={page?.og_image || "/img/wedding-garden.webp"}
        schemaJson={page?.schema_json}
      />
      <PageHeroHeader
        kicker="Our Story · Est. Glasgow"
        title={
          <>
            Trusted Photographer in <span className="italic text-bronze">Glasgow</span>: Your Story,
            Our Passion
          </>
        }
        description="At SMK Photographics, Steve & Teresa McKenna turn fleeting moments into everlasting remembrances — operating from Mount Florida, Glasgow and travelling all across Scotland."
        image="/img/wedding-garden.webp"
        breadcrumbLabel="About Us"
        onCtaClick={() => openBooking("Wedding")}
      />
      <About />
      <QuoteBand />
      <Contact />
    </>
  );
}
