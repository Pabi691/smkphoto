import { useEffect, useState } from "react";
import { mediaUrl } from "@/lib/media";
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { SeoHead } from "@/components/seo/SeoHead";
import { PageHeroHeader } from "@/components/sections/PageHeroHeader";
import { SpotlightCard } from "@/components/magic/SpotlightCard";
import { api, type PostRecord } from "@/lib/api";
import { useSite } from "@/context/SiteContext";

export function BlogPage() {
  const { pagesBySlug, openBooking } = useSite();
  const [posts, setPosts] = useState<PostRecord[]>([]);
  const [categories, setCategories] = useState<{ category: string; cnt: number }[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const blogMeta = pagesBySlug["blog"];

  useEffect(() => {
    setLoading(true);
    api
      .getPosts({ q: query, category, page, limit: 12 })
      .then((res) => {
        setPosts(res.items);
        setTotal(res.total);
        setTotalPages(res.totalPages);
        if (res.categories) setCategories(res.categories);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [query, category, page]);

  return (
    <>
      <SeoHead
        title={blogMeta?.seo_title || "Wedding & Photography Journal | SMK Photographics Glasgow"}
        description={
          blogMeta?.meta_description ||
          "Explore 120+ Glasgow wedding venue guides, newborn prep checklists, family portrait tips and photobooth ideas from SMK Photographics."
        }
        canonical={blogMeta?.canonical_url || "https://www.smkphoto.co.uk/blog"}
        ogImage={blogMeta?.og_image || "/img/glasgow-uni.jpg"}
      />

      <PageHeroHeader
        kicker={`The Journal · ${total || 123} Articles`}
        title={
          <>
            Notes from <span className="italic text-bronze">behind</span> the lens
          </>
        }
        description="Every venue guide, wedding planning tip, newborn preparation checklist and photobooth spotlight from our archive — preserved at their exact URLs."
        image="/img/glasgow-uni.jpg"
        breadcrumbLabel="Journal / Blog"
        onCtaClick={() => openBooking("Wedding")}
      />

      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 pb-24">
        {/* Search & Category Bar */}
        <div className="mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-2xl bg-white border border-[#E5DDD0] p-4 shadow-sm">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-bronze absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search venues, newborn guides, prices..."
              className="w-full rounded-xl bg-alabaster border border-[#DFD5C5] pl-10 pr-4 py-2.5 text-sm text-espresso placeholder:text-stone/60 focus:border-bronze focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setPage(1);
              }}
              className={`rounded-xl px-3.5 py-2 text-[13px] sm:text-sm font-medium border transition-all cursor-pointer ${
                category === "All"
                  ? "bg-champagne/20 border-champagne text-espresso font-semibold"
                  : "bg-alabaster border-transparent text-umber hover:border-[#E5DDD0]"
              }`}
            >
              All ({total || 123})
            </button>
            {categories.map((c) => (
              <button
                key={c.category}
                type="button"
                onClick={() => {
                  setCategory(c.category);
                  setPage(1);
                }}
                className={`rounded-xl px-3.5 py-2 text-[13px] sm:text-sm font-medium border transition-all cursor-pointer ${
                  category === c.category
                    ? "bg-champagne/20 border-champagne text-espresso font-semibold"
                    : "bg-alabaster border-transparent text-umber hover:border-[#E5DDD0]"
                }`}
              >
                {c.category} ({c.cnt})
              </button>
            ))}
          </div>
        </div>

        {/* Posts Grid */}
        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-80 rounded-2xl bg-linen/70 border border-[#E5DDD0] animate-pulse"
              />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="rounded-3xl bg-white border border-[#E5DDD0] p-12 text-center">
            <p className="font-serif text-2xl text-espresso">No matching articles found.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
                setPage(1);
              }}
              className="mt-4 rounded-full bg-linen border border-[#DED4C4] px-5 py-2 text-[13px] sm:text-sm font-semibold text-espresso cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <SpotlightCard key={p.id} className="h-full flex flex-col">
                <Link to={`/${p.slug}`} className="group flex h-full flex-col text-left p-4">
                  <div className="relative mb-5 aspect-[3/2] w-full overflow-hidden rounded-xl">
                    <img
                      src={mediaUrl(p.featured_image) || "/img/boclair-house.jpg"}
                      alt={p.title}
                      loading="lazy"
                      className="size-full object-cover object-[50%_28%] transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-md border border-[#E5DDD0] px-2.5 py-1 font-mono text-xs text-espresso shadow-sm">
                      <BookOpen className="w-3.5 h-3.5 text-bronze" />
                      {p.reading_time} min
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-1.5 pb-1.5">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-bronze">
                      {p.category}
                    </span>
                    <h2 className="mt-2 font-serif text-[1.4rem] font-medium leading-snug text-espresso group-hover:text-bronze transition-colors">
                      {p.title}
                    </h2>
                    <p className="mt-2 text-sm text-umber leading-relaxed line-clamp-2 flex-1">
                      {p.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-bronze">
                      Read article
                      <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </div>
                </Link>
              </SpotlightCard>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-3">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => {
                setPage((p) => p - 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#DED4C4] text-espresso disabled:opacity-40 hover:border-champagne cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-[13px] sm:text-sm text-umber px-3">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => {
                setPage((p) => p + 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#DED4C4] text-espresso disabled:opacity-40 hover:border-champagne cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>
    </>
  );
}
