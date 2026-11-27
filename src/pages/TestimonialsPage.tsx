import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { SeoHead } from "@/components/seo/SeoHead";
import { PageHeroHeader } from "@/components/sections/PageHeroHeader";
import { TiltSpotlightCard } from "@/components/ui/LuxuryPrimitives";
import { Contact } from "@/components/sections/Contact";
import { api, type TestimonialRecord } from "@/lib/api";
import { TESTIMONIALS } from "@/data/content";
import { useSite } from "@/context/SiteContext";

export function TestimonialsPage() {
  const { pagesBySlug, openBooking } = useSite();
  const [reviews, setReviews] = useState<TestimonialRecord[]>(
    TESTIMONIALS.map((t, i) => ({
      id: i + 1,
      client_name: t.couple,
      service_label: t.service,
      venue: "Glasgow & Scotland",
      rating: 5,
      quote: t.quote,
    }))
  );
  const page = pagesBySlug["testimonial"];

  useEffect(() => {
    api
      .getTestimonials()
      .then((res) => {
        if (res.items && res.items.length > 0) setReviews(res.items);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <SeoHead
        title={page?.seo_title || "Client Testimonials & 5-Star Reviews | SMK Photographics"}
        description={
          page?.meta_description ||
          "Read verified 5-star wedding, family, newborn, school and photobooth reviews from couples and families across Glasgow and Scotland."
        }
        canonical={page?.canonical_url || "https://www.smkphoto.co.uk/testimonial"}
        ogImage={page?.og_image || "/img/wedding-party.webp"}
      />

      <PageHeroHeader
        kicker="130+ Five-Star Reviews"
        title={
          <>
            Kind words from <span className="italic text-bronze">happy</span> couples &amp; families
          </>
        }
        description="Couples return to us after their wedding for newborn portraits, family milestones, and school & nursery graduations — hear why Glasgow trusts SMK Photographics."
        image="/img/wedding-party.webp"
        breadcrumbLabel="Testimonials"
        onCtaClick={() => openBooking("Wedding")}
      />

      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 pb-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <TiltSpotlightCard key={r.id} innerClassName="bg-white p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-0.5 mb-4">
                  {[...Array(r.rating || 5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-champagne text-bronze" />
                  ))}
                </div>
                <p className="text-base leading-relaxed text-umber italic">&ldquo;{r.quote}&rdquo;</p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#EFE8DC]">
                <div className="font-serif text-xl font-semibold text-espresso">
                  {r.client_name}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-bronze mt-1">
                  {r.service_label} {r.venue ? `· ${r.venue}` : ""}
                </div>
              </div>
            </TiltSpotlightCard>
          ))}
        </div>
      </section>

      <Contact redirectOnSubmit />
    </>
  );
}
