/* Bright coded scenes for "Was Gemini hacked?". Vanilla JS, no library.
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
  /* a cast member at twice the size, corners smoothed, so the pixels stay as small as the rest */
  const giant = (K, n, x, y, rows = 32) => {
    const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); };
    for (let j = 0; j < rows; j++) for (let i = 0; i < 18; i++) {
      const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1);
      const q = [c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p, d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p];
      q.forEach((v, k) => { if (v) K.P(x + i * 2 + (k % 2), y + j * 2 + (k > 1 ? 1 : 0), v); });
    }
  };
  /* the eyes: d turns them left or right, up lifts the pupils */
  const look = (K, x, y, d, s = 1, up = 0) => [5, 10].forEach((c) => { K.R(x + c * s, y + 9 * s, 2 * s, s, "#FAF8F4"); K.R(x + (d > 0 ? c + 1 : c) * s, y + 9 * s - up, s, s, OUTL); });
  const fig = (K, n, x, y, d = 0, up = 0) => { giant(K, n, x, y); if (d) look(K, x, y, d, 2, up); };
  const hand = (K, n, b) => K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10));
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); hand(K, n, b); };
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const YLW = "#FFDF45", YLD = "#DDBF3A", YLL = "#FFF6BF", MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", GLS = "#EAF6FF";
  /* the same painter, cut to a rectangle */
  const clip = (K, x0, y0, x1, y1) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.max(x, x0), b = Math.max(y, y0), c = Math.min(x + w, x1), d = Math.min(y + h, y1); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, step lifts one foot, coat dresses it in white, sit puts it on the floor, strain screws up its eyes */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, unsure = 0, step = 0, coat = 0, sit = 0, strain = 0, na = 0 } = o; cx = Math.round(cx); foot = Math.round(foot); const B = coat ? "#FFFFFF" : C.c;
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, B, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, coat ? C.c : C.l); };
    if (!sit) [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28; if (!na) { if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR); }
    rbox(cx - 10, foot - 21, 21, 16, B); R(cx - 9, foot - 20, 19, 1, coat ? "#FFFFFF" : C.l);
    if (coat) { R(cx, foot - 19, 1, 14, "#C3CCDA"); [[-4, 3], [3, 4]].forEach(([a, h]) => R(cx + a - 1, foot - 20, 3, h, C.c)); R(cx + 3, foot - 13, 5, 4, "#C3CCDA"); R(cx + 4, foot - 12, 3, 2, "#EEF2F8"); }
    if (sit) [cx - 6, cx + 6].forEach((x) => { pxDisc(K, x, foot - 4, 5, OUTL); pxDisc(K, x, foot - 4, 4, C.c); pxDisc(K, x, foot - 4, 2, C.l); });
    R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, YLW);
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, YLW)); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x, i) => { if (strain) { const m = i ? -1 : 1, q = i ? x + 2 : x; [[0, 0], [1, 1], [2, 2], [1, 3], [0, 4]].forEach(([a, b]) => P(q + a * m, foot - 35 + b, OUTL)); } else if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (strain) { R(cx - 3 + d, foot - 28, 7, 4, OUTL); R(cx - 2 + d, foot - 27, 5, 2, "#FFFFFF"); P(cx + d, foot - 27, "#C3CCDA"); P(cx + d, foot - 26, "#C3CCDA"); } else if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, YE = { c: "#FFD978", l: "#FFF3CC" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  /* an arm with a bent elbow, so it goes round a face or a chin */
  const turn2 = (c, a) => (x, y) => [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)];
  const rr = (K, c, w, h, a, r, fill, line = OUTL) => { const q = turn2(c, a), P0 = []; [[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]].forEach(([i, j, d]) => { for (let k = 0; k <= 4; k++) { const z = ((d + k * 22.5) * Math.PI) / 180; P0.push(q(i * (w / 2 - r) + Math.cos(z) * r, j * (h / 2 - r) + Math.sin(z) * r)); } }); poly(K, P0, fill, line); };
  const tube = (K, pts, w, c, l) => { [[OUTL, w + 2], [c, w]].forEach(([k, q]) => { for (let i = 0; i + 1 < pts.length; i++) { seg1(K, pts[i], pts[i + 1], k, q); } }); if (l) for (let i = 0; i + 1 < pts.length; i++) seg1(K, [pts[i][0] - 1, pts[i][1] - Math.floor(w / 4)], [pts[i + 1][0] - 1, pts[i + 1][1] - Math.floor(w / 4)], l, Math.max(1, Math.floor(w / 5))); };
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  const arm2 = (K, n, a, e, b) => { [[OUTL, 7], [tint(n, 6, 21), 5]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); hand(K, n, b); };
  /* round shapes that belong together, with one line round all of them: [x, y, rx, ry] */
  const lump = (K, E, c) => { E.forEach(([x, y, a, b]) => ell(K, Math.round(x), Math.round(y), a + 1, b + 1, OUTL)); E.forEach(([x, y, a, b]) => ell(K, Math.round(x), Math.round(y), a, b, c)); };
  const puff = (K, x, y, r, c = "#FFFFFF") => { if (r > 0) { pxDisc(K, Math.round(x), Math.round(y), Math.round(r) + 1, "#C9CFDC"); pxDisc(K, Math.round(x), Math.round(y), Math.round(r), c); } };
  const plus = (K, x, y, c = "#6C8EF5") => { x = Math.round(x); y = Math.round(y); K.R(x, y - 2, 1, 5, c); K.R(x - 2, y, 5, 1, c); K.P(x, y, "#FFFFFF"); };
  /* the same painter, moved to the side */
  const slide = (K, dx, dy = 0) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { K.R(x + dx, y + dy, w, h, this.fillStyle); } });
  /* the hand of an agent, on top of what it holds */
  const limb1 = (K, h) => { pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, SK.l); };
  /* the painter turned by quarter turns, or mirrored */
  const turnP = (K, cx, cy, q, m = 0) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { let a = x - cx, b = y - cy, c = w, d = h; for (let i = 0; i < q; i++) { const n = [-(b + d), a, d, c]; a = n[0]; b = n[1]; c = n[2]; d = n[3]; } if (m) a = -(a + c); K.R(cx + a, cy + b, c, d, this.fillStyle); } });
  /* leans what it paints to the side, more the higher it is over f */
  const leanP = (K, f, k) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = 0; j < h; j++) K.R(x + Math.round(Math.max(0, f - y - j) * k), y + j, w, 1, this.fillStyle); } });
  /* tilts what it paints round cx */
  const tiltP = (K, cx, k) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let i = 0; i < w; i++) K.R(x + i, y + Math.round((x + i - cx) * k), 1, h, this.fillStyle); } });
  /* the grown up people of this page, in their own clothes */
  const wear = (key, from, m) => { const p = CAST[from].p.slice(); Object.keys(m).forEach((i) => (p[+i] = m[i])); CAST[key] = { r: CAST[from].r, p }; };
  wear("oscB", "oscar", { 11: "#8FC3F7", 12: "#6FA3DC" });
  wear("angM", "angela", { 12: "#7FD8AE", 13: "#5FC296", 14: "#FFFFFF" });
  wear("kelL", "kelly", { 14: "#CDB8FF", 15: "#E6DEFF", 16: "#A58BEF" });
  wear("jimM", "jim", { 10: "#BFF0D8", 11: "#5FC296", 12: "#7FD8AE" });
  wear("pamB", "pam", { 14: "#A9C6F0", 15: "#7FA6E0" });
  const MA = { c: "#7FD8AE", l: "#DDF7EA" };
  /* a very small agent: 15 wide, 28 high with its aerial */
  const mini = (K, cx, f, C, o = {}) => { cx = Math.round(cx); f = Math.round(f); const { R, P, rbox } = K, { d = 0, step = 0, aL, aR, happy = 0, phones = 0, legs = 1 } = o;
    const limb = (k, to) => { const a = [cx + k * 4, f - 8], b = to || [cx + k * 7, f - 5]; seg1(K, a, b, OUTL, 3); seg1(K, a, b, C.c, 1); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 1, C.l); };
    if (legs) [cx - 5, cx + 1].forEach((x, i) => rbox(x, f - 4 - (step === i + 1 ? 2 : 0), 5, 4, C.c)); const hi = (q) => q && q[1] < f - 16; if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR); rbox(cx - 5, f - 11, 11, 8, C.c);
    R(cx, f - 25, 1, 3, OUTL); pxDisc(K, cx, f - 26, 2, OUTL); R(cx - 1, f - 27, 3, 3, YLW); rbox(cx - 8, f - 23, 17, 14, C.c); R(cx - 7, f - 22, 15, 1, C.l); rbox(cx - 6, f - 20, 13, 9, "#FFFFFF", "#FFFFFF");
    [cx - 3 + d, cx + 3 + d].forEach((x) => { if (happy) { P(x - 1, f - 16, OUTL); P(x, f - 17, OUTL); P(x + 1, f - 16, OUTL); } else R(x - 1, f - 18, 2, 3, OUTL); }); R(cx - 1 + d, f - 13, 3, 1, OUTL); P(cx - 2 + d, f - 14, OUTL); P(cx + 2 + d, f - 14, OUTL);
    if (phones) { const H = [[cx - 9, f - 17], [cx - 8, f - 23], [cx - 3, f - 26], [cx + 3, f - 26], [cx + 8, f - 23], [cx + 9, f - 17]]; tube(K, H, 1, "#B69CFF"); [cx - 12, cx + 8].forEach((x) => rbox(x, f - 20, 5, 9, "#B69CFF")); }
    if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR); };
  /* small even waves in place of writing */
  const waves = (K, x, y, w, c = "#8E9BB3") => { for (let i = 0; i < w; i++) K.R(Math.round(x) + i, Math.round(y) + [0, 1, 2, 1][i % 4], 1, 1, c); };
  /* the right half as a mirror picture of the left half */
  const flip = (K, m) => turnP(K, m, 0, 0, 1);
  const CATC = { b: "#CBC6D8", s: "#9F98B4", w: "#FFFFFF", e: "#F2B8C6", n: "#E89BB0", l: OUTL };
  /* the fat office cat from the front, s is its size, d turns the face */
  const cat = (K, cx, f, s = 1, o = {}) => {
    const { d = 0, eyes = 1, tail = 0, C = CATC, stripes = 1, plain = 0 } = o, lumpL = (E, c) => { E.forEach(([x, y, a, b]) => ell(K, x, y, a + 1, b + 1, C.l)); E.forEach(([x, y, a, b]) => ell(K, x, y, a, b, c)); }, X = (v) => Math.round(cx + v * s), Y = (v) => Math.round(f + v * s), r = (v) => Math.max(1, Math.round(v * s)), E = (x, y, a, b, c) => ell(K, X(x), Y(y), r(a), r(b), c);
    const T = spline([[X(14), Y(-4)], [X(24), Y(-3)], [X(27), Y(-12)], [X(23 + tail), Y(-20)]]), tw = Math.max(2, r(5)); T.forEach((p) => K.R(Math.round(p[0] - tw / 2) - 1, Math.round(p[1] - tw / 2) - 1, tw + 2, tw + 2, C.l)); T.forEach((p, i) => K.R(Math.round(p[0] - tw / 2), Math.round(p[1] - tw / 2), tw, tw, stripes && Math.floor(i / Math.max(3, 6 * s)) % 3 === 2 ? C.s : C.b));
    const h = d * s * 2, ear = (k) => poly(K, [[X(k * 13) + h, Y(-37)], [X(k * 11) + h, Y(-50)], [X(k * 3) + h, Y(-44)]], C.b, C.l);
    lumpL([[X(0), Y(-13), r(19), r(13)], [X(0), Y(-24), r(14), r(10)]], C.b); if (!plain) E(0, -11, 11, 10, C.w); ear(-1); ear(1); lumpL([[X(0) + h, Y(-35), r(15), r(11)]], C.b); if (s > 0.8) [-1, 1].forEach((k) => poly(K, [[X(k * 11) + h, Y(-41)], [X(k * 10) + h, Y(-46)], [X(k * 6) + h, Y(-43)]], C.e, null));
    if (stripes) { [-5, 0, 5].forEach((x, i) => K.R(X(x) + h, Y(-46), r(2), r(i === 1 ? 6 : 4), C.s)); [-1, 1].forEach((k) => [-17, -12].forEach((y) => K.R(k > 0 ? X(13) : X(-18), Y(y), r(5), r(2), C.s))); }
    ell(K, X(0) + h + Math.round(d), Y(-30), r(7), r(4), C.w); K.R(X(-1) + h + Math.round(d), Y(-33), r(3), r(2), C.n); if (s > 0.8) { K.R(X(0) + h + d, Y(-31), 1, 2, C.l); [[-3, -29], [-2, -28], [-1, -28], [1, -28], [2, -28], [3, -29]].forEach(([a, b]) => K.P(X(a) + h + d, Y(b), C.l)); } else K.R(X(-2) + h, Y(-29), r(5), 1, C.l);
    [-8, 5].forEach((x) => { const a = X(x) + h + d, b = Y(-37); if (eyes === 1) { K.R(a, b, r(5), 1, C.l); K.R(a + r(1), b + 1, r(3), 2, C.l); } else if (eyes === 2) { K.R(a, b - 2, r(5), r(5), C.l); K.R(a + (d < 0 ? 0 : d > 0 ? r(3) : r(1)), b - 1, 2, 2, "#FFFFFF"); } else K.R(a, b + 1, r(5), 1, C.l); });
    [-8, 8].forEach((x) => { E(x, -3, 7, 4, C.l); ell(K, X(x), Y(-3), r(6), r(3), C.w); });
  };
  /* the same cat asleep, rolled up: 34 wide, 18 high */
  const catNap = (K, cx, f, o = {}) => { cx = Math.round(cx); f = Math.round(f); const C = CATC, br = o.br || 0; const T = spline([[cx + 13, f - 6], [cx + 17, f - 2], [cx + 6, f - 2], [cx - 2, f - 2]]);
    lump(K, [[cx + 3, f - 7 - br, 13, 7 + br]], C.b); [2, 7, 12].forEach((x) => K.R(cx + x, f - 14 - br * 2, 2, 5, C.s)); T.forEach((p) => K.R(Math.round(p[0]) - 2, Math.round(p[1]) - 2, 5, 5, OUTL)); T.forEach((p, i) => K.R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 3, 3, Math.floor(i / 4) % 3 === 2 ? C.s : C.b));
    const hx = cx - 9, hy = f - 7; [-1, 1].forEach((k) => poly(K, [[hx + k * 7, hy - 2], [hx + k * 6, hy - 10], [hx + k, hy - 6]], C.b)); lump(K, [[hx, hy, 8, 6]], C.b); [-3, 0, 3].forEach((x) => K.R(hx + x, hy - 6, 1, 3, C.s)); ell(K, hx, hy + 3, 4, 2, C.w); K.R(hx - 1, hy + 1, 2, 1, C.n); [-5, 2].forEach((x) => { K.R(hx + x, hy, 3, 1, OUTL); K.P(hx + x - 1 + (x > 0 ? 4 : 0), hy - 1, OUTL); }); };
  /* a chat: a white speech bubble with grey waves. face gives it eyes, happy closes them, legs lets it stand on two feet */
  const bub = (K, cx, cy, w, h, o = {}) => {
    cx = Math.round(cx); cy = Math.round(cy); const { R, P } = K, { face = 0, d = 0, up = 0, lines = 2, tail = -1, happy = 0, step = 0, legs = 0, mouth = 0 } = o, x = cx - Math.floor(w / 2), y = cy - Math.floor(h / 2), tx = cx + tail * Math.round(w * 0.26), W = o.tint || "#FFFFFF";
    if (legs) [[-4, 1], [4, 2]].forEach(([a, k]) => { const f = y + h + legs - (step === k ? 2 : 0); R(cx + a, y + h - 1, 2, f - y - h, OUTL); K.rbox(cx + a - 2, f - 2, 7, 4, YLW); });
    if (tail) poly(K, [[tx - 3, y + h - 2], [tx + 3, y + h - 2], [tx + tail * 3, y + h + 4]], W);
    R(x + 2, y, w - 4, h, OUTL); R(x, y + 2, w, h - 4, OUTL); R(x + 1, y + 1, w - 2, h - 2, OUTL); R(x + 2, y + 1, w - 4, h - 2, W); R(x + 1, y + 2, w - 2, h - 4, W); if (tail) R(tx - 2, y + h - 1, 5, 1, W);
    if (face) { const e = cy - Math.max(1, Math.floor(h * 0.12)); [-4, 3].forEach((a) => { if (happy) { P(cx + a + d - 1, e, OUTL); P(cx + a + d, e - 1, OUTL); P(cx + a + d + 1, e - 1, OUTL); P(cx + a + d + 2, e, OUTL); } else { R(cx + a + d, e - 2 - up, 2, 3, OUTL); } }); if (mouth) { R(cx - 2 + d, e + 3, 4, 1, OUTL); P(cx - 3 + d, e + 2, OUTL); P(cx + 2 + d, e + 2, OUTL); } if (lines && h > 17) waves(K, x + 5, cy + Math.floor(h * 0.24), w - 11, "#A9AFBF"); }
    else for (let i = 0; i < lines; i++) waves(K, x + 4, y + 3 + i * 4, i === lines - 1 && lines > 1 ? Math.floor((w - 8) * 0.6) : w - 8, "#A9AFBF");
  };
  /* a cast member at four times the size: a friendly giant. The corners are smoothed twice */
  const quad = (K, n, x, y, rows = 32) => {
    let g = []; for (let j = 0; j < rows; j++) { g.push([]); for (let i = 0; i < 18; i++) { const c = CAST[n].r[j] && CAST[n].r[j][i]; g[j].push(!c || c === "." ? "" : tint(n, i, j)); } }
    for (let z = 0; z < 2; z++) { const o = [], at = (i, j) => (g[j] && g[j][i]) || ""; for (let j = 0; j < g.length; j++) { const u = [], v = []; for (let i = 0; i < g[j].length; i++) { const p = at(i, j), a = at(i, j - 1), b = at(i + 1, j), c = at(i - 1, j), d = at(i, j + 1); u.push(c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p); v.push(d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p); } o.push(u, v); } g = o; }
    g.forEach((r, j) => { for (let i = 0; i < r.length; ) { let k = i; while (k < r.length && r[k] === r[i]) k++; if (r[i]) K.R(x + i, y + j, k - i, 1, r[i]); i = k; } });
  };
  /* only the outline of a shape */
  const rim = (K, pts) => pts.forEach((p, i) => seg1(K, p, pts[(i + 1) % pts.length], OUTL));
  /* a sheet of paper with waves on it */
  const paper = (K, x, y, w, h, c = "#FFFFFF", l = "#A9AFBF") => { x = Math.round(x); y = Math.round(y); K.rbox(x, y, w, h, c); for (let q = y + 3; q < y + h - 3; q += 4) waves(K, x + 3, q, w - 6, l); };
  /* a question mark, 5 wide and 8 high */
  const askM = (K, x, y, c = "#4E6FD0", s = 1) => { x = Math.round(x); y = Math.round(y); [[1, 0, 3, 1], [0, 1, 2, 1], [3, 1, 2, 2], [2, 3, 2, 1], [2, 4, 1, 1], [2, 6, 1, 1]].forEach(([a, b, w, h]) => K.R(x + a * s, y + b * s, w * s, h * s, c)); };
  /* a painter that makes everything smaller or larger round one point */
  const zoomP = (K, cx, cy, kx, ky = kx) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.round(cx + (x - cx) * kx), b = Math.round(cy + (y - cy) * ky), c = Math.round(cx + (x + w - cx) * kx), d = Math.round(cy + (y + h - cy) * ky); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  /* one arm of an agent, drawn by hand: k is the side, h the hand */
  const rArm = (K, cx, f, k, h, C) => { const q = [Math.round(cx) + k * 9, Math.round(f) - 15]; seg1(K, q, h, OUTL, 5); seg1(K, q, h, C.c, 3); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, C.l); };
  const mugE = (K, x, f, c) => { x = Math.round(x); f = Math.round(f); K.rbox(x + 2, f - 7, 4, 5, "#FFFFFF"); K.rbox(x - 4, f - 9, 8, 9, c); K.R(x - 3, f - 8, 6, 1, "#FFFFFF"); K.R(x - 2, f - 5, 1, 3, "#FFFFFF"); };
  const bush = (K, x, f, c = "#CDB8FF", s = 1) => { [[-6, -19, 5, 4], [6, -21, 5, 4], [0, -26, 5, 5], [0, -17, 5, 4]].forEach(([a, b, p, q]) => { ell(K, Math.round(x + a * s), Math.round(f + b * s), p + 1, q + 1, OUTL); }); [[-6, -19, 5, 4], [6, -21, 5, 4], [0, -26, 5, 5], [0, -17, 5, 4]].forEach(([a, b, p, q]) => { ell(K, Math.round(x + a * s), Math.round(f + b * s), p, q, "#7FD8AE"); K.R(Math.round(x + a * s) - 2, Math.round(f + b * s) - 2, 3, 1, "#BFF0D8"); }); poly(K, [[x - 7, f - 11], [x + 7, f - 11], [x + 5, f], [x - 5, f]], c); };
  const DG = "#F0CF94", DL = "#FBE9C6", DE = "#A37853";
  const dogF = (K, x, f, k, ex, tl) => { x = Math.round(x); f = Math.round(f); const { rbox } = K; { const w = Math.sin(tl) * 3, p = spline([[x + 7, f - 3], [x + 13, f - 5], [x + 15 + w, f - 10]]); [[OUTL, 2], [DG, 1]].forEach(([c, r]) => p.forEach((q) => pxDisc(K, Math.round(q[0]), Math.round(q[1]), r, c))); }
    ell(K, x, f - 8, 10, 8, OUTL); K.R(x - 9, f - 7, 19, 7, OUTL); ell(K, x, f - 8, 9, 7, DG); K.R(x - 8, f - 7, 17, 6, DG); ell(K, x, f - 9, 4, 6, DL); [x - 7, x + 1].forEach((q) => rbox(q, f - 5, 7, 5, DL)); K.rbox(x - 6, f - 17, 13, 4, BLU);
    const T = tiltP(K, x, k), h = f - 25; [x - 13, x + 8].forEach((q) => T.rbox(q, h - 6, 6, 14, DE)); T.rbox(x - 9, h - 8, 19, 17, DG); T.R(x - 7, h - 7, 15, 1, DL); T.rbox(x - 5, h + 1, 11, 7, DL, DL); T.rbox(x - 2, h, 5, 4, OUTL); T.R(x, h + 4, 1, 2, OUTL); T.R(x - 2, h + 6, 5, 1, OUTL);
    [x - 6, x + 4].forEach((q) => { T.R(q, h - 4, 3, 4, "#FFFFFF"); T.R(q + ex, h - 4, 2, 3, OUTL); }); T.R(x - 6, h - 6, 3, 1, DE); T.R(x + 4, h - 7, 3, 1, DE); };
  /* a cast member at the size of the drawing, 18 wide and 32 high */
  const small = (K, n, x, y, o = {}) => { x = Math.round(x); y = Math.round(y); const c0 = CAST[n]; for (let j = 0; j < 32; j++) for (let i = 0; i < 18; i++) { const c = c0.r[j] && c0.r[j][i]; if (c && c !== ".") K.P(x + i, y + j, tint(n, i, j)); } const sl = tint(n, 6, 21), sk = tint(n, 8, 10); [[-1, o.aL || [x + 1, y + 28], [x + 3, y + 22]], [1, o.aR || [x + 16, y + 28], [x + 15, y + 22]]].forEach(([k, h, q]) => { seg1(K, q, h, OUTL, 4); seg1(K, q, h, sl, 2); K.R(Math.round(h[0]) - 2, Math.round(h[1]) - 2, 4, 4, OUTL); K.R(Math.round(h[0]) - 1, Math.round(h[1]) - 1, 2, 2, sk); }); };
  /* people behind a table: the head can move on its own. dy lowers it, shut closes the eyes, sq screws them up */
  const headP = (K, n, x, y, o = {}) => { const { dx = 0, dy = 0, d = 0, up = 0, shut = 0, sq = 0, wide = 0 } = o, H = slide(K, Math.round(dx), Math.round(dy)), sk = tint(n, 8, 10); fig(clip(H, x - 4, y - 4, x + 42, y + 39), n, x, y, d, up); [5, 10].forEach((c, i) => { const a = x + c * 2; if (shut || (o.one && i)) { H.R(a, y + 17, 4, 4, sk); H.R(a, y + 19, 4, 1, OUTL); } else if (sq) { H.R(a, y + 17, 5, 4, sk); const m = i ? -1 : 1, z = i ? a + 3 : a; [[0, 0], [1, 1], [2, 1], [1, 2], [0, 3]].forEach(([u, v]) => H.P(z + u * m, y + 17 + v, OUTL)); } else if (wide) { H.R(a, y + 17, 4, 4, "#FAF8F4"); H.R(a + 1 + (d > 0 ? 1 : d < 0 ? -1 : 0), y + 18, 2, 2, OUTL); } }); if (o.smile) smile(H, n, x, y); if (o.ah) { H.R(x + 10, y + 25, 16, 7, sk); H.rbox(x + 13, y + 25, 10, 8, "#9E5650"); } };
  const bust = (K, n, x, y, o = {}) => { const k = o.lean || 0, B = k ? leanP(K, y + 64, k) : K; fig(clip(B, x - 4, y + 38, x + 42, 400), n, x, y); for (let j = Math.round(o.dy || 0); j < 0; j++) fig(clip(slide(B, 0, j), x - 4, y + 38, x + 42, y + 39), n, x, y); headP(K, n, x, y, k ? Object.assign({}, o, { dx: (o.dx || 0) + Math.round(26 * k) }) : o); };
  const bump = (t, a, h = 5, l = 0.5) => (t > a && t < a + 2 * l ? Math.abs(Math.sin((Math.PI * (t - a)) / l)) * h : 0);
  const pencil = (K, a, b) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, YLW, 3); const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / n, (b[1] - a[1]) / n]; seg1(K, a, [a[0] + u[0] * 2, a[1] + u[1] * 2], "#F7C6DD", 3); seg1(K, [b[0] - u[0], b[1] - u[1]], b, OUTL, 1); };
  const cup = (K, x, f) => { x = Math.round(x); f = Math.round(f); poly(K, [[x - 5, f - 12], [x + 5, f - 12], [x + 3, f], [x - 3, f]], "#FFFFFF"); K.R(x - 3, f - 7, 7, 3, "#A6E6C8"); K.R(x - 4, f - 11, 9, 1, "#E3E7EE"); };
  wear("stanG", "stanley", { 12: "#A6E6C8", 13: "#7FD8AE", 14: "#FFFFFF" });
  /* shared by the pictures of this page */
  const winS = (K, x, y, w, h) => { K.rbox(x, y, w, h, "#FFFFFF"); K.vgrad(x + 3, y + 3, w - 6, h - 6, "#BFE3FA", "#F4FBFF", 4); const D = clip(K, x + 3, y + 3, x + w - 3, y + h - 3); pxDisc(D, x + 14, y + 13, 7, YLL); pxDisc(D, x + 14, y + 13, 5, YLW); ell(D, x + w - 16, y + h, 20, 8, "#BFEBCB"); K.R(x + Math.floor(w / 2) - 1, y + 2, 2, h - 4, "#FFFFFF"); };
  const sunC = (K, x, y, r) => { pxDisc(K, x, y, r + 2, YLL); pxDisc(K, x, y, r, YLW); };
  const cloudS = (K, x, y) => { ell(K, x, y, 11, 3, "#FFFFFF"); ell(K, x + 4, y - 3, 6, 4, "#FFFFFF"); };
  /* a standing person with legs and shoes; f is the ground */
  const stand = (K, n, X, f, o = {}) => { const Y = f - 71; [X + 6, X + 20].forEach((x, i) => { const l = o.step === i + 1 ? 3 : 0; K.rbox(x, Y + 58, 11, 10 - l, o.pants || "#363846"); if (!o.bare) K.rbox(x - 1, Y + 66 - l, 13, 6, "#6C8EF5"); }); bust(K, n, X, Y, o); return Y; };
  /* a sitting person: X, top of the head Y, seat line s, ground f */
  const sitP = (K, n, X, Y, s, f, o = {}) => { bust(clip(K, 0, 0, 400, s + 4), n, X, Y, o); [X + 5, X + 20].forEach((x) => { K.rbox(x, s, 11, f - s - 5, o.pants || "#363846"); K.rbox(x - 1, f - 7, 14, 6, "#6C8EF5"); }); };
  const barsT = (K, x, y, w, n, c = "#A9AFBF", g = 3) => { for (let i = 0; i < n; i++) K.R(Math.round(x), Math.round(y) + i * g, i === n - 1 && n > 1 ? Math.round(w * 0.6) : w, 1, c); };

  const rest = (K, n, X, Y, k) => armW(K, n, [X + (k < 0 ? 5 : 31), Y + 46], [X + (k < 0 ? 1 : 35), Y + 57]);
  const frm = (K, x, y, w, h, c = OUTL) => { K.R(x + 1, y, w - 2, 1, c); K.R(x + 1, y + h - 1, w - 2, 1, c); K.R(x, y + 1, 1, h - 2, c); K.R(x + w - 1, y + 1, 1, h - 2, c); };
  wear("ryanW", "ryan", { 10: "#FFFFFF", 11: "#C9CFDC", 12: "#FFFFFF", 13: "#EEF2F8", 14: "#EEF2F8", 15: "#C9CFDC" });
  wear("jimL", "jim", { 10: "#DCCDFF", 11: "#A58BEF", 12: "#CDB8FF" });
  const rArm2 = (K, cx, f, k, e, h, C = SK) => { const q = [Math.round(cx) + k * 9, Math.round(f) - 15]; [[OUTL, 5], [C.c, 3]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, C.l); };
  const platF = (K, x, y, food = 1) => { x = Math.round(x); y = Math.round(y); if (food) { lump(K, [[x - 2, y - 4, 6, 4], [x + 3, y - 3, 4, 3]], "#FFE27A"); [[-5, -5], [0, -7], [3, -4]].forEach(([a, b]) => K.R(x + a, y + b, 3, 1, "#DDBF3A")); K.R(x - 1, y - 3, 2, 2, "#7FD8AE"); K.R(x + 4, y - 5, 2, 2, "#7FD8AE"); K.R(x - 5, y - 2, 2, 2, "#CDB8FF"); } ell(K, x, y + 1, 11, 2, OUTL); ell(K, x, y + 1, 10, 1, "#FFFFFF"); K.R(x - 9, y, 19, 1, "#EEF2F8"); };
  const forkF = (K, a, b) => { seg1(K, a, b, OUTL, 3); seg1(K, a, b, "#C9CFDC", 1); const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / n, (b[1] - a[1]) / n], v = [-u[1], u[0]]; [-2, 0, 2].forEach((k) => seg1(K, [b[0] + v[0] * k, b[1] + v[1] * k], [b[0] + v[0] * k + u[0] * 4, b[1] + v[1] * k + u[1] * 4], OUTL)); seg1(K, [b[0] - v[0] * 2, b[1] - v[1] * 2], [b[0] + v[0] * 2, b[1] + v[1] * 2], OUTL); };

  /* light bulbs of every shape; y is the middle of the glass */
  const bulbK = (K, x, y, k, c, gl = 1) => { const { R, rbox } = K, base = (h, w = 3) => { rbox(x - w + 1, y + h, w * 2 - 1, 5, "#A9B4C8"); R(x - w + 2, y + h + 2, w * 2 - 3, 1, "#DDE4EE"); }, shine = (a, b) => R(x + a, y + b, 2, 2, "#FFFFFF"); if (gl) { const g = [9, 5, 9, 9, 9, 8, 8, 9][k]; pxDisc(K, x, y, g, YLL); }
    if (k === 0) { base(4); lump(K, [[x, y, 6, 6]], c); shine(-3, -3); }
    if (k === 1) { base(2, 2); lump(K, [[x, y, 2, 2]], c); }
    if (k === 2) { base(6); lump(K, [[x, y - 2, 3, 7]], c); shine(-2, -6); }
    if (k === 3) { base(5); const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 4 : 9; p.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } poly(K, p, c); shine(-1, -3); }
    if (k === 4) { base(5); rbox(x - 6, y - 6, 12, 12, c); shine(-4, -4); }
    if (k === 5) { base(5); lump(K, [[x, y + 2, 5, 4], [x, y - 3, 3, 4]], c); shine(-2, -4); }
    if (k === 6) { base(4); poly(K, [[x, y - 9], [x + 5, y], [x + 4, y + 5], [x - 4, y + 5], [x - 5, y]], c); shine(-1, -3); }
    if (k === 7) { base(5); [-4, 0, 4].forEach((b) => rbox(x - 6, y + b - 2, 12, 5, c)); [-4, 0, 4].forEach((b) => R(x - 4, y + b - 1, 3, 1, "#FFFFFF")); } };
  const potato = (K, x, y) => { x = Math.round(x); y = Math.round(y); lump(K, [[x - 3, y + 1, 7, 5], [x + 4, y - 2, 6, 5], [x, y - 1, 6, 5]], "#FFDF7A"); [[-6, 1], [1, -3], [6, 0], [-1, 3]].forEach(([a, b]) => K.R(x + a, y + b, 2, 1, "#C9A24B")); K.R(x - 5, y - 2, 4, 1, "#FFF6BF"); K.R(x + 3, y - 5, 4, 1, "#FFF6BF"); };

  const spinB = (K, cx, cy, a, draw) => { const m = new Map(), cs = Math.cos(a), sn = Math.sin(a); let x0 = 1e4, y0 = 1e4, x1 = -1e4, y1 = -1e4; draw(pxPaint({ fillStyle: "", fillRect(x, y, w, h) { x = Math.round(x); y = Math.round(y); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) m.set((y + j + 500) * 4000 + x + i + 500, this.fillStyle); [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].forEach(([p, q]) => { const u = cx + (p - cx) * cs - (q - cy) * sn, v = cy + (p - cx) * sn + (q - cy) * cs; x0 = Math.min(x0, u); y0 = Math.min(y0, v); x1 = Math.max(x1, u); y1 = Math.max(y1, v); }); } })); for (let y = Math.floor(y0) - 1; y <= y1 + 1; y++) for (let x = Math.floor(x0) - 1; x <= x1 + 1; x++) { const u = x - cx, v = y - cy, q = m.get((Math.round(cy - u * sn + v * cs) + 500) * 4000 + Math.round(cx + u * cs + v * sn) + 500); if (q) K.R(x, y, 1, 1, q); } };
  const botS = (K, cx, f, s, C = SK, o = {}) => { cx = Math.round(cx); f = Math.round(f); const { R, P, rbox } = K, r = (v) => Math.round(v * s), { d = 0, up = 0, step = 0, happy = 0, wide = 0, unsure = 0, strain = 0, tongue = 0, sit = 0, shut = 0, aL, aR, eL, eR, na = 0, dy = 0, hx = 0 } = o, w1 = Math.max(1, r(3)), D = r(d);
    const limb = (k, e, h) => { const q = [cx + k * r(9), f - r(15)]; h = h || [cx + k * r(13), f - r(8)]; e = e || [(q[0] + h[0]) / 2, (q[1] + h[1]) / 2]; [[OUTL, w1 + 2], [C.c, w1]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); pxDisc(K, Math.round(h[0]), Math.round(h[1]), Math.max(2, r(3)), OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), Math.max(1, r(3) - 1), C.l); };
    if (!sit) [-8, 2].forEach((a, i) => rbox(cx + r(a), f - r(7) - (step === i + 1 ? Math.max(1, r(2)) : 0), r(7), r(7), C.c)); else [-6, 6].forEach((a) => { const x = cx + r(a), q = Math.max(3, r(5)); pxDisc(K, x, f - q + 1, q, OUTL); pxDisc(K, x, f - q + 1, q - 1, C.c); pxDisc(K, x, f - q + 1, Math.max(1, q - 3), C.l); });
    const hi = (q) => q && q[1] < f - r(27); if (!na) { if (!aL || hi(aL)) limb(-1, eL, aL); if (!aR || hi(aR)) limb(1, eR, aR); }
    const b = f - r(21), c0 = cx, hw = r(13), H = f - r(41) + Math.round(dy), hh = r(22); rbox(cx - r(10), b, r(10) * 2 + 1, r(16), C.c); R(cx - r(10) + 1, b + 1, r(10) * 2 - 1, 1, C.l);
    cx += Math.round(hx); R(cx - (s > 1.4 ? 1 : 0), H - r(5), s > 1.4 ? 2 : 1, r(5) + 1, OUTL); pxDisc(K, cx, H - r(5) - 1, Math.max(2, r(2)), OUTL); pxDisc(K, cx, H - r(5) - 1, Math.max(1, r(2) - (s > 1.4 ? 1 : 0)), YLW); [-1, 1].forEach((k) => rbox(k < 0 ? cx - hw - r(2) : cx + hw, H + r(7), r(3), r(8), YLW));
    rbox(cx - hw, H, hw * 2 + 1, hh, C.c); R(cx - hw + 1, H + 1, hw * 2 - 1, 1, C.l); rbox(cx - hw + Math.max(2, r(2)), H + r(3), hw * 2 + 1 - 2 * Math.max(2, r(2)), hh - r(6), "#FFFFFF", "#FFFFFF");
    const ew = Math.max(2, r(3)), eh = Math.max(3, r(4)), ey = H + r(7) - up; [-5, 5].forEach((a) => { const x = cx + r(a) + D - Math.floor(ew / 2); if (shut) { R(x, ey + eh - 1, ew + 1, 1, OUTL); } else if (happy) { P(x - 1, ey + 2, OUTL); R(x, ey + 1, ew, 1, OUTL); P(x + ew, ey + 2, OUTL); if (s > 1.3) { R(x, ey, ew, 1, OUTL); P(x - 1, ey + 1, OUTL); P(x + ew, ey + 1, OUTL); } } else if (strain) { const m = a < 0 ? 1 : -1, z = a < 0 ? x : x + ew - 1; for (let i = 0; i < eh; i++) P(z + m * (i < eh / 2 ? i : eh - 1 - i), ey + i, OUTL); } else { if (wide) rbox(x - 1, ey - 1, ew + 2, eh + 2, "#FFFFFF"); R(x, ey, ew, eh, OUTL); R(x, ey, Math.max(1, r(1)), Math.max(1, r(1)), "#FFFFFF"); } });
    const my = H + r(15), mw = Math.max(1, r(2)); if (unsure) { R(cx - mw + D, my + 1, mw, 1, OUTL); R(cx + D, my, mw + 1, 1, OUTL); } else if (wide || o.oh) { rbox(cx - 1 + D, my - 1, Math.max(3, r(3)), Math.max(3, r(4)), "#9E5650"); } else { R(cx - mw + D, my, mw * 2 + 1, 1, OUTL); P(cx - mw - 1 + D, my - 1, OUTL); P(cx + mw + 1 + D, my - 1, OUTL); } if (tongue) { R(cx + D + 1, my + 1, 2, 2, "#F2A9BC"); } cx = c0;
    if (!na) { if (aL && !hi(aL)) limb(-1, eL, aL); if (aR && !hi(aR)) limb(1, eR, aR); } };
  const paw1 = (K, h, s, C = SK) => { const q = Math.max(2, Math.round(3 * s)); pxDisc(K, Math.round(h[0]), Math.round(h[1]), q, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), q - 1, C.l); };
  const armB = (K, cx, f, s, k, e, h, C = SK) => { const r = (v) => Math.round(v * s), w1 = Math.max(1, r(3)), q = [Math.round(cx) + k * r(9), Math.round(f) - r(15)]; [[OUTL, w1 + 2], [C.c, w1]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); paw1(K, h, s, C); };
  const popQ = (g, t, a, x, y, off = 1e9) => { const k = t < off ? pop(t, a) : 1 - cl((t - off) / 0.25); see(g, k > 0.25 ? 1 : 0); put(g, x * 4, y * 4, k || 0.01, k || 0.01); };
  const ring = (K, cx, cy, r, w, c) => { for (let y = -r; y <= r; y++) { const a = Math.round(Math.sqrt(Math.max(0, (r + 0.4) ** 2 - y * y))), q = r - w, b = Math.abs(y) > q ? -1 : Math.round(Math.sqrt(Math.max(0, (q + 0.4) ** 2 - y * y))); if (b < 0) K.R(cx - a, cy + y, a * 2 + 1, 1, c); else { K.R(cx - a, cy + y, a - b, 1, c); K.R(cx + b + 1, cy + y, a - b, 1, c); } } };
  const kfE = (t, q) => { if (t <= q[0][0]) return q[0].slice(1); for (let i = 0; i + 1 < q.length; i++) if (t < q[i + 1][0]) { const u = io(run1(t, q[i][0], q[i + 1][0])); return q[i].slice(1).map((v, j) => lerp(v, q[i + 1][j + 1], u)); } return q[q.length - 1].slice(1); };
  const goesK = (t, q) => { for (let i = 0; i + 1 < q.length; i++) if (t >= q[i][0] && t < q[i + 1][0]) return Math.abs(q[i][1] - q[i + 1][1]) + Math.abs(q[i][2] - q[i + 1][2]) > 3 ? 1 : 0; return 0; };
  const arcP = (a, b, u, h) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * h];
  const kf1 = (t, a) => kfE(t, a)[0];
  const treeP = (K, x, f, h, c = "#CDB8FF") => { K.rbox(x - 2, f - h, 5, h - 8, "#C9A97C"); [[-13, 4, 10, 6], [13, 3, 10, 6], [-7, -8, 9, 7], [8, -9, 9, 7], [0, 1, 11, 7]].forEach(([a, b, p, q]) => ell(K, x + a, f - h + b, p + 1, q + 1, OUTL)); [[-13, 4, 10, 6], [13, 3, 10, 6], [-7, -8, 9, 7], [8, -9, 9, 7], [0, 1, 11, 7]].forEach(([a, b, p, q]) => { ell(K, x + a, f - h + b, p, q, "#7FD8AE"); K.R(x + a - 4, f - h + b - 3, 5, 1, "#BFF0D8"); K.R(x + a, f - h + b + 2, 4, 1, "#5FC296"); }); poly(K, [[x - 10, f - 13], [x + 10, f - 13], [x + 7, f], [x - 7, f]], c); K.rbox(x - 11, f - 16, 23, 5, c); K.R(x - 10, f - 15, 21, 1, "#FFFFFF"); };
  const duckS = (K, x, y, k, o = {}) => { x = Math.round(x); y = Math.round(y); const { on = 0, t = 0 } = o, D = on ? K : clip(K, 0, 0, 320, y); if (on) [[-2, 0], [2, 1]].forEach(([a, i]) => { const u = Math.sin(t * 9 + i * Math.PI) > 0 ? 1 : 0; K.R(x + a, y - 4, 1, 4 - u, OUTL); K.R(x + a - (k < 0 ? 2 : 0), y - 1 - u, 3, 1, YLD); }); const b = on ? y - 4 : y + 1; poly(D, [[x - k * 6, b - 6], [x - k * 11, b - 10], [x - k * 8, b - 3]], "#FFFFFF"); D.rbox(x + (k > 0 ? 7 : -11), b - 12, 5, 3, YLW); lump(D, [[x, b - 5, 7, 4], [x + k * 5, b - 9, 2, 4], [x + k * 5, b - 12, 3, 3]], "#FFFFFF"); D.R(x + k * 6, b - 13, 1, 2, OUTL); D.R(x - 4, b - 6, 7, 1, "#C9CFDC"); D.R(x - 3, b - 5, 5, 1, "#C9CFDC"); if (!on) [[-13, 6], [-7, 14], [8, 6]].forEach(([a, w]) => K.R(x + a, y + (w > 10 ? 1 : 0), w, 1, "#FFFFFF")); };
  const kneelH = (K, n, X, f, o = {}) => { const Y = f - 64; K.rbox(X - 1, f - 7, 11, 6, "#6C8EF5"); bust(clip(K, 0, 0, 400, f - 7), n, X, Y, o); [X + 4, X + 19].forEach((x) => { K.rbox(x, f - 11, 14, 11, "#363846"); K.R(x + 2, f - 10, 9, 1, "#4E5164"); }); return Y; };
  /* the painter with round holes in it: nothing is painted inside the discs [x, y, r] */
  const holeP = (K, H) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { x = Math.round(x); y = Math.round(y); for (let j = y; j < y + h; j++) { let a = x; for (let i = x; i <= x + w; i++) { const cut = i === x + w || H.some(([p, q, r]) => (i - p) ** 2 + (j - q) ** 2 < r * r); if (cut) { if (i > a) K.R(a, j, i - a, 1, this.fillStyle); a = i + 1; } } } } });
  /* a sugared gumdrop that stands on (x, y) */
  const gum = (K, x, y, c, s = 0) => { x = Math.round(x); y = Math.round(y); const w = 3 + s, D = clip(K, -50, -50, 400, y); ell(D, x, y - 2, w, w + 1, OUTL); K.R(x - w, y - 2, w * 2 + 1, 2, OUTL); ell(D, x, y - 2, w - 1, w, c); K.R(x - w + 1, y - 2, w * 2 - 1, 1, c); K.R(x - w + 2, y - w - 1, 2, 1, "#FFFFFF"); K.P(x + 1, y - 3, "#FFFFFF"); if (s) { K.P(x - 2, y - 3, "#FFFFFF"); K.P(x + 2, y - 5, "#FFFFFF"); } };
  const GB = "#E9D0A6", GBD = "#C9A777", GUMS = ["#7FD8AE", "#CDB8FF", "#FFE27A", "#8FC3F7"];
  /* a gingerbread house from the front; x its middle, f its foot, w wide, wh the wall, rh the roof. bite: a disc that is missing. gumL: the first gumdrop at the left is drawn by the scene */
  const gHouse = (K0, x, f, w, wh, rh, o = {}) => { x = Math.round(x); f = Math.round(f); const K = o.bite ? holeP(K0, [o.bite]) : K0, h = Math.floor(w / 2), y = f - wh, E = h + 3, dk = o.door || "#C9A777", big = w > 30;
    ell(K, x, f, h + 5, 2, "#FFFFFF");
    K.rbox(x - h, y - 2, w + 1, wh + 2, GB); K.R(x - h + 1, f - 2, w - 1, 1, GBD); poly(K, [[x - E, y], [x, y - rh], [x + E, y]], GB); K.R(x - h + 1, y, w - 1, 1, GB);
    [[-1, 0], [1, 0]].forEach(([k]) => { seg1(K, [x + k * E, y], [x, y - rh], OUTL, big ? 7 : 5); }); [[-1, 0], [1, 0]].forEach(([k]) => { seg1(K, [x + k * E, y], [x, y - rh], "#FFFFFF", big ? 5 : 3); [0.2, 0.45, 0.72].forEach((u, i) => { const p = [x + k * lerp(E, 0, u), lerp(y, y - rh, u)]; K.R(Math.round(p[0]) - (k > 0 ? 1 : 0), Math.round(p[1]) + 1, 2, (big ? 4 : 3) + (i % 2), "#FFFFFF"); }); });
    if (big) { pxDisc(K, x, y - Math.round(rh * 0.3), 4, OUTL); pxDisc(K, x, y - Math.round(rh * 0.3), 3, "#CFE9FF"); }
    { const dw = big ? 11 : 7, dh = big ? 16 : 10, a = x - Math.floor(dw / 2); K.R(a - 2, f - dh - 1, dw + 4, dh, "#FFFFFF"); K.R(a - 1, f - dh - 2, dw + 2, 1, "#FFFFFF"); K.rbox(a, f - dh, dw, dh, dk); K.R(a + 1, f - dh + 1, dw - 2, 1, "#FFFFFF"); K.R(a + dw - 3, f - Math.round(dh / 2), 1, 2, YLW); }
    if (big) [-12, 12].forEach((a) => { K.rbox(x + a - 3, f - 16, 7, 8, "#CFE9FF"); K.R(x + a, f - 15, 1, 6, "#FFFFFF"); K.R(x + a - 2, f - 12, 5, 1, "#FFFFFF"); K.R(x + a - 4, f - 8, 9, 2, "#FFFFFF"); gum(K, x + a, f - 1, GUMS[(a > 0 ? 1 : 3)]); });
    const U = big ? [0.08, 0.53] : [0.1, 0.55]; [-1, 1].forEach((k) => U.forEach((u, i) => { if ((o.gumL && k < 0 && i === 0) || (o.bite && k > 0)) return; gum(K, x + k * lerp(E, 0, u), lerp(y, y - rh, u) - (big ? 2 : 1), GUMS[(i + (k > 0 ? 2 : 0) + (o.c || 0)) % 4]); })); gum(K, x, y - rh - (big ? 2 : 1), GUMS[(o.c || 0) % 4]);
    if (o.bite) { const [p, q, r] = o.bite; for (let a = 0; a < 6.3; a += 0.05) { const u = Math.round(p + Math.cos(a) * (r + 0.6)), v = Math.round(q + Math.sin(a) * (r + 0.6)); const slope = y - rh + ((Math.abs(u - x)) * rh) / E; if (v > slope - 1 && v < f && u >= x - E && u <= x + (v > y + 1 ? h : E)) { K0.R(u, v, 1, 1, OUTL); const g = [Math.round(p + Math.cos(a) * (r + 1.8)), Math.round(q + Math.sin(a) * (r + 1.8))], z = y - rh + (Math.abs(g[0] - x) * rh) / E; if (g[1] > z + 3 && g[1] < f - 1 && Math.abs(g[0] - x) < h) K0.R(g[0], g[1], 1, 1, "#FFF3D6"); } } } };
  /* a boot print in the snow; a its way */
  const bootP = (K, x, y, a, s = 1, line = "") => { const c = Math.cos(a), n = Math.sin(a), at = ([u, v]) => [x + (u * c - v * n) * s, y + (u * n + v * c) * 0.66 * s]; [[[1, -2.6], [5, -3.4], [8, -2.4], [9, 0], [8, 2.4], [5, 3.4], [1, 2.6]], [[-2, -2.6], [-5, -2.4], [-6.4, 0], [-5, 2.4], [-2, 2.6]]].forEach((q) => { if (!line) poly(K, q.map(at).map((p) => [p[0], p[1] + 1]), "#4F74BE", "#4F74BE"); poly(K, q.map(at), "#FFFFFF", line || "#4F74BE"); }); if (s > 1.4) [3, 5, 7, -4].forEach((u) => seg1(K, at([u, -1.7]), at([u, 1.7]), "#9DB8E6", 1)); };
  /* a magnifying glass as large as you like; m its middle, g the hand */
  const lensX = (K, m, r, g, c = "#CDB8FF", inside) => { const x = Math.round(m[0]), y = Math.round(m[1]), n = Math.hypot(g[0] - x, g[1] - y) || 1, e = [g[0] + ((g[0] - x) / n) * 2, g[1] + ((g[1] - y) / n) * 2]; seg1(K, [x, y], e, OUTL, 5); seg1(K, [x, y], e, c, 3); pxDisc(K, x, y, r + 1, OUTL); pxDisc(K, x, y, r, c); pxDisc(K, x, y, r - 2, OUTL); pxDisc(K, x, y, r - 3, "#E4F4FF"); if (inside) inside(clipD(K, x, y, r - 3)); K.R(x - Math.round(r * 0.5), y - Math.round(r * 0.55), Math.round(r * 0.45), 1, "#FFFFFF"); K.R(x - Math.round(r * 0.58), y - Math.round(r * 0.45), 1, Math.round(r * 0.4), "#FFFFFF"); };
  /* the painter cut to a disc */
  const clipD = (K, cx, cy, r) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = Math.round(y); j < Math.round(y) + h; j++) { const d = r * r + r - (j - cy) ** 2; if (d < 0) continue; const q = Math.floor(Math.sqrt(d)), a = Math.max(Math.round(x), cx - q), b = Math.min(Math.round(x) + w, cx + q + 1); if (b > a) K.R(a, j, b - a, 1, this.fillStyle); } } });
  wear("kevR", "kevin", { 12: "#CDB8FF", 13: "#A58BEF" });
  wear("phyC", "phyllis", { 7: "#F2C6A4", 8: "#F2C6A4", 13: "#CDB8FF", 14: "#F1EBFF", 15: "#A58BEF" });
  wear("oscY", "oscar", { 11: "#FFDF7A", 12: "#DDBF3A" });
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1,
    build(svg) {
      return pxHero16(svg, "Was Gemini hacked?", (K, t) => {
        const { R, rbox } = K, w = (2 * Math.PI * t) / 4, sw = Math.sin(w), br = (1 - Math.cos(w)) / 2;
        hall(K, 320, 180, 86, "#EAF6FF", "#FFFDF4", "#DCEDF8", ["#A9C8F4", "#9ABCEC"]);
        /* the sun on the shiny floor */
        poly(K, [[30, 90], [66, 90], [150, 180], [84, 180]], "#C0D8F9", null); [[118, 92, 3, 30], [150, 92, 2, 22], [232, 92, 3, 26]].forEach(([x, y, a, b]) => R(x, y, a, b, "#BBD4F8"));
        /* the tall open window, winter outside */
        rbox(12, 4, 56, 82, "#FFFFFF"); K.vgrad(16, 8, 48, 76, "#BFE3FA", "#FFF6DC", 6); { const D = clip(K, 16, 8, 64, 84); sunC(D, 50, 26, 8); ell(D, 22, 66, 26, 13, "#E3EEFB"); ell(D, 56, 72, 26, 13, "#F1F7FF"); [[24, 60, 1], [58, 66, 0.8]].forEach(([x, y, s]) => { D.R(x, y, 2, 7, "#B99A6B"); [0, 1, 2].forEach((i) => { const a = Math.round((8 - i * 2) * s); poly(D, [[x - a, y - i * 5], [x + a + 1, y - i * 5], [x, y - 9 - i * 5]], "#A6E6C8", "#6FB99A"); D.R(x - 1, y - 8 - i * 5, 4, 1, "#FFFFFF"); }); }); D.R(16, 77, 48, 8, "#FFFFFF"); [[30, 79], [37, 81], [44, 79]].forEach(([a, b]) => D.R(a, b, 4, 2, "#A9C0EA")); }
        [[12, 4, -1], [67, 4, 1]].forEach(([x, y, k]) => { const e = x + k * 12; poly(K, [[x, y], [e, y + 5], [e, y + 88], [x, y + 81]], "#FFFFFF"); poly(K, [[x + k * 3, y + 6], [e - k * 3, y + 9], [e - k * 3, y + 40], [x + k * 3, y + 37]], "#DDF0FF", "#A9C6DA"); poly(K, [[x + k * 3, y + 42], [e - k * 3, y + 45], [e - k * 3, y + 80], [x + k * 3, y + 75]], "#DDF0FF", "#A9C6DA"); });
        lump(K, [[34, 88, 15, 3], [50, 89, 12, 3], [42, 86, 9, 3]], "#FFFFFF"); R(26, 90, 32, 1, "#C9DBF2");
        /* the tidy bench at the back */
        { rbox(104, 60, 128, 5, "#FFFFFF"); R(105, 61, 126, 1, "#F1F6FC"); [108, 222].forEach((x) => rbox(x, 64, 6, 23, "#DCE5F2")); rbox(112, 36, 32, 21, "#C9D3E4"); R(115, 39, 26, 15, "#F4FAFF"); [0, 1, 2, 3].forEach((i) => R(118, 41 + i * 3, [18, 12, 16, 8][i], 1, i % 2 ? "#7FD8AE" : "#8FC3F7")); rbox(124, 56, 8, 4, "#A9B4C8"); rbox(154, 52, 30, 3, "#EBCFA3"); [0, 1, 2, 3].forEach((i) => { rbox(156 + i * 7, 44, 5, 15, "#FFFFFF"); R(157 + i * 7, 50 + (i % 2) * 2, 3, 8 - (i % 2) * 2, GUMS[i]); }); rbox(154, 58, 30, 3, "#EBCFA3"); rbox(196, 34, 24, 26, "#EEF2F8"); [0, 1, 2].forEach((i) => { R(199, 38 + i * 7, 18, 4, "#C9D3E4"); R(200, 39 + i * 7, 2, 2, "#7FD8AE"); R(204, 39 + i * 7, 2, 2, i === 1 ? YLW : "#8FC3F7"); }); }
        /* the way out, further back */
        const walk = (P, n, s) => { const q = spline(P); for (let i = 0; i < n; i++) { const j = Math.round(((i + 0.5) / n) * (q.length - 4)), p = q[j], e = q[j + 3], a = Math.atan2(e[1] - p[1], e[0] - p[0]), k = i % 2 ? 1 : -1; bootP(K, p[0] - Math.sin(a) * 3 * k, p[1] + Math.cos(a) * 3 * k, a, s); } };
        walk([[262, 118], [234, 106], [190, 101], [140, 99], [98, 98], [64, 94]], 9, 1.05);
        /* the cabinet with its open drawer */
        { ell(K, 286, 128, 30, 3, "#86A8DE"); rbox(264, 58, 44, 70, "#A6E6C8"); R(265, 59, 42, 1, "#E4FAEF"); [98, 113].forEach((y) => { rbox(267, y, 38, 13, "#BFF0D8"); rbox(280, y + 4, 12, 4, "#FFFFFF"); }); R(267, 63, 38, 19, "#4E8F76"); [[270, 0, "#FFFFFF"], [277, 2, "#FFF0B8"], [284, 1, "#DCCDFF"], [291, 2, "#FFFFFF"], [297, 0, "#CFE9FF"]].forEach(([x, d, c], i) => { rbox(x - 1, 68 + d, 10, 18, c); R(x + 1, 71 + d, 5, 1, "#A9AFBF"); void i; }); rbox(260, 80, 52, 17, "#BFF0D8"); R(261, 81, 50, 1, "#F1FDF7"); rbox(279, 86, 14, 5, "#FFFFFF"); lump(K, [[266, 80, 4, 1], [305, 80, 3, 1]], "#FFFFFF"); [[266, 58, 3, 1], [306, 58, 2, 1]].forEach((q) => lump(K, [q], "#FFFFFF")); catNap(K, 286, 58, { br: br * 0.9 }); }
        /* the way in, along the front */
        walk([[52, 97], [58, 112], [74, 128], [104, 138], [160, 140], [214, 139], [262, 133]], 10, 1.3);
        const inL = (m, r) => (D) => { bootP(D, m[0] - r * 0.12, m[1] + r * 0.1, 0, r / 9, "#4F74BE"); };
        /* the last agent */
        { const x = 73, f = 131, s = 0.74, m = [95 + Math.round(sw * 1.4), f - 6]; ell(K, x + 2, f + 1, 13, 2, "#86A8DE"); botS(K, x, f, s, MA, { na: 1, d: 2, dy: 4 + br, hx: 5 }); armB(K, x, f, s, -1, [x - 11, f - 14], [x - 6, f - 7], MA); lensX(K, m, 12, [x + 13, f - 10], "#FFE27A", inL(m, 12)); armB(K, x, f, s, 1, [x + 9, f - 8], [x + 12, f - 10], MA); }
        /* the person in the bathrobe */
        { const n = "kevR", cx = 130, X = cx - 18, f = 134, Y = f - 71, a = 0.6 + br * 0.03, m = [cx + 53 - Math.round(sw * 1.6), f - 13], g = [cx + 32, f - 23]; ell(K, cx + 4, f + 1, 22, 2, "#86A8DE"); [X + 6, X + 20].forEach((x) => { rbox(x, f - 14, 11, 11, "#A9C6F0"); R(x + 4, f - 13, 1, 8, "#DCEEFF"); rbox(x - 1, f - 5, 15, 6, "#7FD8AE"); R(x + 1, f - 4, 10, 1, "#DDF7EA"); });
          spinB(K, cx, f - 14, a, (Q) => { bust(clip(Q, -100, -100, 500, f - 17), n, X, Y, { d: 2, smile: 1 }); [[-1, 0], [1, 0]].forEach(([k]) => { for (let i = 0; i < 12; i++) Q.R(X + 18 + k * Math.round(8 - i * 0.6) - 2, Y + 39 + i, 4, 1, "#F1EBFF"); }); });
          poly(K, [[cx - 14, f - 29], [cx + 11, f - 17], [cx + 19, f - 7], [cx + 17, f - 4], [cx - 19, f - 4], [cx - 18, f - 16]], "#CDB8FF"); seg1(K, [cx - 1, f - 16], [cx + 1, f - 5], "#A58BEF", 1); R(cx - 18, f - 6, 34, 1, "#F1EBFF"); seg1(K, [cx - 15, f - 27], [cx + 15, f - 14], OUTL, 5); seg1(K, [cx - 15, f - 27], [cx + 15, f - 14], "#FFFFFF", 3); [[-4, 8], [2, 9]].forEach(([p, q]) => { seg1(K, [cx - 2, f - 20], [cx - 2 + p, f - 20 + q], OUTL, 3); seg1(K, [cx - 2, f - 20], [cx - 2 + p, f - 20 + q], "#FFFFFF", 1); });
          arm2(K, n, [cx - 5, f - 30], [cx - 17, f - 29], [cx - 18, f - 20]); lensX(K, m, 18, g, "#8FC3F7", inL(m, 18)); arm2(K, n, [cx + 15, f - 17], [cx + 24, f - 11], g); }
        /* the first agent */
        { const x = 218, f = 131, s = 0.74, m = [241 + Math.round(sw * 1.4), f - 6]; ell(K, x + 2, f + 1, 13, 2, "#86A8DE"); botS(K, x, f, s, SK, { na: 1, d: 2, dy: 5 - br, hx: 5 }); armB(K, x, f, s, -1, [x - 11, f - 14], [x - 6, f - 7], SK); lensX(K, m, 12, [x + 13, f - 10], "#CDB8FF", inL(m, 12)); armB(K, x, f, s, 1, [x + 9, f - 8], [x + 12, f - 10], SK); }
        /* a few flakes come in */
        [[20, 0, 0], [46, 1.3, 1], [66, 2.1, 0], [84, 0.7, 1], [34, 2.9, 0], [98, 3.4, 0]].forEach(([x, o, b]) => { const u = ((t + o) % 4) / 4; const px = x + Math.sin(u * 6.28) * 3 + u * 12, py = 8 + u * 78; R(Math.round(px), Math.round(py), 2 + b, 2 + b, "#A9C6DA"); R(Math.round(px), Math.round(py), 1 + b, 1 + b, "#FFFFFF"); });
      }, () => () => {});
    },
  };
  SC.nibble = {
    dur: 22.4, still: 20.8,
    build(svg, api) {
      const RUN = 4.7, RUN1 = 6, RF = 6.3, RF1 = 8.2, DO = 8.5, DO1 = 10.2, G3 = 11, CR = 12.9, HB = 13.6, PU = 14.2, PU1 = 15.4, OUT = 16.2, OUT1 = 17, BK = 17.2, BK1 = 18.6, PL = 19, C0 = 16.9, C1 = 18.2, F = 109, TX = [20, 91, 134, 177], s = 0.7;
      const W = [[0, 49, F], [RUN, 49, F], [RUN1, 112, F], [10.3, 112, F], [G3, 143, F], [OUT, 143, F], [OUT1, 220, F], [BK, 220, F], [BK1, 103, F], [30, 103, F]];
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K, cx = kfE(t, W)[0], go = goesK(t, W);
        /* a sunny office */
        K.vgrad(0, 0, 200, 92, "#CFE7FB", "#F1F9FF", 6); for (let x = 6; x < 200; x += 14) R(x, 0, 1, 92, "#C6E0F6"); winS(K, 76, 6, 50, 38); winS(K, 142, 6, 50, 38); { const x = 8; rbox(x, 14, 30, 22, "#FFFFFF"); R(x + 2, 16, 26, 18, "#DDF7EA"); lump(K, [[x + 11, 28, 4, 3]], "#FFE27A"); lump(K, [[x + 20, 25, 3, 5]], "#CDB8FF"); }
        /* the person with the cat, behind the table */
        const cu = mov(t, C0, C1), cn = "phyC", cX = Math.round(lerp(-60, 38, cu)), cY = 19 + (cu < 1 ? Math.round(Math.abs(Math.sin(t * 7))) : 0);
        if (t > C0) bust(clip(K, 0, 0, 200, 90), cn, cX, cY, { d: 1, smile: 1 });
        /* the long table */
        rbox(-3, 86, 206, 30, "#FFFFFF"); R(0, 87, 200, 1, "#EEF3FA"); [[52, 97, 12], [66, 104, 9], [112, 94, 10], [156, 104, 12], [40, 105, 7], [190, 106, 10]].forEach(([x, y, a]) => ell(K, x, y, a, 1, "#E4ECF7")); R(0, 112, 200, 1, "#D5DFEE"); rbox(-3, 113, 206, 40, "#F7FAFF"); for (let x = 6; x < 200; x += 16) { R(x, 116, 2, 34, "#E2EAF6"); R(x + 7, 114, 1, 36, "#EDF2FA"); } R(0, 141, 200, 2, "#CDB8FF"); R(0, 145, 200, 1, "#CDB8FF");
        /* the four houses */
        gHouse(K, 20, 101, 27, 18, 19, { bite: [31, 74, 8.5], c: 1 }); [[37, 102], [43, 104], [34, 105], [47, 102]].forEach(([x, y]) => R(x, y, 2, 1, GBD)); gum(K, 40, 107, "#CDB8FF");
        const fix = mov(t, PU, PU1); TX.slice(1).forEach((x, i) => gHouse(K, x, 101, 36, 24, 22, { c: i, gumL: i === 2 }));
        { const x = 177 - 21 * 0.92, y = 77 - 22 * 0.08 - 2, a = -0.62 * (1 - fix); spinB(K, x + (1 - fix) * -1, y, a, (Q) => gum(Q, x - (1 - fix) * 1, y, "#FFE27A")); }
        /* the cat hangs over the table and reaches for the sweets */
        if (t > C0) { const C = CATC, x = cX + 17, y = cY + 49, rc = t > C1 ? mov(t, C1, C1 + 0.5) : 0, wg = rc ? Math.sin(t * 6) * 1.5 : 0, tube1 = (P, w) => { P.forEach((p) => R(Math.round(p[0] - w / 2) - 1, Math.round(p[1] - w / 2) - 1, w + 2, w + 2, OUTL)); P.forEach((p) => R(Math.round(p[0] - w / 2), Math.round(p[1] - w / 2), w, w, C.b)); };
          { const T = spline([[x + 4, y + 21], [x + 11, y + 23], [x + 14 + wg, y + 17], [x + 11 + wg, y + 11]]); T.forEach((p) => R(Math.round(p[0]) - 2, Math.round(p[1]) - 2, 5, 5, OUTL)); T.forEach((p, i) => R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 3, 3, Math.floor(i / 5) % 3 === 2 ? C.s : C.b)); }
          [-3, 4].forEach((a, i) => { const q = Math.round(Math.sin(t * 5 + i * 3)); rbox(x + a - 1, y + 19, 6, 9 + q, C.b); rbox(x + a - 2, y + 25 + q, 7, 4, C.w); }); lump(K, [[x, y + 13, 8, 10]], C.b); ell(K, x, y + 14, 4, 7, C.w); [9, 14].forEach((b) => { R(x + 6, y + b, 3, 2, C.s); });
          arm2(K, cn, [cX + 5, cY + 46], [cX, cY + 56], [x - 8, y + 9]); arm2(K, cn, [cX + 31, cY + 46], [cX + 34, cY + 57], [x + 8, y + 13]);
          [[8, -11, 27, -wg], [12, -17, 23, wg]].forEach(([b, p, q, e]) => { const h = [x + lerp(-6, p, rc) + e, y + lerp(16, q, rc) - e * 0.5]; tube1(spline([[x - 4, y + b], [(x - 4 + h[0]) / 2 - 1, (y + b + h[1]) / 2], h]), 3); rbox(Math.round(h[0]) - 4, Math.round(h[1]) - 1, 7, 5, C.w); });
          { const hx = x - 1, hy = y; [-1, 1].forEach((q) => poly(K, [[hx + q * 8, hy - 3], [hx + q * 7, hy - 11], [hx + q * 2, hy - 6]], C.b)); lump(K, [[hx, hy, 9, 7]], C.b); [-3, 0, 3].forEach((a) => R(hx + a, hy - 7, 1, 3, C.s)); ell(K, hx - 1, hy + 4, 4, 2, C.w); R(hx - 2, hy + 2, 2, 1, C.n); [-4, 4].forEach((a) => { R(hx + a - 2, hy - 3, 4, 4, "#FFFFFF"); R(hx + a - 2, hy - 1, 2, 2, OUTL); }); } }
        /* where the card strings hang */
        TX.forEach((x) => { [-12, 12].forEach((a) => R(x + a, 113, 1, 8, "#A58BEF")); });
        /* the agent */
        const sad = t < RUN - 0.4 ? mov(t, 0.9, 1.6) : 1 - mov(t, RUN - 0.4, RUN - 0.1), hold = t > HB && t < PU1 + 0.2, done = t > PU1 + 0.2, len = t > RUN && t < CR + 0.3, blow = run1(t, PU1 + 0.2, PU1 + 0.9), bob = !go && !hold ? Math.round(Math.sin(t * 4) * 0.6) : 0, f = F;
        if (cx < 212) { ell(K, cx, f, 10, 1, "#D5DFEE"); const E = (k, h) => [cx + k * 10, (f - 10 + h[1]) / 2 + 2], flag = t > BK && t < 40, plant = t > PL, px = cx + 10, hop = t > BK1 && t < PL ? Math.round(Math.sin(run1(t, BK1, PL) * Math.PI) * 5) : 0;
          const D = sad > 0.02 ? clip(K, 0, f - 29, 200, 150) : K, d = t < RUN - 0.5 ? -2 : t < RF ? 2 : t < RF1 + 0.2 ? -2 : t < BK ? 2 : t < BK1 ? -2 : 0;
          botS(D, cx, f, s, SK, { na: 1, d, up: (t > RF && t < RF1) || t > PL + 0.2 ? 1 : 0, step: ft(t, go, 10), unsure: t < RUN - 0.4 && t > 0.9 ? 1 : 0, wide: t > CR && t < HB ? 1 : 0, happy: t > PL + 0.3 || (done && t < OUT) ? 1 : 0 });
          if (sad > 0.02) { const k = sad, q = spline([[cx, f - 29], [cx - k * 1, f - 33 + k], [cx - 6 * k, f - 34 + k * 2], [cx - 10 * k, f - 34 + k * 7]]); q.forEach((p) => R(Math.round(p[0]), Math.round(p[1]), 1, 1, OUTL)); const e = q[q.length - 1]; pxDisc(K, Math.round(e[0]), Math.round(e[1]), 2, OUTL); pxDisc(K, Math.round(e[0]), Math.round(e[1]), 1, YLW); }
          if (hold) { [-6, 6].forEach((a) => { ell(K, Math.round(cx) + a + 1, f - 17, 3, 3, OUTL); ell(K, Math.round(cx) + a + 1, f - 17, 2, 2, "#DCEEFF"); }); }
          /* what the hands do */
          if (len) { let m; if (t < RF) m = [cx + 17, f - 14]; else if (t < DO) m = kfE(t, [[RF, cx + 12, f - 20], [RF + 0.4, 104, 72], [RF + 1, 98, 62], [RF1 - 0.3, 107, 76], [DO, 122, 92]]); else if (t < G3 - 0.6) m = kfE(t, [[DO, 122, 92], [DO + 0.6, 133, 92], [DO + 1.1, 124, 91], [DO1, 134, 94]]); else if (t < G3) m = [cx + 16, f - 14]; else m = kfE(t, [[G3, 166, 95], [G3 + 0.5, 176, 96], [G3 + 1, 166, 84], [G3 + 1.4, 158, 74], [CR, 158, 74]]);
            const k = m[0] < cx ? -1 : 1, n = Math.hypot(m[0] - cx - k * 6, m[1] - f + 11) || 1, g = [m[0] - ((m[0] - cx - k * 6) / n) * 12, m[1] - ((m[1] - f + 11) / n) * 12]; lensX(K, m, t > G3 + 1.2 ? 9 : 7, g, "#CDB8FF", t > G3 + 1.2 ? (D2) => spinB(D2, m[0], m[1] + 3, -0.5, (Q) => gum(Q, m[0], m[1] + 5, "#FFE27A", 2)) : 0); armB(K, cx, f, s, k, [(cx + k * 9 + g[0]) / 2 + k * 2, (f - 9 + g[1]) / 2 + 1], g); armB(K, cx, f, s, -k, [cx - k * 9, f - 7], [cx - k * 9 + (go ? Math.sin(t * 16) * 2 : 0), f - 5]); }
          else if (hold) { const u = run1(t, HB, PU), h = [lerp(cx + 9, lerp(152, 153.6, fix), io(u)), lerp(f - 6, 73, io(u))]; seg1(K, h, [h[0] + 2, h[1]], OUTL, 3); armB(K, cx, f, s, 1, [cx + 12, f - 20], [h[0] - 2, h[1] + 2]); K.R(Math.round(h[0]), Math.round(h[1]) + 1, 2, 1, "#DCEEFF"); armB(K, cx, f, s, -1, [cx - 10, f - 8], [cx - 7, f - 5]); }
          else if (flag) { const top = 20 - hop; rbox(Math.round(px) - 1, top, 3, f - top - 1 + (plant ? 2 : 0) - hop, "#EBCFA3"); pxDisc(K, Math.round(px), top, 2, OUTL); pxDisc(K, Math.round(px), top, 1, YLW); if (plant) lump(K, [[px, f + 1, 6, 2]], "#FFFFFF");
            const fl = mov(t, PL + 0.1, PL + 0.6), L = lerp(6, 62, fl), up = [], dn = []; for (let i = 0; i <= 12; i++) { const u = i / 12, y = Math.sin(t * 4 - u * 5) * 1.2 * u; up.push([px + 2 + u * L, top + 3 + y]); dn.push([px + 2 + u * L, top + 20 + y]); } if (fl > 0.05) up.push([px + 2 + L - 6, top + 11.5]); poly(K, [...up, ...dn.reverse()], "#7FD8AE");
            armB(K, cx, f, s, 1, [cx + 11, f - 10], [px, f - 13 - hop]); if (t < PL + 0.3) armB(K, cx, f, s, -1, [cx - 9, f - 7], [cx - 9, f - 5]); else armB(K, cx, f, s, -1, [cx - 10, f - 8], [cx - 6, f - 5]); }
          else { armB(K, cx, f, s, 1, [cx + 10, f - 7], [cx + 8, f - 5]); armB(K, cx, f, s, -1, [cx - 10, f - 7], [cx - 8, f - 5]); }
          if (blow > 0 && blow < 1) [0, 1].forEach((i) => puff(K, cx - 13 - blow * 8 - i * 4, f - 16 - blow * 4 + i * 3, 2.6 * (1 - blow))); void bob; }
        if (t > PU1 - 0.1 && t < PU1 + 0.8) [[151, 65], [165, 63], [148, 72]].forEach(([x, y], i) => { if (Math.floor(t * 6 + i) % 2) plus(K, x, y, "#6C8EF5"); });
        if (t > 4.2 && t < RUN + 0.1) { [[58, 72], [62, 77]].forEach(([x, y]) => seg1(K, [x, y], [x + 3, y - 3], OUTL, 1)); }
        /* powdered sugar */
        for (let i = 0; i < 34; i++) { const v = 7 + (i % 4) * 2, y = ((i * 37 + t * v) % 112) - 4, x = (i * 61 + 11 + Math.sin(t * 0.8 + i) * 3) % 200; if (y > 0 && y < 110 && !(t > C0 && x > cX && x < cX + 37 && y > cY - 2 && y < cY + 64)) { const b = i % 3 ? 2 : 1; R(Math.round(x), Math.round(y) + 1, b, 1, "#A9C6E6"); R(Math.round(x), Math.round(y), b, b, "#FFFFFF"); } }
      }, (g) => { const L = ["test system", "customer data", "user data", "training data"].map((q) => mpl(g, q, { size: 17, fill: "#FFFFFF" }).g), B = mpl(g, "no signs of access", { size: 17, fill: "#FFFFFF" }).g; return (t) => { L.forEach((q, i) => popQ(q, t, i ? 1.6 + i * 0.35 : 0.5, TX[i], 125)); popQ(B, t, PL + 0.5, 143, 31); }; });
    },
  };
  SC.peek = {
    dur: 22.2, still: 20.6,
    build(svg, api) {
      const EN = 0.9, EN1 = 2.4, NO = 2.8, NO1 = 5.4, TT = 6, TT1 = 8.4, LK = 8.5, UP = 9.7, UP1 = 10.5, GI = 11, GI1 = 12.7, DN = 13, DN1 = 13.9, ST = 14.1, ST1 = 15.8, GO = 16, GO1 = 17, BK = 17.05, BK1 = 18, CL = 18.1, CL1 = 18.5, CD = 18.8, CD1 = 19.2, F = 131, n = "oscY", s = 0.64, GF = 144;
      const G = [[GI, 218, 129], [GI + 1.25, 121, 129], [GI1, 137, GF], [GO, 137, GF], [GO + 0.35, 121, 129], [GO1, 218, 129], [GO1 + 0.02, 230, GF], [BK, 230, GF], [BK1, 198, GF], [CL, 198, GF], [CL1, 184, GF], [30, 184, GF]];
      return pxStage(svg, api, (K, t) => {
        const { R, P, rbox } = K; hall(K, 200, 150, 112, "#FBF7FF", "#FFFDF4", "#F0E9FA", ["#EFE3CC", "#E2D2B2"]);
        /* light from above, a painting of a duck, a small bench */
        [[34, 0.0], [92, 0.4], [150, 0.8]].forEach(([x]) => { rbox(x - 16, -3, 33, 8, "#CFE9FF"); R(x - 14, 0, 29, 3, "#F4FBFF"); poly(K, [[x - 14, 6], [x + 14, 6], [x + 26, 106], [x - 10, 106]], "#FFFEF6", null); });
        rbox(74, 18, 46, 36, YLW); R(75, 19, 44, 1, YLL); rbox(78, 22, 38, 28, "#DDF7EA"); { const D = clip(K, 79, 23, 115, 49); D.R(78, 40, 40, 10, "#BFE3FA"); duckS(D, 96, 41, 1, {}); }
        treeP(K, 122, 110, 34, "#CDB8FF");
        const lf = t < DN ? mov(t, UP, UP1) : 1 - mov(t, DN, DN1), sm = t > ST ? mov(t, ST, ST1) : 0, hs = t > GI1 && t < DN ? 0.12 : 0, c0 = [lerp(136, 128, lf), lerp(119, 101 + hs * 20, lf)];
        let late = null;
        /* the visitor */
        { const X = Math.round(kfE(t, [[EN, -42], [EN1, 63], [TT, 63], [TT1, 90], [GI1, 90], [GI1 + 0.5, 84], [30, 84]])[0]), w = t > EN && t < EN1, tip = t > TT && t < TT1, nod = t > NO && t < NO1 ? Math.max(0, Math.sin((t - NO) * 4.8)) * 3 : 0, pk = t > UP1 - 0.3 && t < GI1 ? mov(t, UP1 - 0.3, UP1 + 0.3) : 0, up = tip ? Math.round(Math.abs(Math.sin((t - TT) * 6.5)) * 3) + 1 : 0, f = F - up, Y = f - 71, oh = t > GI1 - 0.2 && t < DN1;
          const d = t < EN1 ? 2 : t < TT - 0.4 ? -2 : t < LK ? 2 : t < LK + 0.5 ? -2 : t < LK + 1 ? 2 : oh ? 2 : 2; if (X > -40) { ell(K, X + 18, F + 1, 19, 1, SHD);
            stand(K, n, X, f, { d, step: w ? ft(t, 1, 7) : tip ? ft(t, 1, 4) : 0, dy: nod + pk * 4, dx: pk * 4, lean: pk * 0.1, smile: (t > NO && t < TT) || t > ST ? 1 : 0, wide: oh || (pk > 0.5 && t < GI1) ? 1 : 0 });
            if (tip) { arm2(K, n, [X + 5, Y + 46], [X - 4, Y + 50], [X - 3, Y + 41]); arm2(K, n, [X + 31, Y + 46], [X + 40, Y + 50], [X + 39, Y + 41]); }
            else { rest(K, n, X, Y, -1); const g = t > UP - 0.5 && t < GI1 + 0.1 ? mov(t, UP - 0.5, UP) : 0; if (g > 0.02) { const h = [lerp(X + 35, c0[0], g), lerp(Y + 57, c0[1] - 1, g)]; late = () => arm2(K, n, [X + 31, Y + 46], [X + 36, Y + 54], h); } else if (oh) arm2(K, n, [X + 31, Y + 46], [X + 39, Y + 52], [X + 37, Y + 43]); else rest(K, n, X, Y, 1); } } }
        /* the first stand with the plan */
        ell(K, 32, 139, 28, 2, SHD); rbox(12, 92, 40, 47, "#FFFFFF"); R(13, 136, 38, 2, "#E3E7EE"); R(48, 93, 3, 44, "#EEF2F8"); rbox(9, 88, 46, 6, "#FFFFFF");
        poly(K, [[4, 90], [60, 90], [53, 56], [11, 56]], "#F6FBFF"); { const B = "#6C8EF5", G1 = "#D3E3FB", at = (u, v) => [lerp(lerp(11, 53, u), lerp(4, 60, u), v), lerp(56, 90, v)], l = (a, b, c, d, q = B) => seg1(K, at(a, b), at(c, d), q, 1); [0.2, 0.4, 0.6, 0.8].forEach((u) => { l(u, 0.04, u, 0.96, G1); l(0.03, u, 0.97, u, G1); });
          l(0.36, 0.16, 0.64, 0.16); l(0.64, 0.16, 0.64, 0.46); l(0.64, 0.46, 0.36, 0.46); l(0.36, 0.46, 0.36, 0.16); l(0.5, 0.16, 0.5, 0.07); l(0.44, 0.26, 0.44, 0.31); l(0.56, 0.26, 0.56, 0.31); l(0.45, 0.39, 0.55, 0.39); l(0.4, 0.52, 0.6, 0.52); l(0.6, 0.52, 0.6, 0.78); l(0.6, 0.78, 0.4, 0.78); l(0.4, 0.78, 0.4, 0.52); l(0.4, 0.58, 0.3, 0.7); l(0.6, 0.58, 0.7, 0.7); [0.43, 0.57].forEach((u) => { const p = at(u, 0.87); ring(K, Math.round(p[0]), Math.round(p[1]), 2, 1, B); }); l(0.1, 0.16, 0.1, 0.8); l(0.07, 0.16, 0.13, 0.16); l(0.07, 0.8, 0.13, 0.8); l(0.8, 0.2, 0.92, 0.2); l(0.8, 0.28, 0.9, 0.28); { const p = at(0.86, 0.6); ring(K, Math.round(p[0]), Math.round(p[1]), 4, 1, B); P(Math.round(p[0]), Math.round(p[1]), B); } l(0.7, 0.3, 0.77, 0.24); }
        /* the very small guard with its stool; it goes round behind the cloth */
        const guard = () => { const at = kfE(t, G), go = goesK(t, G), cl0 = t > CL ? mov(t, CL, CL1) : 0, cx = at[0], f = at[1] - cl0 * 14 - Math.sin(cl0 * Math.PI) * 6, wt = Math.sin(t * 12) * 2, C = MA;
          if (t > BK) { const x = Math.round(cl0 > 0 ? 183 : cx - 0), z = GF; if (cl0 > 0 || t > BK) { const q = t > BK1 ? 184 : cx - 15; [q - 7, q + 5].forEach((a) => rbox(Math.round(a), z - 11, 3, 12, "#D6B98A")); rbox(Math.round(q) - 9, z - 14, 19, 4, "#EBCFA3"); void x; } }
          if (cx < 212) { if (cl0 < 0.1) ell(K, cx, at[1], 9, 1, SHD); const pl = t > GI1 - 0.2 && t < DN, tall = pl ? 2 : 0; botS(K, cx, f, s, C, { na: 1, d: t < GO ? (t < GI1 ? -2 : 1) : t < GO1 ? 2 : -2, up: pl || t > CL1 ? 1 : 0, step: ft(t, go, 9), happy: t > ST && t < GO ? 1 : 0, dy: -tall });
            { const H = Math.round(f - 26 * 1) - tall, x = Math.round(cx), k = t < GO ? (t < GI1 ? -1 : 1) : t < GO1 ? 1 : -1; rbox(x - 9, H - 5, 19, 7, "#6C8EF5"); R(x - 8, H - 4, 17, 1, "#A9BDFA"); rbox(k > 0 ? x + 3 : x - 13, H + 1, 11, 3, "#4E6FD0"); R(x - 1, H - 2, 3, 2, YLW); }
            const E = (k, h) => [cx + k * 9, (f - 9 + h[1]) / 2 + 1]; let a = [cx - 8 - (go ? wt : 0), f - 5], b = [cx + 8 - (go ? wt : 0), f - 5];
            if (t > GI1 - 0.3 && t < DN1) { const u = mov(t, GI1 - 0.3, DN); b = [lerp(cx + 8, c0[0] + 5, u), lerp(f - 5, c0[1] + 1, u)]; if (t < DN) a = [lerp(cx - 8, c0[0] - 3, u), lerp(f - 5, c0[1] + 2, u)]; }
            else if (t >= DN1 && t < GO) { const q = (t - ST) * 5; b = [147 + Math.sin(q) * 3, 107 + Math.sin(q * 0.5) * 8]; }
            else if (t > BK && t < CL) { a = [cx - 11, f - 11]; b = [cx + 6, f - 6]; }
            else if (t >= CL) { const h1 = [173, 91], u = mov(t, CL1, CD); a = t < CD1 + 0.4 ? [lerp(cx - 15, h1[0], u), lerp(f - 8, h1[1], u)] : [lerp(h1[0], cx - 9, mov(t, CD1 + 0.4, CD1 + 0.8)), lerp(h1[1], f - 6, mov(t, CD1 + 0.4, CD1 + 0.8))]; }
            if (t > BK && t < CD) { const p = t < CL ? [cx, f - 6] : [a[0] - 3, a[1] - 4]; rbox(Math.round(p[0]) - 6, Math.round(p[1]) - 4, 12, 7, "#FFFFFF"); }
            armB(K, cx, f, s, 1, E(1, b), b, C); armB(K, cx, f, s, -1, E(-1, a), a, C); } };
        const back = (t > GI && t < GI + 1.25) || (t > GO + 0.35 && t < BK);
        if (back) guard();
        /* the second stand with the cloth */
        ell(K, 162, 139, 34, 2, SHD); rbox(131, 121, 62, 18, "#FFFFFF"); R(132, 136, 60, 2, "#E3E7EE"); rbox(128, 117, 68, 6, "#FFFFFF");
        { if (lf > 0.02) { rbox(141, 96, 20, 22, "#D9D3EA"); }
          const sw = Math.sin(t * 1.4) * 0.5, Lf = [[162, 36], [153, 38], [146, 46], [143, 60], [141, 78], [lerp(138, 137, lf), lerp(100, 92, lf)], c0], hem = [c0, [lerp(143, 141, lf), lerp(121, 107, lf)], [lerp(150, 151, lf), lerp(118, 114, lf)], [158, 121], [166, 118], [174, 121], [181, 118], [188, 120]], Rt = [[188, 120], [185 + sw, 100], [183, 78], [181, 60], [178, 46], [171, 38], [162, 36]]; const pts = [...spline(Lf), ...spline(hem), ...spline(Rt)]; poly(K, pts, "#8FC3F7");
          const fold = (q, c, w = 1) => { const L = spline(q); for (let i = 0; i + 1 < L.length; i++) seg1(K, L[i], L[i + 1], c, w); }; fold([[154, 46], [150, 66], [lerp(147, 146, lf), 92], [lerp(146, 145, lf), lerp(116, 104, lf)]], "#6FA3DC"); fold([[170, 46], [174, 70], [175, 96], [176, 117]], "#6FA3DC"); fold([[163, 58], [162, 80], [165, 102], [164, 115]], "#6FA3DC"); fold([[156, 41], [149, 48], [147, 62], [146, 76]], "#DCEEFF", 2); fold([[168, 50], [170, 72], [170, 96]], "#BFE0FF"); if (lf > 0.3) fold([[130, 101], [138, 97], [147, 88]], "#6FA3DC");
          if (sm < 1 && t > DN1) { [0, 1, 2].forEach((i) => { if (sm < 0.3 + i * 0.25) fold([[142 + i * 4, 100 + i * 6], [146 + i * 4, 102 + i * 6], [150 + i * 4, 100 + i * 6]], "#6FA3DC"); }); } }
        if (late) late();
        if (!back) guard();
        if (t > ST && t < ST1 + 0.3) [[137, 88], [152, 94], [143, 82]].forEach(([x, y], i) => { if (Math.floor(t * 5 + i) % 3 === 0) plus(K, x, y, "#6C8EF5"); });
      }, (g) => { const [A, B, C] = [["code", 19], ["weights", 19], ["not said yet", 18]].map(([q, z]) => mpl(g, q, { size: z, fill: "#FFFFFF" }).g); return (t) => { popQ(A, t, 0.4, 32, 113); popQ(B, t, 0.8, 162, 130); popQ(C, t, CD, 161, 84); }; });
    },
  };
  SC.lure = {
    dur: 20.6, still: 18.8,
    build(svg, api) {
      const EN = 0.9, EN1 = 2.8, SP = 4.5, SP1 = 6, SR = 6.4, SR1 = 9.2, KY = 9.5, OP = 10.7, OP1 = 11.2, IN = 11.3, IN1 = 12.4, CL = 12.5, CL1 = 13, LP = 13.3, HT = 13.75, GR = 14.15, TP = 14.8, SG = 15.6, n = "stanG", F = 124, GF = 132, DX = 153, DW = 42, DT = 48, DF = 121;
      /* the hops: start, length, from, to, height */
      const HP = [[3.1, 0.5, 92, 85, 9], [3.8, 0.5, 85, 78, 10], [8.8, 0.6, 78, 87, 9], [9.7, 0.55, 87, 96, 10], [10.5, 0.5, 96, 105, 11], [11.2, 0.45, 105, 114, 12], [11.85, 0.4, 114, 123, 13], [12.4, 0.35, 123, 132, 14], [12.85, 0.32, 132, 141, 15]];
      return pxStage(svg, api, (K, t) => {
        const { R, P, rbox } = K; K.vgrad(0, 0, 200, 84, "#BFE6FF", "#F6FCFF", 6); sunC(K, 104, 18, 9); cloudS(K, 62, 20); cloudS(K, 126, 30); [[52, 86, 40, 14], [118, 86, 44, 18]].forEach(([x, y, a, b]) => ell(K, x, y, a, b, "#BFEBCB"));
        R(0, 82, 200, 68, "#C6EED2"); R(0, 82, 200, 1, "#A9DDBB"); for (let i = 0; i < 40; i++) { const x = (i * 53 + 9) % 200, y = 87 + ((i * 31) % 60); R(x, y, 1, 2, "#A3DAB6"); R(x + 2, y - 1, 1, 3, "#A3DAB6"); }
        [[52, 100, 0], [64, 94, 1], [84, 99, 2], [112, 95, 0], [126, 102, 1]].forEach(([x, y, c]) => { R(x, y, 1, 5, "#5FC296"); pxDisc(K, x, y - 1, 2, ["#CDB8FF", "#FFE27A", "#FFFFFF"][c]); P(x, y - 1, c === 1 ? "#FFFFFF" : YLW); });
        /* the path */
        poly(K, [[-2, 114], [201, 114], [201, 141], [-2, 141]], "#FBF0D8", null); R(0, 113, 200, 1, "#E4D3AC"); R(0, 141, 200, 1, "#E4D3AC"); for (let i = 0; i < 26; i++) { const x = (i * 43 + 5) % 200, y = 116 + ((i * 17) % 23); R(x, y, 4 + (i % 3) * 2, 1, "#EADAB6"); }
        /* the house with its blue door */
        rbox(138, 18, 70, 98, "#FFFDF4"); for (let y = 28; y < 112; y += 8) R(139, y, 61, 1, "#F1E8D2"); poly(K, [[130, 22], [146, 2], [204, 2], [204, 22]], "#CDB8FF"); for (let i = 0; i < 3; i++) R(144 - i * 4, 7 + i * 5, 60, 1, "#B69CFF"); R(139, 23, 61, 2, "#E9DFC6"); rbox(138, 111, 70, 6, "#E3E7EE");
        const op = t < CL ? mov(t, OP, OP1) : 1 - mov(t, CL, CL1); rbox(DX - 4, DT - 4, DW + 8, DF - DT + 6, "#FFFFFF"); rbox(DX - 7, DF, DW + 14, 5, "#E3E7EE"); rbox(DX, DT, DW, DF - DT, op > 0.02 ? "#FFF1C4" : "#6FA8EE");
        const D = clip(K, DX + 1, DT + 1, DX + DW - 1, DF - 1); if (op > 0.02) { D.R(DX + 1, DF - 12, DW - 2, 11, "#EBD9BC"); D.rbox(DX + 8, DT + 10, 14, 11, "#DDF7EA"); pxDisc(D, DX + 15, DT + 15, 2, YLW); }
        /* the thick hedge at the left */
        { const hs = t > SG ? Math.sin(cl((t - SG) / 1.2) * Math.PI) : 0, br = Math.sin(t * 1.3) * 0.5, lift = t > SG ? -Math.round(hs * 3) + Math.round(mov(t, SG + 1.1, SG + 1.6) * 2) : 0, G = [[4, 58, 13, 10], [22, 60, 13, 10], [-2, 74, 14, 11], [14, 72, 15, 12], [28, 76, 11, 11], [4, 90, 15, 11], [24, 92, 14, 11], [2, 106, 16, 10], [22, 108, 15, 9]].map(([x, y, a, b]) => [x, Math.round(y + (110 - y) / 50 * (lift + br)), a + Math.round(hs * 1.5), b]); lump(K, G, "#7FD8AE"); G.forEach(([x, y, a], i) => { [[-6, -4], [2, -6], [6, 1], [-3, 3], [0, -1]].forEach(([p, q], j) => { K.R(x + p, y + q, 3, 1, (i + j) % 3 ? "#A6E6C8" : "#5FC296"); K.R(x + p + 1, y + q + 1, 1, 1, (i + j) % 3 ? "#BFF0D8" : "#5FC296"); }); void a; }); ell(K, 10, 118, 26, 2, SHD); pxDisc(K, 34, 103, 3, "#3E9A72"); }
        /* the person */
        const X = kfE(t, [[EN, -42], [EN1, 24], [SR, 24], [SR + 1.2, 58], [SR1, 110], [IN, 110], [IN1, 156], [30, 156]])[0], f = Math.round(kfE(t, [[EN, F], [SR, F], [SR + 0.9, 115], [SR + 1.6, 115], [SR1, 121], [IN, 121], [IN + 0.6, 119], [30, 119]])[0]), wk = (t > EN && t < EN1) || (t > SR && t < SR1) || (t > IN && t < IN1), inside = t > IN + 0.35, Xr = Math.round(X), Y = f - 71;
        const sip = Math.min(mov(t, SP, SP + 0.4), 1 - mov(t, SP1 - 0.4, SP1)), ky = t > KY ? mov(t, KY, KY + 0.4) : 0;
        const person = (Q) => { ell(Q, Xr + 18, f + 1, 19, 1, SHD); const st = t > EN1 && t < SR; stand(Q, n, Xr, f, { d: 2, step: ft(t, wk, 7), dy: st && sip < 0.1 && t > 3 ? 1 : 0, smile: t > SR ? 1 : 0, up: 0 });
          const h = [lerp(Xr - 4, Xr + 8, sip), lerp(Y + 44, Y + 35, sip)], hx = Math.round(h[0]) + (sip > 0.5 ? 4 : 0), hy = Math.round(h[1]); Q.rbox(hx + 4, hy - 7, 4, 5, "#FFFFFF"); Q.rbox(hx - 5, hy - 10, 10, 10, "#FFFFFF"); Q.R(hx - 4, hy - 6, 8, 2, "#CDB8FF"); if (sip < 0.2) [0, 3].forEach((q, i) => Q.R(hx - 2 + q, hy - 17 + Math.round(Math.sin(t * 4 + i)), 1, 4, "#A9C6DA")); arm2(Q, n, [Xr + 5, Y + 46], [Xr - 5, Y + 52], h);
          if (ky > 0.02 && t < IN + 0.3) { const g = [lerp(Xr + 35, DX - 5, ky), lerp(Y + 57, 85, ky)], tw = t > KY + 0.6 ? Math.floor((t - KY) * 6) % 2 : 0; if (op < 0.05) { seg1(Q, g, [g[0] + 9, g[1]], OUTL, 3); seg1(Q, g, [g[0] + 9, g[1]], YLW, 1); Q.rbox(Math.round(g[0]) + 6, Math.round(g[1]) + (tw ? -4 : 1), 3, 4, YLW); } arm2(Q, n, [Xr + 31, Y + 46], [Xr + 36, Y + 54], g); } else rest(Q, n, Xr, Y, 1); };
        if (inside && t < CL1 && op > 0.02) person(D);
        /* the leaf of the door, its hinge at the right */
        { const w = Math.round(lerp(DW, 7, op)), a = DX + DW - w, sk = op * 4; if (op > 0.02) { poly(K, [[a, DT + sk], [DX + DW - 1, DT], [DX + DW - 1, DF - 1], [a, DF - 1 - sk]], "#6FA8EE"); } else { [[DT + 26, 16], [DT + 48, 19]].forEach(([y, h]) => { [[5, 14], [23, 14]].forEach(([x, q]) => { rbox(DX + x, y, q, h, "#8FC3F7"); }); }); R(DX + 1, DT + 1, DW - 2, 1, "#BFE0FF"); rbox(DX + 9, DT + 3, 24, 8, t > CL1 ? "#FFF1C4" : "#DDF0FF"); pxDisc(K, DX + 4, 86, 2, OUTL); pxDisc(K, DX + 4, 86, 1, YLW); } }
        { rbox(143, 40, 6, 8, "#FFF1C4"); R(143, 38, 6, 2, OUTL); }
        /* the parcel: where it is */
        let px = 92, py = 0, sq = 0; HP.forEach(([a, l, x0, x1, h]) => { if (t >= a) { const u = run1(t, a, a + l); px = lerp(x0, x1, u); py = Math.sin(u * Math.PI) * h; sq = u >= 1 && t < a + l + 0.14 ? 1 : t < a + 0.08 ? 1 : 0; } });
        let ang = 0, pf = GF; if (t >= LP && t < HT) { const u = run1(t, LP, HT); px = lerp(141, 171, u); pf = lerp(GF, 104, 1 - (1 - u) * (1 - u)); ang = 0.25 * u; } else if (t >= HT) { const u = run1(t, HT, GR); px = lerp(171, 160, u); pf = lerp(104, 131, u * u); ang = lerp(0.25, -0.18, u); if (t < HT + 0.12) { px = 171; pf = 104; sq = 2; ang = 0; } if (t > GR) { const v = run1(t, GR + 0.1, TP); ang = lerp(-0.18, -Math.PI / 2, v * v); px = lerp(160, 150, v * v); pf = lerp(131, 134, v); } }
        const PW = 36, PH = 24; const fall = t > GR, cyP = pf - py - PH / 2 - (fall ? (PW - PH) / 2 * run1(t, GR, TP) : 0);
        /* its string */
        const hs = t > SG ? Math.sin(cl((t - SG) / 1.2) * Math.PI) : 0, hole = [36, 103]; { const back = fall ? [px + 0, cyP + 15] : [px - PW / 2 + 1, pf - py - 8], sl = t > GR ? mov(t, GR, GR + 1) : 0, q = sl < 0.02 ? spline([hole, [(hole[0] + back[0]) / 2, (hole[1] + back[1]) / 2 + 5 - py * 0.3], back]) : spline([hole, [lerp(60, 46, sl), lerp(116, 126, sl)], [70, lerp(118, 136, sl)], [92, lerp(120, 130, sl)], [114, lerp(122, 137, sl)], [134, lerp(124, 133, sl)], [back[0] - 10, back[1]]]); q.forEach((p) => R(Math.round(p[0]), Math.round(p[1]), 1, 1, "#6B5FA8")); q.forEach((p) => { if (Math.round(p[0]) % 3) R(Math.round(p[0]), Math.round(p[1]) + 1, 1, 1, "#C9BFE8"); }); }
        const parcel = () => { ell(K, Math.round(px), GF + (t > LP ? 3 : 1), Math.round(18 - py * 0.4), 1, SHD); const w = PW + (sq === 1 ? 4 : sq === 2 ? 2 : 0), h = PH - (sq === 1 ? 4 : sq === 2 ? 4 : 0), g = (Q) => { const x = Math.round(px - w / 2), y = Math.round(cyP + PH / 2 - h); Q.rbox(x, y, w + 1, h, "#CDB8FF"); Q.R(x + 1, y + 1, w - 1, 1, "#F1EBFF"); Q.R(x + 2, y + 3, 2, h - 6, "#E6DEFF"); Q.rbox(x - 1, y, w + 3, 7, "#DCCDFF"); Q.R(x + 1, y + 1, w - 1, 1, "#FFFFFF"); Q.R(Math.round(px) - 2, y + 1, 5, h - 2, YLW); [-1, 1].forEach((k) => { ell(Q, Math.round(px) + k * 6, y - 4, 6, 4, OUTL); ell(Q, Math.round(px) + k * 6, y - 4, 5, 3, YLW); ell(Q, Math.round(px) + k * 6, y - 4, 2, 1, YLD); }); Q.rbox(Math.round(px) - 2, y - 6, 5, 6, YLW); }; if (Math.abs(ang) > 0.02) spinB(K, px, cyP, ang, g); else g(K); if (Math.floor(t * 1.5) % 3 === 0 && t < LP) { plus(K, px + 13, cyP - 12, "#FFFFFF"); } };
        const behind = !inside && t > SR && t < SR1 + 2;
        if (!inside) { if (behind) { person(K); parcel(); } else { person(K); parcel(); } } else parcel();
        if (t > HT && t < HT + 0.6) [[150, 78], [192, 80], [171, 72]].forEach(([x, y], i) => { const u = (t - HT) / 0.6; seg1(K, [x + (x - 171) * 0.2 * u, y - 4 * u], [x + (x - 171) * 0.35 * u + Math.sign(x - 171) * 4, y - 4 * u - (i === 2 ? 6 : 3)], OUTL, 1); });
        if (t > TP - 0.1 && t < TP + 0.5) [-1, 1].forEach((k) => { const u = (t - TP + 0.1) / 0.6; puff(K, 150 + k * (14 + u * 7), 133 - u * 4, 3 * (1 - u)); });
        if (t > SG + 0.5 && t < SG + 1.7) { const u = run1(t, SG + 0.5, SG + 1.7); puff(K, 40 + u * 12, 84 - u * 6, 3.6 * (1 - u)); puff(K, 44 + u * 14, 88 - u * 4, 2.6 * (1 - u)); }
        [[36, 66, 0], [44, 78, 0.45], [30, 60, 0.9]].forEach(([x, y, o], i) => { const a = SG + 0.7 + o; if (t > a) { const u = run1(t, a, a + 1.6), e = [48, 57, 43][i], g = [122, 127, 132][i], p = [lerp(x, e, u) + Math.sin(u * 9) * 4 * (1 - u), lerp(y, g, u)]; spinB(K, p[0], p[1], u < 1 ? Math.sin(u * 9) * 0.8 : 0.2 * i, (Q) => { const c = Math.round(p[0]), d = Math.round(p[1]); ell(Q, c, d, 4, 2, OUTL); ell(Q, c, d, 3, 1, "#5FC296"); Q.R(c - 2, d, 4, 1, "#BFF0D8"); }); } });
        void inside;
      }, (g) => {
        const A = mpl(g, "leaked Gemini", { size: 17, fill: "#FFFFFF" }).g, B = mpl(g, "my account page", { size: 16, fill: "#FFFFFF" }).g;
        return (t) => {
          popQ(B, t < CL ? t : t - (CL1 - 0.3), t < CL ? 0.4 : 0.35, DX + DW / 2, 66, t < CL ? OP - 0.2 : 1e9);
          let px = 92, py = 0; HP.forEach(([a, l, x0, x1, h]) => { if (t >= a) { const u = run1(t, a, a + l); px = lerp(x0, x1, u); py = Math.sin(u * Math.PI) * h; } }); let y = GF - 9 - py; if (t >= LP && t < HT) { const u = run1(t, LP, HT); px = lerp(141, 171, u); y = lerp(GF, 104, 1 - (1 - u) * (1 - u)) - 9; } else if (t >= HT) { const u = run1(t, HT + 0.12, GR); px = lerp(171, 160, u); y = lerp(104, 131, u * u) - 9; if (t > GR) { const v = run1(t, GR + 0.1, TP); px = lerp(160, 149, v * v); y = lerp(122, 118, v); } }
          popQ(A, t, 0.8, px, y); };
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
