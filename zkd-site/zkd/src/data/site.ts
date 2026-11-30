// ─────────────────────────────────────────────────────────────
//  ZKD site content. Edit text, prices, and work here.
//  Everything on the page pulls from this file.
// ─────────────────────────────────────────────────────────────

export const brand = {
  short: "ZKD",
  name: "Zach King Designs",
  phone: "301-204-6231",
  phoneHref: "tel:+13012046231",
  smsHref: "sms:+13012046231",
  email: "", // ← add your email here when you have one (shows up automatically)
  instagram: "", // ← add your IG link here when you have one
  instagramHandle: "",
  location: "Columbus, OH · Rockville, MD",
};

// The one call to action. Used in nav, hero, sections, and the form.
export const cta = {
  label: "Get a free mockup",
  href: "#mockup",
};

// The mockup form uses Netlify Forms (built in, no setup needed).
// Submissions show up in Netlify → your site → Forms.
export const formName = "mockup-request";

export const hero = {
  eyebrow: "Design + video for restaurants & local businesses",
  lines: ["Your food's", "good. Your", "posts should", "be too."],
  sub: "Menus, social posts, flyers, and promo videos that make people want to walk in. Send me your spot and I'll make you a free mockup before you pay a dime.",
};

export const marquee = [
  "Menus",
  "Instagram posts",
  "Daily specials",
  "Flyers",
  "Signage",
  "Promo reels",
  "Grand openings",
  "Logos",
];

// Work grid. These start as concept pieces built in code.
// To use your real work: drop an image in /public/work/ and set
// `image: "/work/your-file.jpg"` (the image replaces the sample).
export type WorkItem = {
  title: string;
  tag: string;
  sample?: "menu" | "post" | "flyer" | "reel" | "logo" | "gym";
  image?: string;
  alt?: string;
};

// These are concept brands (made-up businesses) to show range.
// Swap in real client work as you get it.
export const work: WorkItem[] = [
  { title: "Luna Taqueria", tag: "Instagram post", image: "/work/sig-luna-tacos.webp", alt: "Taco Tuesday post with tacos layered over the type" },
  { title: "Ember Coffee Co.", tag: "Product + spec sheet", image: "/work/sig-ember-maple.webp", alt: "Maple oat latte studio shot with a spec sheet" },
  { title: "Basil & Brick", tag: "Slice of the week", image: "/work/sig-basil-honey.webp", alt: "Hot honey pepperoni pizza over big type" },
  { title: "Iron Works Gym", tag: "Brand post", image: "/work/sig-iron-nodays.webp", alt: "No Days Off typographic gym post" },
  { title: "Ember Coffee Co.", tag: "Editorial post", image: "/work/sig-ember-croissant.webp", alt: "Croissant editorial layout" },
  { title: "Luna Taqueria", tag: "Poster post", image: "/work/sig-luna-birria.webp", alt: "Birria poster with repeated outline type" },
  { title: "Basil & Brick", tag: "Menu as a post", image: "/work/sig-basil-list.webp", alt: "Pie list in a clean grid" },
  { title: "Iron Works Gym", tag: "Duotone promo", image: "/work/sig-iron-pr.webp", alt: "Yellow duotone lifting photo promo" },
  { title: "Luna Taqueria", tag: "Menu design", image: "/work/luna-menu.webp", alt: "Dine-in menu for Luna Taqueria" },
  { title: "Ember Coffee Co.", tag: "Depth post", image: "/work/sig-ember-latte.webp", alt: "Latte cup in front of big type" },
  { title: "Iron Works Gym", tag: "Pricing post", image: "/work/sig-iron-pricing.webp", alt: "Membership pricing post" },
  { title: "Ember Coffee Co.", tag: "Grand opening flyer", image: "/work/ember-grand-opening.webp", alt: "Coffee shop grand opening flyer" },
];

export const services = [
  {
    no: "01",
    title: "Menu design",
    blurb: "Dine-in, takeout, and QR menus that are easy to read and push your best sellers.",
    items: ["Layout + typography", "Print-ready + digital files", "One free update in 90 days"],
  },
  {
    no: "02",
    title: "Monthly social",
    blurb: "A steady stream of posts and stories so your page never looks dead.",
    items: ["12 posts + stories a month", "Specials & event graphics", "Templates in your brand"],
  },
  {
    no: "03",
    title: "Print & signage",
    blurb: "Flyers, posters, window signs, table tents. Stuff people see in real life.",
    items: ["Flyers & posters", "Window + counter signs", "Sent to your printer, ready to go"],
  },
  {
    no: "04",
    title: "Promo video",
    blurb: "Short reels that show off the food, the vibe, and the people. Shot or edited from your clips.",
    items: ["15–45 sec reels", "Captions + music", "Cut for IG, TikTok, and Stories"],
  },
];

export const steps = [
  { no: "1", title: "Send your spot", body: "Fill out the form or text me. Takes a minute." },
  { no: "2", title: "Get a free mockup", body: "I'll redo one thing, like a post, flyer, or menu section, and send it over within a few days." },
  { no: "3", title: "Like it? We go.", body: "Pick a package, I build it out. Don't like it? No hard feelings, you keep the mockup." },
];

export const about = {
  heading: ["You work", "with me.", "Just me."],
  body: [
    "I'm Zach, a student at Ohio State and the guy behind ZKD. I've been doing design and video since high school, for 10+ clients: local businesses, teams, and brands.",
    "When you text me, I'm the one who answers, and I'm the one making your stuff. No account managers, no getting passed around. And since I do design and video, your menu, posts, and reels actually look like they came from the same place.",
  ],
  stats: [
    { value: "10+", label: "clients" },
    { value: "2-in-1", label: "design + video" },
    { value: "Free", label: "first mockup" },
  ],
};

export const faq = [
  { q: "Is the mockup actually free?", a: "Yes. No card, no contract. If you don't like it, we're done and you don't owe anything." },
  { q: "How fast do you turn things around?", a: "Mockups in a few days. Most single pieces in about a week. Monthly social runs on a set schedule." },
  { q: "Do you handle printing?", a: "I send print-ready files to you or your printer. If you need a printer, I can point you to one." },
  { q: "Can you film, or just edit?", a: "Both. I can edit clips you already have, or come shoot if you're nearby." },
  { q: "How many revisions do I get?", a: "Two rounds on every piece. Most people don't need both." },
];
