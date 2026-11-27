import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { api, type PageRecord, type SeoSettings } from "@/lib/api";
import { HERO_SHOOTS, type GalleryItem, type JournalPost, type ServiceItem } from "@/data/content";
import type { LightboxSlide } from "@/components/modals/LightboxModal";

interface SiteContextValue {
  settings: SeoSettings | null;
  pagesBySlug: Record<string, PageRecord>;
  openBooking: (defaultType?: string) => void;
  openHeroLightbox: (index?: number) => void;
  openGalleryLightbox: (items: GalleryItem[], index: number) => void;
  openServiceModal: (svc: ServiceItem) => void;
  openArticleModal: (post: JournalPost) => void;
  openStoreModal: () => void;
  showToast: (msg: string) => void;
  // State exposed to App shell modals
  bookingOpen: boolean;
  setBookingOpen: (v: boolean) => void;
  bookingDefaultType: string;
  lightboxOpen: boolean;
  setLightboxOpen: (v: boolean) => void;
  lightboxSlides: LightboxSlide[];
  lightboxIndex: number;
  setLightboxIndex: (idx: number) => void;
  selectedService: ServiceItem | null;
  setSelectedService: (s: ServiceItem | null) => void;
  selectedPost: JournalPost | null;
  setSelectedPost: (p: JournalPost | null) => void;
  storeOpen: boolean;
  setStoreOpen: (v: boolean) => void;
  toastMessage: string | null;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SeoSettings | null>(null);
  const [pagesBySlug, setPagesBySlug] = useState<Record<string, PageRecord>>({});

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingDefaultType, setBookingDefaultType] = useState("Wedding");

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>(
    HERO_SHOOTS.map((s) => ({
      id: s.id,
      image: s.image,
      thumb: s.thumb,
      title: s.title,
      categoryLabel: s.categoryLabel,
      location: s.location,
      exif: s.exif,
      snippet: s.snippet,
      objectPosition: s.objectPosition,
    }))
  );
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedPost, setSelectedPost] = useState<JournalPost | null>(null);
  const [storeOpen, setStoreOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    api
      .bootstrap()
      .then((res) => {
        if (res.settings) setSettings(res.settings);
        if (Array.isArray(res.pages)) {
          const map: Record<string, PageRecord> = {};
          res.pages.forEach((p) => {
            map[p.slug] = p;
          });
          setPagesBySlug(map);
        }
      })
      .catch(() => {
        // Fallback smoothly if API unreachable
      });
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const openBooking = useCallback((type = "Wedding") => {
    const normalized =
      type.includes("Wedding")
        ? "Wedding"
        : type.includes("Family")
        ? "Family"
        : type.includes("Newborn") || type.includes("Baby")
        ? "Newborn"
        : type.includes("School")
        ? "Schools"
        : type.includes("Photobooth") || type.includes("Events")
        ? "Photobooth"
        : "Wedding";
    setBookingDefaultType(normalized);
    setLightboxOpen(false);
    setBookingOpen(true);
  }, []);

  const openHeroLightbox = useCallback((index = 0) => {
    setLightboxSlides(
      HERO_SHOOTS.map((s) => ({
        id: s.id,
        image: s.image,
        thumb: s.thumb,
        title: s.title,
        categoryLabel: s.categoryLabel,
        location: s.location,
        exif: s.exif,
        snippet: s.snippet,
        objectPosition: s.objectPosition,
      }))
    );
    setLightboxIndex(index);
    setLightboxOpen(true);
  }, []);

  const openGalleryLightbox = useCallback((items: GalleryItem[], index: number) => {
    setLightboxSlides(
      items.map((g, idx) => ({
        id: `${g.img}-${idx}`,
        image: g.img,
        thumb: g.img,
        title: g.title,
        categoryLabel: g.tag,
        location: g.location,
        exif: g.exif,
        snippet: g.snippet,
        objectPosition: g.objectPosition,
      }))
    );
    setLightboxIndex(index);
    setLightboxOpen(true);
  }, []);

  return (
    <SiteContext.Provider
      value={{
        settings,
        pagesBySlug,
        openBooking,
        openHeroLightbox,
        openGalleryLightbox,
        openServiceModal: setSelectedService,
        openArticleModal: setSelectedPost,
        openStoreModal: () => setStoreOpen(true),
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
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside SiteProvider");
  return ctx;
}
