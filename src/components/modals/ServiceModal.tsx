import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, HelpCircle, X } from "lucide-react";
import type { ServiceItem } from "@/data/content";

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export function ServiceModal({ service, onClose, onBookService }: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={service.title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1B1713]/25 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[26px] bg-[#FCFBF8] border border-[#E5DDD0] shadow-[0_32px_90px_-18px_rgba(38,28,15,0.28)]"
          >
            <div className="relative h-56 sm:h-64 overflow-hidden">
              <img
                src={service.img}
                alt={service.title}
                className="h-full w-full object-cover object-[50%_28%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B1713]/75 via-[#1B1713]/20 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close service details"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 border border-[#E5DDD0] text-espresso hover:border-champagne transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-5 left-6 right-6">
                <span className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.16em] text-[#EAD2AC]">
                  {service.n} · SMK Photographics Service
                </span>
                <h3 className="mt-1 font-serif text-3xl sm:text-4xl font-medium text-white">
                  {service.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-7">
              <p className="text-[15px] sm:text-base leading-relaxed text-umber">{service.longDesc}</p>

              <div className="rounded-2xl bg-linen/70 border border-[#E5DDD0] p-5">
                <h4 className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.16em] text-bronze font-semibold mb-3">
                  What&apos;s Included
                </h4>
                <ul className="space-y-2.5">
                  {service.included.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-espresso">
                      <Check className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="inline-flex items-center gap-2 font-mono text-xs sm:text-[13px] uppercase tracking-[0.16em] text-bronze font-semibold mb-3.5">
                  <HelpCircle className="w-4 h-4" />
                  Frequently Asked Questions
                </h4>
                <div className="space-y-3">
                  {service.faqs.map((faq) => (
                    <div
                      key={faq.q}
                      className="rounded-2xl bg-white border border-[#E5DDD0] p-4 shadow-sm"
                    >
                      <h5 className="font-serif text-lg font-semibold text-espresso">{faq.q}</h5>
                      <p className="mt-1 text-sm text-umber leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E5DDD0]">
                <span className="text-[13px] sm:text-sm text-stone">
                  Glasgow, South Lanarkshire &amp; all across Scotland
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const label =
                      service.categoryId === "wedding"
                        ? "Wedding"
                        : service.categoryId === "family"
                        ? "Family"
                        : service.categoryId === "newborn"
                        ? "Newborn"
                        : service.title.includes("School")
                        ? "Schools"
                        : "Photobooth";
                    onClose();
                    onBookService(label);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#DFC191] via-[#ECD4AD] to-[#CDA467] border border-[#B88B4A]/40 px-6 py-3 text-[13px] sm:text-sm font-semibold uppercase tracking-[0.12em] text-espresso shadow-md hover:brightness-105 transition-all cursor-pointer"
                >
                  <span>Check Availability</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
