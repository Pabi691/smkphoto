import { useEffect, useState, useMemo } from "react";
import { mediaUrl } from "@/lib/media";
import { motion } from "framer-motion";
import { Maximize2, MapPin } from "lucide-react";
import { SeoHead } from "@/components/seo/SeoHead";
import { PageHeroHeader } from "@/components/sections/PageHeroHeader";
import { api, type GalleryRecord } from "@/lib/api";
import { GALLERY, type GalleryItem } from "@/data/content";
import { useSite } from "@/context/SiteContext";

const FILTERS = ["All", "Weddings", "Family", "Newborn", "Schools", "Photobooth & Postbox"];

export function GalleryPage() {
  const { pagesBySlug, openBooking, openGalleryLightbox } = useSite();
  const [items, setItems] = useState<GalleryItem[]>(GALLERY);
  const [filter, setFilter] = useState("All");
  const page = pagesBySlug["gallery"];

  useEffect(() => {
    api
      .getGallery("All")
      .then((res) => {
        if (res.items && res.items.length > 0) {
          setItems(
            res.items.map((r: GalleryRecord) => ({
              img: mediaUrl(r.image_url),
              title: r.title,
              tag: (r.category as GalleryItem["tag"]) || "Weddings",
              location: r.location || "Glasgow, Scotland",
              exif: r.exif || "50mm · f/2.0 · ISO 200",
              snippet: r.caption || r.alt_text || r.title,
              objectPosition: r.object_position || "50% 25%",
              span: (r.span_type as GalleryItem["span"]) || "",
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    if (filter === "All") return items;
    return items.filter((g) => g.tag.toLowerCase().includes(filter.toLowerCase().split(" ")[0]));
  }, [items, filter]);

  return (
    <>
      <SeoHead
        title={page?.seo_title || "Portfolio Gallery | SMK Photographics Glasgow"}
        description={
          page?.meta_description ||
          "Explore real wedding, family, newborn, school and photobooth photography from across Glasgow and Scotland."
        }
        canonical={page?.canonical_url || "https://www.smkphoto.co.uk/gallery"}
        ogImage={page?.og_image || "/img/loch-lomond.jpg"}
      />

      <PageHeroHeader
        kicker="Portfolio Archive"
        title={
          <>
            Moments, <span className="italic text-bronze">framed</span> forever
          </>
        }
        description="Browse real weddings at Boturich Castle, Boclair House and Glasgow University alongside studio family, newborn, nursery and photobooth highlights."
        image="/img/loch-lomond.jpg"
        breadcrumbLabel="Gallery"
        onCtaClick={() => openBooking("Wedding")}
      />

      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 pb-24">
        <div className="mb-10 flex justify-center">
          <div className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl bg-white/90 border border-[#E5DDD0] p-1.5 shadow-sm">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-xl px-4 py-2 text-[13px] sm:text-sm font-medium transition-colors cursor-pointer ${
                    active ? "text-espresso font-semibold" : "text-stone hover:text-espresso"
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="galleryPageFilter"
                      transition={{ type: "spring", stiffness: 340, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-champagne/20 border border-champagne/60"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((g, i) => (
            <figure
              key={`${g.img}-${i}`}
              onClick={() => openGalleryLightbox(filtered, i)}
              className="group relative cursor-pointer overflow-hidden rounded-[20px] border border-[#E5DDD0] bg-white p-1.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-champagne hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[14px]">
                <img
                  src={g.img}
                  alt={g.title}
                  loading="lazy"
                  style={{ objectPosition: g.objectPosition || "50% 25%" }}
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B1713]/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-espresso opacity-0 scale-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
                <figcaption className="absolute bottom-3 left-3.5 right-3.5 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#EAD2AC]">
                    {g.tag}
                  </span>
                  <div className="font-serif text-lg text-white leading-tight">{g.title}</div>
                  <div className="mt-0.5 inline-flex items-center gap-1 text-xs text-white/85">
                    <MapPin className="w-3.5 h-3.5 text-[#EAD2AC]" />
                    {g.location}
                  </div>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
