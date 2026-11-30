import { useEffect } from "react";
import { mediaUrl } from "@/lib/media";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, BookOpen, X } from "lucide-react";
import type { JournalPost } from "@/data/content";

interface ArticleModalProps {
  post: JournalPost | null;
  onClose: () => void;
  onBookNow: () => void;
}

export function ArticleModal({ post, onClose, onBookNow }: ArticleModalProps) {
  useEffect(() => {
    if (!post) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [post, onClose]);

  return (
    <AnimatePresence>
      {post && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={post.title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1B1713]/25 backdrop-blur-md"
          />

          <motion.article
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[26px] bg-[#FCFBF8] border border-[#E5DDD0] shadow-[0_32px_90px_-18px_rgba(38,28,15,0.28)]"
          >
            <div className="relative h-56 sm:h-64 overflow-hidden">
              <img
                src={mediaUrl(post.img)}
                alt={post.title}
                className="h-full w-full object-cover object-[50%_28%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B1713]/75 via-[#1B1713]/20 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close guide"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 border border-[#E5DDD0] text-espresso hover:border-champagne transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-5 left-6 right-6">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#EAD2AC]">
                  <BookOpen className="w-3.5 h-3.5" />
                  {post.tag} · {post.readTime}
                </span>
                <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-medium text-white leading-tight">
                  {post.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-base leading-relaxed text-espresso font-medium border-l-2 border-champagne pl-4">
                {post.excerpt}
              </p>

              <div className="space-y-5">
                {post.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h4 className="font-serif text-xl font-semibold text-espresso">
                      {sec.heading}
                    </h4>
                    <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-umber">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-linen/80 border border-[#E5DDD0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-serif text-xl font-medium text-espresso">
                    Planning your session or wedding?
                  </p>
                  <p className="text-[13px] sm:text-sm text-stone mt-0.5">
                    Chat directly with Steve &amp; Teresa at our Mount Florida studio.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookNow();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#DFC191] via-[#ECD4AD] to-[#CDA467] border border-[#B88B4A]/40 px-5 py-2.5 text-[13px] sm:text-sm font-semibold uppercase tracking-[0.12em] text-espresso shadow-sm hover:brightness-105 transition-all shrink-0 cursor-pointer"
                >
                  <span>Check Your Date</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      )}
    </AnimatePresence>
  );
}
