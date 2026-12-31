/* Bright coded scenes for "How to use Grok Bot". Vanilla JS, no library.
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

  /* page helpers */
  const seg1 = (K, a, b, c, w = 1) => { const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])))), o = Math.floor(w / 2); for (let i = 0; i <= n; i++) K.R(Math.round(a[0] + ((b[0] - a[0]) * i) / n) - o, Math.round(a[1] + ((b[1] - a[1]) * i) / n) - o, w, w, c); };
  const poly = (K, pts, fill, line = OUTL) => {
    const ys = pts.map((p) => p[1]);
    for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
      const X = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], m = y + 0.5; if (p[1] > m !== q[1] > m) X.push(p[0] + ((m - p[1]) / (q[1] - p[1])) * (q[0] - p[0])); });
      X.sort((a, b) => a - b); for (let i = 0; i + 1 < X.length; i += 2) K.R(Math.round(X[i]), y, Math.round(X[i + 1]) - Math.round(X[i]) + 1, 1, fill);
    }
    if (line) pts.forEach((p, i) => seg1(K, p, pts[(i + 1) % pts.length], line));
  };
  const tint = (n, i, j) => { const k = CAST[n].r[j].charCodeAt(i); return CAST[n].p[k >= 97 ? k - 97 : k - 65 + 26]; };
  const pop = (t, a) => { const k = cl((t - a) / 0.35); return k <= 0 ? 0 : bk(k); };
  /* a cast member at twice the size, corners smoothed. nod lowers the head by a few pixels */
  const giant = (K, n, x, y, nod = 0) => {
    const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); };
    const part = (j0, j1, dy) => { for (let j = j0; j < j1; j++) for (let i = 0; i < 18; i++) {
      const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1);
      const q = [c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p, d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p];
      q.forEach((v, k) => { if (v) K.P(x + i * 2 + (k % 2), y + dy + j * 2 + (k > 1 ? 1 : 0), v); });
    } };
    part(nod ? 17 : 0, 32, 0); if (nod) part(0, 18, nod);
  };
  /* the eyes: d turns them left or right, up lifts the pupils */
  const look = (K, x, y, d, s = 1, up = 0) => [5, 10].forEach((c) => { K.R(x + c * s, y + 9 * s, 2 * s, s, "#FAF8F4"); K.R(x + (d > 0 ? c + 1 : c) * s, y + 9 * s - up, s, s, OUTL); });
  const fig = (K, n, x, y, d = 0, up = 0, nod = 0) => { giant(K, n, x, y, nod); if (d) look(K, x, y + nod, d, 2, up); };
  const hand = (K, n, b) => K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10));
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); hand(K, n, b); };
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* the same painter, cut to a rectangle */
  const clip = (K, x0, y0, x1, y1) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.max(x, x0), b = Math.max(y, y0), c = Math.min(x + w, x1), d = Math.min(y + h, y1); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, MI = { c: "#7FD8AE", l: "#D3F6E5" }, YE = { c: "#FFD978", l: "#FFF3CC" };
  const F0 = Math.floor, mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  const dot2 = (K, p, c) => { pxDisc(K, Math.round(p[0]), Math.round(p[1]), 3, OUTL); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 2, c); };
  /* the Bot of this page, bare headed: 27 wide, 41 high. aL and aR are the points its hands hold, oh gives it an open mouth */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, step = 0, oh = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); dot2(K, b, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); if (!aL) limb(-1); if (!aR) limb(1);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l);
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, C.l)); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (oh) { R(cx - 1 + d, foot - 28, 3, 4, OUTL); P(cx + d, foot - 26, "#8E949E"); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l));
    if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  /* a rectangle with round corners and a dark line */
  const rrect = (K, x, y, w, h, r, fill, line = OUTL) => { for (let j = 0; j < h; j++) { const q = j < r ? r - j - 0.5 : j >= h - r ? j - (h - r) + 0.5 : 0, d = q ? Math.round(r - Math.sqrt(Math.max(0, r * r - q * q))) : 0; K.R(x + d, y + j, w - d * 2, 1, line); } if (fill) { x += 1; y += 1; w -= 2; h -= 2; r -= 1; for (let j = 0; j < h; j++) { const q = j < r ? r - j - 0.5 : j >= h - r ? j - (h - r) + 0.5 : 0, d = q ? Math.round(r - Math.sqrt(Math.max(0, r * r - q * q))) : 0; K.R(x + d, y + j, w - d * 2, 1, fill); } } };
  /* the same painter, but every row is pushed sideways: this bends the tower */
  const lean = (K, f) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = 0; j < h; j++) K.R(x + f(y + j), y + j, w, 1, this.fillStyle); } });
  /* the upper half of an egg, with a dark line */
  const dome = (K, cx, y, rx, ry, c) => { for (let j = 0; j <= ry; j++) { const w = Math.round(rx * Math.sqrt(1 - Math.pow(j / (ry + 0.5), 2))); K.R(cx - w, y - j, w * 2 + 1, 1, OUTL); } for (let j = 0; j < ry; j++) { const w = Math.round((rx - 1) * Math.sqrt(1 - Math.pow(j / (ry - 0.5), 2)) || 0); if (w > 0) K.R(cx - w, y - j, w * 2 + 1, 1, c); } };
  /* ten hats, each drawn on its lowest point */
  const HATS = [
    /* a hard hat */ [9, (Q, x, y) => { dome(Q, x, y - 2, 15, 13, "#FFCA54"); Q.R(x - 2, y - 14, 5, 12, "#FFE08C"); Q.R(x - 3, y - 14, 1, 12, "#E3AF2E"); Q.R(x + 3, y - 14, 1, 12, "#E3AF2E"); Q.R(x - 10, y - 9, 2, 5, "#FFE9A8"); Q.rbox(x - 19, y - 3, 39, 4, "#FFCA54"); Q.R(x - 17, y - 2, 35, 1, "#FFE9A8"); }],
    /* a postman's cap */ [8, (Q, x, y) => { ell(Q, x, y - 9, 17, 6, OUTL); ell(Q, x, y - 9, 16, 5, "#6C8EF5"); Q.R(x - 10, y - 13, 9, 1, "#A9BEF5"); Q.box(x - 13, y - 7, 27, 6, "#4F6FD8"); Q.R(x - 12, y - 6, 25, 1, "#A9BEF5"); Q.box(x - 3, y - 11, 7, 6, "#FFCA54"); Q.rbox(x - 12, y - 2, 25, 3, "#3A3843"); }],
    /* a headset */ [4, (Q, x, y) => { for (let a = 180; a <= 360; a += 3) { const q = (a * Math.PI) / 180; Q.R(Math.round(x + Math.cos(q) * 20) - 1, Math.round(y + 2 + Math.sin(q) * 15) - 1, 4, 4, OUTL); } for (let a = 180; a <= 360; a += 3) { const q = (a * Math.PI) / 180; Q.R(Math.round(x + Math.cos(q) * 20), Math.round(y + 2 + Math.sin(q) * 15), 2, 2, "#E9EEF6"); } [-23, 16].forEach((d) => { Q.rbox(x + d, y, 8, 12, "#B69CFF"); Q.R(x + d + 2, y + 2, 2, 8, "#E6DEFF"); }); seg1(Q, [x - 19, y + 11], [x - 13, y + 15], OUTL, 2); Q.rbox(x - 14, y + 13, 6, 4, "#6E7480"); }],
    /* a cowboy hat */ [10, (Q, x, y) => { poly(Q, [[x - 11, y - 3], [x - 9, y - 13], [x - 4, y - 14], [x, y - 11], [x + 4, y - 14], [x + 9, y - 13], [x + 11, y - 3]], "#B98556"); Q.R(x - 10, y - 5, 21, 2, "#6B4A2E"); Q.R(x - 7, y - 12, 2, 6, "#D9A76A"); poly(Q, [[x - 22, y - 7], [x - 14, y - 3], [x + 14, y - 3], [x + 22, y - 7], [x + 17, y + 1], [x - 17, y + 1]], "#B98556"); Q.R(x - 15, y - 1, 30, 1, "#D9A76A"); }],
    /* an accountant's visor */ [7, (Q, x, y) => { Q.rbox(x - 13, y - 7, 27, 6, "#FFFFFF"); Q.R(x - 12, y - 4, 25, 2, "#D5DAE3"); for (let j = 0; j <= 6; j++) { const w = Math.round(17 * Math.sqrt(1 - Math.pow(j / 6.6, 2))); Q.R(x - w, y - 2 + j, w * 2 + 1, 1, OUTL); if (j && j < 6) { const v = Math.round(16 * Math.sqrt(1 - Math.pow(j / 5.7, 2)) || 0); Q.R(x - v, y - 2 + j, v * 2 + 1, 1, j < 2 ? "#A6E9C9" : "#5FC296"); } } }],
    /* a graduation cap */ [11, (Q, x, y) => { Q.box(x - 10, y - 6, 21, 7, "#4B5AA8"); poly(Q, [[x - 20, y - 8], [x, y - 13], [x + 20, y - 8], [x, y - 3]], "#5E70C8"); seg1(Q, [x, y - 8], [x + 14, y - 7], "#FFCA54"); Q.R(x + 14, y - 7, 1, 7, "#FFCA54"); Q.R(x + 12, y, 5, 5, OUTL); Q.R(x + 13, y, 3, 4, "#FFCA54"); }],
    /* a straw hat */ [8, (Q, x, y) => { dome(Q, x, y - 2, 11, 10, "#FFEDB8"); ell(Q, x, y - 1, 20, 3, OUTL); ell(Q, x, y - 1, 19, 2, "#FFEDB8"); Q.R(x - 10, y - 6, 21, 3, "#B69CFF"); for (let i = -16; i < 17; i += 4) Q.R(x + i, y - 1, 2, 1, "#E3C987"); }],
    /* a top hat */ [13, (Q, x, y) => { Q.box(x - 10, y - 16, 21, 15, "#4B4F5E"); Q.R(x - 8, y - 15, 2, 9, "#7F8494"); Q.R(x - 9, y - 6, 19, 3, MNT); Q.rbox(x - 16, y - 3, 33, 4, "#4B4F5E"); Q.R(x - 14, y - 2, 29, 1, "#7F8494"); }],
    /* a woolly hat */ [12, (Q, x, y) => { pxDisc(Q, x, y - 14, 4, OUTL); pxDisc(Q, x, y - 14, 3, "#FFFFFF"); dome(Q, x, y - 3, 12, 10, "#8FC3F7"); [-6, 0, 6].forEach((d) => Q.R(x + d, y - 10 + Math.abs(d) / 3, 1, 6, "#5FA3E6")); Q.rbox(x - 13, y - 5, 27, 6, "#DCEEFF"); for (let i = -10; i < 12; i += 4) Q.R(x + i, y - 4, 1, 4, "#8FC3F7"); }],
    /* a chef's hat */ [0, (Q, x, y) => { const D = [[-8, -11, 5], [8, -11, 5], [0, -14, 6]]; D.forEach(([a, b, r]) => pxDisc(Q, x + a, y + b, r + 1, OUTL)); Q.box(x - 10, y - 10, 21, 11, "#FFFFFF"); D.forEach(([a, b, r]) => pxDisc(Q, x + a, y + b, r, "#FFFFFF")); Q.R(x - 9, y - 7, 19, 1, "#C9D2E0"); [-5, 0, 5].forEach((d) => Q.R(x + d, y - 5, 1, 4, "#C9D2E0")); Q.R(x - 4, y - 11, 1, 3, "#DDE3EC"); Q.R(x + 5, y - 11, 1, 3, "#DDE3EC"); }],
  ];

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "How to use Grok Bot", (K, t) => {
        const { R, P, box, rbox } = K; hall(K, AW, AH, 112, "#EAF5FF", "#FCFEFF", "#DCEBF9"); R(0, 0, AW, 4, "#FFFFFF"); R(0, 4, AW, 1, OUTL); 
        /* a sunny window */
        const win = (x, y, w, h) => { box(x - 3, y - 3, w + 6, h + 6, "#DDB98D"); K.vgrad(x, y, w, h, "#9BD2F8", "#FFF6DC", 6); const G = clip(K, x, y, x + w, y + h), c = x + ((t * 4 + 14) % (w + 40)) - 22; pxDisc(G, c, y + 13, 4, "#FFFFFF"); pxDisc(G, c + 7, y + 11, 6, "#FFFFFF"); pxDisc(G, c + 14, y + 13, 4, "#FFFFFF"); R(x - 1, y - 1, w + 2, 1, OUTL); R(x - 1, y - 1, 1, h + 2, OUTL); R(x + w, y - 1, 1, h + 2, OUTL); R(x - 1, y + h, w + 2, 1, OUTL); box(x + (w >> 1) - 2, y - 1, 4, h + 2, "#DDB98D"); box(x - 6, y + h + 2, w + 12, 4, "#F2DDBD"); }; win(20, 18, 64, 46); win(276, 22, 34, 40);
        /* four Bots with bare heads wait in a line and look up */
        [[17, SK], [47, YE], [77, MI], [107, LI]].forEach(([x, C], i) => { const b = F0(t * 1.6 + i * 0.5) % 4 === 0 ? 1 : 0; R(x - 13, 142, 28, 2, SHD); robo(K, x, 142 - b, C, { d: 2, up: 3 }); });
        /* the desk */
        R(128, 145, 70, 2, SHD); box(131, 132, 5, 14, "#A37853"); box(192, 132, 5, 14, "#A37853"); box(127, 127, 74, 6, "#DDB98D"); R(128, 128, 72, 1, "#F2DDBD"); box(139, 132, 50, 8, "#C29468"); rbox(160, 134, 8, 3, "#FFCA54");
        /* the founder on a ladder */
        const px = 222, py = 24; R(216, 146, 52, 2, SHD); [[226, 220], [254, 261]].forEach(([a, b]) => { seg1(K, [a, 90], [b, 146], OUTL, 4); seg1(K, [a, 90], [b, 146], "#DDB98D", 2); }); [101, 113, 125, 137].forEach((y, i) => box(224 - i, y, 33 + i * 2, 4, "#C29468")); box(218, 87, 45, 5, "#DDB98D");
        /* the tower: bent to one side, and it sways a little */
        const B0 = 111, sw = Math.sin(t * 1.8) * 1.5, bend = (y) => Math.round(Math.pow(cl((B0 - y) / 95), 1.7) * (31 + sw)), T = lean(K, bend), X0 = 160; 
        /* one very small Bot under it all */
        { const x = X0, f = 127; R(x - 8, f - 1, 18, 1, SHD); rbox(x - 5, f - 5, 5, 5, MI.c); rbox(x + 1, f - 5, 5, 5, MI.c); rbox(x - 6, f - 10, 13, 6, MI.c); rbox(x - 8, f - 19, 17, 11, MI.c); R(x - 6, f - 17, 13, 7, "#FFFFFF"); R(x - 4, f - 15, 2, 3, OUTL); R(x + 3, f - 15, 2, 3, OUTL); R(x - 1, f - 11, 3, 1, OUTL); [[-1, -6], [1, 6]].forEach(([k, a]) => { const h = [x + k * 14, f - 17]; seg1(K, [x + a, f - 8], [x + k * 12, f - 10], OUTL, 4); seg1(K, [x + k * 12, f - 10], h, OUTL, 4); seg1(K, [x + a, f - 8], [x + k * 12, f - 10], MI.c, 2); seg1(K, [x + k * 12, f - 10], h, MI.c, 2); }); }
        let y = B0; HATS.forEach(([p, draw], i) => { if (i < 9) { draw(T, X0 + [0, 1, 0, -1, 1, -1, 1, 0, 1][i], y); y -= p; } });
        /* the top hat of the pile comes off between two fingers */
        const lf = Math.round((Math.sin(t * 1.8 + 1) + 1) * 1), hx = X0 + bend(y) + 4, hy = y - lf - 1; HATS[9][1](K, hx, hy);
        fig(K, "ryan", px, py, -1, 1); armW(K, "ryan", [px + 31, py + 45], [px + 36, py + 57]); const g = [hx + 15, hy - 4], sk = tint("ryan", 8, 10); armW(K, "ryan", [px + 5, py + 46], [g[0] + 9, g[1] + 4]); rbox(g[0] + 3, g[1] - 5, 10, 11, sk); [-5, 1].forEach((b) => { R(g[0] - 6, g[1] + b, 11, 4, OUTL); R(g[0] - 5, g[1] + b + 1, 11, 2, sk); });
        pxPlant(K, 294, 142);
      });
    },
  };

  /* the same painter, moved down */
  const down = (K, o) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { K.R(x, y + o, w, h, this.fillStyle); } });
  /* a letter: a sheet with a yellow stamp and grey lines. x, y is its middle, n how many lines are written */
  const sheet = (K, x, y, n = 4, w = 17, h = 19) => { x = Math.round(x); y = Math.round(y); const l = x - (w >> 1), u = y - (h >> 1); K.box(l, u, w, h, "#FFFFFF"); K.R(l + 2, u + 2, 4, 3, "#B69CFF"); for (let i = 0; i < 4; i++) { const k = cl(n - i); if (k > 0 && 7 + i * 3 < h - 2) K.R(l + 2, u + 7 + i * 3, Math.round((i === 3 ? w - 8 : w - 4) * k), 1, "#7F8BA3"); } };

  SC.train = {
    dur: 15.4, still: 14.8,
    build(svg, api) {
      const W = { a: "it drafts", b: "your yes", c: "it sends" };
      const WR = [0.4, 1.7], WE = [1.2, 2.5], MV = [1.25, 2.55], ME = [1.65, 2.95], RL = 3.2, RL2 = 4.3, SIT = 4.4, PW = 3.7, PW2 = 4.9, TK = [5.1, 7.4], UPT = [5.45, 7.75], RD = [5.85, 8.15], RE = [7, 9.3], BKT = [7.35, 9.65], ST = 9.9, ST2 = 10.3, FG = 10.6, LF = 10.8, LF2 = 11.4, GO1 = 11.7, GO2 = 12.7, TP = [12.9, 13.3], TP2 = [13.4, 13.8], LC = 13.7;
      const TT = 113, DX = [-41, -63], PV = [156, 90], BL = 28;
      const front = (t) => lerp(lerp(98, 124, mov(t, RL, RL2)), 178, mov(t, GO1, GO2));
      return pxStage(svg, api, (K0, t) => {
        hall(K0, SW, SH, 116, "#FFF9EA", "#FFFEF9", "#F8EDD0"); pane(K0, 48, 10, 44, 38); pane(K0, 104, 10, 44, 38); const K = down(K0, 14), { R, P, box, rbox } = K;
        const fr = Math.round(front(t)), roll = (t > RL && t < RL2) || (t > GO1 && t < GO2), wx = (i) => fr + DX[i];
        /* the Bot writes. Then it sits down and waits */
        const sit = mov(t, SIT, SIT + 0.3), bf = 115 + Math.round(sit * 7), WX = 17, WY = 104, busy = t < ME[1] + 0.3;
        const mvI = [0, 1].map((i) => mov(t, MV[i], ME[i])), wi = t < MV[0] ? 0 : 1, wk = run1(t, WR[wi], WE[wi]), wrt = t > WR[wi] && t < WE[wi], pen = [WX - 4 + ((wk * 4) % 1) * 8, WY - 2 + Math.floor(wk * 3.99) * 3];
        let bR = [WX + 12, 111], bL = [WX - 10, 108]; if (wrt) bR = [pen[0] + 5, pen[1] + 3]; [0, 1].forEach((i) => { if (mvI[i] > 0 && t < ME[i] + 0.35) { const q = lerp(WX, wx(i), mvI[i]), v = lerp(WY, 94, mvI[i]) - Math.sin(mvI[i] * Math.PI) * 4; bR = t > ME[i] ? [lerp(q + 4, WX + 12, mov(t, ME[i], ME[i] + 0.35)), lerp(v + 4, 111, mov(t, ME[i], ME[i] + 0.35))] : [q + 4, v + 4]; } });
        /* a tall stool shows that it sits */
        robo(K, WX, bf, SK, { d: busy ? (wrt ? 1 : 2) : 2, up: wrt ? -1 : 0, happy: t > TP2[0], aL: busy ? bL : [WX - 9, 111], aR: busy ? bR : [WX + 9, 111] });
        /* the letterbox */
        const LB = 178; { const hit = TP2.some((a) => t > a && t < a + 0.2) ? 1 : 0; rrect(K, LB, 76 + hit, 20, 37 - hit, 5, "#6C8EF5"); R(LB + 3, 78 + hit, 13, 1, "#C9D7FF"); R(LB + 16, 82, 2, 29, "#4F6FD8"); rbox(LB + 3, 84 + hit, 13, 5, OUTL); R(LB + 4, 85 + hit, 11, 1, "#4B4F5E"); box(LB + 5, 94, 10, 8, "#FFFFFF"); seg1(K, [LB + 6, 95], [LB + 9, 98], "#7F8BA3"); seg1(K, [LB + 13, 95], [LB + 10, 98], "#7F8BA3"); }
        /* the barrier: post, then the bar that turns up */
        const up = mov(t, LF, LF2), an = (up * 86 * Math.PI) / 180, tip = [PV[0] - Math.cos(an) * BL, PV[1] - Math.sin(an) * BL], on = (k) => [PV[0] - Math.cos(an) * BL * k, PV[1] - Math.sin(an) * BL * k], rest = (t < TK[0] || (t > BKT[0] + 0.3 && t < TK[1]) || t > BKT[1] + 0.3) && !(t > FG - 0.3 && t < LF2 + 0.5);
        const bar = () => { rbox(PV[0] - 3, 86, 7, 28, "#FFFFFF"); R(PV[0] - 2, 96, 5, 4, "#FFCA54"); R(PV[0] - 2, 104, 5, 4, "#FFCA54"); const e = [PV[0] + Math.cos(an) * 5, PV[1] + Math.sin(an) * 5]; seg1(K, e, tip, OUTL, 7); for (let i = 0; i < 6; i++) seg1(K, on(i / 6), on((i + 0.94) / 6), i % 2 ? "#FFFFFF" : "#FFCA54", 5); pxDisc(K, PV[0], PV[1], 3, OUTL); pxDisc(K, PV[0], PV[1], 2, "#B8BEC6"); };
        /* the person: comes in, reads every letter, then lifts the bar with one finger */
        const pi = run1(t, PW, PW2), sp = mov(t, ST, ST2), px = Math.round(lerp(lerp(206, 54, io(pi)), 88, sp)), wkg = (pi > 0 && pi < 1) || (sp > 0 && sp < 1) ? F0(t * 8) % 2 : 0, py = 44 - wkg, cx = px + 18, C = clip(K, 0, 0, SW, TT + 1);
        const held = [0, 1].map((i) => (t > TK[i] ? mov(t, UPT[i] - 0.05, RD[i]) * (1 - mov(t, RE[i], BKT[i])) : 0)), hi = held[0] > 0 ? 0 : held[1] > 0 ? 1 : -1, RP = [cx, 96], sway = (i) => t > RD[i] && t < RE[i];
        const pos = (i) => [lerp(wx(i), RP[0], held[i]), lerp(94, RP[1], held[i]) - Math.sin(held[i] * Math.PI) * 6];
        const L0 = [px + 5, py + 45], R0 = [px + 31, py + 45], Ld = [px + 1, py + 57], Rd = [px + 35, py + 57]; let hl = Ld, hr = Rd;
          [0, 1].forEach((i) => { if (pi < 1 || t < TK[i] || t > BKT[i] + 0.3) return; const a = mov(t, TK[i], UPT[i]), out = mov(t, BKT[i], BKT[i] + 0.3), p = pos(i), g = held[i]; const gl = [p[0] - 10, p[1] + 2], gr = [p[0] + 10, p[1] + 2]; if (i) { hl = [lerp(lerp(Ld[0], gl[0], a), Ld[0], out), lerp(lerp(Ld[1], gl[1], a), Ld[1], out)]; hr = [lerp(Rd[0], gr[0], g), lerp(Rd[1], gr[1], g)]; } else { hr = [lerp(lerp(Rd[0], gr[0], a), Rd[0], out), lerp(lerp(Rd[1], gr[1], a), Rd[1], out)]; hl = [lerp(Ld[0], gl[0], g), lerp(Ld[1], gl[1], g)]; } });
          if (pi >= 1 && t > FG - 0.3 && t < LF2 + 0.5) { const k = mov(t, FG - 0.3, FG), o = mov(t, LF2 + 0.1, LF2 + 0.5), f = on(0.93), q = [f[0] - 5, f[1] + 8 - up * 2]; hr = [lerp(lerp(Rd[0], q[0], k), Rd[0], o), lerp(lerp(Rd[1], q[1], k), Rd[1], o)]; }
        const still2 = (b, q) => Math.hypot(b[0] - q[0], b[1] - q[1]) < 1;
        if (pi > 0 && pi < 1) bar();
        if (pi > 0) { const rd = hi >= 0 && sway(hi) ? 1 : 0, u = rd ? (((t - RD[hi]) * 2.6) % 1 < 0.6 ? -1 : 1) : 0; fig(C, "kelly", px, py, pi < 1 ? -1 : rd ? u : t < ST ? -1 : 1, rd || (t > TK[0] - 0.2 && t < BKT[1]) ? -1 : 0); if (rest || still2(hl, Ld)) armW(C, "kelly", L0, Ld); if (rest || still2(hr, Rd)) armW(C, "kelly", R0, Rd); }
        if (!(pi > 0 && pi < 1)) bar();
        /* the desk with its rails */
        box(-2, TT, 204, 5, "#DDB98D"); R(0, TT + 1, SW, 1, "#F2DDBD"); box(-2, TT + 4, 204, 30, "#C29468"); R(0, TT + 5, SW, 1, "#D9B486"); [0, 1, 2, 3].forEach((i) => { const x = 7 + i * 49; box(x, TT + 8, 40, 12, "#CFA377"); rbox(x + 16, TT + 12, 9, 4, "#FFCA54"); });
        R(0, TT - 1, SW, 1, OUTL); for (let x = 3; x < SW; x += 7) R(x, TT, 3, 2, "#8A6340");
        /* what stands in the wagons, then the train itself */
        const tilt = (i) => mov(t, TP[i] - 0.1, TP[i] + 0.15) * (1 - mov(t, TP2[i], TP2[i] + 0.2));
        [0, 1].forEach((i) => { const inW = mvI[i] >= 1 && held[i] <= 0 && t < TP[i]; if (inW) sheet(K, wx(i), 94); });
        const wheel = (x) => { pxDisc(K, x, 109, 3, OUTL); pxDisc(K, x, 109, 2, "#FFCA54"); const a = fr * 0.33; P(Math.round(x + Math.cos(a) * 1.4), Math.round(109 + Math.sin(a) * 1.4), OUTL); };
        [0, 1].forEach((i) => { const x = wx(i), q = Math.round(tilt(i) * 5); R(x + 8, 105, 5, 2, OUTL); poly(K, [[x - 10, 97 - q], [x + 10, 97 + (q >> 1)], [x + 9, 107], [x - 9, 107 - (q >> 1)]], "#A6E9C9"); seg1(K, [x - 8, 102 - (q >> 1)], [x + 7, 102], MND); wheel(x - 6); wheel(x + 6); });
        { const x = fr; R(x - 31, 105, 5, 2, OUTL); if (roll) [0, 1, 2].forEach((i) => { const k = (t * 1.4 + i / 3) % 1; pxDisc(K, Math.round(x - 8 - k * 14), Math.round(79 - k * 13), 2 + Math.round(k * 3), "#DCE6F2"); }); rbox(x - 12, 83, 8, 11, "#FFCA54"); rbox(x - 13, 81, 10, 4, "#FFE08C"); rrect(K, x - 19, 92, 19, 16, 5, MNT); R(x - 15, 94, 11, 1, MNL); R(x - 12, 93, 1, 14, MND); box(x - 28, 84, 13, 24, MNT); R(x - 27, 85, 11, 1, MNL); box(x - 25, 88, 8, 9, "#EAF6FF"); rbox(x - 30, 81, 18, 4, "#FFE08C"); rbox(x - 3, 97, 5, 6, "#FFE08C"); poly(K, [[x - 3, 107], [x + 3, 110], [x - 5, 110]], "#6E7480"); wheel(x - 22); wheel(x - 14); wheel(x - 6); }
        /* sheets in hands and in the air */
        if (busy && t < ME[1]) { const i = mvI[0] < 1 ? 0 : 1; if (i === 0 || t > ME[0] + 0.05) { const m = mvI[i], q = [lerp(WX, wx(i), m), lerp(WY, 94, m) - Math.sin(m * Math.PI) * 4]; sheet(K, q[0], q[1], t < WR[i] ? 0 : t < WE[i] ? wk * 4 : 4); if (wrt) { seg1(K, pen, [pen[0] + 5, pen[1] - 6], OUTL, 3); seg1(K, pen, [pen[0] + 5, pen[1] - 6], "#FFCA54", 1); } seg1(K, [WX + 9, bf - 15], bR, OUTL, 5); seg1(K, [WX + 9, bf - 15], bR, SK.c, 3); dot2(K, bR, SK.l); if (m <= 0) dot2(K, [WX - 9, WY + 4], SK.l); } }
        [0, 1].forEach((i) => { if (t > TP[i] && t < TP2[i]) { const k = run1(t, TP[i], TP2[i]), q = qb([wx(i), 92], [LB + 9, 84], [(wx(i) + LB) / 2 + 6, 62], k), D = clip(K, 0, 0, SW, k > 0.9 ? 86 : SH); if (k < 0.97) sheet(D, q[0], q[1] - 2, 4, 15 - Math.round(k * 2), 17 - Math.round(k * 5)); } });
        if (pi >= 1 && !rest) {
          if (!still2(hl, Ld)) armW(K, "kelly", L0, hl); if (!still2(hr, Rd)) armW(K, "kelly", R0, hr); if (hi >= 0) { const p = pos(hi); sheet(K, p[0], p[1]); [[hl, 1], [hr, 1]].forEach(([b]) => { if (Math.abs(b[0] - p[0]) < 13) hand(K, "kelly", b); }); }
          if (t > FG - 0.1 && t < LF2 + 0.15) { const f = [hr[0] + 3, hr[1] - 7]; R(f[0] - 1, f[1], 4, 6, OUTL); R(f[0], f[1] + 1, 2, 6, tint("kelly", 8, 10)); }
        }
      }, (g) => {
        const A = mpl(g, W.a, { size: 20, fill: "#FFFFFF" }).g, B = mpl(g, W.b, { size: 20, fill: PYL }).g, C = mpl(g, W.c, { size: 20, fill: MNL }).g;
        return (t) => { popPut(A, t, 0.5, 78, 324); popPut(B, t, LF2, 604, 272); popPut(C, t, LC, 728, 324); };
      });
    },
  };

  /* a brown parcel. x is its middle, y its lowest line, ok puts a small mint tick on it, open shows the sheet inside */
  const parcel = (K, x, y, o = {}) => { x = Math.round(x); y = Math.round(y); const { ok = 0, open = 0 } = o; if (open > 0) { const h = Math.round(13 * open); K.box(x - 6, y - 12 - h, 13, h + 3, "#FFFFFF"); if (h > 7) { K.R(x - 4, y - 10 - h, 4, 2, "#B69CFF"); [0, 1, 2].forEach((i) => { if (h > 7 + i * 3) K.R(x - 4, y - 6 - h + i * 3, i === 2 ? 6 : 9, 1, "#7F8BA3"); }); } } K.box(x - 8, y - 12, 17, 13, "#D9B07A"); K.R(x - 7, y - 11, 15, 1, "#EED0A2"); if (open > 0) { poly(K, [[x - 8, y - 12], [x - 1, y - 12], [x - 5, y - 16], [x - 12, y - 15]], "#EED0A2"); poly(K, [[x + 8, y - 12], [x + 1, y - 12], [x + 5, y - 16], [x + 12, y - 15]], "#EED0A2"); } else K.R(x - 1, y - 11, 3, 5, "#FFE9B8"); if (ok) { K.R(x - 6, y - 9, 13, 8, OUTL); K.R(x - 5, y - 8, 11, 6, "#FFFFFF"); seg1(K, [x - 3, y - 5], [x - 1, y - 3], "#3FA777", 1); seg1(K, [x - 1, y - 3], [x + 4, y - 7], "#3FA777", 1); seg1(K, [x - 3, y - 6], [x - 1, y - 4], "#3FA777", 1); } };

  SC.scanner = {
    dur: 11.4, still: 10.8,
    build(svg, api) {
      const W = { n: "Auto Review", a: "most actions run on their own", c: "approval card" };
      const PU = [0.7, 1.6, 2.5, 3.4, 4.3], V = 58, X0 = 66, SXC = 92, X5 = 128, LA = 2.9, PS1 = 5.75, PS2 = 6.35, CD = 6.6, BE = 7.1, BE2 = 7.6, OP = 7.7, OP2 = 8.2;
      const BY = 80, TT = 134, CR = [18, BY - 1], EX = 152, HOP = 0.4, IN2 = [[173, BY - 3], [190, BY - 3], [173, BY - 16], [190, BY - 16]];
      const inS = (i) => PU[i] + (SXC - X0) / V;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 108, "#F1F6FF", "#FDFEFF", "#E0E9F8"); pane(K, 8, 8, 30, 26);
        /* the Bot stands behind the belt */
        const cx = 45, C4 = clip(K, 0, 0, SW, BY + 1), cur = PU.findIndex((p) => t > p - 0.6 && t < p + 0.25), k = cur >= 0 ? mov(t, PU[cur] - 0.4, PU[cur]) : 0, pp = cur >= 0 ? [lerp(CR[0], X0, k), lerp(CR[1], BY, k)] : null;
        const bk2 = cur >= 0 ? mov(t, PU[cur], PU[cur] + 0.25) : 0, hl = pp ? [lerp(pp[0] - (k > 0 ? 9 : 2), cx - 13, bk2), lerp(pp[1] - 5, 78, bk2)] : [cx - 13, 78], hr = pp ? [lerp(lerp(cx + 12, pp[0] + 9, cl(k * 3)), cx + 13, bk2), lerp(lerp(78, pp[1] - 5, cl(k * 3)), 78, bk2)] : [cx + 13, 78];
        const crate = (x, w, c, low) => { if (low) { box(x, BY - 4, w, 5, c[0]); R(x + 1, BY - 3, w - 2, 1, c[1]); return; } box(x, BY - 13, w, 14, c[0]); R(x + 1, BY - 12, w - 2, 1, c[1]); R(x + 1, BY - 6, w - 2, 1, c[2]); [x + 5, x + w - 7].forEach((q) => R(q, BY - 11, 2, 11, c[2])); };
        robo(C4, cx, 88, SK, { d: t > PU[4] + 0.3 ? 2 : cur >= 0 && k < 0.5 ? -2 : 2, aL: hl, aR: hr });
        /* the belt */
        [[14, 0], [56, 0], [122, 0], [195, 0]].forEach(([x]) => { box(x - 3, BY + 8, 6, 30, "#8E949E"); R(x - 5, BY + 37, 10, 3, OUTL); }); box(-2, BY, 204, 10, "#B8BEC6"); R(0, BY + 1, SW, 2, "#6E7480"); for (let x = 5; x < SW; x += 9) { pxDisc(K, x, BY + 6, 2, OUTL); P(x + (F0(t * 8 + x) % 2), BY + 6, "#FFFFFF"); } R(38, BY + 1, 162, 1, "#4B4F5E"); { const o = (t * V) % 12; for (let x = 38 + (o % 12); x < SW; x += 12) R(x, BY + 1, 2, 2, "#9AA1AE"); }
        /* the parcels: four roll through and drop into the mint crate, the fifth is pushed to the side */
        const left = PU.filter((p) => t < p - 0.4).length; if (left > 1) parcel(K, 24, BY - 8); if (left > 0) parcel(K, 13, BY - 7); crate(2, 32, ["#8FA9F8", "#C9D7FF", "#7C95E6"]);
        const px = (i) => Math.min(X0 + (t - PU[i]) * V, i < 4 ? 400 : X5), hop = PU.map((p) => p + (EX - X0) / V);
        PU.forEach((p, i) => { if (i < 4 && t > hop[i]) { const u = run1(t, hop[i], hop[i] + HOP), q = qb([EX, BY], [(EX + IN2[i][0]) / 2, 44], IN2[i], u); parcel(K, q[0], q[1], { ok: u >= 1 ? 1 : 0 }); } }); crate(163, 36, [MNT, MNL, MND], 1);
        PU.forEach((p, i) => { if (t < p) return; if (i < 4 ? t <= hop[i] : t < PS1) parcel(K, px(i), BY); }); if (pp && k > 0 && t < PU[cur]) parcel(K, pp[0], pp[1]);
        /* hands on the parcel */
        [[-1, hl], [1, hr]].forEach(([s2, h]) => { if (cur >= 0) { seg1(K, [cx + s2 * 9, 73], h, OUTL, 5); seg1(K, [cx + s2 * 9, 73], h, SK.c, 3); dot2(K, h, SK.l); } });
        /* the scanner */
        const lit = PU.findIndex((p, i) => t > inS(i) - 0.12 && t < inS(i) + (i < 4 ? 0.3 : 99)), col = lit < 0 ? "#DDE3EC" : lit < 4 ? MNT : "#FFCA54", cl3 = lit < 0 ? "#F4F7FB" : lit < 4 ? "#E3FBEF" : "#FFF3CC";
        if (lit >= 0) [[-13, -2], [13, -2], [-10, -10], [10, -10], [0, -13]].forEach(([a, b]) => R(SXC + a - 1, 22 + b, 3, 3, lit < 4 ? "#8FDDB9" : "#FFD978")); rbox(SXC - 9, 27, 19, 4, "#6E7480"); dome(K, SXC, 27, 8, 11, col); R(SXC - 4, 20, 2, 4, cl3);
        rrect(K, SXC - 23, 30, 47, BY - 30 + 14, 4, "#DCE6F7"); R(SXC - 20, 32, 41, 1, "#FFFFFF"); R(SXC + 20, 35, 2, BY - 26, "#B9C8E4"); box(SXC - 15, 54, 31, 20, "#3A3843"); R(SXC - 13, 56, 27, 16, "#DFF6EC"); { const G = clip(K, SXC - 13, 56, SXC + 14, 72); PU.forEach((p, i) => { if (t < p) return; const x = Math.round(px(i)); if (x < SXC - 24 || x > SXC + 24) return; G.box(x - 7, 60, 15, 11, "#A6E9C9", "#5FC296"); G.R(x - 4, 63, 9, 1, "#5FC296"); G.R(x - 4, 65, 9, 1, "#5FC296"); G.R(x - 4, 67, 5, 1, "#5FC296"); if (i === 4) { G.box(x - 7, 60, 15, 11, "#FFE08C", "#C99A1E"); G.R(x - 4, 63, 9, 1, "#C99A1E"); G.R(x - 4, 65, 9, 1, "#C99A1E"); G.R(x - 4, 67, 5, 1, "#C99A1E"); } }); } [0, 1, 2].forEach((i) => R(SXC - 6 + i * 5, 78, 3, 3, i ? "#B9C8E4" : col)); R(SXC - 22, BY + 13, 45, 1, OUTL); box(SXC - 18, BY + 13, 6, 25, "#8E949E"); box(SXC + 13, BY + 13, 6, 25, "#8E949E");
        /* the slide to the side table, and the arm that pushes */
        poly(K, [[X5 - 11, BY + 9], [X5 + 11, BY + 9], [X5 + 7, TT + 2], [X5 - 15, TT + 2]], "#DCE6F7"); seg1(K, [X5 - 6, BY + 11], [X5 - 10, TT], "#B9C8E4"); seg1(K, [X5 + 6, BY + 11], [X5 + 2, TT], "#B9C8E4");
        const ps = mov(t, PS1 - 0.25, PS1 + 0.15) * (1 - mov(t, PS2, PS2 + 0.4)), py5 = Math.round(ps * 14); box(X5 - 6, 50, 13, 8, "#8FA9F8"); R(X5 - 5, 51, 11, 1, "#C9D7FF"); box(X5 - 1, 57, 3, 5 + py5, "#B8BEC6"); 
        /* the person at the side table */
        const be = mov(t, BE, BE2), hx = Math.round(lerp(154, 147, be)), hy = 89 + Math.round(be * 3), C = clip(K, 0, 0, SW, TT); R(98, 149, 100, 1, SHD); fig(C, "stanley", hx, hy, -1, t > PS1 - 0.2 ? -1 : 0);
        const sl = mov(t, PS1, PS2), L5 = [X5 - 2, TT + 1];
        /* the table */
        box(74, TT, 124, 5, "#DDB98D"); R(75, TT + 1, 122, 1, "#F2DDBD"); box(78, TT + 4, 116, 14, "#C29468"); R(79, TT + 5, 114, 1, "#A37853"); R(136, TT + 6, 1, 11, "#A37853"); 
        const op = mov(t, OP, OP2); if (t >= PS1) parcel(K, lerp(X5, L5[0], sl), lerp(BY, L5[1] - 1, sl), { open: op }); box(X5 - 9, 61 + py5, 19, 5, "#8FA9F8"); R(X5 - 8, 62 + py5, 17, 1, "#C9D7FF");
        { const a = [hx + 6, hy + 38], b = [hx + 30, hy + 38], p = [L5[0] + 11, TT - 6]; armW(K, "stanley", b, [lerp(hx + 31, hx + 26, be), TT - 3]); armW(K, "stanley", a, [lerp(hx + 4, p[0], be), lerp(TT - 3, p[1], be)]); }
        /* the foot of the card */
        if (t > CD) { const u = cl((t - CD) / 0.2); if (u >= 1) { poly(K, [[90, TT - 3], [104, TT - 3], [107, TT + 1], [87, TT + 1]], "#E3B93E"); } }
      }, (g) => {
        const N = pl(g, SXC * 4, 42 * 4, W.n, { size: 18, fill: "#FFFFFF" }), A = mpl(g, W.a, { size: 17, fill: MNL }).g, C = mpl(g, W.c, { size: 18, fill: PYL, h: 44 }).g;
        return (t) => { popPut(A, t, LA, 638, 152); popPut(C, t, CD, 388, 506); };
      });
    },
  };

  SC.key = {
    dur: 10.6, still: 10,
    build(svg, api) {
      const W = { m: "own memory", b: "one shared computer", s: "one signs in, all are signed in" };
      const LM = 0.5, HUG = [0.5, 1.5], CB = 1.9, CB2 = 3.1, LB = 3, KY = 4.1, KY2 = 4.6, IN = 4.7, IN2 = 5.3, TN = 5.6, TN2 = 6, ON = 6, SU = 6.15, LS = 6.7;
      const FT = 128, BX = [[86, SK], [128, LI], [170, YE]], SC3 = [36, 100, 164], KH = [54, 113];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 112, "#FFF9EA", "#FFFEF9", "#F8EDD0");
        const on = t >= ON, gl = on ? cl((t - ON) / 0.2) : 0;
        /* one very wide computer with three screens */
        rrect(K, 4, 18, 192, 46, 4, "#4B4F5E"); R(8, 20, 184, 1, "#7F8494"); SC3.forEach((x) => { box(x - 29, 23, 58, 35, OUTL); if (on) { K.vgrad(x - 28, 24, 56, 33, "#E6F5FF", "#FFFFFF", 4); } else { R(x - 28, 24, 56, 33, "#5A6078"); seg1(K, [x - 20, 50], [x - 4, 30], "#6A718B", 3); } if (gl > 0) { const c = Math.round(3 * gl); TICK.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === "#") R(x - 7 + i, 36 + j, 3, 3, OUTL); }); K.rows(x - 6, 37, TICK, "#7FD8AE"); if (t < ON + 0.5) [[-14, -8], [14, -8], [-16, 4], [16, 4]].forEach(([a, b]) => R(x + a - 1, 41 + b - c, 2, 2, "#FFCA54")); } });
        [30, 100, 170].forEach((x) => box(x - 4, 63, 9, 6, "#6E7480")); 
        /* the desk */
        box(2, 68, 196, 5, "#DDB98D"); R(3, 69, 194, 1, "#F2DDBD"); box(189, 72, 5, 58, "#A37853"); box(6, 72, 5, 16, "#A37853"); R(185, 130, 13, 2, SHD);
        /* three wires, one from each screen, all into one box */
        const lt = mov(t, CB, CB2); [[36, 78, 22], [100, 80, 30], [164, 84, 38]].forEach(([x, y, e], i) => { const Q = [[x, 72], [x, y], [e, y], [e, 90]].map((p) => p), dr = (w, c, k0) => { let L = 0; const D = Q.slice(1).map((q, j) => Math.hypot(q[0] - Q[j][0], q[1] - Q[j][1])), T2 = D.reduce((a, b) => a + b, 0) * k0; Q.slice(1).forEach((q, j) => { const a = Q[j], u = cl((T2 - L) / D[j]); L += D[j]; if (u > 0) seg1(K, a, [lerp(a[0], q[0], u), lerp(a[1], q[1], u)], c, w); }); }; dr(4, OUTL, 1); dr(2, "#8E949E", 1); if (lt > 0) dr(2, "#FFCA54", lt); });
        /* the box */
        rrect(K, 5, 88, 60, 54, 4, "#DCE6F7"); R(8, 90, 54, 1, "#FFFFFF"); R(61, 93, 2, 45, "#B9C8E4"); [0, 1, 2].forEach((i) => { box(12 + i * 8, 93, 5, 5, on || lt >= 1 ? MNT : "#B8BEC6"); }); [0, 1, 2].forEach((i) => R(12, 128 + i * 4, 30, 2, "#B9C8E4")); R(8, 142, 6, 2, OUTL); R(55, 142, 6, 2, OUTL);
        rbox(KH[0] - 5, 92, 11, 13, "#FFFFFF"); pxDisc(K, KH[0], 96, 2, OUTL); R(KH[0] - 1, 97, 3, 5, OUTL);
        /* three Bots on stools, each with its own closed diary */
        BX.forEach(([x, C], i) => { const jump = i && t > SU && t < SU + 0.35 ? 2 : 0, hug = Math.sin(run1(t, HUG[0], HUG[1]) * Math.PI * 2) > 0 && t < HUG[1] ? 1 : 0, f = FT - jump; R(x - 9, 146, 19, 2, SHD); [x - 11, x + 8].forEach((q) => box(q, 127, 4, 20, "#A37853")); box(x - 8, 136, 17, 3, "#C29468"); box(x - 13, 124, 27, 5, "#DDB98D"); R(x - 12, 125, 25, 1, "#F2DDBD");
          const kin = i ? 0 : mov(t, KY, KY2), dg = [x, f - 13 - hug]; let aL = [x - 10, dg[1] + 4], aR = [x + 10, dg[1] + 4]; const tn = mov(t, TN, TN2), ins = mov(t, IN, IN2);
          let kp = null; if (!i && kin > 0) { const h0 = [x - 13, 112], h1 = [x - 19, 106], hk = [KH[0] + 9, 99]; kp = ins > 0 ? [lerp(h1[0], hk[0], ins), lerp(h1[1], hk[1], ins)] : [lerp(aL[0], h1[0], kin), lerp(aL[1], h1[1], kin)]; aL = kp; }
          robo(K, x, f, C, { d: i ? (on ? (t > SU + 0.9 && i === 1 ? -2 : 0) : t > KY ? -2 : 0) : on ? 0 : t > KY ? -2 : 0, up: on ? 3 : 0, oh: i && on ? 1 : 0, happy: 0, aL, aR });
          { const dc = [["#3F63D6", "#F1F6FF"], ["#7A5BD6", "#F6F2FF"], ["#C99A1E", "#FFF9E3"]][i], u = Math.round(dg[1]) - 8; rbox(x - 9, u, 19, 18, "#FFFFFF"); R(x + 7, u + 2, 1, 14, "#B8BEC6"); rbox(x - 9, u, 16, 18, dc[1]); R(x - 8, u + 1, 4, 16, dc[0]); R(x - 2, u + 3, 6, 1, dc[0]); R(x - 2, u + 5, 4, 1, dc[0]); R(x - 4, u + 10, 13, 2, dc[0]); box(x + 1, u + 8, 6, 6, "#FFCA54"); [[-1, aL], [1, aR]].forEach(([s2, h]) => { if (!i && s2 < 0 && kp) return; seg1(K, [x + s2 * 9, f - 15], h, OUTL, 5); seg1(K, [x + s2 * 9, f - 15], h, C.c, 3); dot2(K, h, C.l); }); }
          if (kp) { const c = [kp[0] - 1, kp[1] - 1], big = lerp(1, 0.35, tn > 0 && tn < 1 ? Math.sin(tn * Math.PI) : 0), rx = Math.max(1, Math.round(5 * big)); const tip = ins >= 1 ? [KH[0] + 1, 98] : [c[0] - 12, c[1]]; seg1(K, c, tip, OUTL, 4); seg1(K, c, tip, "#FFCA54", 2); if (ins < 1) { const m = Math.round(tip[0]); R(m, Math.round(c[1]) + 1, 3, 5, OUTL); R(m + 1, Math.round(c[1]) + 1, 1, 4, "#FFCA54"); } }
          if (kp) { const a = [x - 9, f - 15]; seg1(K, a, kp, OUTL, 5); seg1(K, a, kp, C.c, 3); const v = tn >= 1 ? 1 : 0, w1 = v ? 5 : 4, h1 = v ? 4 : 5; ell(K, Math.round(kp[0]), Math.round(kp[1]), w1 + 1, h1 + 1, OUTL); ell(K, Math.round(kp[0]), Math.round(kp[1]), w1, h1, "#FFCA54"); dot2(K, [kp[0] + 2, kp[1] + 1], C.l); }
        });
      }, (g) => {
        const A = mpl(g, W.m, { size: 18, fill: "#FFFFFF" }).g, B = mpl(g, W.b, { size: 17, fill: PYL }).g, C = mpl(g, W.s, { size: 20, fill: MNL }).g;
        return (t) => { popPut(A, t, LM, 512, 540); popPut(B, t, LB, 140, 464); popPut(C, t, LS, 400, 36); };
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
