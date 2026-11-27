import { SeoHead } from "@/components/seo/SeoHead";
import { PageHeroHeader } from "@/components/sections/PageHeroHeader";
import { Prices } from "@/components/sections/Prices";
import { Contact } from "@/components/sections/Contact";
import { useSite } from "@/context/SiteContext";

export function PricesPage() {
  const { pagesBySlug, openBooking } = useSite();
  const page = pagesBySlug["prices"];

  return (
    <>
      <SeoHead
        title={page?.seo_title || "Photography Prices & Packages Glasgow | SMK Photographics"}
        description={
          page?.meta_description ||
          "Transparent photography packages in Glasgow for weddings (£600–£2,000+), family & newborn sessions (£150–£500), photobooth hire (£199–£549) and schools."
        }
        canonical={page?.canonical_url || "https://www.smkphoto.co.uk/prices"}
        ogImage={page?.og_image || "/img/wedding-castle.webp"}
      />

      <PageHeroHeader
        kicker="Investment & Packages"
        title={
          <>
            Honest pricing, <span className="italic text-bronze">tailored</span> to your celebration
          </>
        }
        description="Whether you're planning an intimate Glasgow registry ceremony, a full-day castle wedding at Loch Lomond, or a newborn studio session in Mount Florida, we shape every package around your exact needs."
        image="/img/wedding-castle.webp"
        breadcrumbLabel="Prices"
        ctaLabel="Request Custom Quote"
        onCtaClick={() => openBooking("Wedding")}
      />

      <Prices onRequestPackage={openBooking} />
      <Contact redirectOnSubmit />
    </>
  );
}
