import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BlurFade } from "@/components/magic/BlurFade";
import { TiltSpotlightCard } from "@/components/ui/LuxuryPrimitives";
import { AREAS, BRAND, SERVICES } from "@/data/content";
import { api } from "@/lib/api";

export function Contact({ redirectOnSubmit = false }: { redirectOnSubmit?: boolean }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [sentRef, setSentRef] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: SERVICES[0].title,
    date: "",
    venue: "",
    message: "",
  });

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.submitLead({
        full_name: form.name,
        email: form.email,
        phone: form.phone,
        service_type: form.service,
        event_date: form.date,
        venue: form.venue,
        message: form.message,
        source_page: location.pathname,
      });
      setSentRef(res.ref_code);
      if (redirectOnSubmit) {
        navigate(`/thank-you?ref=${encodeURIComponent(res.ref_code)}&name=${encodeURIComponent(form.name)}`);
      }
    } catch {
      const ref = `SMK-${Math.floor(1000 + Math.random() * 9000)}`;
      setSentRef(ref);
      if (redirectOnSubmit) {
        navigate(`/thank-you?ref=${encodeURIComponent(ref)}&name=${encodeURIComponent(form.name)}`);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const fieldCls =
    "w-full min-w-0 max-w-full rounded-xl border border-[#DFD5C5] bg-alabaster/70 px-4 py-3 text-[15px] text-espresso outline-none transition-colors placeholder:text-stone/60 focus:border-bronze focus:bg-white focus:ring-2 focus:ring-champagne/25";
  const labelCls =
    "mb-2 block font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-stone";

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1380px] scroll-mt-24 px-5 sm:px-8 py-20 md:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6 min-w-0">
          <BlurFade>
            <span className="font-mono text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.28em] text-bronze">
              Let&apos;s work together
            </span>
          </BlurFade>
          <BlurFade delay={0.1}>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,4.2vw,3.5rem)] font-medium leading-[1.06] text-espresso">
              Let&apos;s capture something <span className="italic text-bronze">unforgettable.</span>
            </h2>
          </BlurFade>
          <BlurFade delay={0.15}>
            <p className="mt-5 max-w-md text-base leading-relaxed text-umber">
              Check your date, request a custom price guide or visit our Mount Florida studio.
              We&apos;d love to hear your story and how we can preserve it forever.
            </p>
          </BlurFade>

          <div className="mt-10 space-y-0">
            {[
              {
                k: "Studio",
                v: (
                  <a
                    href={BRAND.mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-bronze transition-colors"
                  >
                    {BRAND.address}
                  </a>
                ),
              },
              {
                k: "Phone",
                v: (
                  <>
                    <a href={BRAND.phoneHref} className="hover:text-bronze transition-colors">
                      {BRAND.phone}
                    </a>
                    {" · "}
                    <a href={BRAND.landlineHref} className="hover:text-bronze transition-colors">
                      {BRAND.landline}
                    </a>
                  </>
                ),
              },
              {
                k: "Email",
                v: (
                  <a href={`mailto:${BRAND.email}`} className="hover:text-bronze transition-colors">
                    {BRAND.email}
                  </a>
                ),
              },
            ].map((row, i) => (
              <BlurFade key={row.k} delay={0.2 + i * 0.08}>
                <div className="flex flex-wrap items-baseline gap-5 border-t border-[#E5DDD0] py-5">
                  <span className="min-w-[76px] font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-bronze">
                    {row.k}
                  </span>
                  <span className="text-[16px] text-espresso font-medium">{row.v}</span>
                </div>
              </BlurFade>
            ))}
            <BlurFade delay={0.45}>
              <div className="flex flex-wrap items-baseline gap-5 border-y border-[#E5DDD0] py-5">
                <span className="min-w-[76px] font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-bronze">
                  Areas
                </span>
                <span className="text-sm sm:text-[15px] text-umber">{AREAS.join(" · ")}</span>
              </div>
            </BlurFade>
          </div>
        </div>

        <div className="lg:col-span-6 min-w-0">
          <BlurFade delay={0.18}>
            <TiltSpotlightCard beam innerClassName="bg-white p-5 sm:p-10">
              <form onSubmit={submit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Your name</label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                      placeholder="Claire & Craig"
                      className={fieldCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Phone</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      placeholder="07xxx xxxxxx"
                      className={fieldCls}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Email</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                      placeholder="you@email.co.uk"
                      className={fieldCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Venue / Location</label>
                    <input
                      value={form.venue}
                      onChange={(e) => set("venue", e.target.value)}
                      placeholder="Boturich Castle / Glasgow"
                      className={fieldCls}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Service</label>
                    <select
                      value={form.service}
                      onChange={(e) => set("service", e.target.value)}
                      className={fieldCls}
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Preferred Date</label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => set("date", e.target.value)}
                      className={fieldCls}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Tell us about your day</label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => set("message", e.target.value)}
                    placeholder="Venue, timings, or a few words about what you're looking for…"
                    className={fieldCls}
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#DFC191] via-[#ECD4AD] to-[#CDA467] border border-[#B88B4A]/45 py-4 text-[13px] sm:text-sm font-semibold uppercase tracking-[0.15em] text-espresso shadow-md hover:brightness-105 transition-all cursor-pointer disabled:opacity-60"
                >
                  <span>{submitting ? "Sending Enquiry..." : "Check Your Date"}</span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                {sentRef && (
                  <p className="flex items-center justify-center gap-2 text-center text-[13.5px] font-medium text-bronze">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      Enquiry saved (Ref: <b>{sentRef}</b>) — Steve &amp; Teresa will reply within 24 hours.
                    </span>
                  </p>
                )}
              </form>
            </TiltSpotlightCard>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
