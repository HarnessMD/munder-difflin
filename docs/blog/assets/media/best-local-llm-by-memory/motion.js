/* Bright coded scenes for "Which local LLM fits your computer?". Vanilla JS, no library.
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
  const MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", GLS = "#EAF6FF";
  const done = (K, cx, cy, k, r0 = 8) => { if (k <= 0) return; const r = Math.round(r0 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, MNL); if (r >= r0 - 1) pxTick(K, cx - 6, cy - 4); };
  /* the same painter, cut to a rectangle */
  const clip = (K, x0, y0, x1, y1) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.max(x, x0), b = Math.max(y, y0), c = Math.min(x + w, x1), d = Math.min(y + h, y1); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  /* a label of two lines in a box of a fixed size */
  const cardN = (p, L, size, w, h, fill = "#FFFFFF") => { const g = el("g", {}, p); el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, fill, stroke: OUTL, "stroke-width": 2.5, rx: 6 }, g); L.forEach((s, i) => txt(g, 0, (i - (L.length - 1) / 2) * size * 1.2 + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL })); return g; };
  /* the model: a small round lamp robot, its body in one of four light colours, a face that gives light. aL and aR are the points its hands hold */
  const GC = { mint: { m: MNT, k: MND, l: MNL }, blue: { m: "#8FC3F7", k: "#6FA6E6", l: "#DCEEFF" }, lil: { m: "#B69CFF", k: "#9A7DF0", l: "#E6DEFF" }, per: { m: "#8FA9F8", k: "#6C8EF5", l: "#D3DDFF" } };
  const glim = (K, cx, cy, r, o = {}) => {
    const { d = 0, up = 0, happy = 0, aL, aR, lit = 1, feet = 1, halo = 1, ant = 1, sp = 0.28, dn = 0.75, C = GC.mint } = o, { R, P, rbox } = K; cx = Math.round(cx); cy = Math.round(cy);
    if (lit && halo) [2, 1.65, 1.3].forEach((q) => pxDisc(K, cx, cy, Math.round(r * q), "rgba(255,222,120," + 0.17 * lit + ")"));
    const lw = Math.max(3, Math.round(r * 0.24)), hr = Math.max(2, Math.round(r * 0.18)), fw = Math.max(5, Math.round(r * 0.5)), fh = Math.max(4, Math.round(r * 0.24)); if (feet) [-1, 1].forEach((k) => rbox(cx + k * Math.round(r * 0.45) - (fw >> 1), cy + r - 2, fw, fh + 1, C.m));
    const limb = (k, to) => { const a = [cx + k * (r - 1), cy + Math.round(r * 0.35)], b = to || [cx + k * (r + Math.round(r * sp)), cy + Math.round(r * dn)]; if (lw > 6) { const run = (c, z) => { for (let i = 0; i <= 40; i++) pxDisc(K, Math.round(lerp(a[0], b[0], i / 40)), Math.round(lerp(a[1], b[1], i / 40)), z, c); }; run(OUTL, (lw >> 1) + 1); run(C.m, lw >> 1); } else { seg1(K, a, b, OUTL, lw + 2); seg1(K, a, b, C.m, lw); } pxDisc(K, Math.round(b[0]), Math.round(b[1]), hr + 1, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), hr, C.l); };
    if (!aL) limb(-1); if (!aR || r > 30) limb(1, aR);
    const bw = Math.max(2, Math.round(r * 0.17)); if (ant) { R(cx - (r > 30 ? 2 : 0), cy - r - bw - 1, r > 30 ? 5 : 1, bw + 2, OUTL); pxDisc(K, cx, cy - r - bw - 2, bw + 1, OUTL); pxDisc(K, cx, cy - r - bw - 2, bw, lit ? "#FFE08C" : "#E4E4DC"); }
    pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, C.k); pxDisc(K, cx - Math.round(r * 0.05), cy - Math.round(r * 0.07), Math.round(r * 0.93), C.m);
    const f = Math.round(r * 0.72); pxDisc(K, cx, cy, f + 1, OUTL); pxDisc(K, cx, cy, f, lit ? "#FFE9A0" : "#ECEBE2"); pxDisc(K, cx, cy, Math.round(f * 0.82), lit ? "#FFF6D0" : "#F6F5EE");
    const ex = Math.round(r * 0.28), ew = Math.max(2, Math.round(r * 0.13)), eh = Math.max(3, Math.round(r * 0.26)), dx = Math.round(d * r * 0.14), dy = -Math.round(up * r * 0.16); [-1, 1].forEach((k) => { const x = cx + k * ex + dx - (ew >> 1), y = cy - Math.round(r * 0.22) + dy; if (happy) { const w = Math.max(3, ew); for (let i = 0; i < w; i++) R(x + i, y + Math.round(Math.abs(i - (w - 1) / 2) * 0.9), 1, Math.max(1, Math.round(r / 22)) + (r > 30 ? 1 : 0), OUTL); } else { rbox(x, y, ew, eh, OUTL); R(x, y, ew, eh, OUTL); R(x, y, Math.max(1, ew >> 1), Math.max(1, ew >> 1), "#FFFFFF"); } });
    const m = Math.max(2, Math.round(r * 0.2)), th = Math.max(1, Math.round(r / 20)), my = cy + Math.round(r * 0.24) + dy; for (let i = -m; i <= m; i++) R(cx + dx + i, my + Math.round((1 - (i * i) / (m * m)) * Math.max(1, m * 0.55)), 1, th, OUTL);
    if (aL) limb(-1, aL); if (aR && r <= 30) limb(1, aR);
  };
  /* the eyes on a computer's screen */
  const eyes = (K, x, y, d = 0, up = 0) => [-5, 4].forEach((a) => { K.R(x + a, y, 3, 4, OUTL); K.P(x + a + (d > 0 ? 2 : 0), y + (up ? 0 : 1), "#FFFFFF"); });
  /* a laptop on two legs. top of the lid to the floor is h */
  const lapt = (K, cx, foot, w, sh, h, o = {}) => { const { step = 0, d = 1, up = 0, sit = 0, smile = 1 } = o, { R, box, rbox } = K; cx = Math.round(cx); const top = foot - h, by = top + sh, lh = h - sh - 7; if (!sit) [-1, 1].forEach((k) => { const l = step && (step === 1) === (k > 0) ? 2 : 0; R(cx + k * Math.round(w * 0.25) - 2, by + 6, 4, lh - 1 - l, OUTL); R(cx + k * Math.round(w * 0.25) - 1, by + 6, 2, lh - 2 - l, "#8E949E"); R(cx + k * Math.round(w * 0.25) - 3, foot - 2 - l, 7, 3, OUTL); });
    rbox(cx - (w >> 1), top, w, sh + 1, "#8E949E"); R(cx - (w >> 1) + 1, top + 1, w - 2, 1, "#C9CFD6"); R(cx - (w >> 1) + 3, top + 3, w - 6, sh - 5, "#F4F8FF"); poly(K, [[cx - (w >> 1), by], [cx + (w >> 1) - 1, by], [cx + (w >> 1) + 2, by + 6], [cx - (w >> 1) - 3, by + 6]], "#C9CFD6"); for (let x = -(w >> 1) + 4; x < (w >> 1) - 5; x += 4) R(cx + x, by + 3, 2, 1, "#6E7480");
    const ey = top + Math.round(sh * 0.32); eyes(K, cx + d * 2, ey, d, up); const my = ey + 7; if (smile) { R(cx + d * 2 - 2, my + 1, 5, 1, OUTL); R(cx + d * 2 - 3, my, 1, 1, OUTL); R(cx + d * 2 + 3, my, 1, 1, OUTL); } else R(cx + d * 2 - 2, my, 5, 1, OUTL); };
  const YLW = "#FFCA54", YLL = "#FFE08C", BLU = "#8FA9F8", LLC = "#B69CFF", SHD = "rgba(38,34,46,0.16)";
  /* an office helper: a square blue robot, here in an apron */
  const robo = (K, cx, foot, o = {}) => {
    const { R, P, rbox } = K, { d = 0, aL, aR, happy = 0, up = 0, nod = 0 } = o, B = "#8FC3F7", L = "#DCEEFF"; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; const m = to && to.length > 2 && to[1] < foot - 40 ? [to[2], to[3]] : a; [[OUTL, 5], [B, 3]].forEach(([c, w]) => { seg1(K, a, m, c, w); seg1(K, m, b, c, w); }); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, L); };
    [cx - 8, cx + 2].forEach((x) => rbox(x, foot - 7, 7, 7, B)); if (!aL) limb(-1); if (!aR) limb(1);
    rbox(cx - 10, foot - 21, 21, 16, B); rbox(cx - 7, foot - 19, 15, 15, "#FFFFFF"); R(cx - 4, foot - 12, 9, 1, "#8FA9F8"); R(cx - 4, foot - 9, 9, 1, "#C9D7FF"); const h = foot + nod; R(cx, h - 45, 1, 5, OUTL); pxDisc(K, cx, h - 46, 2, OUTL); R(cx - 1, h - 47, 3, 3, YLW);
    [cx - 15, cx + 13].forEach((x) => rbox(x, h - 34, 3, 8, YLW)); rbox(cx - 13, h - 41, 27, 22, B); R(cx - 12, h - 40, 25, 1, L); rbox(cx - 11, h - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, h - 32, OUTL); R(x + 1, h - 33, 1, 1, OUTL); P(x + 2, h - 32, OUTL); } else { R(x, h - 34 - up, 3, 4, OUTL); P(x + (d > 0 ? 2 : 0), h - 34 - up, "#FFFFFF"); } });
    R(cx - 2 + d, h - 26, 5, 1, OUTL); P(cx - 3 + d, h - 27, OUTL); P(cx + 3 + d, h - 27, OUTL); if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Which local LLM fits your computer?", (K, t) => {
        const { R, P, box, rbox } = K, FL = 116;
        K.vgrad(0, 0, AW, FL, "#F3EEFF", "#FCFAFF", 8); for (let x = 8; x < AW; x += 16) R(x, 0, 1, FL - 5, "#E6DEFA"); R(0, FL - 5, AW, 5, "#FFFFFF"); R(0, FL, AW, 1, "#D8C7A4"); R(0, FL + 1, AW, AH - FL, "#EBD9BC"); for (let y = FL + 9; y < AH; y += 9) { R(0, y, AW, 1, "#DDC8A4"); for (let x = (y * 7) % 60; x < AW; x += 60) R(x, y - 8, 1, 8, "#DDC8A4"); }
        /* a shelf with rolls of thread */
        box(58, 38, 34, 4, "#DDB98D"); [[62, "#7FD8AE"], [72, "#8FA9F8"], [82, "#FFE08C"]].forEach(([x, c]) => { box(x - 1, 24, 9, 3, "#C29468"); box(x, 26, 7, 10, c); R(x + 1, 29, 5, 1, "rgba(255,255,255,0.6)"); R(x + 1, 32, 5, 1, "rgba(255,255,255,0.6)"); box(x - 1, 35, 9, 3, "#C29468"); });
        /* the clothes rail: the bigger the robot, the more the rail gives */
        const X0 = 104, X1 = 314, sag = (x) => { const u = cl((x - X0) / (X1 - X0)); return Math.round(15 + 19 * Math.sin(Math.PI * Math.pow(u, 1.9))); };
        [[X0, 0], [X1, 0]].forEach(([x]) => { R(x - 7, 137, 18, 3, SHD); box(x - 1, 15, 4, 118, "#C9CFD6"); R(x, 16, 1, 116, "#F1F3F6"); box(x - 7, 131, 16, 4, "#8E949E"); [x - 5, x + 5].forEach((q) => { pxDisc(K, q, 136, 2, OUTL); P(q, 136, "#C9CFD6"); }); });
        for (let x = X0; x <= X1; x++) R(x, sag(x) - 1, 1, 5, OUTL); for (let x = X0; x <= X1; x++) { R(x, sag(x), 1, 3, "#8E949E"); R(x, sag(x), 1, 1, "#E4E8EE"); }
        const sw = Math.sin(t * 1.6), eye = t % 4 > 3.7 ? 1 : 0;
        [[116, 6, "blue"], [136, 8, "mint"], [159, 10, "lil"], [186, 13, "per"], [221, 18, "mint"], [276, 31, "lil"]].forEach(([x, r, c], i) => {
          const y0 = sag(x), dx = Math.round(sw * (i % 2 ? 1 : -1) * (i > 3 ? 1.4 : 1)), hk = Math.max(3, Math.round(r * 0.28)), cy = y0 + 4 + hk * 2 + r, cx = x + dx, w = Math.round(r * 1.02), yb = cy - Math.round(r * 0.42);
          /* the hanger: a hook over the rail, then the wooden shoulders */
          R(x - 2, y0 - 3, 4, 1, OUTL); R(x + 1, y0 - 2, 1, 6, OUTL); R(x - 2, y0 - 2, 1, 2, OUTL); seg1(K, [x + 1, y0 + 3], [cx, y0 + 4 + hk], OUTL); const top = y0 + 3 + hk, th = r > 12 ? 3 : r > 6 ? 2 : 1; [-1, 1].forEach((k) => { seg1(K, [cx, top], [cx + k * (w + 1), yb], OUTL, th + 2); }); [-1, 1].forEach((k) => seg1(K, [cx, top], [cx + k * (w + 1), yb], "#DDB98D", th));
          glim(K, cx, cy, r, { ant: 0, sp: 0.12, dn: 0.82, C: GC[c], halo: 1, happy: eye && i % 2 });
        });
        /* the tall mirror, and what the laptop sees in it */
        const lap = (Q, cx, foot, w, sh, h, fl) => { lapt(Q, cx, foot, w, sh, h, { d: fl, smile: 1 }); };
        R(6, 142, 50, 3, SHD); seg1(K, [14, 118], [8, 143], OUTL, 4); seg1(K, [14, 118], [8, 143], "#C29468", 2); seg1(K, [44, 118], [50, 143], OUTL, 4); seg1(K, [44, 118], [50, 143], "#C29468", 2);
        rbox(5, 30, 48, 104, "#C29468"); R(6, 31, 46, 1, "#E0BD92"); box(9, 34, 40, 96, "#EAF4FF"); K.vgrad(10, 35, 38, 94, "#DCEEFF", "#F4F9FF", 6); const M = clip(K, 10, 35, 48, 129); M.R(10, 112, 38, 18, "#F0E4CC"); seg1(M, [12, 60], [30, 38], "rgba(255,255,255,0.8)", 3); seg1(M, [18, 66], [42, 37], "rgba(255,255,255,0.8)", 1);
        ell(M, 29, 117, 17, 3, OUTL); ell(M, 29, 117, 16, 2, "#CDB8FF"); lap(M, 29, 117, 30, 22, 42, 1); M.R(13, 92, 33, 5, OUTL); M.R(13, 93, 33, 3, YLL); for (let x = 14; x < 46; x += 3) M.R(x, 93, 1, x % 2 ? 1 : 2, OUTL);
        /* the round stool */
        const sx = 84; R(sx - 30, 145, 62, 3, SHD); rbox(sx - 26, 132, 53, 13, "#9A7DF0"); R(sx - 25, 136, 51, 1, "#7F63DB"); ell(K, sx, 131, 29, 4, OUTL); ell(K, sx, 131, 28, 3, "#CDB8FF"); ell(K, sx, 130, 24, 1, "#E6DEFF");
        /* the customer */
        lapt(K, sx, 131, 50, 38, 64, { d: -1, smile: 1 });
        /* the tape goes round it and into both hands */
        const px = 122, py = 82, ty = 91; R(px + 2, py + 63, 34, 3, SHD); fig(K, "ryan", px, py, -1); { const m = tint("ryan", 8, 14); [[13, 27, 10], [11, 25, 2], [23, 25, 2]].forEach(([a, b, w]) => R(px + a, py + b, w, 2, m)); }
        R(sx - 27, ty - 1, 56, 8, OUTL); R(sx - 26, ty, 54, 6, YLL); R(sx - 26, ty, 54, 1, "#FFF3C4"); for (let x = sx - 24; x < sx + 28; x += 4) R(x, ty + 1, 1, (x - sx) % 8 ? 2 : 4, OUTL);
        seg1(K, [sx + 28, ty + 3], [px - 3, 99], OUTL, 8); seg1(K, [sx + 28, ty + 3], [px - 3, 99], YLL, 6); const e = Math.round(Math.sin(t * 2)); poly(K, [[px - 5, 104], [px + 1, 104], [px + 2 + e, 136], [px - 4 + e, 136]], YLL); for (let y = 108; y < 135; y += 4) R(px - 3 + Math.round(((y - 104) / 32) * e), y, y % 8 ? 2 : 4, 1, OUTL);
        armW(K, "ryan", [px + 6, py + 46], [px - 3, 102]); armW(K, "ryan", [px + 31, py + 46], [px + 34, py + 56]);
        /* pins in the collar */
        [[px + 11, py + 44, "#8FA9F8"], [px + 15, py + 47, MNT], [px + 23, py + 44, YLL]].forEach(([x, y, c]) => { R(x - 1, y - 1, 4, 4, OUTL); R(x, y, 2, 2, c); });
      });
    },
  };

  SC.lift = {
    dur: 13.8, still: 13.2,
    build(svg, api) {
      const L = { top: "memory", model: "model", long: "long context", short: "short context" };
      const LX = 38, LR = 134, LT = 30, LB = 122, FT = 141, RA = 1.7, RI = 2.3, TA = 2.9, TB = 4.4, C1 = 4.6, C2 = 6, CH = [7.2, 7.75, 8.3], TI = 9.2, TJ = 9.9, CL = 10.1, CD = 10.8, UP = 11, OK = 11.4, CP = [22, 22, 20], LOW = 22;
      const rx = (t) => (t < RA ? lerp(-24, 62, cl((t - 0.1) / (RA - 0.1))) : 62), ry = (t) => lerp(FT - 25, LB - 25, io(cl((t - RA) / (RI - RA)))), tx = (t) => (t < TI ? lerp(236, 106, io(cl((t - TA) / (TB - TA)))) : 106), tf = (t) => lerp(FT, LB, io(cl((t - TI) / (TJ - TI))));
      const bump = (t, a) => { const k = t - a; return k < 0 || k > 1.05 ? 0 : k < 0.4 ? io(k / 0.4) : k < 0.65 ? 1 : 1 - io((k - 0.65) / 0.4); };
      const stk = (t) => LOW + CP.reduce((s, h, i) => s + (t < CH[i] ? h : 0), 0);
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 122); K.vgrad(0, 0, SW, 117, "#EDF4FF", "#FBFDFF", 6); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 117, "#DCE8FA");
        /* the lift: a light cabin behind a grey frame */
        const b1 = Math.max(bump(t, C1), bump(t, C2)), shut = io(cl((t - CL) / (CD - CL))), sk = (t > C1 + 0.4 && t < C1 + 0.65) || (t > C2 + 0.4 && t < C2 + 0.65) ? (Math.floor(t * 12) % 2 ? 1 : 0) : 0;
        box(LX - 7, LT - 7, LR - LX + 14, LB - LT + 8, "#8E949E"); R(LX - 6, LT - 6, LR - LX + 12, 1, "#C9CFD6"); box(LX - 1, LT - 1, LR - LX + 2, LB - LT + 2, "#FFF6DC"); K.vgrad(LX, LT, LR - LX, LB - LT - 9, "#FFFBEE", "#FFF1CC", 5); R(LX, LB - 10, LR - LX, 10, "#E6D3B3"); R(LX, LB - 10, LR - LX, 1, "#CDB896"); R(LX, LT + 52, LR - LX, 3, "#C9CFD6"); R(LX, LT + 52, LR - LX, 1, "#FFFFFF"); R(LX + 34, LT + 2, 28, 3, "#FFE08C");
        /* arrow over the doors, and the lamp */
        const go1 = t > UP; rbox(LR - 4, 4, 17, 17, "#FFFFFF"); { const q = go1 ? Math.floor((t - UP) * 5) % 4 : 0, y = 15 - q; const c = go1 ? MND : "#C9CFD6"; for (let i = 0; i < 5; i++) R(LR + 4 - i, y - 6 + i, i * 2 + 1, 1, c); R(LR + 3, y - 1, 3, 4, c); }
        const bl = t > C1 && t < 7 ? (Math.floor(t * 4) % 2 ? 1 : 0) : 0, okk = t > RI && t < TA + 1 || t > CD; pxDisc(K, LX + 4, 12, 6, OUTL); pxDisc(K, LX + 4, 12, 5, okk ? MNT : bl ? "#FFD45E" : "#E4E8EE"); R(LX + 1, 9, 3, 1, "#FFFFFF"); if (bl) [[-10, 0], [10, 0], [0, 9], [-7, 7], [7, 7]].forEach(([a, b]) => R(LX + 4 + a, 12 + b, 1, 1, "#E3B93E"));
        const cart = (Q, x, f, h) => { x = Math.round(x); f = Math.round(f); Q.R(x - 24, f - 1, 50, 2, SHD); [-17, 17].forEach((q) => { pxDisc(Q, x + q, f - 4, 4, OUTL); pxDisc(Q, x + q, f - 4, 2, "#C9CFD6"); }); Q.box(x - 23, f - 12, 46, 5, "#8FA9F8"); Q.R(x - 22, f - 11, 44, 1, "#D3DDFF"); const y0 = f - 12 - h; Q.box(x - 21, y0, 42, h + 1, "#FFFFFF"); for (let y = y0 + 3, i = 0; y < f - 13; y += 3, i++) { Q.R(x - 20, y, 40, 1, "#CBD3E4"); if (i % 3 === 1) Q.R(x - 22, y - 1, 1, 2, OUTL); if (i % 4 === 2) Q.R(x + 21, y - 1, 1, 2, OUTL); } };
        /* inside: the model, and later the low trolley */
        const inn = t > RA, rob = (Q = K) => glim(Q, rx(t), ry(t), 20, { d: t > TA && t < CL ? 1 : 0, happy: t > CD || (t > RI && t < TA), halo: 1, sp: 0.12, dn: 0.8 });
        const n = clip(K, LX, LT, LR, LB + 1); if (inn) { if (t > RI) rob(n); else rob(); } if (t > TI) { const k = cl((t - TI) / (TJ - TI)); if (k > 0.4) cart(n, tx(t), tf(t), LOW); }
        /* the doors are glass, in a mint frame. They stop at whatever stands between them */
        const cx0 = 106 - 23, k = shut > 0 ? shut : b1, MID = (LX + LR) / 2, le = shut > 0 ? lerp(LX, MID, shut) : lerp(LX, cx0 - 1, b1) - sk, re = shut > 0 ? lerp(LR, MID, shut) : lerp(LR, 106 + 24, b1) + sk;
        const pane = (x0, x1) => { x0 = Math.round(x0); x1 = Math.round(x1); const w = x1 - x0; if (w < 2) return; R(x0, LT, w, LB - LT, "rgba(190,226,255,0.28)"); R(x0, LT, w, 1, OUTL); R(x0, LB - 1, w, 1, OUTL); R(x0, LT, 1, LB - LT, OUTL); R(x1 - 1, LT, 1, LB - LT, OUTL); if (w > 9) { R(x0 + 1, LT + 1, w - 2, 3, "#A9B4C6"); R(x0 + 1, LB - 5, w - 2, 4, "#A9B4C6"); R(x0 + 1, LT + 1, 3, LB - LT - 2, "#A9B4C6"); R(x1 - 4, LT + 1, 3, LB - LT - 2, "#A9B4C6"); seg1(K, [x0 + 7, LT + 22], [x0 + 19, LT + 7], "rgba(255,255,255,0.9)", 1); } };
        if (k > 0) { pane(LX, le); pane(re, LR); }
        if (!inn) rob();
        /* the pile of paper beside the person */
        const pile = CP.reduce((s, h, i) => s + (t > CH[i] + 0.5 ? h : 0), 0), PX = 185; R(PX - 14, 141, 30, 2, SHD); if (pile) { box(PX - 13, 142 - pile, 27, pile, "#FFFFFF"); for (let y = 142 - pile + 3; y < 141; y += 3) R(PX - 12, y, 25, 1, "#CBD3E4"); }
        /* the person and the tall trolley */
        const wk = t > TA && t < TB, px = lerp(262, 132, io(cl((t - TA) / (TB - TA)))), bk0 = io(cl((t - TB) / 0.4)) * 7, pX = Math.round(px + bk0), pY = 77 - (wk ? Math.floor(t * 8) % 2 : 0), who = "phyllis";
        const inL = t > TI && cl((t - TI) / (TJ - TI)) > 0.4;
        if (t > TA && pX < SW) { R(pX + 2, 140, 34, 3, SHD); fig(K, who, pX, pY, -1); }
        if (t > TA && !inL) cart(K, tx(t), tf(t), stk(t));
        if (t > TA && pX < SW) {
          const at0 = [pX + 6, pY + 46]; let h = [tx(t) + 23, 112], fly = null, flyR = null; const i = CH.findIndex((c) => t > c - 0.25 && t < c + 0.5);
          if (t > TI) h = [lerp(tx(t) + 23, pX - 3, io(cl((t - TJ) / 0.3))), lerp(112, pY + 55, io(cl((t - TJ) / 0.3)))];
          if (i >= 0) { const c = CH[i], top = 129 - LOW - CP.slice(i).reduce((s, v) => s + v, 0), pl0 = 142 - CP.slice(0, i + 1).reduce((s, v) => s + v, 0); if (t < c) h = [tx(t) + 21, top + CP[i] / 2]; else { const u = io((t - c) / 0.5); fly = qb([106, top], [PX, -22], [PX, pl0], u); } }
          if (fly) { const y = Math.round(fly[1]), x = Math.round(fly[0]), H = CP[i], w = Math.round(lerp(42, 27, cl((t - CH[i]) / 0.5))); box(x - (w >> 1), y, w, H + 1, "#FFFFFF"); for (let q = y + 3; q < y + H; q += 3) R(x - (w >> 1) + 1, q, w - 2, 1, "#CBD3E4"); const up = fly[1] + H + 1, over = up < pY + 2 && x > pX - 4; if (over && x < pX + 20) armW(K, who, [pX + 4, pY + 46], [pX - 5, up]); else if (x <= pX) armW(K, who, at0, [Math.min(x + 12, pX - 2), Math.min(up, pY + 54)]); else armW(K, who, at0, [pX + 3, pY + 56]); if (x >= pX + 20 || (x > pX - 4 && !over)) flyR = [Math.max(pX + 40, x - 10), Math.min(up, pY + 55)]; }
          else armW(K, who, at0, h);
          armW(K, who, [pX + 31, pY + 46], flyR || [pX + 34, pY + 56]);
        }
        if (t > OK) done(K, (LX + LR) / 2, 47, cl((t - OK) / 0.25), 9);
      }, (g) => {
        pl(g, ((LX + LR) / 2) * 4, 52, L.top, { size: 22 }); const A = mpl(g, L.model, { size: 19, fill: MNL }).g, B = mpl(g, L.long, { size: 19, fill: YLL }).g, C = mpl(g, L.short, { size: 17, fill: YLL }).g;
        return (t) => { see(A, rx(t) > 15 ? 1 : 0); put(A, Math.round(rx(t)) * 4, Math.round(ry(t) + 25) * 4 - 2); const k = t > CH[0] ? 1 - cl((t - CH[0]) / 0.2) : 1; see(B, t > TA && k > 0 ? 1 : 0); put(B, Math.round(tx(t)) * 4, 400, k || 0.01, k || 0.01); const p = pop(t, 8.95); see(C, p > 0 ? 1 : 0); put(C, Math.round(tx(t)) * 4, Math.round(tf(t) - 22) * 4, p || 0.01, p || 0.01); };
      });
    },
  };

  SC.fridge = {
    dur: 13.4, still: 12.8,
    build(svg, api) {
      const L = { top: "32 GB Mac", share: ["about 75%", "for the graphics part"], rest: "the rest" };
      const X0 = 73, X1 = 135, Y0 = 21, Y1 = 141, SHY = [53, 80, 107, 134], OPN = 0.6, B = [1.6, 2.6, 3.6], BD = 0.75, LB = 5.5, TRY = 4.55, REST = 6.2, NO = 6.7, BACK = 8.3, NOD = 9.3, CLS = 10.3, SHUT = 11, RX = 49, FT = 143;
      const COL = ["#7FD8AE", "#8FC3F7", "#B69CFF", "#E4E8EE"], home = (i) => [19, 143 - 16 * (4 - i)], slot = (i) => [104, SHY[3 - i] - 17];
      const pos = (t, i) => { if (i < 3) { const k = io(cl((t - B[i]) / BD)); return k <= 0 ? home(i) : k >= 1 ? slot(i) : qb(home(i), [58, 40], slot(i), k); } const k = io(cl((t - TRY) / 0.8)) * (1 - io(cl((t - BACK) / 0.8))); return qb(home(3), [22, 40], [56, 28], k); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 120); K.vgrad(0, 0, SW, 115, "#EFFAF5", "#FBFEFC", 6); for (let y = 12; y < 115; y += 13) R(0, y, SW, 1, "#DCF0E6"); for (let y = 0, k = 0; y < 115; y += 13, k++) for (let x = (k % 2) * 10 + 4; x < SW; x += 20) R(x, y, 1, 13, "#DCF0E6"); R(0, 115, SW, 5, "#FFFFFF");
        for (let y = 121, k = 0; y < SH; y += 10, k++) for (let x = 0, i = 0; x < SW; x += 20, i++) R(x, y, 20, 10, (i + k) % 2 ? "#EADFC8" : "#F6EEDD"); R(0, 120, SW, 1, "#CDBE9C");
        /* the fridge and its four equal shelves */
        R(X0 - 2, 142, X1 - X0 + 6, 3, SHD); box(X0, Y0, X1 - X0, Y1 - Y0, "#C9D7FF"); R(X0 + 1, Y0 + 1, X1 - X0 - 2, 1, "#F1F5FF"); [X0 + 4, X1 - 10].forEach((x) => box(x, Y1 - 1, 6, 4, "#6E7480"));
        const IX = X0 + 5, IW = X1 - X0 - 10; for (let i = 0; i < 4; i++) { const y1 = SHY[i], y0 = y1 - 27, n = 3 - i, lit = i > 0 ? cl((t - B[n] - BD) / 0.4) : 0; R(IX, y0, IW, 27, "#F4F8FF"); if (lit > 0) { const g = 0.75 + 0.25 * Math.sin(t * 2.4 + i); R(IX, y0, IW, 26, `rgba(255,226,130,${0.5 * lit * g})`); ell(K, 104, y0 + 14, 22, 11, `rgba(255,240,180,${0.8 * lit * g})`); } }
        for (let i = 0; i < 3; i++) { R(IX, SHY[i] - 1, IW, 3, OUTL); R(IX, SHY[i], IW, 1, "#FFFFFF"); } R(IX - 1, Y0 + 4, IW + 2, 1, OUTL); R(IX - 1, SHY[3], IW + 2, 1, OUTL); R(IX - 1, Y0 + 4, 1, SHY[3] - Y0 - 4, OUTL); R(IX + IW, Y0 + 4, 1, SHY[3] - Y0 - 4, OUTL);
        /* already on the top shelf: a lunch box and a coat hanger */
        rbox(82, 38, 20, 14, "#8F74E6"); R(83, 39, 18, 1, "#CDB8FF"); R(83, 44, 18, 1, "#6F55C9"); rbox(88, 34, 8, 5, null); R(89, 35, 6, 3, "#F4F8FF"); R(90, 43, 4, 3, YLL);
        R(115, 27, 1, 5, OUTL); R(115, 27, 4, 1, OUTL); R(118, 28, 1, 2, OUTL); seg1(K, [115, 32], [105, 42], OUTL, 3); seg1(K, [115, 32], [126, 42], OUTL, 3); seg1(K, [105, 42], [126, 42], OUTL, 3); seg1(K, [115, 32], [105, 42], "#DDB98D"); seg1(K, [115, 32], [126, 42], "#DDB98D"); seg1(K, [105, 42], [126, 42], "#DDB98D");
        /* the boxes */
        const bx = (p, c, lit) => { const x = Math.round(p[0]) - 16, y = Math.round(p[1]); box(x, y, 32, 17, c); R(x + 1, y + 1, 30, 1, "rgba(255,255,255,0.7)"); rbox(x + 11, y + 6, 10, 6, lit ? "#FFF6D0" : "#FFFFFF"); R(x + 13, y + 8, 6, 1, lit ? "#E3B93E" : "#C9CFD6"); };
        const act = [0, 1, 2].find((i) => t > B[i] - 0.25 && t < B[i] + BD + 0.2), fr = t > TRY - 0.25 && t < BACK + 0.9;
        R(3, 142, 34, 3, SHD); [3, 2, 1, 0].forEach((i) => { const p = pos(t, i); if (i === act || (i === 3 && fr)) return; bx(p, COL[i], i < 3 && t > B[i] + BD); });
        /* glass door, hinged on the right */
        const opn = io(cl((t - OPN) / 0.8)) * (1 - io(cl((t - CLS) / (SHUT - CLS)))), ex = Math.round(lerp(X0, X1 + 17, opn)), dy = Math.round(Math.sin(opn * Math.PI * 0.8) * 6), door = () => {
          poly(K, [[X1 - 1, Y0], [ex, Y0 + dy], [ex, Y1 - 1 + dy], [X1 - 1, Y1 - 1]], "rgba(190,226,255,0.24)", null); const f = (a, b, w, c) => seg1(K, a, b, c, w); const m = ex < X1 ? 1 : -1;
          [[[X1 - 1, Y0], [ex, Y0 + dy]], [[X1 - 1, Y1 - 1], [ex, Y1 - 1 + dy]], [[ex, Y0 + dy], [ex, Y1 - 1 + dy]], [[X1 - 1, Y0], [X1 - 1, Y1 - 1]]].forEach(([a, b]) => f(a, b, 1, OUTL)); if (Math.abs(ex - X1) > 8) { [[[X1 - 3, Y0 + 2], [ex + 2 * m, Y0 + 2 + dy]], [[X1 - 3, Y1 - 3], [ex + 2 * m, Y1 - 3 + dy]]].forEach(([a, b]) => { if (m < 0) a = [X1 + 1, a[1]]; f(a, b, 3, "#A9B4DE"); }); f([ex + 2 * m, Y0 + 2 + dy], [ex + 2 * m, Y1 - 3 + dy], 3, "#A9B4DE"); rbox(ex + (m > 0 ? 5 : -7), 76 + dy, 4, 18, "#FFFFFF"); if (ex < X1 - 40) { seg1(K, [X0 + 14, 46], [X0 + 26, 31], "rgba(255,255,255,0.85)", 2); } } };
        door();
        /* the person who knows the kitchen */
        const no = t > NO && t < NO + 1.3, px = 161 + (no ? Math.round(Math.sin(t * 16)) : 0), py = 79; R(163, 142, 34, 3, SHD); fig(K, "pam", px, py, t < 0.5 ? 0 : -1);
        const pt = io(cl((t - NO - 0.2) / 0.5)) * (1 - io(cl((t - NOD) / 0.4))); if (pt > 0) { const e = [lerp(161, 144, pt), lerp(133, 98 + Math.round(Math.sin(t * 5) * 5), pt)]; armW(K, "pam", [167, py + 46], e); if (pt > 0.9) { R(e[0] - 9, e[1] - 2, 6, 3, OUTL); R(e[0] - 8, e[1] - 1, 6, 1, tint("pam", 8, 10)); } } else armW(K, "pam", [167, py + 46], [161, 133]);
        /* a bracket for the three shelves */
        const bk1 = io(cl((t - LB) / 0.4)); if (bk1 > 0) { const h = Math.round(lerp(2, 39, bk1)); R(67, 94 - h, 3, h * 2, OUTL); R(67, 94 - h, 5, 3, OUTL); R(67, 91 + h, 5, 3, OUTL); R(68, 95 - h, 1, h * 2 - 2, MNT); R(68, 95 - h, 4, 1, MNT); R(68, 92 + h, 4, 1, MNT); }
        /* the helper in the apron */
        const nod = t > NOD && t < NOD + 0.9 ? Math.round((Math.sin((t - NOD) * 14 - 1.5) + 1) * 1.2) : 0; let aL, aR, d = 1, up = 0;
        if (act !== undefined || fr) { const p = pos(t, act === undefined ? 3 : act), q = [p[0], p[1] + 15]; if (p[0] < (act === undefined ? 52 : 44)) { aL = [Math.min(p[0] + 8, RX - 11), q[1], RX - 19, FT - 22]; d = -1; } else { aR = [Math.min(p[0] - 12, 96) + (act === undefined ? 24 : 0), q[1], RX + 18, FT - 22]; up = q[1] < 90 ? 2 : 0; } }
        if (t > CLS + 0.35 && t < SHUT + 0.35 && ex < 112) aR = [ex - 1, 118];
        robo(K, RX, FT, { d: t > NOD - 1.2 && t < CLS ? 1 : d, aL, aR, up, nod, happy: t > NOD });
        if (act !== undefined) bx(pos(t, act), COL[act], 0); if (fr && act === undefined) bx(pos(t, 3), COL[3], 0);
        /* a line for the fourth shelf */
        const l2 = cl((t - REST) / 0.25); if (l2 > 0) { R(X1 - 5, 37, Math.round(35 * l2), 3, OUTL); R(X1 - 5, 38, Math.round(34 * l2), 1, YLL); }
      }, (g) => {
        pl(g, 416, 44, L.top, { size: 22 }); const A = cardN(g, L.share, 18.5, 236, 60, MNL), C = mpl(g, L.rest, { size: 20, fill: YLL }).g;
        return (t) => { popPut(A, t, LB + 0.1, 136, 268); popPut(C, t, REST + 0.15, 700, 153); };
      });
    },
  };

  SC.seesaw = {
    dur: 13.4, still: 12.8,
    build(svg, api) {
      const L = { a: "15.3 GB", b: "56.7 GB", tie: "tied on this index" };
      const PX = 100, PY = 108, LEN = 76, XS = 39, XL = 158, RS = 12, RL = 34, W0 = 2.2, W1 = 3.8, HP = 4, SI = 4.6, LV = 7.6, WR = 8.5, TIE = 9.7;
      /* how far the right end is below level, in art rows. The last value is 0: exactly level, and it stays there */
      const KF = [[SI, -16], [5.3, 15], [6.1, -10], [6.9, 5], [LV, 0]], off = (t) => { if (t <= SI) return KF[0][1]; for (let i = 1; i < KF.length; i++) if (t < KF[i][0]) return lerp(KF[i - 1][1], KF[i][1], io((t - KF[i - 1][0]) / (KF[i][0] - KF[i - 1][0]))); return 0; };
      const yb = (t, x) => PY + Math.round((off(t) * (x - PX)) / LEN), S = (t) => [XS, yb(t, XS) - RS - 1];
      const G = (t) => { const seat = [XL, yb(t, XL) - RL - 1], gr = [205, 138 - RL - 7]; if (t < W1) return [lerp(260, 205, cl((t - W0) / (W1 - W0))), gr[1] - (t > W0 ? Math.abs(Math.sin((t - W0) * 7)) * 3 : 0)]; if (t < HP) return gr; if (t < SI) return qb(gr, [186, 50], seat, (t - HP) / (SI - HP)); return seat; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K, HZ = 98; K.vgrad(0, 0, SW, HZ, "#CFE9FB", "#F5FBFF", 8); [[86, 22, 5], [93, 19, 7], [101, 23, 5], [184, 14, 4], [190, 11, 6]].forEach(([x, y, r]) => pxDisc(K, x, y, r, "#FFFFFF"));
        /* the office behind the lawn */
        box(4, 26, 62, HZ - 26, "#F4ECFF"); R(5, 27, 60, 1, "#FFFFFF"); box(1, 20, 68, 7, "#CDB8FF"); R(2, 21, 66, 1, "#E6DEFF"); [[9, 32], [29, 32], [49, 32], [9, 54], [49, 54]].forEach(([x, y]) => { box(x, y, 13, 14, "#A9B4DE"); R(x + 1, y + 1, 11, 12, "#DCEEFF"); R(x + 6, y + 1, 1, 12, "#A9B4DE"); }); box(28, 60, 15, HZ - 60, "#A9B4DE"); R(30, 63, 11, 18, "#DCEEFF"); P(39, 84, OUTL);
        R(0, HZ, SW, SH - HZ, "#BDEBCF"); R(0, HZ, SW, 1, "#8FD0AC"); for (let i = 0; i < 40; i++) { const x = (i * 47) % 200, y = HZ + 5 + ((i * 17) % 46); R(x, y, 1, 2, "#93D6B1"); R(x + 1, y + 1, 1, 1, "#93D6B1"); } for (let x = 0; x < SW; x += 40) R(x, 130, 24, 1, "#AEE2C3");
        /* the light of the two robots falls behind the people */
        { const a = G(t), b = S(t); [2, 1.65, 1.3].forEach((q) => { pxDisc(K, Math.round(a[0]), Math.round(a[1]), Math.round(RL * q * 0.92), "rgba(255,222,120,0.17)"); pxDisc(K, b[0], b[1], Math.round(RS * q), "rgba(255,222,120,0.17)"); }); }
        /* one who watches and writes it down */
        const bkS = io(cl((t - W0 - 0.5) / 0.5)), ax = Math.round(lerp(82, 69, bkS)), ay = 48, wr = t > WR && t < TIE + 0.3, who = "angela"; R(ax + 2, 111, 34, 2, "rgba(38,34,46,0.12)");
        fig(K, who, ax, ay, t < W0 ? -1 : t < LV + 0.3 ? 1 : wr ? 1 : 1, wr ? -1 : 0);
        { const cx = ax + 27, cy = ay + 44; box(cx - 7, cy, 17, 20, "#C29468"); box(cx - 5, cy + 3, 13, 15, "#FFFFFF"); R(cx - 1, cy - 1, 5, 3, "#8E949E"); const n = Math.floor(cl((t - WR) / (TIE - WR)) * 18); for (let i = 0; i < 3; i++) { const w = Math.min(8, n - i * 6 > 0 ? (n - i * 6) * 2 : 0); if (w > 0) R(cx - 3, cy + 6 + i * 4, w, 1, "#6C8EF5"); } armW(K, who, [ax + 6, ay + 46], [ax + 17, ay + 57]); if (wr) { const x = cx - 2 + (Math.floor(t * 8) % 4) * 2, y = cy + 6 + Math.min(2, Math.floor(n / 6)) * 4; seg1(K, [x, y], [x + 7, y - 7], OUTL, 3); seg1(K, [x + 1, y - 1], [x + 7, y - 7], YLL); armW(K, who, [ax + 31, ay + 46], [x + 9, y - 3]); } else armW(K, who, [ax + 31, ay + 46], [cx + 12, cy + 12]); }
        /* the stand and the board */
        ell(K, PX, 135, 28, 2, "rgba(38,34,46,0.14)"); poly(K, [[PX - 2, PY + 5], [PX + 2, PY + 5], [PX + 17, 134], [PX - 17, 134]], "#8FA9F8"); R(PX - 12, 128, 25, 1, "#6C8EF5"); R(PX - 7, 119, 15, 1, "#6C8EF5");
        const g = G(t), s = S(t), sat = t > SI, hp = t > LV + 0.4;
        if (!sat) glim(K, g[0], g[1], RL, { halo: 0, d: -1, sp: 0.1, dn: 0.8, C: GC.per, happy: 0 }); else glim(K, g[0], g[1], RL, { halo: 0, d: hp ? 0 : -1, feet: 0, sp: 0.02, dn: 0.8, C: GC.per, happy: hp });
        glim(K, s[0], s[1], RS, { halo: 0, d: hp ? 0 : 1, feet: 0, sp: 0.1, dn: 0.8, C: GC.mint, happy: hp });
        for (let x = PX - LEN; x <= PX + LEN; x++) { const y = yb(t, x); R(x, y, 1, 6, OUTL); } for (let x = PX - LEN + 1; x < PX + LEN; x++) { const y = yb(t, x); R(x, y + 1, 1, 4, YLL); R(x, y + 1, 1, 1, "#FFF3C4"); } pxDisc(K, PX, yb(t, PX) + 3, 3, OUTL); pxDisc(K, PX, yb(t, PX) + 3, 1, "#FFFFFF");
        /* legs over the edge of the board: both sit on the same row when it is level */
        const leg = (x, y, w, h, c, k) => { x = Math.round(x + k); rbox(x - (w >> 1), y, w, h, c.m); rbox(x - (w >> 1) - 1, y + h - 2, w + 2, Math.max(3, Math.round(h * 0.35)), c.l); };
        const kick = hp ? Math.sin(t * 9) : 0; [[-5, 1], [5, -1]].forEach(([a, m]) => leg(XS + a, yb(t, XS) + 3, 5, 8, GC.mint, Math.round(kick * m * 2))); if (sat) [-13, 13].forEach((a) => leg(XL + a, yb(t, XL) + 3, 13, 17, GC.per, 0));
      }, (g) => {
        const A = mpl(g, L.a, { size: 21, fill: "#FFFFFF" }).g, B = mpl(g, L.b, { size: 21, fill: "#FFFFFF" }).g, C = mpl(g, L.tie, { size: 21, fill: MNL }).g;
        return (t) => { const s = S(t), b = G(t); see(A, 1); put(A, s[0] * 4, (s[1] - RS - 13) * 4); see(B, b[0] < 216 ? 1 : 0); put(B, Math.min(181, Math.round(b[0])) * 4, Math.max(8, Math.round(b[1]) - RL - 20) * 4); popPut(C, t, TIE, 400, 572); };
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
