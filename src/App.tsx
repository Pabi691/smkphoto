import React, { useEffect } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { motion, AnimatePresence, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";
import { Check } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { AvailabilityModal } from "@/components/modals/AvailabilityModal";
import { LightboxModal } from "@/components/modals/LightboxModal";
import { ServiceModal } from "@/components/modals/ServiceModal";
import { ArticleModal } from "@/components/modals/ArticleModal";
import { ClientStoreModal } from "@/components/modals/ClientStoreModal";
import { useSite } from "@/context/SiteContext";
import { HomePage } from "@/pages/HomePage";
import { AboutPage } from "@/pages/AboutPage";
import { ServicePage } from "@/pages/ServicePage";
import { GalleryPage } from "@/pages/GalleryPage";
import { PricesPage } from "@/pages/PricesPage";
import { TestimonialsPage } from "@/pages/TestimonialsPage";
import { BlogPage } from "@/pages/BlogPage";
import { ContactPage } from "@/pages/ContactPage";
import { ThankYouPage } from "@/pages/ThankYouPage";
import { LegalPage } from "@/pages/LegalPage";
import { SlugResolverPage } from "@/pages/SlugResolverPage";

export default function App() {
  const { pathname } = useLocation();
  const {
    openBooking,
    openStoreModal,
    showToast,
    bookingOpen,
    setBookingOpen,
    bookingDefaultType,
    lightboxOpen,
    setLightboxOpen,
    lightboxSlides,
    lightboxIndex,
    setLightboxIndex,
    selectedService,
    setSelectedService,
    selectedPost,
    setSelectedPost,
    storeOpen,
    setStoreOpen,
    toastMessage,
  } = useSite();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  // Aceternity UI Cursor-Following Warm Champagne Spotlight (100% Light Theme)
  const pointerX = useMotionValue(600);
  const pointerY = useMotionValue(320);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(640px circle at ${smoothX}px ${smoothY}px, rgba(200, 158, 98, 0.12), transparent 68%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    pointerX.set(e.clientX);
    pointerY.set(e.clientY);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full bg-alabaster text-espresso font-sans overflow-x-hidden"
    >
      {/* Ambient Sunlit Corner Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-champagne/15 blur-[120px] z-0"
      />

      {/* Aceternity Cursor-Following Warm Champagne Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none fixed inset-0 z-0"
      />

      {/* Subtle Architectural Hairline Grid Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #1B1713 1px, transparent 1px), linear-gradient(to bottom, #1B1713 1px, transparent 1px)",
          backgroundSize: "88px 88px",
          maskImage: "radial-gradient(ellipse 75% 70% at 50% 25%, black 10%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 70% at 50% 25%, black 10%, transparent 80%)",
        }}
      />

      {/* Ultra-subtle Fine-Art Archival Paper Grain */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-30 opacity-[0.025] mix-blend-multiply"
      />

      <Navbar onBookClick={() => openBooking("Wedding")} onOpenStore={openStoreModal} />

      <main className="relative z-10 min-h-[75vh]">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/wedding-photography" element={<ServicePage slug="wedding-photography" />} />
          <Route path="/family-photography" element={<ServicePage slug="family-photography" />} />
          <Route path="/baby-photography" element={<ServicePage slug="baby-photography" />} />
          <Route path="/school-nurseries" element={<ServicePage slug="school-nurseries" />} />
          <Route path="/photobooth-postbox" element={<ServicePage slug="photobooth-postbox" />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/prices" element={<PricesPage />} />
          <Route path="/testimonial" element={<TestimonialsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/thank-you" element={<ThankYouPage />} />
          <Route path="/privacy-policy" element={<LegalPage slug="privacy-policy" />} />
          <Route path="/terms-and-conditions" element={<LegalPage slug="terms-and-conditions" />} />
          <Route path="/cookie-policy" element={<LegalPage slug="cookie-policy" />} />
          <Route path="/:slug" element={<SlugResolverPage />} />
          <Route path="/*" element={<SlugResolverPage />} />
        </Routes>
      </main>

      <Footer onOpenStore={openStoreModal} />

      <AvailabilityModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultSession={bookingDefaultType}
      />

      <LightboxModal
        isOpen={lightboxOpen}
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        onSelectIndex={setLightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onBookShoot={(catLabel) => openBooking(catLabel)}
      />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(type) => openBooking(type)}
      />

      <ArticleModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
        onBookNow={() => openBooking("Wedding")}
      />

      <ClientStoreModal
        isOpen={storeOpen}
        onClose={() => setStoreOpen(false)}
        onToast={showToast}
      />

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-2.5 rounded-full bg-white/95 backdrop-blur-xl border border-champagne/60 px-4 py-2.5 text-sm font-medium text-espresso shadow-[0_18px_40px_rgba(38,28,15,0.18)] max-w-[92vw]"
          >
            <Check className="w-3.5 h-3.5 text-bronze shrink-0" />
            <span className="truncate">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
