import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { SeoHead } from "@/components/seo/SeoHead";
import { TiltSpotlightCard } from "@/components/ui/LuxuryPrimitives";
import { BRAND } from "@/data/content";

export function ThankYouPage() {
  const [params] = useSearchParams();
  const refCode = params.get("ref") || "SMK-2026";
  const name = params.get("name");

  return (
    <>
      <SeoHead
        title="Thank You | SMK Photographics Glasgow"
        description="Thank you for contacting SMK Photographics. Your enquiry has been received by our Glasgow studio."
        canonical="https://www.smkphoto.co.uk/thank-you"
        noindex
      />
      <section className="mx-auto max-w-2xl px-5 sm:px-8 pt-36 pb-28">
        <TiltSpotlightCard beam innerClassName="bg-white p-8 sm:p-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-champagne/20 border border-champagne/60 text-bronze">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <span className="mt-6 block font-mono text-xs sm:text-[13px] uppercase tracking-[0.18em] text-bronze">
            Enquiry Received
          </span>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-espresso">
            Thank you{name ? `, ${name}` : ""}.
          </h1>
          <p className="mt-4 text-base text-umber leading-relaxed">
            Your enquiry has been saved to our studio calendar. Steve &amp; Teresa review every
            message personally and respond within 24 hours.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-linen border border-[#E2D8C8] px-5 py-2 font-mono text-[13px] font-semibold text-bronze">
            Reference: {refCode}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#DFC191] via-[#ECD4AD] to-[#CDA467] border border-[#B88B4A]/45 px-7 py-3.5 text-[13px] sm:text-sm font-semibold uppercase tracking-[0.14em] text-espresso shadow-sm"
            >
              <span>Back to Home</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-linen border border-[#DED4C4] px-6 py-3.5 text-[13px] sm:text-sm font-semibold text-espresso hover:border-champagne"
            >
              <Phone className="w-3.5 h-3.5 text-bronze" />
              <span>{BRAND.phone}</span>
            </a>
          </div>
        </TiltSpotlightCard>
      </section>
    </>
  );
}
