// Corkboard theme: shape a rendered post body into the board layout without
// changing a word of it.
//
//   corkPost(html) -> {
//     tldr,      inner HTML of the first .callout.tldr (its label removed), or ""
//     intro,     everything before the first H2
//     sections,  [{ id, title, html, kind }] one per top level H2, in order
//     sources,   the "Sources" section when it is the last one, moved after the FAQ
//     ids,       every id used in the body, so the theme can avoid clashes
//   }
//
// The body is never re parsed by a DOM. A small tag scanner walks it, keeps a
// stack of open elements, and splits only at H2s with an id whose ancestors are
// plain wrappers (div, section, article, main). A wrapper that spans a split is
// closed at the end of one section and reopened, id dropped, at the start of
// the next, so per post CSS such as `.ind10 .stage` keeps matching.

const VOID = new Set([
  "area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta",
  "param", "source", "track", "wbr",
]);
const RAW = new Set(["script", "style", "textarea", "title"]);
const WRAP = new Set(["div", "section", "article", "main"]);

// <tag attr="v" attr='v' attr=v attr> with quoted values that may hold ">".
const TAG =
  /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w:.-]*)((?:\s+[^\s"'>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>/g;

function scan(html, onTag) {
  const stack = [];
  TAG.lastIndex = 0;
  let m;
  while ((m = TAG.exec(html))) {
    if (m[0].startsWith("<!--")) continue;
    const close = m[1] === "/";
    const name = m[2].toLowerCase();
    const start = m.index;
    const end = TAG.lastIndex;
    if (!close) {
      // An open block tag closes a stray <p>, as an HTML parser would.
      if (stack.length && stack[stack.length - 1].name === "p" && /^(h[1-6]|div|section|figure|table|ul|ol|pre|blockquote|aside|details)$/.test(name)) {
        stack.pop();
      }
      if (onTag) onTag({ name, start, end, text: m[0], attrs: m[3] || "", stack });
      if (VOID.has(name) || m[4] === "/") continue;
      if (RAW.has(name)) {
        const re = new RegExp(`</${name}\\s*>`, "ig");
        re.lastIndex = end;
        const c = re.exec(html);
        TAG.lastIndex = c ? re.lastIndex : html.length;
        continue;
      }
      stack.push({ name, start, end, text: m[0] });
    } else {
      let i = stack.length - 1;
      while (i >= 0 && stack[i].name !== name) i--;
      if (i >= 0) {
        if (onTag) onTag({ name, start, end, close: true, open: stack[i], stack });
        stack.length = i;
      }
    }
  }
  return stack;
}

// Remove the first <div class="callout tldr"> wherever it sits; return its text.
function takeTldr(html) {
  let open = null;
  let range = null;
  scan(html, (t) => {
    if (range) return;
    if (!t.close && !open && t.name === "div" && /\bclass\s*=\s*"[^"]*\bcallout\b[^"]*\btldr\b/.test(t.attrs)) {
      open = t;
    } else if (t.close && open && t.open && t.open.start === open.start) {
      range = [open.start, t.end, open.end, t.start];
    }
  });
  if (!range) return { html, tldr: "" };
  const inner = html
    .slice(range[2], range[3])
    .replace(/^\s*<span class="ic">[\s\S]*?<\/span>\s*/, "")
    .trim();
  return { html: html.slice(0, range[0]) + html.slice(range[1]), tldr: inner };
}

const strip = (s) =>
  String(s)
    .replace(/<a class="anchor"[\s\S]*?<\/a>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();

const reopen = (stack) =>
  stack
    .map((e) =>
      e.text
        .replace(/\s+id\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/i, "")
        .replace(/^<([\w:.-]+)/, (_, n) => `<${n} data-cb-cont`)
    )
    .join("");
const closeAll = (stack) => stack.slice().reverse().map((e) => `</${e.name}>`).join("");

export function corkPost(input) {
  const { html, tldr } = takeTldr(String(input || ""));

  // Split points: H2 with an id, only wrappers above it.
  const cuts = [];
  const ids = [];
  const endStack = scan(html, (t) => {
    if (t.close) return;
    const idm = /\sid\s*=\s*"([^"]+)"/.exec(t.attrs);
    if (idm) ids.push(idm[1]);
    if (t.name === "h2" && idm && t.stack.every((e) => WRAP.has(e.name))) {
      cuts.push({ at: t.start, id: idm[1], stack: t.stack.map((e) => ({ ...e })), tagEnd: t.end });
    }
  });

  if (!cuts.length) {
    return { tldr, intro: html, sections: [], sources: null, ids, balanced: endStack.length === 0 };
  }

  const intro = html.slice(0, cuts[0].at) + closeAll(cuts[0].stack);
  const sections = cuts.map((c, i) => {
    const next = cuts[i + 1];
    const body = html.slice(c.at, next ? next.at : html.length);
    const tail = next ? closeAll(next.stack) : "";
    const hEnd = html.indexOf("</h2>", c.tagEnd);
    const title = strip(html.slice(c.tagEnd, hEnd > -1 ? hEnd : c.tagEnd));
    return { id: c.id, title, html: reopen(c.stack) + body + tail, kind: "" };
  });

  let sources = null;
  const last = sections[sections.length - 1];
  if (last && /^sources?\b/i.test(last.title)) {
    sources = sections.pop();
    sources.kind = "sources";
  }
  for (const s of sections) if (/^sources?\b/i.test(s.title)) s.kind = "sources";

  return { tldr, intro, sections, sources, ids, balanced: endStack.length === 0 };
}

// Where the use case card goes: after about 40 percent of the content H2s.
export function useCaseAfter(count) {
  if (count <= 0) return 0;
  return Math.max(1, Math.round(count * 0.4));
}
