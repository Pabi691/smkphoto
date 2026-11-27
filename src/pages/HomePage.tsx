import { Hero } from "@/components/sections/Hero";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { Intro } from "@/components/sections/Intro";
import { Services } from "@/components/sections/Services";
import { FeatureWedding } from "@/components/sections/FeatureWedding";
import { Gallery } from "@/components/sections/Gallery";
import { About } from "@/components/sections/About";
import { Prices } from "@/components/sections/Prices";
import { QuoteBand } from "@/components/sections/QuoteBand";
import { Journal } from "@/components/sections/Journal";
import { Contact } from "@/components/sections/Contact";
import { SeoHead } from "@/components/seo/SeoHead";
import { useSite } from "@/context/SiteContext";

export function HomePage() {
  const {
    pagesBySlug,
    settings,
    openBooking,
    openHeroLightbox,
    openGalleryLightbox,
    openServiceModal,
    openArticleModal,
    openStoreModal,
    showToast,
  } = useSite();

  const homePage = pagesBySlug["home"];

  return (
    <>
      <SeoHead
        title={homePage?.seo_title || "SMK Photographics — Wedding, Family & Newborn Photography in Glasgow"}
        description={homePage?.meta_description}
        canonical={homePage?.canonical_url || "https://www.smkphoto.co.uk/"}
        ogImage={homePage?.og_image || "/img/hero.webp"}
        schemaJson={settings?.local_business_schema || homePage?.schema_json}
      />
      <Hero
        onBookWithType={openBooking}
        onOpenLightbox={openHeroLightbox}
        onOpenStore={openStoreModal}
        onToast={showToast}
      />
      <MarqueeStrip />
      <Intro />
      <Services onSelectService={openServiceModal} onBookService={openBooking} />
      <FeatureWedding onBookWedding={() => openBooking("Wedding")} />
      <Gallery onOpenGalleryItem={openGalleryLightbox} />
      <About />
      <Prices onRequestPackage={openBooking} />
      <QuoteBand />
      <Journal onSelectPost={openArticleModal} />
      <Contact />
    </>
  );
}
