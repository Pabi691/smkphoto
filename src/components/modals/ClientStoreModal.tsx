import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { KeyRound, Mail, Phone, ShoppingBag, X, ArrowRight } from "lucide-react";
import { BRAND } from "@/data/content";

interface ClientStoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToast: (msg: string) => void;
}

export function ClientStoreModal({ isOpen, onClose, onToast }: ClientStoreModalProps) {
  const [galleryCode, setGalleryCode] = useState("");
  const [clientEmail, setClientEmail] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const handleRequestLink = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Client Photo / Print Order Request${galleryCode ? ` — Code: ${galleryCode}` : ""}`
    );
    const body = encodeURIComponent(
      `Client Email: ${clientEmail}\nGallery / School Access Code: ${galleryCode || "Not specified"}\n\nPlease resend my private gallery link or fine-art print price list.`
    );
    onToast(`Preparing private gallery request for ${BRAND.email}`);
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-5 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="store-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1B1713]/25 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain rounded-[24px] sm:rounded-[26px] bg-[#FCFBF8] border border-[#E5DDD0] shadow-[0_32px_90px_-18px_rgba(38,28,15,0.28)] p-5 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-bronze">
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Client Fine-Art Print Portal
                </span>
                <h3
                  id="store-modal-title"
                  className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-espresso"
                >
                  Purchase Photos
                </h3>
                <p className="mt-1 text-[13px] sm:text-sm text-stone">
                  Order heirloom wedding albums, framed wall art, or school &amp; nursery portrait packs.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close portal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-linen border border-[#E2D8C8] text-umber hover:text-espresso transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleRequestLink} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="gallery-code"
                  className="block text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-stone mb-1.5"
                >
                  Shoot / School Access Code (Optional)
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-bronze absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="gallery-code"
                    type="text"
                    value={galleryCode}
                    onChange={(e) => setGalleryCode(e.target.value)}
                    placeholder="e.g. SMK-2026-WED or School Name"
                    className="w-full rounded-xl bg-white border border-[#DFD5C5] pl-10 pr-3.5 py-2.5 text-sm text-espresso placeholder:text-stone/50 focus:border-bronze focus:outline-none focus:ring-2 focus:ring-champagne/30"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="client-email"
                  className="block text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-stone mb-1.5"
                >
                  Your Email Address
                </label>
                <input
                  id="client-email"
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="you@example.co.uk"
                  className="w-full rounded-xl bg-white border border-[#DFD5C5] px-3.5 py-2.5 text-sm text-espresso placeholder:text-stone/50 focus:border-bronze focus:outline-none focus:ring-2 focus:ring-champagne/30"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#DFC191] via-[#ECD4AD] to-[#CDA467] border border-[#B88B4A]/40 px-6 py-3.5 text-[13px] sm:text-sm font-semibold uppercase tracking-[0.12em] text-espresso shadow-md hover:brightness-105 transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Request Gallery &amp; Print Access</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-[#E5DDD0] flex flex-wrap items-center justify-between gap-2 text-[13px] text-stone">
              <span>Need help finding your gallery?</span>
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-1.5 font-medium text-bronze hover:underline"
              >
                <Phone className="w-3.5 h-3.5" />
                {BRAND.phone}
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
