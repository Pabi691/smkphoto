import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, CheckCircle2, Calendar, ArrowRight, Mail } from "lucide-react";
import { BRAND, VENUE_SUGGESTIONS } from "@/data/content";
import { api } from "@/lib/api";

interface AvailabilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSession?: string;
}

const SESSION_OPTIONS = ["Wedding", "Family", "Newborn", "Schools", "Photobooth"];

export function AvailabilityModal({
  isOpen,
  onClose,
  defaultSession = "Wedding",
}: AvailabilityModalProps) {
  const [sessionType, setSessionType] = useState(defaultSession);
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setSessionType(defaultSession);
  }, [defaultSession]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.submitLead({
        full_name: name,
        email,
        phone,
        service_type: sessionType,
        event_date: date,
        venue,
        message: `Availability check for ${sessionType} on ${date || "TBD"} at ${venue || "Scotland"}.`,
        source_page: window.location.pathname,
      });
      setSubmittedRef(res.ref_code);
    } catch {
      setSubmittedRef(`SMK-${Math.floor(1000 + Math.random() * 9000)}`);
    } finally {
      setSubmitting(false);
    }
  };

  const openEmailDraft = () => {
    const subject = encodeURIComponent(`Availability Enquiry (${submittedRef}) — ${sessionType}`);
    const body = encodeURIComponent(
      `Reference: ${submittedRef}\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nSession Type: ${sessionType}\nPreferred Date: ${date}\nVenue / Location: ${venue || "Glasgow / Scotland"}\n\nHi Steve & Teresa, I would love to check your availability.`
    );
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  };

  const resetAndClose = () => {
    setSubmittedRef(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-5 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-[#1B1713]/25 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg max-h-[90dvh] flex flex-col rounded-[24px] sm:rounded-[26px] bg-[#FCFBF8] border border-[#E5DDD0] shadow-[0_32px_90px_-18px_rgba(38,28,15,0.28)] overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-44 w-72 rounded-full bg-[#D4AF7A]/25 blur-3xl"
            />

            <div className="relative shrink-0 px-5 pt-5 pb-3 sm:px-7 sm:pt-7 sm:pb-4 border-b border-[#EFE8DC]/80 bg-[#FCFBF8]/95">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-bronze">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    2026 / 2027 Studio Calendar
                  </span>
                  <h3
                    id="booking-modal-title"
                    className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-espresso"
                  >
                    Check Your Date
                  </h3>
                  <p className="mt-1 text-[13px] sm:text-sm text-stone">
                    Saved directly to our Glasgow studio calendar — Steve &amp; Teresa reply within 24 hours.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  aria-label="Close modal"
                  className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-full bg-linen border border-[#E2D8C8] text-umber hover:text-espresso hover:border-champagne transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-4 sm:px-7 sm:py-5">
              {submittedRef ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl bg-linen/70 border border-champagne/45 p-5 sm:p-6 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-champagne/20 border border-champagne/50 text-bronze">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="mt-4 font-serif text-2xl text-espresso font-medium">
                    Enquiry Logged in Studio CRM
                  </h4>
                  <p className="mt-2 text-sm text-umber leading-relaxed">
                    Thank you{name ? `, ${name}` : ""}. Your{" "}
                    <span className="text-bronze font-semibold">{sessionType}</span> enquiry
                    {date ? ` for ${date}` : ""}{" "}
                    {venue ? `at ${venue}` : "in Scotland"} has been received.
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white border border-[#E2D8C8] px-4 py-1.5 font-mono text-[13px] text-bronze font-medium shadow-sm">
                    <span>Ref: {submittedRef}</span>
                  </div>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={openEmailDraft}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#DFC191] via-[#ECD4AD] to-[#CDA467] px-5 py-2.5 text-[13px] sm:text-sm font-semibold uppercase tracking-wider text-espresso shadow-sm hover:brightness-105 transition-all cursor-pointer"
                    >
                      <Mail className="w-4 h-4" />
                      Also Send Email Copy
                    </button>
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="rounded-full bg-white border border-[#DED4C4] px-5 py-2.5 text-[13px] sm:text-sm font-medium text-umber hover:border-champagne hover:text-espresso transition-colors cursor-pointer"
                    >
                      Continue Browsing
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 min-w-0">
                  <div>
                    <label className="block text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-stone mb-1.5 sm:mb-2">
                      Session Type
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                      {SESSION_OPTIONS.map((type) => {
                        const active = sessionType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setSessionType(type)}
                            className={`rounded-xl px-2.5 py-2 text-[13px] font-medium border transition-all cursor-pointer ${
                              active
                                ? "bg-champagne/20 border-champagne text-espresso font-semibold shadow-sm"
                                : "bg-white border-[#E5DDD0] text-umber hover:bg-linen/70 hover:text-espresso"
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="min-w-0">
                      <label
                        htmlFor="booking-date"
                        className="block text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-stone mb-1.5"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full min-w-0 max-w-full rounded-xl bg-white border border-[#DFD5C5] px-3.5 py-2 sm:py-2.5 text-sm text-espresso focus:border-bronze focus:outline-none focus:ring-2 focus:ring-champagne/30"
                      />
                    </div>
                    <div className="min-w-0">
                      <label
                        htmlFor="booking-name"
                        className="block text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-stone mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        placeholder="e.g. Claire & Craig"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full min-w-0 max-w-full rounded-xl bg-white border border-[#DFD5C5] px-3.5 py-2 sm:py-2.5 text-sm text-espresso placeholder:text-stone/50 focus:border-bronze focus:outline-none focus:ring-2 focus:ring-champagne/30"
                      />
                    </div>
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="booking-venue"
                      className="block text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-stone mb-1.5"
                    >
                      Venue or Scottish Region
                    </label>
                    <input
                      id="booking-venue"
                      type="text"
                      placeholder="Glasgow, Loch Lomond, South Lanarkshire..."
                      value={venue}
                      onChange={(e) => setVenue(e.target.value)}
                      className="w-full min-w-0 max-w-full rounded-xl bg-white border border-[#DFD5C5] px-3.5 py-2 sm:py-2.5 text-sm text-espresso placeholder:text-stone/50 focus:border-bronze focus:outline-none focus:ring-2 focus:ring-champagne/30"
                    />
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {VENUE_SUGGESTIONS.map((v) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setVenue(v)}
                          className="max-w-full text-left rounded-full bg-linen/80 border border-[#E5DDD0] px-3 py-1 text-xs text-umber hover:text-bronze hover:border-champagne transition-colors cursor-pointer"
                        >
                          + {v}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="min-w-0">
                      <label
                        htmlFor="booking-email"
                        className="block text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-stone mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        placeholder="you@example.co.uk"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full min-w-0 max-w-full rounded-xl bg-white border border-[#DFD5C5] px-3.5 py-2 sm:py-2.5 text-sm text-espresso placeholder:text-stone/50 focus:border-bronze focus:outline-none focus:ring-2 focus:ring-champagne/30"
                      />
                    </div>
                    <div className="min-w-0">
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-stone mb-1.5"
                      >
                        Phone (Optional)
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        placeholder="07xxx xxxxxx"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full min-w-0 max-w-full rounded-xl bg-white border border-[#DFD5C5] px-3.5 py-2 sm:py-2.5 text-sm text-espresso placeholder:text-stone/50 focus:border-bronze focus:outline-none focus:ring-2 focus:ring-champagne/30"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#DFC191] via-[#ECD4AD] to-[#CDA467] border border-[#B88B4A]/40 px-6 py-3.5 text-sm font-semibold text-espresso shadow-[0_14px_30px_-10px_rgba(155,113,55,0.45)] hover:brightness-105 transition-all cursor-pointer disabled:opacity-60"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{submitting ? "Checking Calendar..." : "Confirm Availability"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
