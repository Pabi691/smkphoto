import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import {
  Aperture,
  ArrowRight,
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Instagram,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Youtube,
} from "lucide-react";
import { FlipWords, MagneticWrapper } from "@/components/ui/LuxuryPrimitives";
import {
  BRAND,
  FLIP_WORDS,
  HERO_CATEGORIES,
  HERO_SHOOTS,
  type ShootItem,
} from "@/data/content";

const AUTO_ADVANCE_MS = 6500;

interface Spotlight3DFrameProps {
  shoot: ShootItem;
  onPrev: () => void;
  onNext: () => void;
  onExpand: () => void;
  onHoverChange: (hovered: boolean) => void;
  totalCount: number;
  currentIndex: number;
}

/**
 * Spotlight3DFrame — Aceternity 3D Card + Magic UI Conic Border-Beam Frame (Light Theme)
 */
function Spotlight3DFrame({
  shoot,
  onPrev,
  onNext,
  onExpand,
  onHoverChange,
  totalCount,
  currentIndex,
}: Spotlight3DFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [imgLoaded, setImgLoaded] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [5.5, -5.5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5.5, 5.5]), {
    stiffness: 180,
    damping: 22,
  });
  const glareX = useSpring(useTransform(mouseX, [0, 1], [0, 100]), {
    stiffness: 180,
    damping: 24,
  });
  const glareY = useSpring(useTransform(mouseY, [0, 1], [0, 100]), {
    stiffness: 180,
    damping: 24,
  });

  const glareBackground = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, rgba(255, 245, 226, 0.28), transparent 65%)`;

  useEffect(() => {
    setImgLoaded(false);
  }, [shoot.id]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(Math.max(0, Math.min(1, px)));
    mouseY.set(Math.max(0, Math.min(1, py)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    onHoverChange(false);
  };

  return (
    <div
      className="relative flex-1 min-w-0"
      style={{ perspective: 1200 }}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative w-full h-[450px] sm:h-[520px] xl:h-[560px] rounded-[26px] p-[2px] overflow-hidden shadow-[0_32px_80px_-20px_rgba(38,28,15,0.24)]"
      >
        {/* Magic UI Animated Rotating Golden Conic Border Beam */}
        <div
          aria-hidden="true"
          className="absolute inset-[-100%] animate-border-beam-spin opacity-90"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, transparent 275deg, rgba(184,139,74,0.28) 305deg, #B88B4A 335deg, #FFF8EC 350deg, transparent 360deg)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[26px] border border-[#E2D8C8] pointer-events-none"
        />

        {/* Inner Photography Stage Container */}
        <div className="relative h-full w-full rounded-[24px] bg-linen overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={shoot.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <img
                src={shoot.image}
                alt={`${shoot.title} — ${shoot.subtitle}`}
                onLoad={() => setImgLoaded(true)}
                style={{ objectPosition: shoot.objectPosition }}
                className={`h-full w-full object-cover transition-opacity duration-500 ${
                  imgLoaded ? "opacity-100" : "opacity-90"
                }`}
              />
              {/* Bottom editorial caption legibility scrim (leaves upper faces natural & bright) */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B1713]/85 via-[#1B1713]/15 via-42% to-transparent" />
            </motion.div>
          </AnimatePresence>

          {/* Subtle Mouse Specular Glare Overlay */}
          <motion.div
            aria-hidden="true"
            style={{ background: glareBackground }}
            className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />

          {/* Top Bar: Frosted Light Camera EXIF Telemetry & Location Pill */}
          <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md border border-[#E5DDD0] px-3 py-1.5 text-xs font-mono tracking-tight text-espresso shadow-sm">
              <Aperture className="w-3.5 h-3.5 text-bronze shrink-0" />
              <span>{shoot.exif}</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#E5DDD0] px-3 py-1.5 text-xs font-medium text-espresso shadow-sm">
                <MapPin className="w-3.5 h-3.5 text-bronze shrink-0" />
                <span>{shoot.location}</span>
              </div>

              <button
                type="button"
                onClick={onExpand}
                aria-label="Open full-screen lightbox preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 backdrop-blur-md border border-[#E5DDD0] text-espresso hover:text-bronze hover:border-champagne shadow-sm transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Bottom Editorial Caption & Light-Frosted Shutter Controls */}
          <div className="absolute bottom-0 left-0 right-0 z-20 p-5 sm:p-6">
            <div className="flex items-end justify-between gap-4">
              <div className="min-w-0 flex-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={shoot.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#EAD2AC]">
                        {String(currentIndex + 1).padStart(2, "0")} /{" "}
                        {String(totalCount).padStart(2, "0")} · {shoot.categoryLabel}
                      </span>
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-medium text-white leading-tight">
                      {shoot.title}{" "}
                      <span className="italic font-normal text-[#EAD2AC]">
                        — {shoot.subtitle}
                      </span>
                    </h2>
                    <p className="mt-1.5 text-sm text-white/90 line-clamp-2 max-w-md leading-relaxed">
                      {shoot.snippet}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Tactile Prev / Next Shutter Controls */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous photograph"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-md border border-[#E5DDD0] text-espresso hover:bg-champagne hover:text-espresso hover:border-champagne shadow-sm transition-all duration-200 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next photograph"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-md border border-[#E5DDD0] text-espresso hover:bg-champagne hover:text-espresso hover:border-champagne shadow-sm transition-all duration-200 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * VerticalFilmstripMarquee — Infinite scrolling thumbnail column in light porcelain gallery style
 */
function VerticalFilmstripMarquee({
  shoots,
  activeId,
  onSelect,
}: {
  shoots: ShootItem[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const doubled = [...shoots, ...shoots];

  return (
    <>
      <div className="hidden sm:flex flex-col relative w-[104px] lg:w-[112px] h-[520px] xl:h-[560px] rounded-[22px] bg-white/90 border border-[#E5DDD0] shadow-[0_14px_40px_-16px_rgba(38,28,15,0.12)] overflow-hidden shrink-0">
        {/* Top & Bottom Alabaster Fade Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-14 z-10 bg-gradient-to-b from-[#FAF7F2] via-[#FAF7F2]/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-14 z-10 bg-gradient-to-t from-[#FAF7F2] via-[#FAF7F2]/80 to-transparent"
        />

        <div className="filmstrip-track flex flex-col gap-3 p-2.5">
          {doubled.map((item, idx) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => onSelect(item.id)}
                className={`group relative w-full aspect-[4/5] rounded-xl overflow-hidden border transition-all duration-300 shrink-0 cursor-pointer focus:outline-none ${
                  isActive
                    ? "border-bronze ring-2 ring-champagne/45 scale-[0.98]"
                    : "border-[#E5DDD0] opacity-75 hover:opacity-100 hover:border-champagne"
                }`}
              >
                <img
                  src={item.thumb}
                  alt={item.title}
                  style={{ objectPosition: item.objectPosition }}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B1713]/65 via-transparent to-transparent" />
                <span className="absolute bottom-1.5 left-1.5 right-1.5 flex items-center justify-between text-xs font-mono text-white">
                  <span>{String((idx % shoots.length) + 1).padStart(2, "0")}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#EAD2AC] shadow-[0_0_8px_#EAD2AC]" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Horizontal Scroll Filmstrip */}
      <div className="flex sm:hidden gap-2.5 overflow-x-auto pb-1 no-scrollbar">
        {shoots.map((item, idx) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={`relative w-20 h-24 rounded-xl overflow-hidden border shrink-0 transition-all cursor-pointer ${
                isActive ? "border-bronze ring-2 ring-champagne/40" : "border-[#E5DDD0] opacity-75"
              }`}
            >
              <img
                src={item.thumb}
                alt={item.title}
                style={{ objectPosition: item.objectPosition }}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B1713]/65 via-transparent to-transparent" />
              <span className="absolute bottom-1 left-1.5 font-mono text-xs text-white">
                {String(idx + 1).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

interface HeroProps {
  activeCategoryRequest?: "wedding" | "family" | "newborn" | "events" | null;
  onBookWithType: (type: string) => void;
  onOpenLightbox: (shootIndex: number) => void;
  onOpenStore: () => void;
  onToast: (msg: string) => void;
}

export function Hero({
  activeCategoryRequest,
  onBookWithType,
  onOpenLightbox,
  onOpenStore,
  onToast,
}: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isStageHovered, setIsStageHovered] = useState(false);
  const [progress, setProgress] = useState(0);

  const activeShoot = HERO_SHOOTS[activeIndex];

  useEffect(() => {
    if (!activeCategoryRequest) return;
    const foundIdx = HERO_SHOOTS.findIndex((s) => s.categoryId === activeCategoryRequest);
    if (foundIdx !== -1) {
      setActiveIndex(foundIdx);
      setProgress(0);
    }
  }, [activeCategoryRequest]);

  useEffect(() => {
    if (isStageHovered) return;
    const stepMs = 50;
    const increment = (stepMs / AUTO_ADVANCE_MS) * 100;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev + increment >= 100) {
          setActiveIndex((idx) => (idx + 1) % HERO_SHOOTS.length);
          return 0;
        }
        return prev + increment;
      });
    }, stepMs);

    return () => clearInterval(interval);
  }, [isStageHovered]);

  const selectShootByIndex = useCallback((idx: number) => {
    setActiveIndex(idx);
    setProgress(0);
  }, []);

  const selectShootById = useCallback((id: string) => {
    const foundIdx = HERO_SHOOTS.findIndex((s) => s.id === id);
    if (foundIdx !== -1) {
      setActiveIndex(foundIdx);
      setProgress(0);
    }
  }, []);

  const selectCategory = useCallback(
    (categoryId: "wedding" | "family" | "newborn" | "events") => {
      const foundIdx = HERO_SHOOTS.findIndex((s) => s.categoryId === categoryId);
      if (foundIdx !== -1) {
        setActiveIndex(foundIdx);
        setProgress(0);
      }
    },
    []
  );

  return (
    <section
      id="home"
      className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 pt-28 sm:pt-32 lg:pt-36 pb-14 lg:pb-20"
    >
      {/* Dynamic Soft Ambient Color Bleed synced to active shoot (Light Theme) */}
      <motion.div
        aria-hidden="true"
        animate={{
          background: `radial-gradient(ellipse 58% 52% at 75% 48%, ${activeShoot.ambientGlow}, transparent 72%)`,
        }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 -z-10"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-12 items-center">
        {/* LEFT COLUMN (6 COLS) — EDITORIAL STORY, CTAs & TRUST STRIP */}
        <div className="lg:col-span-6 flex flex-col items-start">
          {/* 1. Magic UI Animated Shiny Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden inline-flex items-center gap-2.5 rounded-full bg-white/90 border border-[#E5DDD0] px-4 py-1.5 shadow-sm backdrop-blur-md"
          >
            <span
              aria-hidden="true"
              className="animate-sheen pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-champagne/30 to-transparent"
            />
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
            </span>
            <span className="relative z-10 font-mono text-xs sm:text-[13px] uppercase tracking-[0.1em] sm:tracking-[0.14em] text-umber font-medium">
              Est. Glasgow · 30+ Years · 2026 / 2027 Bookings Open
            </span>
          </motion.div>

          {/* 2. Motion Masked Editorial Headline + Aceternity FlipWords */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-serif text-[2.9rem] sm:text-[3.85rem] xl:text-[4.65rem] font-normal tracking-[-0.015em] leading-[1.02] text-espresso"
          >
            <span className="block">We Turn Fleeting</span>
            <span className="block mt-1">
              <FlipWords words={FLIP_WORDS} />
            </span>
            <span className="block mt-1">Into Eternal Art.</span>
          </motion.h1>

          {/* 3. Refined Editorial Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-[15px] sm:text-base leading-[1.75] text-umber border-l-2 border-champagne pl-4"
          >
            Natural, documentary-style wedding, family, newborn, school &amp; photobooth
            photography across Glasgow, South Lanarkshire, Loch Lomond, and all of Scotland.
          </motion.p>

          {/* 4. Interactive CTA Group */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            {/* Primary Magic UI Shimmer CTA */}
            <MagneticWrapper strength={0.18}>
              <button
                type="button"
                onClick={() => onBookWithType(activeShoot.categoryLabel)}
                className="group relative overflow-hidden inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#DFC191] via-[#ECD4AD] to-[#CDA467] border border-[#B88B4A]/45 px-7 py-3.5 text-sm font-semibold text-espresso shadow-[0_14px_34px_-10px_rgba(155,113,55,0.45)] hover:shadow-[0_18px_42px_-8px_rgba(155,113,55,0.58)] transition-all cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="animate-sheen pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                />
                <span className="relative z-10">Check Your Date</span>
                <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </MagneticWrapper>

            {/* Secondary Magnetic Glass Button — Opens Lightbox */}
            <MagneticWrapper strength={0.18}>
              <button
                type="button"
                onClick={() => onOpenLightbox(activeIndex)}
                className="inline-flex items-center gap-2.5 rounded-full bg-white/90 backdrop-blur-md border border-[#DED4C4] px-6 py-3.5 text-sm font-medium text-espresso shadow-sm hover:bg-white hover:border-champagne transition-all cursor-pointer"
              >
                <Camera className="w-4 h-4 text-bronze" />
                <span>Explore Portfolio</span>
              </button>
            </MagneticWrapper>

            {/* Subtle Text Link: Client Print Store */}
            <button
              type="button"
              onClick={onOpenStore}
              className="inline-flex items-center gap-1 px-2 py-2 text-[13px] sm:text-sm font-medium text-umber hover:text-bronze underline decoration-[#D4C8B4] underline-offset-4 hover:decoration-bronze transition-colors cursor-pointer"
            >
              <span>Client Print Store</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>

          {/* 5. Trust Metrics & Compact Contact/Social Bar */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 w-full border-t border-[#E5DDD0] pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            {/* Horizontal Metrics with Hairlines */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <div>
                <div className="font-serif text-2xl sm:text-[1.65rem] font-semibold text-espresso leading-none">
                  30+
                </div>
                <div className="mt-1 text-xs sm:text-[13px] text-stone">Years Experience</div>
              </div>

              <div className="h-8 w-px bg-[#E5DDD0]" />

              <div>
                <div className="flex items-center gap-1 font-serif text-2xl sm:text-[1.65rem] font-semibold text-espresso leading-none">
                  <span>5.0</span>
                  <Star className="w-3.5 h-3.5 fill-champagne text-bronze" />
                </div>
                <div className="mt-1 text-xs sm:text-[13px] text-stone">130+ 5★ Reviews</div>
              </div>

              <div className="h-8 w-px bg-[#E5DDD0]" />

              <div>
                <div className="flex items-center gap-1.5 font-serif text-xl sm:text-2xl font-semibold text-espresso leading-none">
                  <ShieldCheck className="w-4 h-4 text-bronze" />
                  <span>FSB</span>
                </div>
                <div className="mt-1 text-xs sm:text-[13px] text-stone">Glasgow Studio</div>
              </div>
            </div>

            {/* Compact Real Contact & Social Strip */}
            <div className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full bg-white/90 border border-[#E5DDD0] p-1.5 shadow-sm">
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                title={`WhatsApp Studio (${BRAND.phone})`}
                aria-label="WhatsApp Studio"
                onClick={() => onToast(`WhatsApp Direct: ${BRAND.phone} (Mount Florida, Glasgow)`)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-champagne/20 text-bronze hover:bg-champagne hover:text-espresso transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
              <a
                href={BRAND.phoneHref}
                title={`Call ${BRAND.phone}`}
                aria-label="Call Studio"
                onClick={() => onToast(`Studio Line: ${BRAND.phone} · ${BRAND.landline}`)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-umber hover:text-espresso hover:bg-linen transition-all"
              >
                <Phone className="w-3.5 h-3.5" />
              </a>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram @smk_photographics"
                aria-label="Instagram"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-umber hover:text-espresso hover:bg-linen transition-all"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href={BRAND.facebook}
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook SMK Photographics"
                aria-label="Facebook"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-umber hover:text-espresso hover:bg-linen transition-all"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href={BRAND.youtube}
                target="_blank"
                rel="noopener noreferrer"
                title="YouTube @SMKPHOTOGRAPHICS"
                aria-label="YouTube"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-umber hover:text-espresso hover:bg-linen transition-all"
              >
                <Youtube className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN (6 COLS) — INTERACTIVE CINEMATIC PHOTOGRAPHY STAGE */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 flex flex-col gap-4"
        >
          {/* Stage Row: Main 3D Tilt Spotlight Frame + Adjacent Vertical Filmstrip Marquee */}
          <div className="flex flex-col sm:flex-row gap-3.5 items-stretch">
            <Spotlight3DFrame
              shoot={activeShoot}
              currentIndex={activeIndex}
              totalCount={HERO_SHOOTS.length}
              onPrev={() =>
                selectShootByIndex((activeIndex - 1 + HERO_SHOOTS.length) % HERO_SHOOTS.length)
              }
              onNext={() => selectShootByIndex((activeIndex + 1) % HERO_SHOOTS.length)}
              onExpand={() => onOpenLightbox(activeIndex)}
              onHoverChange={setIsStageHovered}
            />

            <VerticalFilmstripMarquee
              shoots={HERO_SHOOTS}
              activeId={activeShoot.id}
              onSelect={selectShootById}
            />
          </div>

          {/* Interactive Category Switcher Bar with Shared layoutId & Progress Indicator */}
          <div className="rounded-2xl bg-white/90 backdrop-blur-md border border-[#E5DDD0] p-2 shadow-[0_12px_36px_-16px_rgba(38,28,15,0.12)]">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {HERO_CATEGORIES.map((cat) => {
                const isActiveCategory = activeShoot.categoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => selectCategory(cat.id)}
                    className={`relative rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      isActiveCategory ? "text-espresso" : "text-stone hover:text-espresso"
                    }`}
                  >
                    {isActiveCategory && (
                      <motion.div
                        layoutId="activeCategoryTab"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-xl bg-champagne/15 border border-champagne/60"
                      />
                    )}
                    <div className="relative z-10 flex items-center justify-between gap-1.5">
                      <span className="font-mono text-xs font-semibold text-bronze">
                        {cat.index}
                      </span>
                      <span className="text-xs sm:text-[13px] lg:text-sm font-semibold tracking-wide truncate">
                        {cat.label}
                      </span>
                    </div>

                    {/* Thin Auto-Advance Progress Line */}
                    <div className="relative z-10 mt-2 h-[2px] w-full rounded-full bg-[#E8DFD1] overflow-hidden">
                      {isActiveCategory && (
                        <div
                          className="h-full bg-gradient-to-r from-[#B88B4A] to-[#EAD2AC] transition-[width] duration-75 ease-linear"
                          style={{ width: `${progress}%` }}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
