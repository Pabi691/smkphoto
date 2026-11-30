import { useEffect, useState } from "react";
import { mediaUrl } from "@/lib/media";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Calendar, ChevronRight } from "lucide-react";
import { SeoHead } from "@/components/seo/SeoHead";
import { SpotlightCard } from "@/components/magic/SpotlightCard";
import { api, type PostRecord } from "@/lib/api";
import { useSite } from "@/context/SiteContext";

export function SlugResolverPage() {
  const { "*": splat, slug } = useParams();
  const navigate = useNavigate();
  const { openBooking } = useSite();

  const fullPath = splat ? `${slug}/${splat}` : slug || "";
  const [state, setState] = useState<
    | { status: "loading" }
    | { status: "post"; post: PostRecord; related: PostRecord[] }
    | { status: "not_found" }
  >({ status: "loading" });

  useEffect(() => {
    if (!fullPath) {
      navigate("/", { replace: true });
      return;
    }
    setState({ status: "loading" });
    api
      .resolveSlug(fullPath)
      .then((res) => {
        if (res.type === "redirect") {
          navigate(res.target, { replace: true });
        } else if (res.type === "page") {
          if (res.page.slug === "home") navigate("/", { replace: true });
          else navigate(`/${res.page.slug}`, { replace: true });
        } else if (res.type === "post") {
          setState({ status: "post", post: res.post, related: res.related || [] });
        } else {
          setState({ status: "not_found" });
        }
      })
      .catch(() => setState({ status: "not_found" }));
  }, [fullPath, navigate]);

  if (state.status === "loading") {
    return (
      <div className="mx-auto max-w-4xl px-5 pt-36 pb-28">
        <div className="h-10 w-48 rounded-full bg-linen animate-pulse mb-6" />
        <div className="h-14 w-3/4 rounded-2xl bg-linen animate-pulse mb-6" />
        <div className="h-80 rounded-3xl bg-linen animate-pulse" />
      </div>
    );
  }

  if (state.status === "not_found") {
    return (
      <>
        <SeoHead title="Page Not Found | SMK Photographics" noindex />
        <section className="mx-auto max-w-2xl px-5 pt-36 pb-28 text-center">
          <span className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.18em] text-bronze">404</span>
          <h1 className="mt-3 font-serif text-5xl text-espresso">Page Not Found</h1>
          <p className="mt-4 text-umber">
            We couldn&apos;t locate that exact link. Explore our Glasgow photography services or browse our 123 journal guides.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              to="/"
              className="rounded-full bg-gradient-to-r from-[#DFC191] via-[#ECD4AD] to-[#CDA467] px-6 py-3 text-[13px] sm:text-sm font-semibold uppercase tracking-wider text-espresso"
            >
              Return Home
            </Link>
            <Link
              to="/blog"
              className="rounded-full bg-white border border-[#DED4C4] px-6 py-3 text-[13px] sm:text-sm font-semibold uppercase tracking-wider text-espresso"
            >
              Browse Journal
            </Link>
          </div>
        </section>
      </>
    );
  }

  const { post, related } = state;

  return (
    <>
      <SeoHead
        title={post.seo_title || `${post.title} | SMK Photographics`}
        description={post.meta_description || post.excerpt}
        canonical={post.canonical_url || `https://www.smkphoto.co.uk/${post.slug}`}
        noindex={Boolean(post.meta_robots_noindex)}
        nofollow={Boolean(post.meta_robots_nofollow)}
        ogTitle={post.og_title}
        ogDescription={post.og_description}
        ogImage={post.og_image || post.featured_image}
        twitterTitle={post.twitter_title}
        twitterDescription={post.twitter_description}
        schemaJson={post.schema_json}
        enableSchema={post.enable_schema !== 0}
      />

      <article className="mx-auto max-w-4xl px-5 sm:px-8 pt-28 sm:pt-34 pb-24">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E5DDD0] px-3.5 py-1 text-xs font-mono text-stone shadow-sm"
        >
          <Link to="/" className="hover:text-bronze">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-bronze" />
          <Link to="/blog" className="hover:text-bronze">
            Journal
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-bronze" />
          <span className="text-espresso truncate max-w-[200px] sm:max-w-xs">{post.category}</span>
        </nav>

        <div className="flex flex-wrap items-center gap-3 font-mono text-xs sm:text-[13px] uppercase tracking-[0.14em] text-bronze">
          <span>{post.category}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" />
            {post.reading_time} min read
          </span>
          <span>·</span>
          <span>{post.published_at?.slice(0, 10)}</span>
        </div>

        <h1 className="mt-4 font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] font-medium leading-[1.08] text-espresso">
          {post.title}
        </h1>

        {post.featured_image && (
          <div className="mt-8 overflow-hidden rounded-[24px] border border-[#E5DDD0] bg-white p-2 shadow-[0_24px_60px_-20px_rgba(38,28,15,0.16)]">
            <img
              src={mediaUrl(post.featured_image)}
              alt={post.title}
              className="max-h-[460px] w-full rounded-[16px] object-cover object-[50%_28%]"
            />
          </div>
        )}

        <div
          className="mt-10 rounded-3xl bg-white border border-[#E5DDD0] p-7 sm:p-11 shadow-sm prose prose-lg prose-stone max-w-none prose-headings:font-serif prose-headings:text-espresso prose-p:text-umber prose-p:leading-relaxed prose-a:text-bronze prose-strong:text-espresso prose-li:text-umber prose-img:rounded-2xl"
          dangerouslySetInnerHTML={{ __html: post.content_html || `<p>${post.excerpt}</p>` }}
        />

        {/* CTA Banner */}
        <div className="mt-10 rounded-3xl bg-linen border border-[#E2D8C8] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.16em] text-bronze font-semibold">
              SMK Photographics · Glasgow
            </span>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-espresso">
              Ready to plan your session?
            </h2>
            <p className="mt-1 text-sm text-umber">
              Speak directly with Steve &amp; Teresa McKenna about your date and venue.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openBooking(post.category)}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#DFC191] via-[#ECD4AD] to-[#CDA467] border border-[#B88B4A]/45 px-6 py-3.5 text-[13px] sm:text-sm font-semibold uppercase tracking-[0.12em] text-espresso shadow-sm hover:brightness-105 shrink-0 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Check Your Date</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Related Guides */}
        {related.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif text-3xl font-medium text-espresso">Related Guides</h3>
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-semibold text-bronze hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                All Journal Articles
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {related.map((r) => (
                <SpotlightCard key={r.id} className="p-4">
                  <Link to={`/${r.slug}`} className="block group">
                    <div className="aspect-[3/2] overflow-hidden rounded-xl mb-3">
                      <img
                        src={mediaUrl(r.featured_image) || "/img/hero.webp"}
                        alt={r.title}
                        className="size-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <span className="font-mono text-xs uppercase tracking-wider text-bronze">
                      {r.category}
                    </span>
                    <h4 className="mt-1 font-serif text-lg font-medium text-espresso group-hover:text-bronze line-clamp-2">
                      {r.title}
                    </h4>
                  </Link>
                </SpotlightCard>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
}
