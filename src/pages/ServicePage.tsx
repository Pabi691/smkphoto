import { useEffect, useState } from "react";
import { mediaUrl } from "@/lib/media";
import { Check, HelpCircle, ArrowRight } from "lucide-react";
import { SeoHead } from "@/components/seo/SeoHead";
import { PageHeroHeader } from "@/components/sections/PageHeroHeader";
import { Contact } from "@/components/sections/Contact";
import { TiltSpotlightCard } from "@/components/ui/LuxuryPrimitives";
import { SpotlightCard } from "@/components/magic/SpotlightCard";
import { SERVICES, GALLERY } from "@/data/content";
import { api, type PageRecord } from "@/lib/api";
import { useSite } from "@/context/SiteContext";

interface ServicePageProps {
  slug:
    | "wedding-photography"
    | "family-photography"
    | "baby-photography"
    | "school-nurseries"
    | "photobooth-postbox";
}

const SLUG_TO_SERVICE_ID: Record<ServicePageProps["slug"], string> = {
  "wedding-photography": "wedding-photography",
  "family-photography": "family-photography",
  "baby-photography": "baby-newborn",
  "school-nurseries": "schools-nurseries",
  "photobooth-postbox": "photobooth-postbox",
};

const SLUG_TO_GALLERY_TAG: Record<ServicePageProps["slug"], string> = {
  "wedding-photography": "Weddings",
  "family-photography": "Family",
  "baby-photography": "Newborn",
  "school-nurseries": "Schools",
  "photobooth-postbox": "Photobooth & Postbox",
};

export function ServicePage({ slug }: ServicePageProps) {
  const { pagesBySlug, openBooking, openGalleryLightbox } = useSite();
  const [pageData, setPageData] = useState<PageRecord | null>(pagesBySlug[slug] || null);

  useEffect(() => {
    api
      .getPage(slug)
      .then((res) => setPageData(res.page))
      .catch(() => {
        if (pagesBySlug[slug]) setPageData(pagesBySlug[slug]);
      });
  }, [slug, pagesBySlug]);

  const service = SERVICES.find((s) => s.id === SLUG_TO_SERVICE_ID[slug]) ?? SERVICES[0];
  const galleryTag = SLUG_TO_GALLERY_TAG[slug];
  const serviceGallery = GALLERY.filter((g) => g.tag === galleryTag);

  let parsedSections: { heading: string; text: string }[] = [];
  if (pageData?.sections_json) {
    try {
      const raw = JSON.parse(pageData.sections_json);
      if (Array.isArray(raw)) {
        parsedSections = raw.filter(
          (b) => b.text && !b.text.includes("Q1:") && !b.text.includes("1. What is included")
        );
      }
    } catch {
      // Ignore parse errors
    }
  }

  const bookingCategory =
    slug === "wedding-photography"
      ? "Wedding"
      : slug === "family-photography"
      ? "Family"
      : slug === "baby-photography"
      ? "Newborn"
      : slug === "school-nurseries"
      ? "Schools"
      : "Photobooth";

  return (
    <>
      <SeoHead
        title={pageData?.seo_title || `${service.title} Glasgow | SMK Photographics`}
        description={pageData?.meta_description || service.longDesc}
        canonical={pageData?.canonical_url || `https://www.smkphoto.co.uk/${slug}`}
        ogImage={pageData?.og_image || service.img}
        schemaJson={pageData?.schema_json}
      />

      <PageHeroHeader
        kicker={`${service.n} · Glasgow & Scotland`}
        title={
          <>
            {service.title} <span className="italic text-bronze">in Glasgow</span>
          </>
        }
        description={service.longDesc}
        image={service.img}
        breadcrumbLabel={service.title}
        ctaLabel={`Book ${bookingCategory} Session`}
        onCtaClick={() => openBooking(bookingCategory)}
      />

      {/* Inclusions & Editorial Overview */}
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 py-12">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <TiltSpotlightCard beam innerClassName="bg-white p-7 sm:p-8">
              <span className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-bronze">
                What&apos;s Included
              </span>
              <h2 className="mt-2 font-serif text-3xl font-medium text-espresso">
                Tailored to your <span className="italic text-bronze">day</span>
              </h2>
              <ul className="mt-6 space-y-3.5">
                {service.included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] text-espresso">
                    <Check className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => openBooking(bookingCategory)}
                className="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#DFC191] via-[#ECD4AD] to-[#CDA467] border border-[#B88B4A]/45 py-3.5 text-[13px] sm:text-sm font-semibold uppercase tracking-[0.14em] text-espresso shadow-sm hover:brightness-105 transition-all cursor-pointer"
              >
                <span>Check Availability</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </TiltSpotlightCard>
          </div>

          <div className="lg:col-span-7 space-y-5">
            {(parsedSections.length > 0 ? parsedSections.slice(0, 5) : [
              { heading: `Why Choose SMK Photographics for ${service.title}`, text: service.longDesc },
              { heading: "Over 30 Years Serving Glasgow & South Lanarkshire", text: service.blurb },
            ]).map((sec, idx) => (
              <SpotlightCard key={idx} className="p-6 sm:p-7">
                {sec.heading && (
                  <h3 className="font-serif text-2xl font-medium text-espresso mb-2.5">
                    {sec.heading}
                  </h3>
                )}
                <p className="text-sm sm:text-[15px] leading-relaxed text-umber">{sec.text}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Related Service Gallery */}
      {serviceGallery.length > 0 && (
        <section className="mx-auto max-w-[1380px] px-5 sm:px-8 py-14">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-bronze">
                Portfolio Highlights
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-espresso">
                Recent {galleryTag} <span className="italic text-bronze">Stories</span>
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {serviceGallery.map((g, idx) => (
              <figure
                key={g.title}
                onClick={() => openGalleryLightbox(serviceGallery, idx)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white p-2 shadow-sm hover:border-champagne transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl">
                  <img
                    src={mediaUrl(g.img)}
                    alt={g.title}
                    style={{ objectPosition: g.objectPosition || "50% 25%" }}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="px-2 pt-3 pb-1">
                  <div className="font-serif text-xl font-medium text-espresso">{g.title}</div>
                  <div className="text-[13px] text-stone mt-0.5">{g.location}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Service FAQs */}
      <section className="border-y border-[#E5DDD0] bg-linen/55 py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-bronze">
              <HelpCircle className="w-4 h-4" />
              Frequently Asked Questions
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-espresso">
              Everything you need to know
            </h2>
          </div>
          <div className="space-y-4">
            {service.faqs.map((faq) => (
              <SpotlightCard key={faq.q} className="p-6">
                <h3 className="font-serif text-xl font-semibold text-espresso">{faq.q}</h3>
                <p className="mt-2 text-sm sm:text-[15px] text-umber leading-relaxed">{faq.a}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <Contact redirectOnSubmit />
    </>
  );
}
