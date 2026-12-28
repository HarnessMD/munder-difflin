/* Bright coded scenes for "Muse vs ChatGPT vs Claude vs Grok Bot". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88", PALE = "#FFF3D2";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const lerp = (a, b, k) => a + (b - a) * k;
  const S = { stroke: INK, "stroke-width": 2.5 };
  const head = (p, s) => txt(p, 48, 66, s, { "font-size": 22, "font-weight": 500, fill: MUTE });
  const box = (p, x, y, w, h, fill = "#fff", rx = 14, a = {}) => el("rect", Object.assign({ x, y, width: w, height: h, rx, fill }, S, a), p);
  const pill = (p, cx, y, w, s, fill = MINT, a = {}) => {
    const g = el("g", a, p);
    el("rect", Object.assign({ x: cx - w / 2, y, width: w, height: 48, rx: 24, fill }, S), g);
    txt(g, cx, y + 31, s, { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
    return g;
  };
  const tag = (p, cx, y, s, fill = YEL, a = {}) => {
    const w = 22 + s.length * 9.6, g = el("g", a, p);
    el("rect", { x: cx - w / 2, y, width: w, height: 30, rx: 15, fill, stroke: INK, "stroke-width": 2 }, g);
    txt(g, cx, y + 21, s, { "text-anchor": "middle", "font-size": 16, "font-weight": 700 });
    return g;
  };
  const tick = (p, cx, cy, r = 18) => {
    const g = el("g", {}, p);
    const c = el("circle", Object.assign({ cx, cy, r, fill: SOFT }, S), g);
    const k = r / 18, d = `M${cx - 9 * k} ${cy + 1 * k} L${cx - 2 * k} ${cy + 8 * k} L${cx + 10 * k} ${cy - 7 * k}`;
    const t = el("path", { d, stroke: INK, "stroke-width": 3.5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": 40, "stroke-dashoffset": 40 }, g);
    return { g, set(v) { c.setAttribute("fill", v > 0 ? MINT : SOFT); t.setAttribute("stroke-dashoffset", 40 * (1 - oc(cl(v)))); } };
  };
  /* a small office building; lit(k) fades its windows between pale (0) and yellow (1) */
  const building = (p, x, base, w, h, label, roof = BLUE) => {
    const g = el("g", {}, p), y = base - h, wins = [];
    el("path", Object.assign({ d: `M${x - 10} ${y} L${x + w / 2} ${y - 46} L${x + w + 10} ${y} Z`, fill: roof, "stroke-linejoin": "round" }, S), g);
    box(g, x, y, w, h, "#fff", 6);
    const cols = 3, rows = Math.max(2, Math.round((h - 80) / 56)), gw = (w - 40 - (cols - 1) * 14) / cols;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) wins.push(el("rect", { x: x + 20 + c * (gw + 14), y: y + 20 + r * 52, width: gw, height: 36, rx: 5, fill: YEL, stroke: INK, "stroke-width": 2 }, g));
    el("rect", Object.assign({ x: x + w / 2 - 17, y: base - 46, width: 34, height: 46, rx: 4, fill: SOFT }, S), g);
    if (label) txt(g, x + w / 2, base + 34, label, { "text-anchor": "middle", "font-size": 20, "font-weight": 600 });
    el("path", Object.assign({ d: `M${x - 26} ${base} H${x + w + 26}`, "stroke-linecap": "round" }, S), g);
    return { g, x, y, w, h, base, lit(k) { wins.forEach((n) => n.setAttribute("fill", k > 0.5 ? YEL : SOFT)); g.setAttribute("opacity", 0.55 + 0.45 * cl(k)); } };
  };
  /* a folder with a tab */
  const folder = (p, x, y, w, h, fill, label, a = {}) => {
    const g = el("g", a, p);
    const body = el("path", Object.assign({ d: `M${x} ${y + 14} Q${x} ${y} ${x + 14} ${y} H${x + w * 0.38} L${x + w * 0.46} ${y + 20} H${x + w - 14} Q${x + w} ${y + 20} ${x + w} ${y + 34} V${y + h - 14} Q${x + w} ${y + h} ${x + w - 14} ${y + h} H${x + 14} Q${x} ${y + h} ${x} ${y + h - 14} Z`, fill, "stroke-linejoin": "round" }, S), g);
    const t = label ? txt(g, x + w / 2, y + h / 2 + 18, label, { "text-anchor": "middle", "font-size": 20, "font-weight": 700 }) : null;
    return { g, body, t, fill(c) { body.setAttribute("fill", c); } };
  };
  /* a paper card with two lines */
  const card = (p, w = 92, h = 60) => {
    const g = el("g", {}, p);
    box(g, 0, 0, w, h, "#fff", 8);
    el("path", { d: `M12 20 H${w - 14}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, g);
    el("path", { d: `M12 36 H${w - 34}`, stroke: MUTE, "stroke-width": 3, "stroke-linecap": "round" }, g);
    return { g, at(x, y, r = 0) { g.setAttribute("transform", `translate(${x} ${y}) rotate(${r} ${w / 2} ${h / 2})`); } };
  };
  /* a calendar leaf */
  const leaf = (p, x, y, s, w = 64, fill = "#fff") => {
    const g = el("g", {}, p);
    const r = box(g, x, y, w, w, fill, 10);
    el("path", { d: `M${x} ${y + 18} H${x + w}`, stroke: INK, "stroke-width": 2.5 }, g);
    el("rect", { x, y, width: w, height: 18, rx: 9, fill: SKY, stroke: INK, "stroke-width": 2.5 }, g);
    const t = txt(g, x + w / 2, y + w - 14, s, { "text-anchor": "middle", "font-family": MONO, "font-size": w > 70 ? 22 : 20, "font-weight": 700 });
    return { g, r, t };
  };
  /* make a group a real control: mouse, touch, Enter and Space */
  const hit = (g, label, fn, ring) => {
    if (ring) el("rect", { class: "mg-ring", x: ring[0], y: ring[1], width: ring[2], height: ring[3], rx: 14, fill: "none", stroke: BLUE, "stroke-width": 4 }, g);
    g.classList.add("mg-hit"); g.setAttribute("tabindex", "0"); g.setAttribute("role", "button"); g.setAttribute("aria-label", label);
    g.addEventListener("click", (e) => { e.stopPropagation(); fn(); });
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  /* the whole scene as one control, laid over everything drawn so far */
  const cover = (svg, label, fn) => { const g = el("g", {}, svg); el("rect", { width: 800, height: 600, fill: "#fff", "fill-opacity": 0 }, g); hit(g, label, fn, [5, 5, 790, 590]); return g; };
  const titleCard = (svg, kicker, l1, l2, sub) => {
    el("rect", Object.assign({ x: 64, y: 52, width: 40 + kicker.length * 12, height: 42, rx: 21, fill: YEL }, S), svg);
    txt(svg, 84 + kicker.length * 6, 80, kicker, { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
    txt(svg, 64, 208, l1, { "font-family": MONO, "font-size": 46, "font-weight": 700 });
    if (l2) txt(svg, 64, 268, l2, { "font-family": MONO, "font-size": 46, "font-weight": 700 });
    el("path", { d: `M68 ${l2 ? 300 : 240} H250`, stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
    txt(svg, 64, l2 ? 362 : 302, sub, { "font-size": 26, "font-weight": 500, fill: MUTE });
  };
  const SC = {};

  /* ---- a conveyor with three stations and a parcel ---- */
  const conveyor = (svg, y, names) => {
    el("path", { d: `M70 ${y} H730`, stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    for (let x = 90; x <= 710; x += 62) el("circle", { cx: x, cy: y + 16, r: 8, fill: SOFT, stroke: INK, "stroke-width": 2 }, svg);
    const st = names.map((s, i) => {
      const x = 200 + i * 200, g = el("g", {}, svg);
      const r = box(g, x - 82, y - 190, 164, 70, "#fff", 16);
      txt(g, x, y - 146, s, { "text-anchor": "middle", "font-size": 22, "font-weight": 700 });
      el("path", { d: `M${x} ${y - 120} V${y - 74}`, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "5 6" }, g);
      return { x, r };
    });
    const parcel = el("g", {}, svg);
    box(parcel, -32, -56, 64, 54, YEL, 8);
    el("path", { d: "M0 -56 V-2 M-32 -34 H32", stroke: INK, "stroke-width": 2.5 }, parcel);
    return (t, t0, t1) => {
      const x = lerp(60, 740, seg(t, t0, t1));
      parcel.setAttribute("transform", `translate(${x} ${y - 4})`);
      st.forEach((s) => s.r.setAttribute("fill", x > s.x ? MINT : "#fff"));
    };
  };
  /* ---- shared by the scenes below ---- */
  const at = (n, a) => { for (const k in a) n.setAttribute(k, a[k]); return n; };
  const see = (n, k) => n.setAttribute("opacity", cl(k));
  const move = (n, x, y, r = 0, s = 1) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const bk = (x) => { x = cl(x); return 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2); };
  const ln = (p, d, a = {}) => el("path", Object.assign({ d, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, a), p);
  const restart = (svg, api) => cover(svg, "Restart the animation", () => api.seek(0));
  /* a label in a rounded box, sized to its own text; an = s, m or e */
  const chip = (p, x, cy, s, o = {}) => {
    const { fill = "#fff", size = 20, an = "m", mono = 0, h = size * 2, pad = size * 0.8, rx = h / 2 } = o;
    const g = el("g", {}, p), r = el("rect", { fill, stroke: INK, "stroke-width": 2 }, g);
    const t = txt(g, 0, 0, s, { "font-size": size, "font-weight": 700, "font-family": mono ? MONO : SANS });
    const w = t.getComputedTextLength() + pad * 2, x0 = an === "s" ? x : an === "e" ? x - w : x - w / 2;
    at(r, { x: x0, y: cy - h / 2, width: w, height: h, rx }); at(t, { x: x0 + pad, y: cy + size * 0.35 });
    return { g, r, t, w, x: x0 };
  };
  /* a round faced helper: two eyes and a mouth */
  const bot = (p, x, y, w, fill = LIL) => {
    const g = el("g", {}, p), u = w / 60;
    ln(g, `M${x} ${y - 30 * u} V${y - 42 * u}`); el("circle", { cx: x, cy: y - 45 * u, r: 4.5 * u, fill: YEL, stroke: INK, "stroke-width": 2 }, g);
    const f = box(g, x - 30 * u, y - 30 * u, w, 52 * u, fill, 16 * u);
    [-11, 11].forEach((d) => el("circle", { cx: x + d * u, cy: y - 6 * u, r: 4 * u, fill: INK }, g));
    ln(g, `M${x - 8 * u} ${y + 8 * u} Q${x} ${y + 14 * u} ${x + 8 * u} ${y + 8 * u}`);
    return { g, f };
  };
  /* a magnifying glass, lens centred on 0 0 */
  const glass = (p, r, fill = SKY) => {
    const g = el("g", {}, p), a = r * 0.72;
    ln(g, `M${a} ${a} L${a + r * 0.95} ${a + r * 0.95}`, { "stroke-width": r * 0.34 });
    el("circle", { r, fill, "fill-opacity": 0.45, stroke: INK, "stroke-width": 4 }, g);
    ln(g, `M${-r * 0.58} ${-r * 0.2} Q${-r * 0.48} ${-r * 0.56} ${-r * 0.12} ${-r * 0.64}`, { stroke: "#fff", "stroke-width": 4 });
    return g;
  };
  /* the kit's tick, drawn at its own size and then scaled, so its dash always hides the whole stroke */
  const tickAt = (p, x, y, r) => tick(el("g", { transform: `translate(${x} ${y}) scale(${r / 18})` }, p), 0, 0);
  /* the office cast, as the app draws them (src/renderer/src/scene/office/portraitArt.ts, MIT), front frame 18 by 32 */
  const CAST = {"pam":{"p":["#26222e","#784c2a","#925d33","#52341d","#ffddbd","#f7c9aa","#d49e7e","#a87052","#362830","#fcfaf8","#2e262a","#faf8f4","#eb958c","#9e5650","#ecaec0","#a07683","#f4f2ee","#363846","#252630","#2c2830"],"r":["..................","...aaaaaaaaaaaa...","..abcccccbbbbdba..","..abbbbbbbbbbdba..","..abbbbbbbbbbdba..","..abbbbbbbbbbdba..",".abbbebbffbbgbbba.",".abbbhgfffghgbbba.",".abbbiifffiiibbba.",".abbbjkfffjlgbbba.",".abbbeffffffgbbba.",".abbbeffgfffgbbba.",".abbbmfggfffmbbba.",".abbbfnffffngbbba.",".abbbffnnnnfgbbba.",".abbbffffffffbbba.",".abbbffgggggfbbba.",".abbbaafffgaabbba.",".abbbopggggpobbba.","..abboooqqooobba..","..apooooqqoooppa..","..apooooqqoooppa..","..apooooqqoooppa..","..apooooqqoooppa..","..apooooqqoooppa..","...aarrsaarrsaa...","....arrsaarrsa....","....arrsaarrsa....","....arrsaarrsa....","....arrsaarrsa....","....arrsaarrsa....","....atttaattta...."]},"jim":{"p":["#26222e","#704929","#5c3c22","#ffddbd","#a87052","#f7c9aa","#d49e7e","#faf8f4","#2e262a","#9e5650","#acc4e0","#758598","#788296","#363846","#252630","#2c2830"],"r":["..................","....aaaaaaaaaa....","...abbbbbbbbbba...","..acccccccccccca..","..acccccccccccca..","..acccccccccccca..","..accdcbbbccccca..","..acceeffcccgcca..","..accdffffffgcca..","..affhifffihgffa..","..affdffffffgffa..","..agfdffgfffgfga..","...afffggfffgfa...","...affjffffjgfa...","...afffjjjjfgfa...","...affffffffffa...","....affgggggfa....","....aaafffgaaa....","...akklgggglkka...","..akkkklmmlkkkka..","..alkkkkmmkkklla..","..alkkkkmmkkklla..","..alkkkkmmkkklla..","..alkkkkmmkkklla..","..alkkkkmmkkklla..","...aannoaannoaa...","....annoaannoa....","....annoaannoa....","....annoaannoa....","....annoaannoa....","....annoaannoa....","....apppaapppa...."]},"kevin":{"p":["#26222e","#f7c9aa","#ffddbb","#cba58b","#ffddbd","#271e14","#3a2c1e","#d49e7e","#a87052","#faf8f4","#2e262a","#9e5650","#6e8cb4","#4b5f7a","#363846","#252630","#2c2830"],"r":["..................","......aaaaaa......",".....abcccbba.....","....adccbbbbda....","...abbbbbbbbbda...","...aabeebbbbbaa...","..afgebbbbbbhgfa..","..afgiibbbiihgfa..","..afgebbbbbbhgfa..","..afgjkbbbkjhgfa..","..afgebbbbbbhgfa..","..abbebbhbbbhbba..","..abbbbhhbbbhbba..","..abbbbbbbbbhbba..","..abbbbllllbhbba..","..ahbbbbbbbbbbha..","...aabbhhhhbbaa...","...aaabhbbhbaaa...","..ammmhhhhhhmmma..",".ammmmmmnmmmmmmma.",".anmmmmmmmmmmmnna.",".anmmmmmnmmmmmnna.",".anmmmmmmmmmmmnna.",".anmmmmmmmmmmmnna.",".anmmmmmmmmmmmnna.","..aaaoopaaoopaaa..","....aoopaaoopa....","....aoopaaoopa....","....aoopaaoopa....","....aoopaaoopa....","....aoopaaoopa....","....aqqqaaqqqa...."]},"dwight":{"p":["#26222e","#4e3b22","#40301c","#2c2113","#f7c9aa","#ffddbd","#d49e7e","#a87052","#ecf0f6","#3c363e","#faf8f4","#2e262a","#9e5650","#b89b3e","#7d692a","#78522e","#363846","#252630","#2c2830"],"r":["..................","....aaaaaaaaaa....","...abbbbbbbbbba...","..acbbdeeeeeccca..","..acccdeeeeeccca..","..acccdeceeeccca..","..accfeeeeeegcca..","..accfheeehegcca..","..acijjjjijjjcca..","..ajjkljejlkjjea..","..aeejjeeejjgeea..","..agefeegeeegega..","...aeeeggeeegea...","...aeeeeeeeegea...","...aeeemmmmegea...","...aeeeeeeeeeea...","....aeegggggea....","....aaaeeegaaa....","...annoggggonna...","..annnnopponnnna..","..aonnnnppnnnooa..","..aonnnnppnnnooa..","..aonnnnppnnnooa..","..aonnnnppnnnooa..","..aonnnnppnnnooa..","...aaqqraaqqraa...","....aqqraaqqra....","....aqqraaqqra....","....aqqraaqqra....","....aqqraaqqra....","....aqqraaqqra....","....asssaasssa...."]},"angela":{"p":["#26222e","#ba9a5a","#e3bc6e","#ffddbd","#f7c9aa","#d49e7e","#a87052","#362830","#fcfaf8","#2e262a","#faf8f4","#9e5650","#9692aa","#666374","#ebe9e2","#363846","#252630","#2c2830"],"r":[".......aaaa.......","......abbbba......","....aaabbbbaaa....","...acccccccccca...","..abbbbbbbbbbbba..","...abbbbbbbbbba...","...abdbbeebbfba...","...abdgeeegefba...","...abgheeehghba...","..aeeijeeeikfeea..","..aeedeeeeeefeea..","..afedeefeeefefa..","...aeeeffeeefea...","...aeeeeeeeefea...","...aeeleeeelfea...","...aeeelllleeea...","....aeefffffea....","....aaaeeefaaa....","...ammnffffnmma...","..ammmmmoommmmma..","..anmmmmoommmnna..","..anmmmmoommmnna..","..anmmmmoommmnna..","..anmmmmoommmnna..","..anmmmmoommmnna..","...aappqaappqaa...","....appqaappqa....","....appqaappqa....","....appqaappqa....","....appqaappqa....","....appqaappqa....","....arrraarrra...."]},"stanley":{"p":["#26222e","#3c3630","#292521","#785038","#8e6246","#5e3e2a","#402a1c","#ecf0f6","#3c363e","#faf8f4","#2e262a","#9e5650","#967856","#66523a","#784e34","#363846","#252630","#2c2830"],"r":["..................","..................","..................","...aaaaaaaaaaaa...","..abccccccccccba..","..abbbddddddbbba..","..abbeddddddfbba..","..abbggdddggfbba..","..abhiiiihiiibba..","..aiijkidikjiiba..","..addiidddiifdda..","..addeddfdddfdda..","..adddbffdbdfdda..","..adddbbbbbdfdda..","..addddlllldfdda..","..afddddddddddfa..","...aaddffffddaa...","...aaadfddfdaaa...","..ammmffffffmmma..",".ammmmmnoonmmmmma.",".anmmmmmoommmmnna.",".anmmmmmoommmmnna.",".anmmmmmoommmmnna.",".anmmmmmoommmmnna.",".anmmmmmoommmmnna.","..aaappqaappqaaa..","....appqaappqa....","....appqaappqa....","....appqaappqa....","....appqaappqa....","....appqaappqa....","....arrraarrra...."]},"oscar":{"p":["#26222e","#221b16","#1c1612","#130f0c","#e8b688","#d6a274","#b07e56","#8a5c3c","#faf8f4","#2e262a","#9e5650","#7a3c4a","#532932","#363846","#252630","#2c2830"],"r":["..................","....aaaaaaaaaa....","...abbbbbbbbbba...","..acbbdcccccccca..","..acccdcccccccca..","..acccdcccccccca..","..acceffffffgcca..","..acchhfffhhgcca..","..acceffffffgcca..","..affijfffjigffa..","..affeffffffgffa..","..agfeffgfffgfga..","...afffggfffgfa...","...affkffffkgfa...","...afffkkkkfgfa...","...affffffffffa...","....affgggggfa....","....aaafffgaaa....","...allmggggmlla...","..alllllllllllla..","..amlllllllllmma..","..amlllllllllmma..","..amlllllllllmma..","..amlllllllllmma..","..amlllllllllmma..","...aannoaannoaa...","....annoaannoa....","....annoaannoa....","....annoaannoa....","....annoaannoa....","....annoaannoa....","....apppaapppa...."]},"phyllis":{"p":["#26222e","#efc686","#c4a26e","#ffddbd","#f7c9aa","#a87052","#d49e7e","#ecf0f6","#3c363e","#fcfaf8","#2e262a","#faf8f4","#9e5650","#caa0c0","#f6c3ea","#896d83","#363846","#252630","#2c2830"],"r":["..................",".....a.a.a.a......","....ababababaa....","...acccccccccca...","..acccccccccccca..","..acccccccccccca..","..accdcceecccca...","..accfgeeegfgca...","...ahiiiihiiiea...","..aiijkieijliiea..","..aeeiieeeiigeea..","..aeedeegeeegeea..","..aeeeeggeeegeea..","..aeeemeeeemgeea..","..aeeeemmmmegeea..","..ageeeeeeeeeega..","...aaeeggggeeaa...","...aaaegeegeaaa...","..annnggggggnnna..",".annnoooggooonnna.",".apnnnnnnnnnnnppa.",".apnnnnnnnnnnnppa.",".apnnnnnnnnnnnppa.",".apnnnnnnnnnnnppa.",".apnnnnnnnnnnnppa.","..aaaqqraaqqraaa..","....aqqraaqqra....","....aqqraaqqra....","....aqqraaqqra....","....aqqraaqqra....","....aqqraaqqra....","....asssaasssa...."]},"ryan":{"p":["#26222e","#33271d","#2a2018","#ffddbd","#f7c9aa","#d49e7e","#a87052","#faf8f4","#2e262a","#9e5650","#3a3a44","#27272e","#eeeeec","#31313d","#282832","#1b1b1f","#2c2830"],"r":[".......a...a......",".....aabaaaba.....","....abbabbbaba....","...acccccccccca...","..acccccccccccca..","...acccccccccca...","...acdcceeccfca...","...acggeeeggfca...","...aedeeeeeefea...","..aeehieeeihfeea..","..aeedeeeeeefeea..","..afedeefeeefefa..","...aeeeffeeefea...","...aeeeeeeeefea...","...aeeejjjjefea...","...aeeeeeeeeeea...","....aeefffffea....","....aaaeeefaaa....","...akkkffffkkka...","..akkklmnomlkkka..","..alkkkloolkklla..","..alkkkkookkklla..","..alkkkkookkklla..","..alkkkkookkklla..","..alkkkkookkklla..","...aallpaallpaa...","....allpaallpa....","....allpaallpa....","....allpaallpa....","....allpaallpa....","....allpaallpa....","....aqqqaaqqqa...."]},"kelly":{"p":["#26222e","#181216","#1d161b","#100c0f","#e8b688","#d6a274","#b07e56","#8a5c3c","#362830","#fcfaf8","#2e262a","#faf8f4","#eb958c","#9e5650","#d45a9e","#ff6ec1","#903d6b","#363846","#252630","#2c2830"],"r":["..................","...aaaaaaaaaaaa...","..abcccccbbbbdba..","..abbbbbbbbbbdba..","..abbbbbbbbbbdba..","..abbbbbbbbbbdba..","..abbebbffbbgbba..","..abbhgfffghgbba..","..abbiifffiiibba..","..abbjkfffjlgbba..","..abbeffffffgbba..","..abbeffgfffgbba..","..abbmfggfffmbba..","..abbfnffffngbba..","..abbffnnnnfgbba..","..abbffffffffbba..","..abbffgggggfbba..","..abbaafffgaabba..","..abbooggggoobba..","..abbpppggpppbba..","..abboooooooobba..","..abboooooooobba..","..aqoooooooooqqa..","..aqoooooooooqqa..","..aqoooooooooqqa..","...aarrsaarrsaa...","....arrsaarrsa....","....arrsaarrsa....","....arrsaarrsa....","....arrsaarrsa....","....arrsaarrsa....","....atttaattta...."]}};
  /* the Grok mark (as the app ships it) and the Meta mark (Simple Icons, CC0), rasterised at 28 px. Marks belong to their owners. */
  const MARKS = {"grok":["......................#",".......#########.....#.",".....############...##.","....############...##..","...#####..........###..","...###...........####..","..####..........#####..","..###..........######..",".###..........##..###..",".###.........##....###.",".###........##.....###.",".###.......#.......###.",".###......#........###.",".###...............##..","..###.............###..","..###.............###..","..####...........###...","..###...........####...","..##....#.....#####....",".##...############.....",".#....##########.......","#........#####........."],"meta":[".....######......######.....","....########....########....","...##########..####..####...","..####....#######......###..","..###......#####.......###..",".####.......####........###.",".###........####........###.",".###........#####........###","###........#######.......###","###.......###..###.......###","###.......###..####......###","###......###....####.....###","###.....####....####.....###","###.....###......####....###","####...####.......####...###",".#########........#########.",".########..........########.","..######............######.."]};
  /* ---- pixel office kit: art is painted on a small canvas and scaled up by whole pixels ---- */
  const PXK = 3, AW = 320, AH = 180, OUTL = "#26222E";
  const pxCanvas = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.imageSmoothingEnabled = false; return { c, g }; };
  const pxPaint = (g) => {
    const F = Math.floor;
    const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(F(x), F(y), F(w), F(h)); };
    const P = (x, y, c) => R(x, y, 1, 1, c);
    const box = (x, y, w, h, fill, line) => { R(x, y, w, h, line || OUTL); if (fill) R(x + 1, y + 1, w - 2, h - 2, fill); };
    const rbox = (x, y, w, h, fill, line) => { R(x + 1, y, w - 2, h, line || OUTL); R(x, y + 1, w, h - 2, line || OUTL); if (fill) R(x + 1, y + 1, w - 2, h - 2, fill); };
    const vgrad = (x, y, w, h, a, b, steps = 8) => { const A = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), B = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16)); for (let s = 0; s < steps; s++) { const k = s / (steps - 1); R(x, y + (h * s) / steps, w, Math.ceil(h / steps) + 1, `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(",")})`); } };
    const rows = (x, y, rs, col) => rs.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === "#") P(x + i, y + j, typeof col === "function" ? col(i, j, r.length, rs.length) : col); });
    const agent = (name, x, y, n) => { const s = CAST[name]; for (let j = 0; j < n; j++) { const r = s.r[j]; for (let i = 0; i < r.length; i++) if (r[i] !== ".") { const k = r.charCodeAt(i), ix = k >= 97 ? k - 97 : k - 65 + 26; P(x + i, y + j, s.p[ix]); } } };
    return { R, P, box, rbox, vgrad, rows, agent, F };
  };

  /* the vendor marks, as faithful small pixel versions */
  const pxMark = (K, kind, cx, cy) => {
    const { R, P, rows, F } = K;
    if (kind === "claude") {
      /* the Claude spark: uneven rays round a small core, in Anthropic's own coral */
      const C = "#D97757", rays = [[-90, 13], [-57, 11], [-25, 13], [8, 11], [40, 13], [72, 12], [104, 13], [136, 11], [168, 13], [200, 12], [232, 12]];
      rays.forEach(([a, L]) => { const r = (a * Math.PI) / 180; for (let s = 0; s <= L; s += 0.5) { const x = cx + Math.cos(r) * s, y = cy + Math.sin(r) * s, w = s < L - 1.5 ? 2 : 1; R(F(x - w / 2 + 0.5), F(y - w / 2 + 0.5), w, w, C); } });
      for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if (x * x + y * y <= 5) P(cx + x, cy + y, C);
      return;
    }
    if (kind === "grok") {
      const m = MARKS.grok, w = m[0].length, h = m.length, x0 = F(cx - w / 2), y0 = F(cy - h / 2);
      /* one pixel strokes in the slash are doubled so the mark holds at this size */
      const on = (i, j) => m[j] && m[j][i] === "#";
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (on(i, j)) { P(x0 + i, y0 + j, "#FFFFFF"); if (!on(i - 1, j) && !on(i + 1, j)) P(x0 + i - 1, y0 + j, "#FFFFFF"); }
      return;
    }
    if (kind === "meta") {
      /* the Meta infinity in Meta's two blues, darker at the left as in the mark's gradient */
      const m = MARKS.meta, w = m[0].length, h = m.length;
      rows(F(cx - w / 2), F(cy - h / 2), m, (i) => (i < w * 0.42 ? "#0064E0" : "#0082FB"));
    }
  };

  /* a hosted app as a screen on a stand, its mark on the screen */
  const APPS = {
    claude: { name: "Claude Duet", screen: "#F0EEE6", frame: "#3A3843" },
    grok: { name: "Grok Bot", screen: "#17161C", frame: "#3A3843" },
    meta: { name: "Meta Muse", screen: "#FFFFFF", frame: "#3A3843" },
  };
  const pxDevice = (K, kind, cx, top, foot) => {
    const { R, box, rbox } = K, a = APPS[kind], w = 50, h = 40, x = cx - w / 2;
    R(cx - 2, top + h, 4, foot - top - h - 2, "#4B4F5E"); R(cx - 1, top + h, 1, foot - top - h - 2, "#646979");
    rbox(cx - 9, foot - 3, 18, 3, "#4B4F5E");
    rbox(x, top, w, h, a.frame); R(x + 3, top + 3, w - 6, h - 6, a.screen);
    R(cx - 1, top + h - 2, 2, 1, "#FFC94F");
    pxMark(K, kind, cx, top + h / 2 - 0.5);
    return { cx, top, w, h };
  };

  /* the cable from an app into the office, with data running along it toward the office */
  const pxCable = (K, pts, t, seed) => {
    const { R, P, F } = K, seg = [];
    let L = 0; for (let i = 1; i < pts.length; i++) { const d = Math.abs(pts[i][0] - pts[i - 1][0]) + Math.abs(pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; R(Math.min(x0, x1) - 1, Math.min(y0, y1) - 1, Math.abs(x1 - x0) + 2, Math.abs(y1 - y0) + 2, OUTL); }
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; if (y0 === y1) R(Math.min(x0, x1), y0 - 1, Math.abs(x1 - x0), 1, "#4A4855"); else R(x0 - 1, Math.min(y0, y1), 1, Math.abs(y1 - y0), "#4A4855"); }
    const at = (s) => { for (let i = 0; i < seg.length; i++) { if (s <= seg[i]) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], k = seg[i] ? s / seg[i] : 0; return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k]; } s -= seg[i]; } return pts[pts.length - 1]; };
    for (let n = 0; n < 3; n++) { const s = ((t * 22 + seed * 9 + (n * L) / 3) % L + L) % L, [x, y] = at(s); R(F(x) - 1, F(y) - 1, 2, 2, "#FFC94F"); P(F(x) - 1, F(y) - 1, "#FFE9A0"); }
  };

  /* the office: one building, three agents at their desks upstairs */
  const pxOffice = (K, t, cast) => {
    const { R, P, box, rbox, vgrad, agent } = K, ox = 108, ow = 104, top = 34, base = 148;
    R(ox, top, ow, base - top, "#EBCB9C");
    for (let y = top + 4; y < base; y += 5) { R(ox, y, ow, 1, "#DDB886"); for (let x = ox + ((y / 5) % 2 ? 4 : 0); x < ox + ow; x += 9) R(x, y - 4, 1, 4, "#DDB886"); }
    R(ox, top, 1, base - top, OUTL); R(ox + ow - 1, top, 1, base - top, OUTL); R(ox + 1, top, 3, base - top, "#F6DCAE");
    R(ox - 3, top - 8, ow + 6, 9, "#7A5638"); R(ox - 3, top - 8, ow + 6, 1, OUTL); R(ox - 3, top - 7, ow + 6, 2, "#A37853"); R(ox - 3, top, ow + 6, 1, "#5E4430"); R(ox - 3, top - 8, 1, 9, OUTL); R(ox + ow + 2, top - 8, 1, 9, OUTL);
    for (let x = ox; x < ox + ow; x += 8) R(x + 2, top - 3, 4, 2, "#5E4430");
    /* roof sign posts; the sign's words are crisp text laid on top */
    R(ox + 26, top - 18, 2, 10, "#5E4430"); R(ox + ow - 28, top - 18, 2, 10, "#5E4430");
    /* upstairs: three windows, an agent at each desk */
    cast.forEach((name, i) => {
      const wx = ox + 8 + i * 32, wy = top + 10, ww = 26, wh = 38;
      box(wx - 1, wy - 1, ww + 2, wh + 2, "#7A5638"); vgrad(wx + 1, wy + 1, ww - 2, wh - 2, "#FFF1D2", "#F6D49E", 6);
      R(wx + 1, wy + 1, ww - 2, 7, "#E9D3B0"); for (let y = wy + 1; y < wy + 8; y += 2) R(wx + 1, y, ww - 2, 1, "#D9BE96");
      const bob = Math.sin(t * 9 + i * 2) > 0.6 ? 1 : 0;
      agent(name, wx + 4, wy + 9 + bob, 22 - bob);
      if (i !== 1) { const bx = wx + 15, by = wy + 1, k = Math.floor(t * 3 + i) % 3; rbox(bx, by, 12, 8, "#FFFFFF"); P(bx + 2, by + 8, OUTL); P(bx + 3, by + 8, "#FFFFFF"); P(bx + 3, by + 9, OUTL);
        if (i === 0) [0, 1, 2].forEach((d) => R(bx + 3 + d * 3, by + 3, 2, 2, d === k ? "#26222E" : "#B8BEC6")); else { P(bx + 3, by + 4, "#3F8F5E"); P(bx + 4, by + 5, "#3F8F5E"); P(bx + 5, by + 4, "#3F8F5E"); P(bx + 6, by + 3, "#3F8F5E"); P(bx + 7, by + 2, "#3F8F5E"); P(bx + 5, by + 5, "#3F8F5E"); } }
      /* desk and the back of a laptop */
      R(wx + 1, wy + 30, ww - 2, 2, "#DDB98D"); R(wx + 1, wy + 32, ww - 2, wh - 33, "#A37853");
      box(wx + 7, wy + 24, 12, 7, "#8E949E"); R(wx + 8, wy + 25, 10, 1, "#B8BEC6"); P(wx + 13, wy + 27, "#FFC94F");
      R(wx - 3, wy + wh + 1, ww + 6, 2, "#F6DCAE"); R(wx - 3, wy + wh + 3, ww + 6, 1, "#B9976F");
    });
    R(ox + 1, top + 54, ow - 2, 5, "#D9B486"); R(ox + 1, top + 54, ow - 2, 1, "#F6DCAE"); R(ox + 1, top + 58, ow - 2, 1, "#B9976F");
    /* ground floor: two windows and the door */
    [[ox + 8, 0], [ox + ow - 38, 1]].forEach(([wx, k]) => {
      box(wx - 1, top + 67, 32, 32, "#7A5638"); R(wx + 1, top + 69, 28, 28, "#F4E4C6"); R(wx + 1, top + 69, 28, 7, "#EAD2A8"); R(wx + 1, top + 88, 28, 9, "#CDA173");
      R(wx + 15, top + 69, 2, 28, "#7A5638");
      if (k) { box(wx + 4, top + 78, 7, 10, "#9FD3F2"); box(wx + 4, top + 87, 7, 10, "#E9EEF2"); R(wx + 20, top + 80, 7, 2, "#A37853"); R(wx + 21, top + 76, 2, 4, "#4F9FD9"); R(wx + 24, top + 77, 2, 3, "#FFC94F"); }
      else { R(wx + 4, top + 80, 8, 2, "#A37853"); R(wx + 5, top + 76, 2, 4, "#3F8F5E"); R(wx + 8, top + 77, 2, 3, "#4F9FD9"); box(wx + 20, top + 84, 7, 6, "#83603F"); R(wx + 21, top + 79, 5, 5, "#5E9A2E"); P(wx + 19, top + 80, "#5E9A2E"); P(wx + 26, top + 78, "#5E9A2E"); }
      R(wx - 3, top + 99, 36, 2, "#F6DCAE"); R(wx - 3, top + 101, 36, 1, "#B9976F");
    });
    const dx = ox + ow / 2 - 9; box(dx, top + 70, 18, base - top - 70, "#7A5638"); R(dx + 2, top + 72, 14, base - top - 72, "#A37853"); vgrad(dx + 4, top + 75, 10, 20, "#FFE9C2", "#F2C68A", 4); R(dx + 13, top + 100, 2, 3, "#FFC94F");
    R(ox, base - 4, ow, 4, "#C9A57A"); R(ox, base - 4, ow, 1, "#F6DCAE");
    return { ox, ow, top, base };
  };

  /* a socket on the office wall where a cable plugs in */
  const pxSocket = (K, x, y) => { K.rbox(x - 3, y - 3, 7, 7, "#E9EEF2"); K.R(x - 1, y - 1, 1, 2, OUTL); K.R(x + 1, y - 1, 1, 2, OUTL); };

  /* the street the office stands on */
  const pxStreet = (K, t) => {
    const { R, P, vgrad, rbox } = K;
    vgrad(0, 0, AW, 150, "#BFDDF2", "#EEF3EE", 10);
    /* a pale town far off */
    [[0, 112, 26, 38], [24, 100, 20, 50], [44, 118, 30, 32], [230, 104, 24, 46], [252, 116, 30, 34], [282, 96, 22, 54], [302, 112, 18, 38]].forEach(([x, y, w, h]) => { R(x, y, w, h, "#DCE2EE"); for (let j = y + 4; j < y + h - 4; j += 7) for (let i = x + 3; i < x + w - 3; i += 6) R(i, j, 2, 3, "#EEF1F7"); });
    /* two slow clouds */
    [[40, 22, 0], [250, 14, 1]].forEach(([x, y, k]) => { const dx = ((t * 3 + k * 40) % 30) - 15, cx = x + dx; [[8, 6, 6], [18, 4, 8], [29, 6, 6], [36, 8, 4]].forEach(([dx, dy, r]) => pxDisc(K, cx + dx, y + dy, r, "#FFFFFF")); R(cx + 3, y + 10, 36, 4, "#FFFFFF"); R(cx + 4, y + 13, 34, 1, "#DCE8F2"); });
    /* sidewalk and road */
    R(0, 148, AW, 14, "#E6D3B3"); for (let x = 0; x < AW; x += 20) { R(x, 148, 1, 14, "#CDB896"); R(x + 1, 149, 1, 12, "#F2E4CA"); } R(0, 148, AW, 1, "#F6EAD4");
    R(0, 162, AW, 2, "#B8A27E"); R(0, 164, AW, 16, "#6E6A7A"); for (let x = 6; x < AW; x += 28) R(x, 171, 12, 1, "#E8E2D6");
  };

  /* a small street tree and a lamp, for the edges */
  const pxDisc = (K, cx, cy, r, c) => { for (let dy = -r; dy <= r; dy++) { const hw = Math.floor(Math.sqrt((r + 0.5) * (r + 0.5) - dy * dy)); K.R(cx - hw, cy + dy, hw * 2 + 1, 1, c); } };
  const pxTree = (K, x, y) => { const { R } = K; R(x - 1, y - 24, 3, 24, "#83603F"); R(x, y - 24, 1, 24, "#A37853");
    [[0, -40, 13], [-9, -32, 9], [9, -31, 9]].forEach(([dx, dy, r]) => pxDisc(K, x + dx, y + dy, r + 1, OUTL));
    [[0, -40, 13], [-9, -32, 9], [9, -31, 9]].forEach(([dx, dy, r]) => pxDisc(K, x + dx, y + dy, r, "#5E9A2E"));
    [[-3, -44, 6], [-10, -34, 4], [6, -35, 4]].forEach(([dx, dy, r]) => pxDisc(K, x + dx, y + dy, r, "#7DB548"));
    R(x - 6, y, 13, 1, "#CDB896"); };
  const pxLamp = (K, x, y) => { const { R, P } = K; R(x, y - 46, 2, 46, "#3A3448"); R(x - 3, y - 50, 8, 4, "#3A3448"); R(x - 2, y - 46, 6, 1, "#FFE9A8"); };

  /* a hero: paints the art, scales it by whole pixels, lays crisp words on top */
  const pxHero = (svg, o) => {
    const art = pxCanvas(AW, AH), big = pxCanvas(AW * PXK, AH * PXK), im = el("image", { x: 0, y: 0, width: AW * PXK, height: AH * PXK, preserveAspectRatio: "none" }, svg);
    let last = -1;
    const draw = (t) => {
      const K = pxPaint(art.g);
      pxStreet(K, t); pxTree(K, 11, 148); pxLamp(K, 306, 150);
      const O = pxOffice(K, t, o.cast), L = [];
      o.apps.forEach(([kind, where]) => {
        if (where === "left") { const d = pxDevice(K, kind, 54, 78, 150); L.push([kind, d]); pxSocket(K, O.ox - 1, 138); pxCable(K, [[54, 147], [54, 155], [O.ox - 6, 155], [O.ox - 6, 138], [O.ox - 3, 138]], t, 0); }
        if (where === "right") { const d = pxDevice(K, kind, 266, 78, 150); L.push([kind, d]); pxSocket(K, O.ox + O.ow, 138); pxCable(K, [[266, 147], [266, 155], [O.ox + O.ow + 5, 155], [O.ox + O.ow + 5, 138], [O.ox + O.ow + 3, 138]], t, 1); }
        if (where === "front") { pxSocket(K, 192, 143); pxCable(K, [[160, 157], [192, 157], [192, 146]], t, 2); const d = pxDevice(K, kind, 160, 106, 160); L.push([kind, d]); }
      });
      big.g.clearRect(0, 0, big.c.width, big.c.height); big.g.drawImage(art.c, 0, 0, big.c.width, big.c.height);
      im.setAttribute("href", big.c.toDataURL("image/png"));
      return L;
    };
    const devs = draw(o.t0 || 3);
    /* crisp words: the roof sign, each app's name, the title */
    const plate = (cx, cy, s, size, fill = "#FFFFFF", mono = 1) => { const c = chip(svg, cx, cy, s, { fill, size, mono, h: size * 1.9, rx: 6, pad: size * 0.6 }); c.r.setAttribute("stroke", OUTL); c.r.setAttribute("stroke-width", 3); return c; };
    plate(160 * PXK, 21 * PXK, "Munder Difflin", 22);
    devs.forEach(([kind, d]) => plate(d.cx * PXK, (d.top + d.h + 7) * PXK, APPS[kind].name, 19, "#FFFFFF", 0));
    plate(480, 506, o.title, 25, YEL);
    return (t) => { const f = Math.floor(t * 12); if (f !== last) { last = f; draw(t); } };
  };

  /* ---- pixel scenes: 200 by 150 art, 4 screen pixels to an art pixel, crisp words on top, 12 frames a second ---- */
  const PS = 4, SW = 200, SH = 150, GRN = "#3F8F5E", DUSK = "#6C8EF5";
  const pxStage = (svg, api, paint, words) => {
    const art = pxCanvas(SW, SH), big = pxCanvas(SW * PS, SH * PS);
    const im = el("image", { x: 0, y: 0, width: SW * PS, height: SH * PS, preserveAspectRatio: "none" }, svg);
    const top = el("g", {}, svg), upd = words ? words(top) : () => {};
    restart(svg, api);
    let last = -1;
    return (t) => {
      const f = Math.round(t * 12), q = f / 12;
      if (f !== last) { last = f; art.g.clearRect(0, 0, SW, SH); paint(pxPaint(art.g), q); big.g.clearRect(0, 0, big.c.width, big.c.height); big.g.drawImage(art.c, 0, 0, big.c.width, big.c.height); im.setAttribute("href", big.c.toDataURL("image/png")); }
      upd(q);
    };
  };
  /* a crisp word plate with an even dark border */
  const pl = (p, x, cy, s, o = {}) => { const size = o.size || 17, c = chip(p, x, cy, s, Object.assign({ size, h: size * 1.85, pad: size * 0.62, rx: 6 }, o)); c.r.setAttribute("stroke", OUTL); c.r.setAttribute("stroke-width", 2.5); return c; };
  /* a plate that moves: drawn round 0 0, placed with put() */
  const mpl = (p, s, o) => { const g = el("g", {}, p); const c = pl(g, 0, 0, s, o); return { g, c }; };
  const put = (g, x, y, sx = 1, sy = 1, r = 0) => g.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${sx} ${sy})`);
  const qb = (a, c, b, k) => [(1 - k) * (1 - k) * a[0] + 2 * (1 - k) * k * c[0] + k * k * b[0], (1 - k) * (1 - k) * a[1] + 2 * (1 - k) * k * c[1] + k * k * b[1]];

  /* the room: warm wall, skirting, wooden floor */
  const pxRoom = (K, fy = 116, wall = ["#FBF4E6", "#F2E4CB"]) => {
    const { R, vgrad } = K;
    vgrad(0, 0, SW, fy, wall[0], wall[1], 8);
    for (let x = 7; x < SW; x += 14) R(x, 0, 1, fy - 5, "rgba(214,190,150,0.25)");
    R(0, fy - 5, SW, 5, "#E2CBA3"); R(0, fy - 5, SW, 1, "#FFF6E6"); R(0, fy, SW, 1, "#B9976F");
    R(0, fy + 1, SW, SH - fy - 1, "#D9B486");
    for (let y = fy + 7, k = 0; y < SH; y += 7, k++) R(0, y, SW, 1, "#C9A57A");
    for (let y = fy + 1, k = 0; y < SH; y += 7, k++) for (let x = (k % 2) * 17 + 5; x < SW; x += 34) R(x, y, 1, 6, "#C9A57A");
  };
  const pxDesk = (K, x, y, w, foot) => { const { R, box } = K; box(x, y, w, 4, "#DDB98D"); R(x + 1, y + 1, w - 2, 1, "#EED3AC"); box(x + 3, y + 3, 4, foot - y - 3, "#83603F"); box(x + w - 7, y + 3, 4, foot - y - 3, "#83603F"); box(x + w - 26, y + 3, 19, 12, "#A37853"); R(x + w - 18, y + 8, 4, 1, "#5E4430"); };
  const pxMon = (K, cx, top, w, h, scr, kind) => { const { R, rbox } = K, x = cx - w / 2; R(cx - 2, top + h, 4, 4, "#4B4F5E"); rbox(cx - 9, top + h + 3, 18, 3, "#4B4F5E"); rbox(x, top, w, h, "#3A3843"); R(x + 3, top + 3, w - 6, h - 6, scr); if (kind) pxMark(K, kind, cx, top + h / 2 - 0.5); return { x: x + 3, y: top + 3, w: w - 6, h: h - 6 }; };
  /* a desktop app window: grey title dots, the app's own screen colour, its mark */
  const pxWin = (K, kind, x, y, w, h, mark = 1) => { const { R, P, rbox } = K, a = APPS[kind]; rbox(x, y, w, h, "#FFFFFF"); R(x + 1, y + 1, w - 2, 7, "#E6E3EC"); R(x + 1, y + 8, w - 2, 1, OUTL); [0, 1, 2].forEach((i) => R(x + 4 + i * 4, y + 3, 2, 2, "#A9A4B4")); R(x + 1, y + 9, w - 2, h - 10, a.screen); if (mark) pxMark(K, kind, x + w / 2, y + 9 + (h - 10) / 2 - 0.5); return { x: x + 1, y: y + 9, w: w - 2, h: h - 10 }; };
  const pxPhone = (K, cx, top, w = 36, h = 58, scr = "#FFFFFF", kind = "meta") => { const { R, rbox } = K, x = cx - w / 2; rbox(x, top, w, h, "#2E2A38"); R(x + 2, top + 6, w - 4, h - 12, scr); R(cx - 4, top + 2, 8, 2, "#55516A"); R(cx - 4, top + h - 4, 8, 1, "#55516A"); if (kind) pxMark(K, kind, cx, top + 6 + (h - 12) / 2 - 0.5); return { x: x + 2, y: top + 6, w: w - 4, h: h - 12 }; };
  const pxTile = (K, kind, cx, cy, s = 38) => { K.rbox(cx - s / 2, cy - s / 2, s, s, APPS[kind].screen); K.R(cx - s / 2 + 1, cy + s / 2, s - 2, 1, "rgba(38,34,46,0.25)"); pxMark(K, kind, cx, cy - 0.5); };
  const pxBoard = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#A37853"); R(x + 1, y + 1, w - 2, 1, "#C29468"); box(x + 3, y + 3, w - 6, h - 6, "#FCFAF4"); box(x + 4, y + h - 1, w - 8, 3, "#83603F"); };
  const pxStand = (K, name, x, foot) => K.agent(name, x, foot - 32, 32);
  /* a straight run of pixels along a polyline, solid or dashed, drawn up to fraction k */
  const pxLine = (K, pts, col, k = 1, dash = 0, ph = 0) => {
    const { R, F } = K, seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    const at = (s) => { for (let i = 0; i < seg.length; i++) { if (s <= seg[i] || i === seg.length - 1) { const u = seg[i] ? Math.min(1, s / seg[i]) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; } s -= seg[i]; } };
    const on = []; for (let s = 0; s <= L * cl(k); s += 1) if (!dash || ((((s + ph) % (dash * 2 + 3)) + dash * 2 + 3) % (dash * 2 + 3)) < dash) on.push(at(s).map(F));
    on.forEach(([x, y]) => R(x - 1, y - 1, 4, 4, OUTL)); on.forEach(([x, y]) => R(x, y, 2, 2, col));
    return at(L * cl(k));
  };
  const pxCloud = (K, cx, cy, lit) => { const D = [[0, 0, 12], [-14, 5, 8], [14, 5, 8], [-7, -6, 8], [8, -5, 7]]; D.forEach(([x, y, r]) => pxDisc(K, cx + x, cy + y, r + 1, OUTL)); D.forEach(([x, y, r]) => pxDisc(K, cx + x, cy + y, r, lit ? "#FFFFFF" : "#CBD3DE")); K.R(cx - 21, cy + 10, 43, 4, OUTL); K.R(cx - 20, cy + 9, 41, 4, lit ? "#FFFFFF" : "#CBD3DE"); if (lit) [[-24, -10], [26, -8], [0, -22], [-30, 6], [31, 10]].forEach(([x, y], i) => { K.R(cx + x, cy + y - 1, 1, 3, "#FFC94F"); K.R(cx + x - 1, cy + y, 3, 1, "#FFC94F"); }); };
  const pxTray = (K, x, y, w = 34) => { const { R, box } = K; box(x, y, w, 9, "#8E949E"); R(x + 1, y + 1, w - 2, 3, "#6E7480"); R(x + 1, y + 5, w - 2, 1, "#B8BEC6"); };
  const pxEnv = (K, x, y) => { const { box, P } = K; box(x, y, 16, 11, "#FFFFFF"); for (let i = 0; i < 7; i++) { P(x + 1 + i, y + 1 + Math.floor(i * 0.7), "#8E949E"); P(x + 14 - i, y + 1 + Math.floor(i * 0.7), "#8E949E"); } };
  const pxSwitch = (K, x, y, k) => { K.rbox(x, y, 22, 11, k > 0.5 ? GRN : "#B8BEC6"); K.rbox(x + 1 + Math.round(k * 11), y + 1, 9, 9, "#FFFFFF"); };
  const CUR = ["#", "##", "#.#", "#..#", "#...#", "#....#", "#.....#", "#......#", "#...####", "#.#.#", "##..#", "#...#", "....##"];
  const pxCursor = (K, x, y) => CUR.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== " " && !(r[i] === "." && (j === 12))) K.P(x + i, y + j, r[i] === "#" ? OUTL : "#FFFFFF"); });
  const TICK = ["..........##", ".........###", "........###.", "##.....###..", "###...###...", ".###.###....", "..#####.....", "...###......"];
  const pxTick = (K, x, y) => { TICK.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === "#") { K.R(x + i - 1, y + j - 1, 3, 3, OUTL); } }); K.rows(x, y, TICK, GRN); };
  const pxPlant = (K, x, foot) => { const { R, box } = K; box(x - 6, foot - 12, 13, 12, "#A37853"); R(x - 5, foot - 11, 11, 2, "#C29468"); [[0, -20, 6], [-5, -16, 4], [5, -16, 4]].forEach(([dx, dy, r]) => pxDisc(K, x + dx, foot + dy, r + 1, OUTL)); [[0, -20, 6], [-5, -16, 4], [5, -16, 4]].forEach(([dx, dy, r]) => pxDisc(K, x + dx, foot + dy, r, "#5E9A2E")); pxDisc(K, x - 2, foot - 23, 2, "#7DB548"); };
  /* a small office building: two lit windows upstairs with an agent in each, the door below */
  const pxShop = (K, cx, base, cast, lit) => {
    const { R, P, box, vgrad, agent } = K, w = 64, x = cx - w / 2, top = base - 62;
    R(x, top, w, base - top, "#EBCB9C"); for (let y = top + 4; y < base; y += 5) R(x, y, w, 1, "#DDB886");
    R(x, top, 1, base - top, OUTL); R(x + w - 1, top, 1, base - top, OUTL); R(x + 1, top, 2, base - top, "#F6DCAE");
    R(x - 3, top - 7, w + 6, 8, "#7A5638"); R(x - 3, top - 7, w + 6, 1, OUTL); R(x - 3, top - 6, w + 6, 2, "#A37853"); R(x - 3, top - 7, 1, 8, OUTL); R(x + w + 2, top - 7, 1, 8, OUTL); R(x - 3, top, w + 6, 1, "#5E4430");
    cast.forEach((n, i) => { const wx = x + 6 + i * 28, wy = top + 6; box(wx - 1, wy - 1, 26, 30, "#7A5638"); if (lit) vgrad(wx, wy, 24, 28, "#FFF1D2", "#FFD98A", 5); else R(wx, wy, 24, 28, "#D9CDB8"); agent(n, wx + 3, wy + 7, 21); R(wx, wy + 22, 24, 2, "#DDB98D"); R(wx, wy + 24, 24, 4, "#A37853"); });
    R(x + 1, top + 37, w - 2, 3, "#D9B486"); R(x + 1, top + 37, w - 2, 1, "#F6DCAE");
    const dx = cx - 8; box(dx, base - 20, 16, 20, "#7A5638"); vgrad(dx + 2, base - 18, 12, 18, lit ? "#FFE9C2" : "#C7B79C", lit ? "#F2C68A" : "#B5A487", 3); R(dx + 11, base - 9, 2, 2, "#FFC94F");
    [x + 5, x + w - 19].forEach((wx) => { box(wx, base - 18, 14, 12, "#7A5638"); R(wx + 1, base - 17, 12, 10, lit ? "#FFF1D2" : "#D9CDB8"); R(wx + 7, base - 17, 1, 10, "#7A5638"); });
    R(x - 4, base, w + 8, 2, "#B9976F");
    return { x, w, top, base };
  };

  /* ---- this set: a room of any size, a wall clock, and a 16 by 9 title card ---- */
  const pxRoomAt = (K, W, H, fy) => {
    const { R, vgrad } = K;
    vgrad(0, 0, W, fy, "#FBF4E6", "#F2E4CB", 8);
    for (let x = 7; x < W; x += 14) R(x, 0, 1, fy - 5, "rgba(214,190,150,0.25)");
    R(0, fy - 5, W, 5, "#E2CBA3"); R(0, fy - 5, W, 1, "#FFF6E6"); R(0, fy, W, 1, "#B9976F");
    R(0, fy + 1, W, H - fy - 1, "#D9B486");
    for (let y = fy + 7; y < H; y += 7) R(0, y, W, 1, "#C9A57A");
    for (let y = fy + 1, k = 0; y < H; y += 7, k++) for (let x = (k % 2) * 17 + 5; x < W; x += 34) R(x, y, 1, 6, "#C9A57A");
  };
  const pxClock = (K, cx, cy, r, step) => {
    pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, "#FFFFFF"); K.P(cx, cy - r + 1, OUTL); K.P(cx + r - 1, cy, OUTL); K.P(cx, cy + r - 1, OUTL); K.P(cx - r + 1, cy, OUTL);
    const a = (step % 8) * (Math.PI / 4) - Math.PI / 2;
    for (let s = 0; s <= r - 2; s += 0.5) K.P(Math.round(cx + Math.cos(a) * s), Math.round(cy + Math.sin(a) * s), OUTL);
    K.R(cx, cy - 3, 1, 3, OUTL);
  };
  /* art is 320 by 180, shown at 960 by 540. paint(K, t) draws it 12 times a second. title is one or two lines; words(g) may add crisp text. */
  const pxHero16 = (svg, title, paint, words, t0 = 2.5) => {
    const art = pxCanvas(AW, AH), big = pxCanvas(AW * PXK, AH * PXK), im = el("image", { x: 0, y: 0, width: AW * PXK, height: AH * PXK, preserveAspectRatio: "none" }, svg);
    const draw = (t) => { art.g.clearRect(0, 0, AW, AH); paint(pxPaint(art.g), t); big.g.clearRect(0, 0, big.c.width, big.c.height); big.g.drawImage(art.c, 0, 0, big.c.width, big.c.height); im.setAttribute("href", big.c.toDataURL("image/png")); };
    draw(t0); if (words) words(svg);
    const L = [].concat(title), n = L.length, g = el("g", {}, svg);
    const size = Math.min(n > 1 ? 44 : 48, Math.floor(860 / (Math.max(...L.map((s) => s.length)) * 0.6)));
    const lh = size * 1.22, h = n * lh + size * 0.62, y = 528 - h;
    const r = el("rect", { fill: YEL, stroke: OUTL, "stroke-width": 4, rx: 8 }, g);
    const T = L.map((s, i) => txt(g, 480, y + size * 0.31 + lh * i + size * 0.94, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, "font-family": MONO, fill: OUTL }));
    const w = Math.max(...T.map((e) => e.getComputedTextLength())) + size;
    at(r, { x: 480 - w / 2, y, width: w, height: h });
    let last = -1;
    return (t) => { const f = Math.floor(t * 12); if (f !== last) { last = f; draw(t); } };
  };

  /* page helpers: a filled shape with a 1 pixel dark edge, a turned rectangle, a sheet of paper, a folder, an arm that ends in a hand */
  const seg1 = (K, a, b, c, w = 1) => { const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])))), o = Math.floor(w / 2); for (let i = 0; i <= n; i++) K.R(Math.round(a[0] + ((b[0] - a[0]) * i) / n) - o, Math.round(a[1] + ((b[1] - a[1]) * i) / n) - o, w, w, c); };
  const poly = (K, pts, fill, line = OUTL) => {
    const ys = pts.map((p) => p[1]);
    for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
      const X = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], m = y + 0.5; if (p[1] > m !== q[1] > m) X.push(p[0] + ((m - p[1]) / (q[1] - p[1])) * (q[0] - p[0])); });
      X.sort((a, b) => a - b); for (let i = 0; i + 1 < X.length; i += 2) K.R(Math.round(X[i]), y, Math.round(X[i + 1]) - Math.round(X[i]) + 1, 1, fill);
    }
    if (line) pts.forEach((p, i) => seg1(K, p, pts[(i + 1) % pts.length], line));
  };
  const turn = (cx, cy, d) => { const a = (d * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return (x, y) => [cx + x * c - y * s, cy + x * s + y * c]; };
  const sheet = (K, cx, cy, w, h, d, n = 4) => { const T = turn(cx, cy, d), a = w / 2, b = h / 2; poly(K, [T(-a, -b), T(a, -b), T(a, b), T(-a, b)], "#FFFFFF"); for (let i = 0; i < n; i++) { const y = -b + 4 + i * 4; if (y < b - 2) seg1(K, T(-a + 3, y), T(a - (i % 2 ? 6 : 3), y), i ? "#B8BEC6" : "#6C8EF5"); } };
  const tint = (n, i, j) => { const k = CAST[n].r[j].charCodeAt(i); return CAST[n].p[k >= 97 ? k - 97 : k - 65 + 26]; };
  const arm = (K, n, a, b) => { const c = tint(n, 4, 21), s = tint(n, 8, 10); seg1(K, a, b, OUTL, 5); K.R(Math.round(b[0]) - 2, Math.round(b[1]) - 2, 5, 5, OUTL); seg1(K, a, b, c, 3); K.R(Math.round(b[0]) - 1, Math.round(b[1]) - 1, 3, 3, s); };
  const pop = (t, a) => { const k = cl((t - a) / 0.35); return k <= 0 ? 0 : bk(k); };
  /* a label on two lines */
  const card2 = (p, a, b, size, fill = "#FFFFFF") => {
    const g = el("g", {}, p), r = el("rect", { fill, stroke: OUTL, "stroke-width": 2.5, rx: 6 }, g);
    const T = [a, b].map((s, i) => txt(g, 0, (i ? 0.98 : -0.26) * size, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL }));
    const w = Math.max(...T.map((e) => e.getComputedTextLength())) + size * 1.2, h = size * 2.9; at(r, { x: -w / 2, y: -h / 2, width: w, height: h }); return g;
  };
  /* a cast member at twice the size, corners smoothed the way old games did it, so the pixels stay as small as the rest */
  const giant = (K, n, x, y) => {
    const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); };
    for (let j = 0; j < 32; j++) for (let i = 0; i < 18; i++) {
      const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1);
      const q = [c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p, d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p];
      q.forEach((v, k) => { if (v) K.P(x + i * 2 + (k % 2), y + j * 2 + (k > 1 ? 1 : 0), v); });
    }
  };
  /* a round band: outer edge ro, hole ri */
  const band = (K, cx, cy, ro, ri, c) => { for (let y = -ro; y <= ro; y++) for (let x = -ro; x <= ro; x++) { const d = x * x + y * y; if (d <= (ro + 0.5) * (ro + 0.5) && d > (ri + 0.5) * (ri + 0.5)) K.P(cx + x, cy + y, c); } };
  /* an arm for the double size cast */
  const garm = (K, n, a, b) => { seg1(K, a, b, OUTL, 9); seg1(K, a, b, tint(n, 6, 21), 7); K.rbox(Math.round(b[0]) - 5, Math.round(b[1]) - 4, 10, 9, tint(n, 8, 10)); };
  /* a label of two or three lines in a box of a fixed size */
  const cardN = (p, L, size, w, h, fill = "#FFFFFF") => { const g = el("g", {}, p); el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, fill, stroke: OUTL, "stroke-width": 2.5, rx: 6 }, g); L.forEach((s, i) => txt(g, 0, (i - (L.length - 1) / 2) * size * 1.24 + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL })); return g; };


  /* the eyes of a cast member, turned to the left or the right */
  const look = (K, x, y, d, s = 1) => [5, 10].forEach((c) => { K.R(x + c * s, y + 9 * s, s, s, d > 0 ? "#FAF8F4" : OUTL); K.R(x + (c + 1) * s, y + 9 * s, s, s, d > 0 ? OUTL : "#FAF8F4"); });
  /* a plain phone, wide top edge for its name; lit = screen on */
  const museph = (K, x, y, w, h, o = {}) => {
    const { R, rbox } = K, { bz = 9, a = "#9CC4FF", b = "#E4F0FF" } = o;
    R(x - 1, y + Math.round(h * 0.24), 2, Math.round(h * 0.1), OUTL); R(x + w - 1, y + Math.round(h * 0.28), 2, Math.round(h * 0.14), OUTL);
    rbox(x, y, w, h, "#3A3843"); R(x + 2, y + 1, w - 4, 1, "#6E6A7A"); const S = { x: x + 4, y: y + bz, w: w - 8, h: h - bz - 7 };
    K.vgrad(S.x, S.y, S.w, S.h, a, b, 8); R(S.x, S.y + S.h, S.w, 7, "#3A3843"); R(x + 1, y + h - 2, w - 2, 1, "#3A3843"); R(x + 1, y + h - 1, w - 2, 1, OUTL); R(x + Math.round(w / 2) - 5, y + h - 4, 10, 1, "#6E6A7A"); return S;
  };
  const word = (p, x, y, s, size) => txt(p, x, y + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL });
  const YOU = "pam", MNT = "#7FD8AE";
  const mix = (a, b, k) => { const h = (s, i) => parseInt(s.slice(i, i + 2), 16); return "#" + [1, 3, 5].map((i) => Math.round(lerp(h(a, i), h(b, i), cl(k))).toString(16).padStart(2, "0")).join(""); };
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const done = (K, cx, cy, k, r0 = 8) => { if (k <= 0) return; const r = Math.round(r0 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, "#BFF0D8"); if (r >= r0 - 1) pxTick(K, cx - 6, cy - 4); };
  const env = (K, x, y, w = 24, h = 15, ok = 0) => { const { box, P } = K; x = Math.round(x); y = Math.round(y); box(x, y, w, h, "#FFFFFF"); for (let i = 0; i < w / 2 - 1; i++) { const d = Math.floor(i * 0.62); P(x + 1 + i, y + 1 + d, "#8E949E"); P(x + w - 2 - i, y + 1 + d, "#8E949E"); } if (ok) { pxDisc(K, x + 12, y + h - 7, 7, OUTL); pxDisc(K, x + 12, y + h - 7, 6, MNT); K.rows(x + 8, y + h - 10, ["......##", ".....##.", "#...##..", "##.##...", ".###....", "..#....."], OUTL); } };
  const garm2 = (K, n, a, e, b) => { seg1(K, a, e, OUTL, 9); seg1(K, e, b, OUTL, 9); seg1(K, a, e, tint(n, 6, 21), 7); seg1(K, e, b, tint(n, 6, 21), 7); K.rbox(Math.round(b[0]) - 5, Math.round(b[1]) - 4, 10, 9, tint(n, 8, 10)); };
  const TK2 = ["......#", ".....##", "#...##.", "##.##..", ".###...", "..#...."];
  /* a small mint tick for small things */
  const okS = (K, cx, cy, k) => { if (k <= 0) return; const r = Math.round(5 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, "#BFF0D8"); if (r >= 5) K.rows(cx - 3, cy - 3, TK2, GRN); };
  /* the small helper of this page: a round head with two eyes, an aerial, two feet. w is odd. line = only its outline, for the plan on the wall */
  const helper = (K, cx, foot, w = 11, o = {}) => {
    const { R, P, rbox } = K, { c = "#B69CFF", d = 0, up = 0, line = "" } = o, h = (w - 1) / 2, hh = Math.round(w * 0.7), bh = Math.max(3, Math.round(w * 0.32)), b = Math.floor(w * 0.3), top = foot - 2 - bh - hh, L = line || OUTL;
    cx = Math.round(cx); R(cx, top - 2, 1, 2, L); if (line) P(cx, top - 3, L); else { R(cx - 1, top - 4, 3, 3, OUTL); P(cx, top - 3, "#FFCA54"); }
    if (line) { R(cx - h + 1, top, w - 2, 1, L); R(cx - h + 1, top + hh - 1, w - 2, 1, L); R(cx - h, top + 1, 1, hh - 2, L); R(cx + h, top + 1, 1, hh - 2, L); P(cx - 2, top + 3, L); P(cx + 2, top + 3, L); R(cx - b, top + hh, 1, bh + 1, L); R(cx + b, top + hh, 1, bh + 1, L); R(cx - b, foot - 1, b * 2 + 1, 1, L); return top; }
    const e = w > 13 ? 3 : 2, s = w > 13 ? 2 : 1; R(cx - b, foot - 2, 2, 2, OUTL); R(cx + b - 1, foot - 2, 2, 2, OUTL); rbox(cx - b - 1, top + hh - 1, b * 2 + 3, bh + 1, c);
    [-1, 1].forEach((k) => { const x0 = cx + k * (b + 1), y0 = top + hh + 1; if (up && (up === 2 || k === (d < 0 ? -1 : 1))) { const z = [x0 + k * Math.round(w * 0.3), y0 - Math.round(w * (w > 13 ? 0.5 : 0.35))]; seg1(K, [x0, y0], z, OUTL, w > 13 ? 4 : 2); if (w > 13) seg1(K, [x0, y0], z, c, 2); } else R(k > 0 ? x0 : x0 - 1, y0, 2, 2, OUTL); });
    rbox(cx - h, top, w, hh, c); R(cx - h + 1, top + 1, w - 2, 1, "#D6C8FF"); rbox(cx - h + 1, top + 2, w - 2, hh - 3, "#FFFFFF", "#FFFFFF"); [-e, e - s + 1].forEach((x) => R(cx + x + d, top + Math.round(hh * 0.42), s, s + 1, OUTL)); return top;
  };
  const clampX = (v, a, b) => Math.max(a, Math.min(b, v));

  /* this page: each maker has one face of our cast, the same in every picture. The founder is always YOU, the agent of nobody in particular is OUT */
  const WHO = ["ryan", "oscar", "angela", "kelly"], NAME = ["Muse", "ChatGPT dot", "Claude Duet", "Grok Bot"], OUT = "jim", SHC = ["#FFCA54", "#8FA9F8", "#B69CFF", "#7FD8AE"];
  /* the double size figure with its eyes turned; every one of the four smiles the same way */
  const fig = (K, n, x, y, d = 0) => { giant(K, n, x, y); if (n === "ryan") [6, 11].forEach((c) => K.R(x + c * 2, y + 26, 2, 2, tint(n, 8, 14))); if (d) look(K, x, y, d, 2); };
  const kind = (K, n, x, y) => ({ dwight: [7, 11], kevin: [6, 11] }[n] || []).forEach((c) => K.P(x + c, y + 13, tint(n, 9, 14)));
  const armW = (K, n, a, b, w = 7, hand = 1) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); if (hand) K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10)); };
  const ph = (K, x, y, w = 7, h = 12, on = 1) => { K.rbox(x, y, w, h, "#3A3843"); K.R(x + 1, y + 2, w - 2, h - 4, on ? "#A9DDF7" : "#E4F0FF"); };
  const parcel = (K, x, y, w, h) => { K.box(x, y, w, h, "#DDB98D"); K.R(x + 1, y + 1, w - 2, 1, "#F2E0C2"); K.R(x + Math.floor(w / 2) - 2, y + 1, 4, Math.min(5, h - 3), "#C9D7FF"); };
  const cup = (K, x, y, t) => { const { R, rbox } = K; rbox(x, y, 8, 8, "#FFFFFF"); R(x + 1, y + 1, 6, 1, "#83603F"); R(x + 8, y + 2, 1, 4, OUTL); const s = Math.floor(t * 3) % 2; [2, 5].forEach((d, i) => R(x + d + ((s + i) % 2), y - 4 - i, 1, 2, "#B8BEC6")); };
  const cal = (K, x, y, w, h, on = 4) => { const { R, box } = K; box(x, y, w, h, "#FFFFFF"); R(x + 1, y + 1, w - 2, 3, "#6C8EF5"); const c = Math.floor((w - 3) / 4); for (let j = 0; j < Math.floor((h - 5) / 4); j++) for (let i = 0; i < c; i++) R(x + 2 + i * 4, y + 6 + j * 4, 3, 2, j * c + i === on ? "#7FD8AE" : "#C9D7FF"); };
  const board3 = (K, x, y, w, h) => { K.box(x, y, w, h, "#C29468"); K.R(x + 2, y + 2, w - 4, h - 4, "#FCFAF4"); [0, 1, 2].forEach((i) => K.box(x + 4 + i * 8, y + 5 + (i % 2) * 2, 7, 7, ["#FFE08C", "#C9D7FF", "#BFF0D8"][i])); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 2.5,
    build(svg) {
      const CX = [30, 86, 142, 198], Y = 63, FT = 133;
      const chair = (K, x) => { const { R, box, rbox } = K; R(x - 7, FT, 50, 2, "rgba(38,34,46,0.22)"); rbox(x - 5, Y + 30, 46, 30, "#8FA9F8"); R(x - 3, Y + 31, 42, 1, "#C9D7FF"); [x - 5, x + 37].forEach((a) => box(a, Y + 58, 4, FT - Y - 57, "#83603F")); };
      const seat = (K, x) => { const { R, box } = K; box(x - 6, Y + 55, 48, 6, "#6C8EF5"); R(x - 5, Y + 56, 46, 1, "#A9BEFF"); };
      const legs = (K, x) => { const { R, rbox } = K; [x + 7, x + 19].forEach((a) => { rbox(a, Y + 51, 11, 14, "#3B3D4C"); R(a + 1, Y + 52, 9, 1, "#565A6E"); rbox(a - 1, Y + 63, 12, 6, "#83603F"); }); };
      return pxHero16(svg, "Muse vs ChatGPT vs Claude vs Grok Bot", (K, t) => {
        const { R, P, box, rbox, vgrad } = K, up = t > 1 ? 1 : 0; pxRoomAt(K, AW, AH, 122); R(0, 0, AW, 117, "#FFFAED"); for (let x = 7; x < AW; x += 14) R(x, 0, 1, 117, "#F8EFD8"); for (let x = 5; x < AW; x += 34) R(x, 150, 1, 1, "#C9A57A");
        /* a wide window, early morning */
        box(8, 5, 224, 50, "#C29468"); R(9, 6, 222, 1, "#E0BD92"); box(11, 8, 218, 44); vgrad(12, 9, 216, 42, "#BFE0F7", "#FFF7DA", 9); [[17, "#FFF3C4"], [12, "#FFE08C"]].forEach(([q, c]) => { for (let d = -q; d < 8; d++) { const hw = Math.floor(Math.sqrt((q + 0.5) ** 2 - d * d)); R(146 - hw, 43 + d, hw * 2 + 1, 1, c); } }); [[30, 58, 18], [66, 60, 16], [104, 62, 19], [150, 60, 17], [190, 58, 18], [222, 61, 17]].forEach(([x, y, r]) => { for (let d = -r; d <= r; d++) { const yy = y + d; if (yy > 50) break; const hw = Math.floor(Math.sqrt((r + 0.5) ** 2 - d * d)), a = Math.max(12, x - hw), b = Math.min(228, x + hw + 1); if (yy >= 9) R(a, yy, b - a, 1, "#BFE6CB"); } });
        [[44, 20], [176, 17]].forEach(([x, y]) => { R(x, y, 22, 4, "#FFFFFF"); R(x + 4, y - 3, 12, 3, "#FFFFFF"); }); [65, 119, 173].forEach((x) => box(x, 8, 4, 44, "#C29468")); box(5, 54, 230, 5, "#DDB98D"); R(6, 55, 228, 1, "#EED3AC");
        [[24, 60], [90, 126], [156, 192]].forEach(([a, b]) => poly(K, [[a, 123], [b, 123], [b + 40, 180], [a + 40, 180]], "rgba(255,247,214,0.55)", null));
        /* the open door */
        box(248, 14, 70, 119, "#C29468"); R(249, 15, 68, 1, "#E0BD92"); box(252, 18, 62, 115, "#FFF1C4"); vgrad(253, 19, 60, 104, "#FFF9DF", "#FFE9A8", 6); R(253, 122, 60, 11, "#E8CBA0"); R(253, 122, 60, 1, "#B9976F");
        poly(K, [[302, 18], [313, 18], [313, 133], [302, 128]], "#A37853"); box(304, 30, 7, 34, "#C29468"); box(304, 74, 7, 38, "#C29468"); rbox(302, 68, 4, 4, "#FFCA54"); box(258, 26, 30, 22, "#FFFFFF"); R(261, 29, 24, 2, "#6C8EF5"); [0, 1, 2].forEach((i) => R(261, 34 + i * 4, [22, 17, 20][i], 1, "#B8BEC6"));
        /* the founder leans out of it, clipboard in hand */
        { const n = YOU, x = 262, y = 68, s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); }, sh = (j) => -Math.round((1 - cl(j / 56)) * 10); R(x - 1, 132, 36, 2, "rgba(38,34,46,0.22)");
          for (let j = 0; j < 32; j++) for (let i = 0; i < 18; i++) { const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1), q = [c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p, d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p]; q.forEach((v, k) => { const yy = j * 2 + (k > 1 ? 1 : 0); if (v) P(x + i * 2 + (k % 2) + sh(yy), y + yy, v); }); }
          look(K, x + sh(18), y, -1, 2);
          const w = up ? Math.round(Math.sin(t * 7) * 2) : 0; garm2(K, n, [x - 1, y + 44], [x - 13, y + 47], [x - 18 + w, y + 31]); [[-4, -8], [-1, -9], [2, -8]].forEach(([a, b]) => rbox(x - 18 + w + a - 1, y + 31 + b, 3, 6, tint(n, 8, 10)));
          garm(K, n, [x + 27, y + 44], [x + 31, y + 54]); box(x + 11, y + 37, 20, 25, "#A37853"); R(x + 13, y + 40, 16, 20, "#FFFFFF"); rbox(x + 16, y + 35, 10, 5, "#C9CFD6"); [0, 1, 2, 3].forEach((i) => { R(x + 14, y + 43 + i * 4, 2, 2, SHC[i]); R(x + 18, y + 43 + i * 4, 9, 1, "#8E949E"); }); rbox(x + 27, y + 50, 8, 8, tint(n, 8, 10)); }
        /* four equal chairs, four agents */
        CX.forEach((c, i) => { const x = c - 18; chair(K, x); fig(K, WHO[i], x, Y, up || i % 2 ? 1 : -1); seat(K, x); legs(K, x); });
        /* Muse: a shopping bag and a phone */
        { const x = CX[0] - 18, n = WHO[0]; seg1(K, [x + 9, Y + 44], [x + 12, Y + 40], OUTL); [x + 6, x + 14].forEach((a) => R(a, Y + 41, 1, 6, OUTL)); R(x + 6, Y + 40, 9, 1, OUTL); box(x, Y + 46, 21, 20, "#FFCA54"); R(x + 1, Y + 47, 19, 2, "#FFE08C"); pxDisc(K, x + 10, Y + 57, 4, "#FFF3CF"); armW(K, n, [x + 3, Y + 42], [x + 7, Y + 45]); armW(K, n, [x + 32, Y + 43], [x + 31, Y + 55]); ph(K, x + 26, Y + 40, 10, 16); rbox(x + 28, Y + 52, 9, 6, tint(n, 8, 10)); }
        /* ChatGPT: a thick ring binder with a bookmark */
        { const x = CX[1] - 18, n = WHO[1]; R(x + 24, Y + 34, 4, 5, OUTL); R(x + 25, Y + 34, 2, 5, "#FFCA54"); box(x + 4, Y + 38, 29, 26, "#6C8EF5"); R(x + 5, Y + 39, 27, 1, "#A9BEFF"); R(x + 28, Y + 40, 4, 22, "#FFFFFF"); [0, 1, 2, 3, 4, 5, 6].forEach((i) => R(x + 28, Y + 42 + i * 3, 4, 1, "#B8BEC6")); R(x + 27, Y + 39, 1, 24, OUTL); [44, 51, 58].forEach((d) => { rbox(x + 2, Y + d - 2, 6, 4, "#E9EDF2"); }); box(x + 12, Y + 45, 12, 9, "#FFFFFF"); R(x + 14, Y + 48, 8, 1, "#8E949E"); R(x + 14, Y + 50, 5, 1, "#8E949E"); armW(K, n, [x + 3, Y + 43], [x + 3, Y + 56]); armW(K, n, [x + 33, Y + 43], [x + 33, Y + 56]); }
        /* Claude: a breakfast tray with envelopes, a small calendar, a cup */
        { const x = CX[2] - 18, n = WHO[2]; env(K, x + 1, Y + 41, 15, 11); env(K, x + 5, Y + 44, 15, 11); cal(K, x + 21, Y + 41, 13, 14, 2); cup(K, x + 15, Y + 47, t); R(x + 15, Y + 43, 8, 3, "rgba(255,255,255,0)"); rbox(x - 4, Y + 54, 44, 5, "#E9EDF2"); R(x - 3, Y + 55, 42, 1, "#FFFFFF"); armW(K, n, [x + 2, Y + 43], [x - 2, Y + 55]); armW(K, n, [x + 34, Y + 43], [x + 38, Y + 55]); }
        /* Grok Bot: two smaller bots at its knees, one long sheet for all three */
        { const x = CX[3] - 18, n = WHO[3], bx = [CX[3] - 21, CX[3] + 21], sy = Y + 34; bx.forEach((b) => { R(b - 6, FT + 2, 13, 1, "rgba(38,34,46,0.22)"); helper(K, b, FT + 2, 15, { d: up }); }); box(CX[3] - 29, sy, 59, 12, "#FFFFFF"); [0, 1, 2].forEach((i) => { R(CX[3] - 25 + i * 18, sy + 4, 14, 2, SHC[i]); R(CX[3] - 25 + i * 18, sy + 8, 10, 1, "#B8BEC6"); }); bx.forEach((b, i) => { const k = i ? 1 : -1; seg1(K, [b + k * 6, FT - 5], [b + k * 6, sy + 12], OUTL, 4); seg1(K, [b + k * 6, FT - 6], [b + k * 6, sy + 12], "#B69CFF", 2); }); armW(K, n, [x + 3, Y + 42], [x + 7, sy + 1], 7); armW(K, n, [x + 33, Y + 42], [x + 29, sy + 1], 7); }
      }, (g) => ["Muse", "ChatGPT", "Claude", "Grok Bot"].forEach((s, i) => put(cardN(g, [s], 23, 136, 36), CX[i] * 3, 431)));
    },
  };

  SC.jobs = {
    dur: 12.6, still: 11.2,
    build(svg, api) {
      const X = [1, 51, 101, 151], LT = (i) => 0.25 + i * 0.22, A = [1.5, 3.5, 5.8, 8.2], LB = [2.2, 4.4, 7.4, 9];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; R(0, 0, SW, SH, "#DCE4F8"); for (let y = 5, k = 0; y < 143; y += 6, k++) { R(0, y, SW, 1, "#CDD8F2"); for (let x = (k % 2) * 8 + 3; x < SW; x += 16) R(x, y - 5, 1, 5, "#CDD8F2"); } R(0, 143, SW, 7, "#E6D3B3"); R(0, 143, SW, 1, "#B8A27E");
        X.forEach((x, i) => {
          const n = WHO[i], g = x + 6, u = t - A[i], idle = u > 0 ? Math.floor(t * 1.6 + i * 0.7) % 3 === 0 ? 1 : 0 : 0, gy = 31 + idle;
          /* the same room four times */
          R(x + 3, 6, 42, 98, "#FFF6DC"); for (let a = x + 9; a < x + 45; a += 9) R(a, 6, 1, 74, "#FBEBC0"); pxDisc(K, x + 24, 44, 18, "#FFFBEC");
          if (i === 0) { box(x + 9, 9, 30, 17, "#BFE6CB"); R(x + 10, 17, 28, 2, "#FFFFFF"); R(x + 20, 10, 2, 15, "#FFFFFF"); R(x + 10, 21, 10, 4, "#BFDDF2"); pxDisc(K, x + 30, 14, 2, OUTL); P(x + 30, 17, OUTL); pxDisc(K, x + 30, 14, 1, "#6C8EF5"); }
          if (i === 1) { const s = u < 1 ? 0 : cl((u - 0.9) / 0.6) + Math.max(0, Math.floor((u - 2.4) / 2.4) + cl((((u - 2.4) % 2.4) - 0.9) / 0.6)) * (u > 2.4 ? 1 : 0), c = x + 24; pxDisc(K, c, 17, 9, OUTL); pxDisc(K, c, 17, 8, "#FFFFFF"); [[0, -7], [7, 0], [0, 7], [-7, 0]].forEach(([a, b]) => P(c + a, 17 + b, "#8E949E")); const m = s * Math.PI * 2 - Math.PI / 2, h = (s / 6) * Math.PI * 2 - 0.4; seg1(K, [c, 17], [c + Math.cos(m) * 6, 17 + Math.sin(m) * 6], OUTL); seg1(K, [c, 17], [c + Math.cos(h) * 4, 17 + Math.sin(h) * 4], OUTL, 2); }
          if (i === 2) cal(K, x + 12, 9, 24, 18, 7); if (i === 3) board3(K, x + 9, 9, 30, 17);
          fig(K, n, g, gy, i === 1 ? 0 : i === 2 ? (u > 0 && u < 1.8 ? (Math.floor(u / 0.3) % 2 ? 1 : -1) : 0) : 0);
          /* the same desk four times */
          box(x + 1, 80, 46, 17, "#EED3AC"); R(x + 3, 81, 42, 1, "#FBE9CC"); box(x + 1, 96, 46, 12, "#C29468"); R(x + 3, 97, 42, 1, "#DDB98D");
          if (i === 0) { /* phone to the ear, then the parcel */
            const k = io(cl(u / 0.5)), hx = lerp(g + 30, g + 34, k), hy = lerp(84, gy + 27, k); if (k < 0.5) ph(K, Math.round(hx) - 3, Math.round(hy) - 9, 7, 12, 0); else { const a = Math.floor(t * 4) % 3; ph(K, Math.round(hx) - 2, Math.round(hy) - 12, 6, 13); if (u > 0.6) R(Math.round(hx) + 0, Math.round(hy) - 9 + a * 2, 2, 1, "#FFFFFF"); } armW(K, n, [g + 32, gy + 48], [hx, hy]);
            const p = cl((u - 1) / 0.5), q = u - 1.5, py = 80 + (q > 0 && q < 0.25 ? -Math.round(Math.sin((q / 0.25) * Math.PI) * 3) : 0); if (p > 0) parcel(K, Math.round(lerp(x - 20, x + 5, oc(p))), Math.round(py - Math.sin(p * Math.PI) * 6), 19, 14);
            const p2 = cl((u - 4.6) / 0.5); if (p2 > 0) parcel(K, Math.round(lerp(x - 16, x + 8, oc(p2))), Math.round(lerp(78, 71, p2) - Math.sin(p2 * Math.PI) * 5), 13, 10); armW(K, n, [g + 4, gy + 47], [g + 3, 80]); }
          if (i === 1) { /* one binder, page after page */
            const c = x + 24, turnAt = (v) => (v < 0 ? 0 : cl(v / 0.7)), v = u < 1.9 ? u - 0.2 : ((u - 1.9) % 2.4), k = u < 0 ? 0 : io(turnAt(v)), no = u < 0 ? 0 : u < 1.9 ? 1 : 2 + Math.floor((u - 1.9) / 2.4); box(c - 20, 79, 41, 17, "#6C8EF5"); box(c - 18, 80, 18, 14, "#FFFFFF"); box(c + 1, 80, 18, 14, "#FFFFFF");
            const L = (x0, s) => [0, 1, 2].forEach((j) => R(x0, 83 + j * 3, 7 + ((j * 3 + s * 5) % 6), 1, j ? "#B8BEC6" : SHC[(s + 1) % 4])); L(c - 15, k < 1 ? no : no + 1); L(c + 4, no + (k > 0 ? 2 : 1)); [82, 87, 92].forEach((y) => { R(c - 2, y, 5, 1, OUTL); R(c - 1, y, 3, 1, "#C9CFD6"); });
            let hp = [c + 15, 92]; if (k > 0 && k < 1) { const e = lerp(18, -18, k), l = Math.sin(k * Math.PI) * 9; poly(K, [[c, 80], [c + e, 80 - l], [c + e, 93 - l], [c, 93]], "#FFFFFF"); hp = [c + e, 90 - l]; } armW(K, n, [g + 4, gy + 47], [g + 1, 89]); armW(K, n, [g + 32, gy + 47], [clampX(hp[0], g + 6, g + 33), hp[1]]); }
          if (i === 2) { /* a pile into two trays, one sheet beside the cup */
            const TX = [x + 4, x + 32], at0 = (e) => [x + 18 + (e % 3), 85 - e * 2]; [0, 1].forEach((s) => box(TX[s], 88, 13, 4, "#8E949E")); let H = null;
            for (let e = 0; e < 6; e++) { const s = e % 2, z = Math.floor(e / 2), o = 5 - e, w = cl((u - 0.2 - e * 0.27) / 0.27), a = at0(o), to = [TX[s], 78 + z * 3]; if (w >= 1) env(K, to[0], to[1], 13, 9); }
            for (let e = 5; e >= 0; e--) { const s = e % 2, z = Math.floor(e / 2), o = 5 - e, w = cl((u - 0.2 - e * 0.27) / 0.27), a = at0(o), to = [TX[s], 78 + z * 3]; if (w <= 0) env(K, a[0], a[1], 13, 9); else if (w < 1) { const p = [lerp(a[0], to[0], w), lerp(a[1], to[1], w) - Math.sin(w * Math.PI) * 5]; H = [p, s]; } }
            [0, 1].forEach((s) => { box(TX[s], 89, 13, 6, "#C9CFD6"); R(TX[s] + 1, 90, 11, 1, "#EEF0F4"); });
            const b = io(cl((u - 2) / 0.5)); if (b > 0) { const y = Math.round(lerp(66, 80, b)); box(x + 18, y, 13, 15, "#FFFFFF"); [0, 1, 2, 3].forEach((j) => R(x + 20, y + 3 + j * 3, j === 3 ? 4 : 5 + ((j + Math.floor(t * 2)) % 4), 1, j ? "#B8BEC6" : "#6C8EF5")); }
            const cu = oc(cl((u - 1.8) / 0.4)); if (cu > 0) cup(K, x + 34, Math.round(lerp(82, 70, cu)), t);
            if (H) { const [p, s] = H; env(K, p[0], p[1], 13, 9); armW(K, n, s ? [g + 32, gy + 47] : [g + 4, gy + 47], [p[0] + 6, p[1] + 1], 6); } else if (b > 0 && b < 1) armW(K, n, [g + 32, gy + 47], [x + 31, lerp(66, 80, b) + 5], 6); else if (b >= 1) { armW(K, n, [g + 3, gy + 46], [x + 18, 84], 6); } else { armW(K, n, [g + 4, gy + 47], [g + 11, 86], 6); armW(K, n, [g + 32, gy + 47], [g + 26, 86], 6); } }
          if (i === 3) { /* three small bots, one sheet */
            const B = [x + 10, x + 24, x + 38], lp = 3.2, v = u < 0 ? 0 : u % lp, st = [0.2, 1.1, 2]; let w = 0, f = -1; if (v > 0.8 && v < 1.1) { f = (v - 0.8) / 0.3; } else if (v >= 1.1 && v < 1.7) w = 1; else if (v >= 1.7 && v < 2) { w = 1; f = (v - 1.7) / 0.3; } else if (v >= 2) w = 2;
            const sx = f >= 0 ? lerp(B[w], B[w + 1], io(f)) : B[w], sy = 65 - (f >= 0 ? Math.sin(f * Math.PI) * 3 : 0), hold = (b) => b === w || (f >= 0 && b === w + 1); B.forEach((b, j) => { helper(K, b, 95 - (hold(j) && f < 0 ? Math.floor(t * 4) % 2 : 0), 11, { d: j < w ? 1 : j > w ? -1 : 0 }); if (hold(j)) { [-6, 6].forEach((d) => R(b + d - (d < 0 ? 0 : 1), 77, 2, 12, OUTL)); } });
            const X0 = Math.round(sx) - 6, Y0 = Math.round(sy); box(X0, Y0, 13, 13, "#FFFFFF"); st.forEach((a, j) => { if (u > 0 && v > a + 0.35) R(X0 + 3, Y0 + 3 + j * 3, 7, 2, SHC[j]); }); }
          /* the blind goes up when the light goes on */
          const o = oc(cl((t - LT(i)) / 0.55)), h = Math.round(98 * (1 - o)); if (h > 0) { R(x + 3, 6, 42, h, "#EEF1FA"); for (let y = 10; y < 6 + h; y += 5) R(x + 3, y, 42, 1, "#D6DDEF"); R(x + 3, 5 + h, 42, 1, OUTL); }
        });
        /* frames, all the same size, over everything */
        R(0, 3, 1, 105, "#DCE4F8"); X.forEach((x) => { const fr = (d, c) => { R(x + d, 3 + d, 48 - d * 2, 1, c); R(x + d, 107 - d, 48 - d * 2, 1, c); R(x + d, 3 + d, 1, 105 - d * 2, c); R(x + 47 - d, 3 + d, 1, 105 - d * 2, c); }; fr(0, OUTL); fr(1, "#FFFFFF"); fr(2, OUTL); }); [49, 99, 149, 199].forEach((x) => R(x, 3, x > 198 ? 1 : 2, 105, "#DCE4F8"));
      }, (g) => {
        X.forEach((x, i) => put(cardN(g, [NAME[i]], 22, 176, 38), (x + 24) * 4, 454)); const J = [["errands", "and calls"], ["one standing", "job"], ["inbox and", "meetings"], ["several", "bots"]].map((l) => cardN(g, l, 22, 176, 68, "#FFE08C"));
        return (t) => J.forEach((q, i) => popPut(q, t, LB[i], (X[i] + 24) * 4, 525));
      });
    },
  };

  SC.test = {
    dur: 11.8, still: 11.2,
    build(svg, api) {
      const C = [15, 42, 69, 96], S = [60, 80, 100, 120], FOUR = ["dwight", "phyllis", "kevin", "stanley"], RT = [2.5, 1.9, 4, 3.1], G = 5.4, PIN = 9.4, PX = 72, PY = 76, LY = [21, 37, 53, 69], ST = (s) => G + s * 0.95, OK4 = [[1, 1, 0, 1], [1, 1, 1, 0], [0, 1, 1, 1], [0, 1, 1, 1]], cardH = (t) => Math.round(82 * oc(cl((t - 4.5) / 0.7)));
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 68); R(0, 0, SW, 63, "#EEF7F2"); for (let x = 7; x < SW; x += 14) R(x, 0, 1, 63, "#DDEFE5");
        /* four small desks, no names */
        C.forEach((c, i) => { const busy = t > 1.6 + i * 0.12 && t < RT[i], b = busy ? Math.floor(t * 6 + i) % 2 : 0; R(c - 12, 67, 26, 2, "rgba(38,34,46,0.2)"); K.agent(FOUR[i], c - 9, 21 + b, 27 - b); kind(K, FOUR[i], c - 9, 21 + b); box(c - 12, 47, 25, 4, "#DDB98D"); R(c - 11, 48, 23, 1, "#EED3AC"); box(c - 10, 50, 21, 17, "#A37853"); R(c - 9, 51, 19, 1, "#C29468"); if (t > 1.55 + i * 0.15 && t < RT[i]) { box(c - 7, 43, 14, 7, "#FFFFFF"); R(c - 5, 45, 9, 1, SHC[i]); R(c - 5, 47, 2 + (Math.floor(t * 7 + i) % 8), 1, "#8E949E"); } });
        /* the score card comes down */
        const h = cardH(t); if (h > 0) { R(115, 5 + h, 84, 2, "rgba(38,34,46,0.15)"); box(114, 4, 85, h, "#FFFFFF"); if (h > 12) { R(115, 5, 83, 7, "#DCE8FF"); R(115, 12, 83, 1, OUTL); [0, 1, 2, 3].forEach((s) => box(164 + s * 8, 6, 7, 5, SHC[s])); } LY.forEach((y, l) => { if (y + 8 < h + 2) { if (l < 3) R(118, y + 8, 77, 1, "#DDE2EC"); [0, 1, 2, 3].forEach((s) => { const a = ST(s) + 0.2 + l * 0.18; if (t > a) { const r = pop(t, a) > 0.6 ? 3 : 2; pxDisc(K, 167 + s * 8, y, r, OK4[s][l] ? OUTL : "#8E949E"); pxDisc(K, 167 + s * 8, y, r - 1, OK4[s][l] ? SHC[s] : "#FFFFFF"); } }); } }); if (t < PIN + 0.45) { rbox(112, 1 + h, 88, 5, "#C9CFD6"); R(113, 2 + h, 86, 1, "#EEF0F4"); } rbox(112, 2, 88, 4, "#8E949E"); }
        /* the person */
        const pin = t > PIN ? io(cl((t - PIN) / 0.4)) : 0; fig(K, YOU, PX, PY, t < 2 ? -1 : t < G ? (Math.floor(t * 1.5) % 2 ? 1 : -1) : t < PIN ? 0 : 1);
        box(-2, 124, 204, 30, "#EED3AC"); R(0, 125, SW, 1, "#FBE9CC"); R(0, 146, SW, 4, "#C29468"); R(0, 146, SW, 1, OUTL);
        /* four copies of the card go out */
        C.forEach((c, i) => { const u = cl((t - 0.75 - i * 0.15) / 0.65); if (u > 0 && u < 1) { const p = qb([44, 104], [lerp(44, c, 0.5), 66], [c, 45], io(u)); box(Math.round(p[0]) - 7, Math.round(p[1]) - 4, 14, 8, "#FFFFFF"); R(Math.round(p[0]) - 5, Math.round(p[1]) - 2, 9, 1, SHC[i]); } });
        /* the answers come back, each at its own time */
        S.forEach((s, i) => { const u = cl((t - RT[i]) / 0.7); if (u <= 0) return; const k = io(u), p = qb([C[i], 45], i < 2 ? [34, 108] : [170, 104], [s, 136], k), w = Math.round(lerp(14, 18, k)), hh = Math.round(lerp(8, 19, k)), x = Math.round(p[0] - w / 2), y = Math.round(p[1] - hh / 2); box(x, y, w, hh, "#FFFFFF"); R(x + 1, y + 1, w - 2, 3, SHC[i]); if (hh > 14) [0, 1, 2, 3].forEach((j) => R(x + 3, y + 6 + j * 3, [[11, 9, 12, 6], [12, 7, 10, 9], [8, 12, 11, 5], [10, 12, 6, 8]][i][j], 1, "#A9AFBA")); });
        /* card in the hand at first, then it stands on the desk */
        const dn = io(cl((t - 1.7) / 0.4)); if (dn < 1) garm(K, YOU, [PX + 3, PY + 46], [lerp(62, 68, dn), lerp(108, 124, dn)]);
        /* the glass over the sheets */
        const go = io(cl((t - G + 0.4) / 0.4)) * (1 - io(cl((t - ST(4) + 0.1) / 0.35))); if (go > 0) { let q = 0; for (let s = 1; s < 4; s++) q += io(cl((t - ST(s) + 0.1) / 0.22)); const cx = lerp(S[0], S[3], q / 3), right = q > 1.5, hp = [right ? 110 : 70, 124], sh = right ? [PX + 33, PY + 45] : [PX + 3, PY + 45], cy = lerp(112, 136, go) + Math.sin(t * 6); const dx = hp[0] - cx, dy = hp[1] - cy, l = Math.hypot(dx, dy) || 1; seg1(K, [cx + (dx / l) * 9, cy + (dy / l) * 9], hp, OUTL, 5); seg1(K, [cx + (dx / l) * 9, cy + (dy / l) * 9], hp, "#A37853", 3); band(K, Math.round(cx), Math.round(cy), 10, 7, OUTL); band(K, Math.round(cx), Math.round(cy), 9, 8, "#C9CFD6"); pxDisc(K, Math.round(cx), Math.round(cy), 7, "rgba(169,221,247,0.35)"); garm(K, YOU, sh, hp); }
        /* the pin */
        if (pin > 0) { const hx = lerp(112, 121, pin), hy = lerp(118, 90, pin); if (t > PIN + 0.4) { pxDisc(K, 121, 81, 3, OUTL); pxDisc(K, 121, 81, 2, "#FFCA54"); P(120, 80, "#FFF3CF"); } else { pxDisc(K, Math.round(hx), Math.round(hy) - 8, 3, OUTL); pxDisc(K, Math.round(hx), Math.round(hy) - 8, 2, "#FFCA54"); } garm(K, YOU, [PX + 33, PY + 45], [hx - 2, hy]); }
      }, (g) => {
        const A = cardN(g, ["same task"], 22, 132, 56), L = ["facts right", "sources open", "stopped to ask", "minutes saved"].map((s) => { const q = el("g", {}, g); txt(q, 0, 7, s, { "font-size": 20.5, "font-weight": 700, fill: OUTL }); return q; });
        return (t) => { const k = io(cl((t - 1.7) / 0.4)), up = oc(cl((t + 0.15) / 0.4)); put(A, lerp(176, 84, k), lerp(lerp(470, 408, up), 470, k)); const h = cardH(t); L.forEach((q, l) => { see(q, LY[l] + 8 < h + 2 ? 1 : 0); put(q, 472, LY[l] * 4); }); };
      });
    },
  };

  SC.hatch = {
    dur: 12, still: 11.4,
    build(svg, api) {
      const WR = 1.2, GO = 2.6, WK = 4.2, BU = 6.2, UP = 7.6, S2 = 9.2, GX = 34, GY = 68, D = [[128, "stanley"], [156, "phyllis"], [184, "dwight"]], DY = 13;
      const brief = (t) => { if (t < WR) return null; const a = io(cl((t - GO) / 0.7)), b = io(cl((t - GO - 0.8) / 0.7)); if (b > 0) { const p = qb([107, 100], [106, 62], [139, 46], b); return [p[0], p[1]]; } return [lerp(74, 107, a), lerp(106, 100, a)]; };
      const bund = (t) => { if (t < BU) return null; const a = io(cl((t - BU - 0.4) / 0.7)), b = io(cl((t - UP) / 0.7)); if (b > 0) return qb([97, 101], [80, 100], [78, 60], b); return qb([156, 128], [114, 134], [97, 101], a); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox, vgrad } = K;
        /* the street */
        vgrad(0, 0, 91, 122, "#BFE0F7", "#FFF9E6", 9); [[2, 78, 20, 44], [20, 66, 17, 56], [36, 84, 22, 38], [57, 72, 16, 50], [72, 88, 18, 34]].forEach(([x, y, w, h], j) => { R(x, y, w, h, j % 2 ? "#D9E2F3" : "#E4EAF6"); for (let b = y + 5; b < 116; b += 8) for (let a = x + 3; a < x + w - 3; a += 6) R(a, b, 3, 4, "#F6F8FC"); }); [[12, 30], [56, 24]].forEach(([x, y]) => { R(x, y, 20, 4, "#FFFFFF"); R(x + 4, y - 3, 11, 3, "#FFFFFF"); });
        R(0, 122, 91, 28, "#E6D3B3"); R(0, 122, 91, 1, "#B8A27E"); R(0, 123, 91, 1, "#F6EAD4"); for (let x = 10; x < 91; x += 20) R(x, 124, 1, 26, "#CDB896"); R(0, 138, 91, 1, "#CDB896");
        /* the office */
        R(104, 0, 96, 122, "#FFF6DC"); for (let x = 112; x < SW; x += 12) R(x, 0, 1, 117, "#FBEBC0"); R(104, 117, 96, 5, "#E2CBA3"); R(104, 122, 96, 28, "#D9B486"); R(104, 122, 96, 1, "#B9976F"); for (let y = 129; y < SH; y += 7) R(104, y, 96, 1, "#C9A57A");
        R(116, 73, 80, 2, "rgba(38,34,46,0.12)"); box(114, 19, 82, 54, "#C29468"); box(117, 22, 76, 48, "#FCFAF4"); R(161, 25, 1, 42, "#E3E0EA"); [[165, 29, "#C9D7FF"], [179, 29, "#BFF0D8"], [165, 47, "#E6DEFF"]].forEach(([x, y, c]) => { box(x, y, 11, 12, c); R(x + 2, y + 4, 7, 1, "#8E949E"); R(x + 2, y + 7, 5, 1, "#8E949E"); });
        /* the wall between, cut open */
        box(90, -2, 15, 154, "#E3B98A"); for (let y = 4, k = 0; y < 150; y += 6, k++) { R(91, y, 13, 1, "#F2DDBB"); R(k % 2 ? 95 : 100, y - 5, 1, 5, "#F2DDBB"); }
        box(90, 88, 15, 26, "#FFFBEC"); R(90, 89, 1, 23, "#F3EFE0"); R(104, 89, 1, 23, "#FFF6DC"); box(87, 85, 21, 5, "#6C8EF5"); R(88, 86, 19, 1, "#A9BEFF"); box(74, 111, 37, 4, "#6C8EF5"); R(75, 112, 35, 1, "#A9BEFF"); poly(K, [[78, 115], [88, 115], [88, 124]], "#4B68C4");
        /* three agents, three desks: one reads, one writes, one checks */
        const on = t > WK, K0 = K, Q = { ...K0, R: (x, y, w, h, c) => K0.R(x, y + DY, w, h, c), P: (x, y, c) => K0.P(x, y + DY, c), box: (x, y, w, h, c, l) => K0.box(x, y + DY, w, h, c, l), rbox: (x, y, w, h, c, l) => K0.rbox(x, y + DY, w, h, c, l), agent: (n, x, y, k) => K0.agent(n, x, y + DY, k) }; ((K) => { const { R, P, box } = K; D.forEach(([c, n], i) => { const b = on ? Math.floor(t * 3 + i * 0.6) % 4 === 0 ? 1 : 0 : 0; R(c - 13, 134, 28, 2, "rgba(38,34,46,0.2)"); K.agent(n, c - 9, 82 + b, 27); kind(K, n, c - 9, 82 + b); if (on) [5, 10].forEach((q) => { R(c - 9 + q, 91 + b, 2, 1, "#FAF8F4"); }); if (on) [5, 10].forEach((q) => P(c - 9 + q + (i === 2 ? 1 : 0), 91 + b, OUTL)); box(c - 13, 108, 27, 4, "#DDB98D"); R(c - 12, 109, 25, 1, "#EED3AC"); box(c - 11, 111, 23, 23, "#A37853"); R(c - 10, 112, 21, 1, "#C29468");
          if (i === 0) { const y = on ? 99 : 103; box(c - 6, y, 13, 11, "#FFFFFF"); R(c - 4, y + 3, 9, 1, "#6C8EF5"); R(c - 4, y + 5, 7, 1, "#B8BEC6"); R(c - 4, y + 7, 8, 1, "#B8BEC6"); arm(K, n, [c - 8, 103], [c - 6, 107]); arm(K, n, [c + 9, 103], [c + 7, 107]); }
          if (i === 1) { box(c - 7, 105, 14, 5, "#FFFFFF"); const w = on ? Math.floor(t * 6) % 8 : 0; R(c - 5, 107, w, 1, "#6C8EF5"); seg1(K, [c - 4 + w, 106], [c + w, 101], OUTL); arm(K, n, [c + 8, 102], [c + 1 + w, 102]); }
          if (i === 2) { box(c - 8, 105, 13, 5, "#FFFFFF"); R(c - 6, 107, 8, 1, "#B8BEC6"); const m = on ? Math.round(Math.sin(t * 3) * 3) : 0, cx = c - 2 + m, cy = 103; seg1(K, [cx + 3, cy + 1], [cx + 8, cy + 3], OUTL, 2); band(K, cx, cy, 4, 3, OUTL); pxDisc(K, cx, cy, 3, "#DFF2FF"); arm(K, n, [c + 9, 102], [cx + 9, cy + 3]); } }); })(Q);
        /* who walks by */
        const f = oc(cl((t - 7.1) / 1)); if (t > 7.1) { const x = Math.round(lerp(-40, -3, f)); R(x + 4, 132, 32, 2, "rgba(38,34,46,0.22)"); fig(K, YOU, x, GY - (f < 1 ? Math.floor(t * 8) % 2 : 0), 1); }
        /* the agent outside: phone in one hand, notebook on the ledge */
        const wk = oc(cl(t / 0.95)), x = Math.round(lerp(-44, GX, wk)), y = GY - (wk < 1 ? Math.floor(t * 8) % 2 : 0), b = brief(t), u = bund(t), ls = [x + 4, y + 46], rs = [x + 32, y + 46]; R(x + 4, 132, 32, 2, "rgba(38,34,46,0.22)"); fig(K, OUT, x, y, t > UP + 0.4 ? -1 : t > 1 ? 1 : 0);
        const nb = wk < 1 ? [x + 34, y + 44] : [82, 107]; if (wk < 1) { box(nb[0] - 8, nb[1] - 6, 16, 12, "#FFCA54"); R(nb[0] - 5, nb[1] - 3, 10, 3, "#FFF3CF"); garm(K, OUT, rs, [nb[0], nb[1] + 5]); } else { box(75, 108, 15, 4, "#FFCA54"); R(76, 109, 13, 1, "#FFFFFF"); }
        garm(K, OUT, ls, [x - 1, y + 52]); K.rbox(x - 6, y + 32, 10, 17, "#3A3843"); R(x - 5, y + 34, 8, 12, "#FFE08C"); R(x - 3, y + 36, 4, 1, "#C29468"); R(x - 3, y + 39, 4, 1, "#C29468"); rbox(x - 6, y + 47, 10, 8, tint(OUT, 8, 10));
        /* the sheet, then the hand that writes and pushes */
        const bs = (cx, cy) => { cx = Math.round(cx); cy = Math.round(cy); box(cx - 17, cy - 8, 34, 16, "#FFFFFF"); };
        if (b) { bs(b[0], b[1]); if (b[1] < 47) { pxDisc(K, 139, 39, 2, OUTL); pxDisc(K, 139, 39, 1, "#FFCA54"); } if (t < GO) { const w = cl((t - WR - 0.1) / 1), px = lerp(62, 86, w), py = 108 + (Math.floor(t * 10) % 2); if (t < WR + 0.75) R(62, 107, Math.round(24 * w), 1, "#6C8EF5"); seg1(K, [px, py], [px + 4, py + 7], OUTL, 2); garm(K, OUT, rs, [px + 4, py + 9]); } }
        const push = t > GO && t < GO + 0.75; if (push) garm(K, OUT, rs, [Math.min(86, b[0] - 14), 107]);
        /* a second sheet comes off the notebook and follows */
        const s2 = cl((t - S2) / 0.5), s3 = io(cl((t - S2 - 0.6) / 1)); if (s2 > 0) { const h = Math.max(3, Math.round(14 * s2)), cx = Math.round(lerp(82, 97, s3)); box(cx - 10, 111 - h, 20, h, "#FFFFFF"); [3, 6, 9].forEach((d, i) => { if (h - d > 3) R(cx - 7, 111 - h + d, [13, 10, 12][i], 1, i ? "#B8BEC6" : "#6C8EF5"); }); }
        /* the bundle and the hand that lifts it */
        if (u) { const cx = Math.round(u[0]), cy = Math.round(u[1]); box(cx - 11, cy - 11, 26, 18, "#FFFFFF"); box(cx - 13, cy - 9, 26, 18, "#BFF0D8"); R(cx - 12, cy - 8, 24, 1, "#E4FAEF"); box(cx - 11, cy - 5, 22, 10, "#FFFFFF"); if (t > UP - 0.3) { const k = io(cl((t - UP + 0.3) / 0.3)), hp = [lerp(76, cx, k), lerp(112, cy + 11, k)]; garm2(K, OUT, rs, [lerp(74, 81, k), lerp(114, 104, k)], hp); } } else if (!push && wk >= 1 && t > GO) garm(K, OUT, rs, [76, 108]);
        if (u && t <= UP - 0.3) garm(K, OUT, rs, [76, 108]);
      }, (g) => {
        pl(g, 182, 34, "personal agent outside", { size: 21, fill: "#FFE08C" }); pl(g, 610, 34, "office of agents inside", { size: 21, fill: "#BFF0D8" }); const q = (s, z) => { const e = el("g", {}, g); word(e, 0, 0, s, z); return e; }, A = q("short brief", 21), B = q("result", 22);
        return (t) => { const b = brief(t), u = bund(t); see(A, b && t > WR + 0.75 ? 1 : 0); if (b) put(A, Math.round(b[0]) * 4, Math.round(b[1]) * 4); see(B, u ? 1 : 0); if (u) put(B, Math.round(u[0]) * 4, Math.round(u[1]) * 4); };
      });
    },
  };

  /* ---- player ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let off = 0, raf = 0, seen = false, held = calm;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const frame = () => { const now = clock(); draw(held ? sc.still : (((now + off) % sc.dur) + sc.dur) % sc.dur, now); };
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !held) raf = requestAnimationFrame(tick); };
    const api = { now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, hold: () => { held = true; tick(); }, poke: () => { held = false; tick(); }, redraw: () => frame() };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
