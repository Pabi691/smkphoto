import { Marquee } from "@/components/magic/Marquee";

const WORDS = [
  "Weddings",
  "Families",
  "Newborns",
  "Schools & Nurseries",
  "Photobooth & Selfie Postbox",
  "Glasgow & Loch Lomond",
];

export function MarqueeStrip() {
  return (
    <div className="border-y border-[#E5DDD0] bg-linen/75 py-5">
      <Marquee className="[--duration:34s] [--gap:3.5rem]" pauseOnHover>
        {WORDS.map((w) => (
          <div key={w} className="flex items-center gap-14">
            <span className="font-serif text-[clamp(1.35rem,2.4vw,2rem)] italic text-umber">
              {w}
            </span>
            <span className="text-sm text-bronze">✦</span>
          </div>
        ))}
      </Marquee>
    </div>
  );
}
