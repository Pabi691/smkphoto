import { SeoHead } from "@/components/seo/SeoHead";
import { PageHeroHeader } from "@/components/sections/PageHeroHeader";
import { Contact } from "@/components/sections/Contact";
import { useSite } from "@/context/SiteContext";

export function ContactPage() {
  const { pagesBySlug } = useSite();
  const page = pagesBySlug["contact"];

  return (
    <>
      <SeoHead
        title={page?.seo_title || "Contact Us | SMK Photographics Glasgow"}
        description={
          page?.meta_description ||
          "Contact SMK Photographics at 5 Bolton Dr, Mount Florida, Glasgow. Call 07866 649309 or 0141 634 3741, or check availability online."
        }
        canonical={page?.canonical_url || "https://www.smkphoto.co.uk/contact"}
        ogImage={page?.og_image || "/img/dalmeny-park.jpg"}
      />

      <PageHeroHeader
        kicker="Mount Florida Studio · Glasgow"
        title={
          <>
            Let&apos;s plan your <span className="italic text-bronze">session</span> together
          </>
        }
        description="Get hands-on advice, check your wedding or portrait date, or book our portable school & photobooth team across Glasgow and Scotland."
        image="/img/dalmeny-park.jpg"
        breadcrumbLabel="Contact Us"
      />

      <Contact redirectOnSubmit />
    </>
  );
}
