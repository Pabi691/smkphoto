import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { mediaUrl } from "@/lib/media";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { BlurFade } from "@/components/magic/BlurFade";
import { SpotlightCard } from "@/components/magic/SpotlightCard";
import { api, type PostRecord } from "@/lib/api";
import { POSTS, type JournalPost } from "@/data/content";

interface JournalProps {
  onSelectPost?: (post: JournalPost) => void;
}

export function Journal({ onSelectPost }: JournalProps) {
  const [livePosts, setLivePosts] = useState<PostRecord[] | null>(null);

  useEffect(() => {
    api
      .getPosts({ limit: 6, page: 1 })
      .then((res) => {
        if (res.items && res.items.length > 0) {
          setLivePosts(res.items);
        }
      })
      .catch(() => {
        // Fallback to static posts
      });
  }, []);

  return (
    <section
      id="journal"
      className="mx-auto max-w-[1380px] scroll-mt-24 px-5 sm:px-8 py-20 md:py-28"
    >
      <SectionHeading
        kicker="The journal & venue guides"
        title={
          <>
            Notes from <span className="italic text-bronze">behind</span> the lens
          </>
        }
        sub="Glasgow venue spotlights, newborn preparation checklists, and photography guides from over 30 years across Scotland."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {livePosts
          ? livePosts.map((p, i) => (
              <BlurFade key={p.id} delay={0.06 * (i % 3)} className="h-full">
                <SpotlightCard className="h-full flex flex-col">
                  <Link
                    to={`/${p.slug}`}
                    className="group flex h-full flex-col text-left p-4"
                  >
                    <div className="relative mb-5 aspect-[3/2] w-full overflow-hidden rounded-xl">
                      <img
                        src={mediaUrl(p.featured_image) || "/img/boclair-house.jpg"}
                        alt={p.title}
                        loading="lazy"
                        className="size-full object-cover object-[50%_28%] transition-transform [transition-duration:1200ms] ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1B1713]/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-md border border-[#E5DDD0] px-2.5 py-1 font-mono text-xs text-espresso shadow-sm">
                        <BookOpen className="w-3.5 h-3.5 text-bronze" />
                        {p.reading_time} min read
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col px-1.5 pb-1.5">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-bronze">
                        {p.category}
                      </span>
                      <h3 className="mt-2.5 font-serif text-[clamp(1.3rem,1.75vw,1.55rem)] font-medium leading-snug text-espresso transition-colors duration-300 group-hover:text-bronze">
                        {p.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-umber leading-relaxed line-clamp-2 flex-1">
                        {p.excerpt}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-bronze">
                        Read article
                        <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </span>
                    </div>
                  </Link>
                </SpotlightCard>
              </BlurFade>
            ))
          : POSTS.map((p, i) => (
              <BlurFade key={p.id} delay={0.07 * (i % 3)} className="h-full">
                <SpotlightCard className="h-full flex flex-col">
                  <button
                    type="button"
                    onClick={() => onSelectPost?.(p)}
                    className="group flex h-full flex-col text-left p-4 cursor-pointer"
                  >
                    <div className="relative mb-5 aspect-[3/2] w-full overflow-hidden rounded-xl">
                      <img
                        src={mediaUrl(p.img)}
                        alt={p.title}
                        loading="lazy"
                        className="size-full object-cover object-[50%_28%] transition-transform [transition-duration:1200ms] ease-out group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-md border border-[#E5DDD0] px-2.5 py-1 font-mono text-xs text-espresso shadow-sm">
                        <BookOpen className="w-3.5 h-3.5 text-bronze" />
                        {p.readTime}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col px-1.5 pb-1.5">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-bronze">
                        {p.tag}
                      </span>
                      <h3 className="mt-2.5 font-serif text-[clamp(1.3rem,1.75vw,1.55rem)] font-medium leading-snug text-espresso transition-colors duration-300 group-hover:text-bronze">
                        {p.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-umber leading-relaxed line-clamp-2 flex-1">
                        {p.excerpt}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-bronze">
                        Read the guide
                        <ArrowUpRight className="size-3.5" />
                      </span>
                    </div>
                  </button>
                </SpotlightCard>
              </BlurFade>
            ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 rounded-full bg-white border border-[#DED4C4] px-7 py-3 text-[13px] sm:text-sm font-semibold uppercase tracking-[0.12em] text-espresso shadow-sm hover:border-champagne hover:text-bronze transition-all"
        >
          <span>Browse All 123 Journal Articles</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
