// Blog theme switch. The blog deliberately has its own identity, separate from
// the marketing site (Reddit feedback: the mono/neo-brutalist skin was hard to
// read as a blog). Three themes are built here:
//
//   corkboard — the default. The landing's office board: doodle wallpaper, a
//               contents rail with Kevin walking it, one white sheet per post,
//               a host per section and the download pop up. Approved Dec 2026.
//   press     — bold editorial magazine; display serif headlines, loud per-topic
//               color blocks, drop caps. Inspired by The Verge's 2022 redesign.
//               The fallback: BLOG_THEME=press.
//   sunroom   — friendly & playful; rounded, candy-gradient accents, humanist
//               sans. Inspired by Josh W. Comeau's blog.
//
// Pick with BLOG_THEME=corkboard|press|sunroom (default corkboard). Preview
// builds set BLOG_PREVIEW=1 which adds <meta name="robots" content="noindex">
// so side-by-side previews never compete with the real blog in search.
const KEYS = ["corkboard", "press", "sunroom"];
const KEY = KEYS.includes(process.env.BLOG_THEME) ? process.env.BLOG_THEME : "corkboard";

const FONTS = {
  corkboard:
    "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;600;700&display=swap",
  sunroom:
    "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=Nunito+Sans:opsz,wght@6..12,400;6..12,600;6..12,700;6..12,800&family=JetBrains+Mono:wght@400;600&display=swap",
  press:
    "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700;9..144,900&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600;8..60,700&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;600&display=swap",
};

const CSS = {
  corkboard: "/assets/corkboard/corkboard.css",
  sunroom: "/assets/blog-sunroom.css",
  press: "/assets/blog-press.css",
};

export default {
  key: KEY,
  corkboard: KEY === "corkboard",
  fonts: FONTS[KEY],
  css: CSS[KEY],
  preview: process.env.BLOG_PREVIEW === "1",
};
