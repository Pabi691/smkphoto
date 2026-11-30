import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Baby,
  Camera,
  ChevronDown,
  GraduationCap,
  Heart,
  Menu,
  Users,
  X,
} from "lucide-react";
import { MagneticWrapper } from "@/components/ui/LuxuryPrimitives";
import { BRAND } from "@/data/content";

const SERVICES_DROPDOWN = [
  {
    slug: "/wedding-photography",
    title: "Wedding Photography",
    desc: "Candid & editorial storytelling across Glasgow & Scotland.",
    icon: Heart,
  },
  {
    slug: "/family-photography",
    title: "Family Photography",
    desc: "Relaxed Mount Florida studio & outdoor park portraits.",
    icon: Users,
  },
  {
    slug: "/baby-photography",
    title: "Baby & Newborn",
    desc: "Calm, baby-led sessions preserving tiny first weeks.",
    icon: Baby,
  },
  {
    slug: "/school-nurseries",
    title: "Schools & Nurseries",
    desc: "Portable digital studio across South Lanarkshire & Glasgow.",
    icon: GraduationCap,
  },
  {
    slug: "/photobooth-postbox",
    title: "Photobooth & Postbox",
    desc: "Unlimited instant prints, props & automated selfie postbox.",
    icon: Camera,
  },
];

const TOP_NAV = [
  { label: "About", to: "/about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Testimonials", to: "/testimonial" },
  { label: "Prices", to: "/prices" },
  { label: "Journal", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

interface NavbarProps {
  onBookClick: () => void;
  onOpenStore: () => void;
}

export function Navbar({ onBookClick, onOpenStore }: NavbarProps) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px]">
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between gap-2 sm:gap-4 rounded-full bg-white/95 backdrop-blur-xl border border-[#E5DDD0] px-2.5 sm:px-5 py-2 sm:py-2.5 shadow-[0_14px_40px_-14px_rgba(38,28,15,0.14)]"
        >
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group min-w-0">
            <div className="relative flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-[#B88B4A]/65 bg-alabaster group-hover:border-bronze transition-colors">
              <span className="font-serif text-xs sm:text-sm tracking-[0.08em] text-bronze font-semibold italic">
                SMK
              </span>
            </div>
            <div className="flex flex-col leading-none min-w-0">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.06em] sm:tracking-[0.18em] text-espresso truncate">
                SMK PHOTOGRAPHICS
              </span>
              <span className="mt-0.5 sm:mt-1 font-mono text-xs uppercase tracking-[0.04em] sm:tracking-[0.14em] text-stone truncate">
                Glasgow · Scotland
              </span>
            </div>
          </Link>

          {/* Desktop Center Navigation Links */}
          <div className="hidden xl:flex items-center gap-0.5">
            <MagneticWrapper strength={0.14}>
              <Link
                to="/"
                className={`px-2.5 2xl:px-3 py-2 text-[13.5px] 2xl:text-sm font-medium transition-colors ${
                  location.pathname === "/" ? "text-bronze font-semibold" : "text-espresso hover:text-bronze"
                }`}
              >
                Home
              </Link>
            </MagneticWrapper>

            {/* Services Interactive Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                className="inline-flex items-center gap-1 px-2.5 2xl:px-3 py-2 text-[13.5px] 2xl:text-sm font-medium text-umber hover:text-bronze transition-colors cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180 text-bronze" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute left-1/2 -translate-x-1/2 top-full mt-3 z-50 w-[520px] rounded-2xl bg-white border border-[#DFD5C5] p-3.5 shadow-[0_28px_70px_-14px_rgba(27,23,19,0.22)]"
                  >
                    <div className="flex items-center justify-between px-2 pb-2.5 mb-2 border-b border-[#EFE8DC]">
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-bronze font-semibold">
                        Our Five Signature Services
                      </span>
                      <Link
                        to="/prices"
                        onClick={() => setServicesOpen(false)}
                        className="text-xs font-medium text-umber hover:text-bronze transition-colors"
                      >
                        Compare Prices →
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {SERVICES_DROPDOWN.map((svc, idx) => {
                        const Icon = svc.icon;
                        const isLast = idx === SERVICES_DROPDOWN.length - 1;
                        return (
                          <Link
                            key={svc.slug}
                            to={svc.slug}
                            onClick={() => setServicesOpen(false)}
                            className={`group flex flex-col items-start rounded-xl p-3 text-left border transition-all ${
                              isLast
                                ? "col-span-2 bg-linen/70 border-[#EAE1D3] hover:bg-linen hover:border-champagne"
                                : "bg-alabaster/70 border-transparent hover:bg-linen/80 hover:border-[#E5DDD0]"
                            }`}
                          >
                            <div className="flex items-center gap-2 text-bronze">
                              <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-white border border-[#E5DDD0] text-bronze shadow-sm">
                                <Icon className="w-3.5 h-3.5" />
                              </span>
                              <span className="text-sm font-semibold text-espresso group-hover:text-bronze transition-colors">
                                {svc.title}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-umber">
                              {svc.desc}
                            </p>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {TOP_NAV.map((item) => {
              const active = location.pathname === item.to;
              return (
                <MagneticWrapper key={item.to} strength={0.14}>
                  <Link
                    to={item.to}
                    className={`px-2.5 2xl:px-3 py-2 text-[13.5px] 2xl:text-sm font-medium transition-colors ${
                      active ? "text-bronze font-semibold" : "text-umber hover:text-bronze"
                    }`}
                  >
                    {item.label}
                  </Link>
                </MagneticWrapper>
              );
            })}

            <MagneticWrapper strength={0.14}>
              <button
                type="button"
                onClick={onOpenStore}
                className="px-2.5 2xl:px-3 py-2 text-[13.5px] 2xl:text-sm font-medium text-umber hover:text-bronze transition-colors cursor-pointer"
              >
                Purchase Photos
              </button>
            </MagneticWrapper>
          </div>

          {/* Right: Shimmer CTA Button + Mobile Drawer Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <MagneticWrapper strength={0.18}>
              <button
                type="button"
                onClick={onBookClick}
                className="relative overflow-hidden inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#DFC191] via-[#ECD4AD] to-[#CDA467] border border-[#B88B4A]/55 px-3 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-espresso shadow-[0_8px_22px_-8px_rgba(155,113,55,0.45)] hover:brightness-105 transition-all cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="animate-sheen pointer-events-none absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                />
                <span className="relative z-10 sm:hidden">Book</span>
                <span className="relative z-10 hidden sm:inline">Book a Session</span>
                <ArrowRight className="relative z-10 w-3.5 h-3.5 text-espresso shrink-0" />
              </button>
            </MagneticWrapper>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="xl:hidden inline-flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-linen border border-[#E2D8C8] text-espresso hover:text-bronze transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Responsive Mobile Light Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="xl:hidden mt-2.5 rounded-3xl bg-white border border-[#DFD5C5] p-5 shadow-[0_24px_60px_rgba(38,28,15,0.18)]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                {SERVICES_DROPDOWN.map((svc) => {
                  const Icon = svc.icon;
                  return (
                    <Link
                      key={svc.slug}
                      to={svc.slug}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl bg-linen/70 border border-[#E5DDD0] px-3.5 py-2.5 text-left text-sm font-medium text-espresso hover:border-champagne transition-colors"
                    >
                      <Icon className="w-4 h-4 text-bronze shrink-0" />
                      <span>{svc.title}</span>
                    </Link>
                  );
                })}
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-2.5 border-t border-[#E5DDD0] pt-3.5 text-sm font-medium text-umber">
                <Link to="/" onClick={() => setMobileMenuOpen(false)} className="hover:text-bronze">
                  Home
                </Link>
                {TOP_NAV.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-bronze"
                  >
                    {item.label}
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenStore();
                  }}
                  className="hover:text-bronze cursor-pointer"
                >
                  Purchase Photos
                </button>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E5DDD0] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-stone">
                  <a href={BRAND.phoneHref} className="hover:text-bronze">
                    {BRAND.phone}
                  </a>
                  <a href={`mailto:${BRAND.email}`} className="hover:text-bronze">
                    {BRAND.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onBookClick();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#DFC191] via-[#ECD4AD] to-[#CDA467] border border-[#B88B4A]/50 px-5 py-2.5 text-sm font-semibold text-espresso shadow-sm cursor-pointer"
                >
                  <span>Book a Session</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
