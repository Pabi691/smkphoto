import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube } from "lucide-react";
import { BRAND } from "@/data/content";

interface FooterProps {
  onOpenStore: () => void;
}

const SERVICE_LINKS = [
  { label: "Wedding Photography", to: "/wedding-photography" },
  { label: "Family Photography", to: "/family-photography" },
  { label: "Baby & Newborn", to: "/baby-photography" },
  { label: "Schools & Nurseries", to: "/school-nurseries" },
  { label: "Photobooth & Postbox", to: "/photobooth-postbox" },
];

const EXPLORE_LINKS = [
  { label: "About Us", to: "/about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Prices", to: "/prices" },
  { label: "Testimonials", to: "/testimonial" },
  { label: "Blog & Venue Guides", to: "/blog" },
  { label: "Contact Us", to: "/contact" },
];

export function Footer({ onOpenStore }: FooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[#E5DDD0] bg-linen/50">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 pb-10 pt-16">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-[#E5DDD0] pb-12 md:flex-row md:items-center">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-full border border-[#B88B4A]/65 bg-white font-serif text-lg italic font-semibold text-bronze shadow-sm">
              SMK
            </span>
            <span className="font-serif text-2xl font-semibold leading-none text-espresso">
              SMK
              <small className="block font-sans text-xs font-semibold tracking-[0.26em] text-stone mt-1">
                PHOTOGRAPHICS
              </small>
            </span>
          </Link>
          <p className="font-serif text-[clamp(1.4rem,2.4vw,2rem)] italic text-umber">
            The beauty of your moments, <span className="text-bronze">forever.</span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 py-12 md:grid-cols-4">
          <div>
            <h5 className="mb-4 font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-bronze">
              Services
            </h5>
            {SERVICE_LINKS.map((s) => (
              <Link
                key={s.to}
                to={s.to}
                className="mb-3 block text-sm text-umber transition-colors hover:text-bronze"
              >
                {s.label}
              </Link>
            ))}
          </div>

          <div>
            <h5 className="mb-4 font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-bronze">
              Explore
            </h5>
            {EXPLORE_LINKS.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="mb-3 block text-sm text-umber transition-colors hover:text-bronze"
              >
                {n.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={onOpenStore}
              className="mb-3 block text-sm text-umber transition-colors hover:text-bronze cursor-pointer"
            >
              Client Print Store
            </button>
          </div>

          <div>
            <h5 className="mb-4 font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-bronze">
              Studio
            </h5>
            <a
              href={BRAND.mapHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-3 block text-sm text-umber transition-colors hover:text-bronze"
            >
              {BRAND.address}
            </a>
            <a
              href={BRAND.phoneHref}
              className="mb-3 block text-sm text-umber transition-colors hover:text-bronze"
            >
              {BRAND.phone}
            </a>
            <a
              href={BRAND.landlineHref}
              className="mb-3 block text-sm text-umber transition-colors hover:text-bronze"
            >
              {BRAND.landline}
            </a>
            <a
              href={`mailto:${BRAND.email}`}
              className="mb-3 block text-sm text-umber transition-colors hover:text-bronze"
            >
              {BRAND.email}
            </a>
          </div>

          <div>
            <h5 className="mb-4 font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-bronze">
              Follow &amp; Legal
            </h5>
            <div className="flex flex-wrap gap-3 mb-5">
              {[
                { label: "Facebook", Icon: Facebook, href: BRAND.facebook },
                { label: "Instagram", Icon: Instagram, href: BRAND.instagram },
                { label: "YouTube", Icon: Youtube, href: BRAND.youtube },
              ].map(({ label, Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full bg-white border border-[#E5DDD0] text-espresso shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-champagne hover:bg-champagne/20 hover:text-bronze"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
            <div className="space-y-2 text-[13px] sm:text-sm text-stone">
              <Link to="/privacy-policy" className="block hover:text-bronze">
                Privacy Policy
              </Link>
              <Link to="/terms-and-conditions" className="block hover:text-bronze">
                Terms &amp; Conditions
              </Link>
              <Link to="/cookie-policy" className="block hover:text-bronze">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-[#E5DDD0] pt-8 text-[13px] sm:text-sm tracking-wide text-stone md:flex-row">
          <span>© {year} SMK Photographics · Best Photographer in Glasgow</span>
          <span>Steve &amp; Teresa McKenna · Natural · Timeless · Scotland-wide</span>
        </div>
      </div>
    </footer>
  );
}
