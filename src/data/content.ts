export interface ShootItem {
  id: string;
  categoryId: "wedding" | "family" | "newborn" | "events";
  categoryLabel: string;
  title: string;
  subtitle: string;
  snippet: string;
  location: string;
  exif: string;
  ambientGlow: string;
  objectPosition: string;
  image: string;
  thumb: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface ServiceItem {
  n: string;
  id: string;
  categoryId: "wedding" | "family" | "newborn" | "events";
  title: string;
  img: string;
  blurb: string;
  longDesc: string;
  included: string[];
  faqs: FAQItem[];
  featured?: boolean;
}

export interface GalleryItem {
  img: string;
  title: string;
  tag: "Weddings" | "Family" | "Newborn" | "Schools" | "Photobooth & Postbox";
  location: string;
  exif: string;
  snippet: string;
  objectPosition?: string;
  span?: "tall" | "wide" | "";
}

export interface VenueHighlight {
  id: string;
  name: string;
  area: string;
  img: string;
  summary: string;
  highlights: string[];
}

export interface JournalPost {
  id: string;
  img: string;
  tag: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
}

export const BRAND = {
  name: "SMK Photographics",
  founders: "Steve & Teresa McKenna",
  tagline: "Best Photographer in Glasgow",
  location: "Glasgow · Scotland",
  phone: "07866 649309",
  phoneHref: "tel:+447866649309",
  landline: "0141 634 3741",
  landlineHref: "tel:+441416343741",
  whatsappHref: "https://wa.me/447866649309",
  email: "info@smkphoto.co.uk",
  address: "5 Bolton Dr, Mount Florida, Glasgow, UK",
  shortAddress: "5 Bolton Dr, Mount Florida, Glasgow",
  mapHref: "https://maps.google.com/?q=5+Bolton+Dr,+Mount+Florida,+Glasgow",
  facebook: "https://www.facebook.com/smkphotographicsglasgow",
  instagram: "https://www.instagram.com/smk_photographics/",
  youtube: "https://www.youtube.com/@SMKPHOTOGRAPHICS",
  pinterest: "https://www.pinterest.co.uk/smkphotographicsweddingphotogr",
  years: 30,
};

export const NAV = [
  { label: "Home", href: "#home" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Prices", href: "#prices" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#contact" },
];

export const HERO_CATEGORIES = [
  { id: "wedding" as const, index: "01", label: "Wedding" },
  { id: "family" as const, index: "02", label: "Family" },
  { id: "newborn" as const, index: "03", label: "Newborn" },
  { id: "events" as const, index: "04", label: "Events & Schools" },
];

/**
 * Previous SMK Photographics imagery from the legacy portfolio & WordPress backup.
 */
export const HERO_SHOOTS: ShootItem[] = [
  {
    id: "glasgow-garden-wedding",
    categoryId: "wedding",
    categoryLabel: "Wedding",
    title: "Scottish Garden Vows",
    subtitle: "Tartan & Timeless Romance",
    snippet:
      "Unscripted laughter and classic Scottish wedding elegance captured naturally along leafy Glasgow garden paths.",
    location: "Glasgow, Scotland",
    exif: "85mm · f/1.8 · 1/1000s · ISO 200",
    ambientGlow: "rgba(200, 158, 98, 0.20)",
    objectPosition: "50% 22%",
    image: "/img/hero.webp",
    thumb: "/img/hero.webp",
  },
  {
    id: "loch-lomond-castle",
    categoryId: "wedding",
    categoryLabel: "Wedding",
    title: "Boturich Castle",
    subtitle: "Loch Lomond Romance",
    snippet:
      "Dramatic black-and-white fine-art portraiture framed by historic Scottish stonework above Loch Lomond.",
    location: "Loch Lomond, Scotland",
    exif: "35mm · f/2.0 · 1/1250s · ISO 160",
    ambientGlow: "rgba(182, 152, 112, 0.18)",
    objectPosition: "50% 28%",
    image: "/img/loch-lomond.jpg",
    thumb: "/img/loch-lomond.jpg",
  },
  {
    id: "mount-florida-family",
    categoryId: "family",
    categoryLabel: "Family",
    title: "Studio Family Bonds",
    subtitle: "All Ages Together",
    snippet:
      "Warm, relaxed studio sessions celebrating newborns, siblings and proud parents in timeless portraits.",
    location: "Mount Florida Studio, Glasgow",
    exif: "50mm · f/2.8 · 1/250s · ISO 160",
    ambientGlow: "rgba(212, 168, 120, 0.20)",
    objectPosition: "50% 24%",
    image: "/img/family-1.webp",
    thumb: "/img/family-1.webp",
  },
  {
    id: "heirloom-family-bw",
    categoryId: "family",
    categoryLabel: "Family",
    title: "Monochrome Heritage",
    subtitle: "Generational Portraits",
    snippet:
      "Classic black-and-white family portraits crafted to take pride of place on your walls for decades.",
    location: "Glasgow & South Lanarkshire",
    exif: "50mm · f/4.0 · 1/200s · ISO 100",
    ambientGlow: "rgba(168, 150, 130, 0.18)",
    objectPosition: "50% 20%",
    image: "/img/family-2.webp",
    thumb: "/img/family-2.webp",
  },
  {
    id: "sisterly-newborn",
    categoryId: "newborn",
    categoryLabel: "Newborn",
    title: "First Gentle Kiss",
    subtitle: "Calm Baby-Led Studio",
    snippet:
      "Tender sibling cuddles and peaceful newborn curls captured at your baby's own unhurried pace.",
    location: "Mount Florida Studio, Glasgow",
    exif: "50mm · f/2.2 · 1/320s · ISO 250",
    ambientGlow: "rgba(216, 184, 156, 0.22)",
    objectPosition: "50% 35%",
    image: "/img/baby-1.webp",
    thumb: "/img/baby-1.webp",
  },
  {
    id: "sleepy-newborn-smile",
    categoryId: "newborn",
    categoryLabel: "Newborn",
    title: "Fleeting Early Days",
    subtitle: "Pure Studio Portrait",
    snippet:
      "Delicate expressions, bright eyes and cosy studio wraps preserving those magical first weeks forever.",
    location: "Glasgow Baby Studio",
    exif: "85mm · f/2.0 · 1/400s · ISO 200",
    ambientGlow: "rgba(196, 178, 158, 0.20)",
    objectPosition: "50% 25%",
    image: "/img/baby-2.webp",
    thumb: "/img/baby-2.webp",
  },
  {
    id: "selfie-postbox-events",
    categoryId: "events",
    categoryLabel: "Events & Schools",
    title: "Selfie Postbox & Booth",
    subtitle: "Reception Laughter",
    snippet:
      "Stylish automated selfie postbox and unlimited-print photobooths bringing unforgettable fun to receptions.",
    location: "Glasgow & Ayrshire Venues",
    exif: "28mm · f/4.0 · 1/160s · ISO 400",
    ambientGlow: "rgba(208, 174, 126, 0.22)",
    objectPosition: "50% 25%",
    image: "/img/booth-3.webp",
    thumb: "/img/booth-3.webp",
  },
  {
    id: "nursery-graduation-portraits",
    categoryId: "events",
    categoryLabel: "Events & Schools",
    title: "Schools & Nurseries",
    subtitle: "Portable Studio Excellence",
    snippet:
      "Friendly, portable school & nursery graduation portraits with generous commission back to every school.",
    location: "South Lanarkshire & Glasgow",
    exif: "85mm · f/5.6 · 1/200s · ISO 100",
    ambientGlow: "rgba(170, 160, 145, 0.20)",
    objectPosition: "50% 20%",
    image: "/img/nursery-grad.jpg",
    thumb: "/img/nursery-grad.jpg",
  },
];

export const FLIP_WORDS = ["Moments", "Vows", "Stories", "Memories"];

export const SERVICES: ServiceItem[] = [
  {
    n: "01",
    id: "wedding-photography",
    categoryId: "wedding",
    title: "Wedding Photography",
    img: "/img/boclair-house.jpg",
    blurb:
      "Candid, cinematic coverage of your day — real emotion, genuine smiles and every meaningful detail, from the quiet morning to the first dance.",
    longDesc:
      "With over 30 years photographing weddings across Glasgow, Loch Lomond and Scotland, Steve & Teresa blend documentary storytelling with relaxed editorial portraits so you never miss a single real moment.",
    included: [
      "Pre-wedding consultation to understand your vision & venue",
      "Candid, unposed storytelling & traditional portraits",
      "Flexible half-day or full-day coverage tailored to your schedule",
      "Custom retouched high-resolution gallery & heirloom album options",
      "Optional Wedding Photobooth or Selfie Postbox reception bundle",
    ],
    faqs: [
      {
        q: "What's the average price for a wedding photographer in Glasgow?",
        a: "Wedding photography in Glasgow typically ranges from £600 to £2,000+ depending on coverage hours and albums. SMK Photographics offers customizable packages to suit every budget.",
      },
      {
        q: "Do you provide candid wedding photography?",
        a: "Yes — we specialise in candid, unposed storytelling that records authentic emotion naturally without interrupting your celebration.",
      },
      {
        q: "Is wedding photobooth hire available alongside wedding coverage?",
        a: "Yes! You can add our staffed Wedding Photobooth or automated Selfie Postbox to keep evening guests entertained and build an instant guestbook.",
      },
    ],
    featured: true,
  },
  {
    n: "02",
    id: "family-photography",
    categoryId: "family",
    title: "Family Photography",
    img: "/img/family-1.webp",
    blurb:
      "Relaxed studio and outdoor sessions that capture real connection — babies to grandparents, in images you'll treasure for generations.",
    longDesc:
      "Held in our comfortable Mount Florida studio or a favourite Glasgow park, garden or family home, our sessions put everyone at ease — from shy toddlers to proud grandparents.",
    included: [
      "Pre-session consultation on wardrobe, styling & location",
      "45–90 minute relaxed Mount Florida studio or outdoor Glasgow shoot",
      "Extended family, parents & grandparents warmly welcomed",
      "High-resolution edited portraits with wall art, frames & digital collections",
    ],
    faqs: [
      {
        q: "Where can we have our family photos taken?",
        a: "Either at our Glasgow studio on Bolton Drive or outdoors at parks such as Pollok Country Park, Kelvingrove, or your own garden.",
      },
      {
        q: "What should we wear for a family session?",
        a: "Coordinated neutral or complementary tones work beautifully. Avoid busy logos and let us advise you during your pre-shoot chat.",
      },
      {
        q: "Can we include grandparents or extended family?",
        a: "Absolutely — generational family portraits are some of our most treasured sessions.",
      },
    ],
  },
  {
    n: "03",
    id: "baby-newborn",
    categoryId: "newborn",
    title: "Baby & Newborn",
    img: "/img/baby-1.webp",
    blurb:
      "Calm, baby-led sessions in a cosy studio — soft, natural portraits of tiny toes and sleepy smiles while they're this small.",
    longDesc:
      "Designed completely around your baby's comfort, warmth and feeding rhythm, our Mount Florida studio provides soft wraps, blankets, baskets and gentle natural-light setups.",
    included: [
      "Warm, peaceful baby-led 2–3 hour studio session with feeding & cuddle breaks",
      "Full access to wraps, blankets, baskets & delicate heirloom props",
      "Options for both posed newborn portraits and natural lifestyle frames",
      "Siblings and parents warmly included in newborn family portraits",
    ],
    faqs: [
      {
        q: "When is the best time to book a newborn photoshoot?",
        a: "We recommend booking during your second or third trimester. The ideal window is 5–14 days old, though older babies and milestones (3, 6, 12 months) are wonderful too.",
      },
      {
        q: "How long does a newborn photoshoot take?",
        a: "Typically 2–3 hours, allowing plenty of unhurried time for feeding, soothing and settles.",
      },
    ],
  },
  {
    n: "04",
    id: "schools-nurseries",
    categoryId: "events",
    title: "Schools & Nurseries",
    img: "/img/nursery-grad.jpg",
    blurb:
      "A fully mobile, portable studio bringing fun, friendly and professional school & nursery photography across South Lanarkshire and Glasgow.",
    longDesc:
      "From nursery graduation caps and scrolls to full primary and secondary portrait days, our child-friendly mobile studio delivers stress-free days for staff and heirloom packs for parents.",
    included: [
      "Fully digital portable studio across Rutherglen, South Lanarkshire & Glasgow",
      "Nursery graduations, individual, sibling & class group portraits",
      "Colour, black & white, and sepia-toned multi-pack options for families",
      "Generous referral commission paid directly back to schools & nurseries",
    ],
    faqs: [
      {
        q: "Do schools and nurseries receive commission?",
        a: "Yes — we believe in strong local partnerships and pay a generous commission percentage back to every school or nursery on bookings.",
      },
      {
        q: "What styles and packs do parents receive?",
        a: "Affordable multi-photo packs in colour, classic black & white, or warm sepia tones so extended family can treasure prints too.",
      },
    ],
  },
  {
    n: "05",
    id: "photobooth-postbox",
    categoryId: "events",
    title: "Photobooth & Postbox",
    img: "/img/booth-3.webp",
    blurb:
      "Unlimited prints, silly props and our stylish selfie post box — the fun, interactive way to fill your celebration with laughter and keepsakes.",
    longDesc:
      "Perfect for wedding receptions, milestone birthdays, proms and corporate galas. Choose between our classic staffed Photobooth with instant prints or our automated Selfie Postbox.",
    included: [
      "Standard 3-hour+ hire with unlimited photo sessions & instant prints",
      "Curated fun props, custom print templates & attentive booth host",
      "Automated Selfie Postbox option for guest selfies & video messages",
      "Optional physical guestbook plus full digital gallery after your event",
    ],
    faqs: [
      {
        q: "How does the Selfie Postbox work?",
        a: "Guests simply walk up, snap a photo or record a heartfelt video message via the built-in camera, and everything is safely stored and delivered to you.",
      },
      {
        q: "How long can we hire the photobooth?",
        a: "Standard packages include 3 hours of booth entertainment (typically £199–£549 depending on setup), with flexible extensions available.",
      },
    ],
  },
];

export const VENUE_HIGHLIGHTS: VenueHighlight[] = [
  {
    id: "boturich",
    name: "Boturich Castle",
    area: "Loch Lomond",
    img: "/img/loch-lomond.jpg",
    summary:
      "165 acres of exclusive-use woodland and panoramic terraces overlooking Ben Lomond — just 35 minutes from Glasgow.",
    highlights: [
      "Sweeping Loch Lomond sunset terrace portraits",
      "Complete 165-acre private estate exclusivity",
      "Iconic Scottish baronial castle stone facade",
    ],
  },
  {
    id: "boclair",
    name: "Boclair House Hotel",
    area: "Bearsden, Glasgow",
    img: "/img/boclair-house.jpg",
    summary:
      "Red sandstone Tudor-Gothic luxury with sparkling fairy-lit chandeliers, grand staircases and manicured West End gardens.",
    highlights: [
      "Fairy-lit chandelier Grand Ballroom portraits",
      "Manicured private gardens & red sandstone arches",
      "Elegant bridal suite preparation light",
    ],
  },
  {
    id: "uni-chapel",
    name: "Glasgow University Chapel",
    area: "West End, Glasgow",
    img: "/img/glasgow-uni.jpg",
    summary:
      "Historic Gothic cloisters, vaulted stone arches and timeless academic grandeur in the heart of Glasgow's West End.",
    highlights: [
      "Dramatic monochrome cloister arches (rain or shine)",
      "Iconic sandstone spires & quadrangle framing",
      "Minutes from Kelvingrove Park for golden-hour strolls",
    ],
  },
  {
    id: "castle-gardens",
    name: "Scottish Castle Estates",
    area: "Pollokshields & Ayrshire",
    img: "/img/wedding-castle.webp",
    summary:
      "From Sherbrooke Castle Hotel and Dalmeny Park to Cornhill Castle and Enterkine House, we know every venue's best light.",
    highlights: [
      "30+ years knowing Scotland's finest wedding venues",
      "Wet-weather indoor architectural backup plans",
      "Pre-wedding consultation tailored to your timeline",
    ],
  },
];

export const PILLARS = [
  {
    title: "Emotional storytelling",
    body: "We photograph the feeling of a day, not just the schedule — capturing heartfelt vows, happy tears and genuine connection.",
  },
  {
    title: "Creative & artistic",
    body: "Every photoshoot is an opportunity to craft distinct, timeless imagery tailored seamlessly to your personality and venue.",
  },
  {
    title: "30+ years experienced",
    body: "Led by husband-and-wife team Steve & Teresa McKenna across weddings, families, newborns, schools and events.",
  },
  {
    title: "Honest Glasgow value",
    body: "Transparent, competitive packages that never compromise on quality — keeping heirloom photography within reach.",
  },
];

export const GALLERY: GalleryItem[] = [
  {
    img: "/img/hero.webp",
    title: "Garden Vows in Tartan",
    tag: "Weddings",
    location: "Glasgow, Scotland",
    exif: "85mm · f/1.8 · ISO 200",
    snippet: "Bride and groom sharing a quiet laugh on the garden path.",
    objectPosition: "50% 22%",
    span: "tall",
  },
  {
    img: "/img/boclair-house.jpg",
    title: "Boclair House Chandelier",
    tag: "Weddings",
    location: "Boclair House Hotel, Bearsden",
    exif: "35mm · f/1.8 · ISO 400",
    snippet: "Bridal portrait beneath warm fairy lights and crystal chandeliers.",
    objectPosition: "50% 25%",
    span: "",
  },
  {
    img: "/img/baby-1.webp",
    title: "First Sisterly Cuddle",
    tag: "Newborn",
    location: "Mount Florida Studio, Glasgow",
    exif: "50mm · f/2.2 · ISO 250",
    snippet: "Peaceful baby-led studio portrait with soft fur textures.",
    objectPosition: "50% 35%",
    span: "",
  },
  {
    img: "/img/loch-lomond.jpg",
    title: "Boturich Castle Dip",
    tag: "Weddings",
    location: "Boturich Castle, Loch Lomond",
    exif: "35mm · f/2.0 · ISO 160",
    snippet: "Iconic monochrome castle courtyard celebration above Loch Lomond.",
    objectPosition: "50% 30%",
    span: "wide",
  },
  {
    img: "/img/family-1.webp",
    title: "New Arrival Family Portrait",
    tag: "Family",
    location: "Glasgow Studio",
    exif: "50mm · f/2.8 · ISO 160",
    snippet: "Parents, siblings and newborn together in relaxed studio light.",
    objectPosition: "50% 22%",
    span: "",
  },
  {
    img: "/img/wedding-castle.webp",
    title: "Baronial Castle Kiss",
    tag: "Weddings",
    location: "Scottish Castle Estate",
    exif: "28mm · f/2.8 · ISO 200",
    snippet: "Warm sepia-toned portrait in front of historic castle turrets.",
    objectPosition: "50% 35%",
    span: "wide",
  },
  {
    img: "/img/family-2.webp",
    title: "Classic Monochrome Family",
    tag: "Family",
    location: "Mount Florida, Glasgow",
    exif: "50mm · f/4.0 · ISO 100",
    snippet: "Timeless black-and-white studio heirloom for the family wall.",
    objectPosition: "50% 20%",
    span: "tall",
  },
  {
    img: "/img/glasgow-uni.jpg",
    title: "University Cloisters",
    tag: "Weddings",
    location: "University of Glasgow Chapel",
    exif: "35mm · f/2.2 · ISO 320",
    snippet: "Architectural Gothic arches framing bride and groom in the West End.",
    objectPosition: "50% 35%",
    span: "",
  },
  {
    img: "/img/baby-2.webp",
    title: "Tiny Smiles",
    tag: "Newborn",
    location: "Mount Florida Studio",
    exif: "85mm · f/2.0 · ISO 200",
    snippet: "Close-up studio capture of pure newborn expression.",
    objectPosition: "50% 25%",
    span: "",
  },
  {
    img: "/img/nursery-grad.jpg",
    title: "Nursery Graduation Day",
    tag: "Schools",
    location: "South Lanarkshire Nursery",
    exif: "85mm · f/5.6 · ISO 100",
    snippet: "Proud cap-and-gown graduation smile from our portable studio.",
    objectPosition: "50% 20%",
    span: "",
  },
  {
    img: "/img/booth-3.webp",
    title: "Wedding Selfie Postbox",
    tag: "Photobooth & Postbox",
    location: "Glasgow Wedding Reception",
    exif: "28mm · f/4.0 · ISO 400",
    snippet: "Bride & groom trying out the bespoke floral selfie postbox.",
    objectPosition: "50% 25%",
    span: "",
  },
  {
    img: "/img/dalmeny-park.jpg",
    title: "Gazebo Bridal Portrait",
    tag: "Weddings",
    location: "Dalmeny Park House Hotel",
    exif: "85mm · f/2.0 · ISO 160",
    snippet: "Delicate lace detail beside the white garden gazebo.",
    objectPosition: "50% 18%",
    span: "",
  },
  {
    img: "/img/school-2.webp",
    title: "Classic School Portrait",
    tag: "Schools",
    location: "Glasgow Primary School",
    exif: "85mm · f/5.6 · ISO 100",
    snippet: "Relaxed library-backdrop school portrait parents treasure.",
    objectPosition: "50% 22%",
    span: "",
  },
  {
    img: "/img/booth-1.webp",
    title: "Party Photobooth Fun",
    tag: "Photobooth & Postbox",
    location: "Glasgow Evening Reception",
    exif: "28mm · f/4.5 · ISO 400",
    snippet: "Props, laughter and instant unlimited prints all evening.",
    objectPosition: "50% 20%",
    span: "",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Steve and Teresa put everyone at complete ease from the morning prep to the last dance. Looking at our wedding album feels like reliving every laugh and happy tear.",
    couple: "Claire & Craig",
    service: "Wedding at Boturich Castle",
  },
  {
    quote:
      "We came back to SMK after our wedding for our newborn daughter's first shoot. Their Mount Florida studio was warm, calm and completely baby-led — zero rush.",
    couple: "Laura & Mark",
    service: "Newborn & Family Studio",
  },
  {
    quote:
      "Our guests didn't leave the Selfie Postbox and Photobooth all night! The instant guestbook and video messages are memories we still laugh at every anniversary.",
    couple: "Hannah & Stuart",
    service: "Wedding + Photobooth Hire",
  },
  {
    quote:
      "Always friendly, patient with the little ones and super organised on nursery graduation day — plus the commission back to our nursery makes a real difference.",
    couple: "South Lanarkshire Nursery",
    service: "Schools & Nurseries",
  },
];

export const TIERS = [
  {
    kicker: "Signature · From £600 – £2,000+",
    title: "Weddings",
    serviceOption: "Wedding Photography",
    body: "Customizable candid and cinematic coverage shaped around your schedule, venue and budget — from intimate registry ceremonies to full-day castle celebrations.",
    items: [
      "Pre-wedding consultation & venue timeline planning",
      "Flexible half-day or full-day coverage across Scotland",
      "High-resolution edited gallery & bespoke Italian albums",
      "Optional Photobooth & Selfie Postbox bundle savings",
    ],
    featured: false,
  },
  {
    kicker: "Most loved · From £150 – £500",
    title: "Family & Newborn",
    serviceOption: "Family Photography",
    body: "Relaxed Mount Florida studio or outdoor Glasgow sessions with an unhurried, baby-led pace, styling guidance and timeless wall-art or digital collections.",
    items: [
      "Mount Florida studio or outdoor Glasgow park location",
      "Newborn (5–14 days), baby milestone & multi-gen family",
      "Full use of wraps, blankets, baskets & studio props",
      "High-resolution digital collections, frames & canvases",
    ],
    featured: true,
  },
  {
    kicker: "Events & Groups · From £199 – £549",
    title: "Photobooth & Schools",
    serviceOption: "Photobooth & Postbox",
    body: "Interactive 3-hour+ Photobooth & Selfie Postbox hire for receptions and parties, plus portable digital studio days for Glasgow & South Lanarkshire schools.",
    items: [
      "Unlimited instant prints, props & booth attendant",
      "Automated Selfie Postbox for photo & video messages",
      "Portable school & nursery graduation studio",
      "Generous referral commission back to schools",
    ],
    featured: false,
  },
];

export const POSTS: JournalPost[] = [
  {
    id: "boturich-castle-guide",
    img: "/img/loch-lomond.jpg",
    tag: "Venue Guide · Loch Lomond",
    readTime: "4 min read",
    date: "May 2026",
    title: "10 Reasons Glasgow Couples Choose Boturich Castle on Loch Lomond",
    excerpt:
      "Tucked 35 minutes from Glasgow city centre, Boturich Castle pairs 165 acres of exclusive parkland with breathtaking Ben Lomond panoramas.",
    sections: [
      {
        heading: "Scotland's Most Dramatic Backdrop on Glasgow's Doorstep",
        body: "Spanning 165 acres within Loch Lomond & The Trossachs National Park yet under 40 minutes from Glasgow, Boturich delivers full Highland scenery without a four-hour journey.",
      },
      {
        heading: "Complete Exclusive Use",
        body: "Unlike busy public hotels, the entire historic castle, Pavilion and lochside terrace belong solely to you and your guests — giving candid wedding photography total freedom with zero strangers in the background.",
      },
      {
        heading: "All-Weather Golden Hour & Castle Stonework",
        body: "Whether bathed in warm sunset reflections over the loch or dramatic Highland mist, the baronial stonework and panoramic terrace create unforgettable heirloom frames in every season.",
      },
    ],
  },
  {
    id: "sherbrooke-castle-guide",
    img: "/img/wedding-castle.webp",
    tag: "Venue Guide · Glasgow Southside",
    readTime: "4 min read",
    date: "Oct 2026",
    title: "Sherbrooke Castle Hotel Wedding Photography — Glasgow's Hidden Gem",
    excerpt:
      "Built in 1896 in rich red Scottish baronial sandstone in Pollokshields, Sherbrooke offers turrets, grand staircases and private gardens.",
    sections: [
      {
        heading: "One Wedding Per Day in Leafy Pollokshields",
        body: "Just ten minutes from central Glasgow, Sherbrooke Castle Hotel hosts only one wedding each day — allowing relaxed portraits on the grand staircase, in the sunlit Orangery and across manicured private lawns.",
      },
      {
        heading: "Photogenic in Every Season",
        body: "Rich red sandstone turrets, stained glass and cosy open fireplaces make Sherbrooke equally magical for crisp autumn celebrations and bright summer garden receptions.",
      },
    ],
  },
  {
    id: "corinthian-club-guide",
    img: "/img/glasgow-uni.jpg",
    tag: "Venue Guide · Merchant City",
    readTime: "4 min read",
    date: "Nov 2026",
    title: "Why The Corinthian Club & Historic Glasgow Architecture Shine on Camera",
    excerpt:
      "From Victorian stained glass and carved columns on Ingram Street to the Gothic arches of Glasgow University Chapel, city weddings carry unmatched drama.",
    sections: [
      {
        heading: "Iconic Victorian & Gothic Craftsmanship",
        body: "Built in 1842, The Corinthian Club's domed ceilings, sweeping staircases and ornate interiors give Merchant City weddings timeless editorial depth — rain or shine.",
      },
      {
        heading: "Knowing the Light Inside Grand Spaces",
        body: "With over 30 years and 130+ five-star reviews across Glasgow's landmark venues, we balance ambient chandelier warmth with unobtrusive lighting so every candid emotion glows naturally.",
      },
    ],
  },
  {
    id: "baby-newborn-guide",
    img: "/img/baby-1.webp",
    tag: "Newborn · Parent's Guide",
    readTime: "5 min read",
    date: "Nov 2026",
    title: "Baby Photography Glasgow: A Parent's Guide to Your First Photoshoot",
    excerpt:
      "Those tiny curled-up toes and sleepy yawns pass in weeks. Here is when to book, how to prepare and why our Mount Florida studio is completely baby-led.",
    sections: [
      {
        heading: "When Is the Best Time to Book?",
        body: "Newborn sessions work best at 5–14 days old, so we suggest booking during your second or third trimester. Missed the two-week window? Milestone sessions at 3, 6 and 12 months are equally full of charm.",
      },
      {
        heading: "Warm, Calm & Baby-Led",
        body: "Sessions last 2–3 hours with plenty of time for feeding, cuddles and soothing breaks. Wraps, blankets, baskets and family portraits with siblings and parents are all included.",
      },
    ],
  },
  {
    id: "family-portrait-guide",
    img: "/img/family-1.webp",
    tag: "Family · Studio & Outdoors",
    readTime: "4 min read",
    date: "Sep 2026",
    title: "Family Portrait Photography Glasgow: Timeless Memories for Every Generation",
    excerpt:
      "From playful outdoor golden-hour walks in Kelvingrove and Pollok Park to relaxed multi-generation portraits in our Mount Florida studio.",
    sections: [
      {
        heading: "Legacy Keepers & Wall Art",
        body: "Life moves fast — professional portraits freeze a moment when your children are this small and the whole family, including grandparents, is together.",
      },
      {
        heading: "Simple Styling Tips",
        body: "Choose coordinated neutral or earthy tones rather than identical outfits, avoid bold logos, and leave the rest to us — we guide gentle, natural interactions so even camera-shy dads relax within minutes.",
      },
    ],
  },
  {
    id: "photobooth-vs-postbox",
    img: "/img/booth-3.webp",
    tag: "Events · Reception Ideas",
    readTime: "4 min read",
    date: "Nov 2026",
    title: "Photo Booth Hire vs Selfie Postbox Hire in Glasgow — Which Fits Your Night?",
    excerpt:
      "Comparing classic staffed instant-print booths with our sleek automated Wedding Selfie Postbox for receptions, birthdays and proms.",
    sections: [
      {
        heading: "Classic Party Photobooth",
        body: "Includes an attentive booth host, unlimited instant prints, fun props and a physical guestbook where guests stick a strip and write a note on the spot.",
      },
      {
        heading: "Sleek Selfie Postbox",
        body: "Compact, elegant and fully automated — guests take selfies or record heartfelt video messages throughout the night, all delivered cleanly to you after your celebration.",
      },
    ],
  },
];

export const AREAS = [
  "Glasgow",
  "South Lanarkshire",
  "Rutherglen",
  "East Kilbride",
  "Loch Lomond",
  "Ayrshire",
  "All of Scotland",
];

export const VENUE_SUGGESTIONS = [
  "Boturich Castle, Loch Lomond",
  "Boclair House Hotel, Bearsden",
  "Sherbrooke Castle Hotel, Glasgow",
  "Mount Florida Studio, Glasgow",
];
