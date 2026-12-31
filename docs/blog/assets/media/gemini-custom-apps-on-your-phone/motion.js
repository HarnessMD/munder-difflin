/* Bright coded scenes for "Gemini custom apps on your phone". Vanilla JS, no library.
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
  const clipD = (K, cx, cy, r) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = Math.round(y); j < Math.round(y) + h; j++) { const d = r * r + r - (j - cy) ** 2; if (d < 0) continue; const q = Math.floor(Math.sqrt(d)), a = Math.max(Math.round(x), cx - q), b = Math.min(Math.round(x) + w, cx + q + 1); if (b > a) K.R(a, j, b - a, 1, this.fillStyle); } } });
  const lawn = (K, W, H, h, sx = 40) => { K.vgrad(0, 0, W, h, "#C6E9FF", "#F6FCFF", 6); sunC(K, sx, 18, 9); [[W * 0.2, 60, 12], [W * 0.62, 80, 15], [W * 0.95, 50, 11]].forEach(([x, a, b]) => ell(K, Math.round(x), h + 3, a, b, "#D5F2DF")); K.R(0, h, W, H - h, "#C6EED2"); K.R(0, h, W, 1, "#A9DDBB"); for (let i = 0; i < W * (H - h) / 420; i++) { const x = (i * 67 + 13) % W, y = h + 6 + ((i * 37) % Math.max(1, H - h - 8)); K.R(x, y, 1, 2, "#A3DAB6"); K.R(x + 2, y - 1, 1, 3, "#A3DAB6"); } };
  const smP = (K, n, x, f, o = {}) => { x = Math.round(x); f = Math.round(f); const y = f - 36, X = x - 9, dy = Math.round(o.dy || 0); if (!o.noLegs) [[-5, 1], [1, 2]].forEach(([a, i]) => { const l = o.step === i ? 2 : 0; K.rbox(x + a, f - 8, 5, 6 - l, "#363846"); K.rbox(x + a - 1, f - 3 - l, 6, 4, "#6C8EF5"); }); const H = slide(K, 0, dy); [[0, y + 18, 400, 400], [0, 0, X - 1, y + 18], [X + 19, 0, 400, y + 18]].forEach((q) => small(clip(K, ...q), n, X, y, { aL: o.aL, aR: o.aR })); { const D = clip(H, X - 2, y - 2, X + 21, y + 19), c0 = CAST[n]; for (let j = 0; j < 19; j++) for (let i = 0; i < 18; i++) { const c = c0.r[j] && c0.r[j][i]; if (c && c !== ".") D.P(X + i, y + j, tint(n, i, j)); } if (o.d || o.up) look(D, X, y, o.d || 0, 1, o.up || 0); } return y; };
  const armS = (K, n, q, h, e) => { const sl = tint(n, 6, 21), sk = tint(n, 8, 10), m = e || q; [[OUTL, 4], [sl, 2]].forEach(([c, w]) => { seg1(K, q, m, c, w); seg1(K, m, h, c, w); }); K.R(Math.round(h[0]) - 2, Math.round(h[1]) - 2, 5, 5, OUTL); K.R(Math.round(h[0]) - 1, Math.round(h[1]) - 1, 3, 3, sk); };
  const bunting = (K, x0, x1, y, sag) => { const C = ["#7FD8AE", "#CDB8FF", "#8FC3F7", "#FFE27A"], n = Math.round((x1 - x0) / 13); for (let x = x0; x < x1; x++) K.R(x, Math.round(y + sag * 4 * ((x - x0) / (x1 - x0)) * (1 - (x - x0) / (x1 - x0))), 1, 1, "#8E9BB3"); for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = Math.round(x0 + (x1 - x0) * u), b = Math.round(y + sag * 4 * u * (1 - u)); poly(K, [[x - 4, b + 1], [x + 4, b + 1], [x, b + 9]], C[i % 4]); } };
  const treeV = (K, x, f, h, s = 1) => { K.rbox(x - 2, f - h * 0.5, 5, Math.round(h * 0.5), "#C9A777"); const E = [[-9, 3, 7, 6], [9, 3, 7, 6], [-5, -5, 7, 6], [6, -6, 7, 6], [0, 0, 9, 7]].map(([a, b, p, q]) => [x + a * s, f - h * 0.62 + b * s, Math.round(p * s), Math.round(q * s)]); lump(K, E, "#7FD8AE"); E.slice(2, 4).forEach(([a, b]) => K.R(Math.round(a) - 3, Math.round(b) - 3, 4, 1, "#BFF0D8")); };
  const flutt = (K, x, y, w) => { x = Math.round(x); y = Math.round(y); const r = Math.max(1, Math.round(3.4 * w)); [-1, 1].forEach((k) => { ell(K, x + k * (r + 1), y - 2, r + 1, 4, OUTL); ell(K, x + k * r, y + 3, r, 3, OUTL); }); [-1, 1].forEach((k) => { ell(K, x + k * (r + 1), y - 2, r, 3, "#FFDF45"); ell(K, x + k * r, y + 3, Math.max(0, r - 1), 2, "#CDB8FF"); if (r > 2) K.R(x + k * (r + 1) - 1, y - 3, 2, 2, "#FFFFFF"); }); K.R(x, y - 4, 1, 9, OUTL); K.P(x - 1, y - 6, OUTL); K.P(x + 1, y - 6, OUTL); K.P(x - 2, y - 7, OUTL); K.P(x + 2, y - 7, OUTL); };
  wear("kevB", "kevin", { 12: "#FFF0C4", 13: "#E9D59A" });
  wear("oscT", "oscar", { 11: "#BFF0D8", 12: "#7FD8AE" });
  wear("jimS", "jim", { 10: "#CFE4FB", 11: "#7FA6E0", 12: "#A9C6F0" });
  wear("pamY", "pam", { 14: "#FFF0B8", 15: "#E3CC72" });
  /* a cast member at three times the size, corners smoothed */
  const tri = (K, n, x, y, rows = 32) => { const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); };
    for (let j = 0; j < rows; j++) for (let i = 0; i < 18; i++) { const E = C(i, j), A = C(i - 1, j - 1), B = C(i, j - 1), Q = C(i + 1, j - 1), D = C(i - 1, j), F = C(i + 1, j), G = C(i - 1, j + 1), H = C(i, j + 1), I = C(i + 1, j + 1), db = D === B && B !== F && D !== H, bf = B === F && B !== D && F !== H, dh = D === H && D !== B && H !== F, hf = H === F && D !== H && B !== F;
      [db ? D : E, (db && E !== Q) || (bf && E !== A) ? B : E, bf ? F : E, (db && E !== G) || (dh && E !== A) ? D : E, E, (bf && E !== I) || (hf && E !== Q) ? F : E, dh ? D : E, (dh && E !== I) || (hf && E !== G) ? H : E, hf ? F : E].forEach((v, k) => { if (v) K.P(x + i * 3 + (k % 3), y + j * 3 + Math.floor(k / 3), v); }); } };
  /* a big bowler hat; c the middle of its brim, a its turn, z its size */
  const bowl = (K, c, a, z = 1) => { const q = turn2(c, a), E = (rx, ry, dy, h) => { const p = []; for (let i = 0; i <= (h ? 16 : 31); i++) { const w = (h ? Math.PI : 0) + (i * Math.PI) / 16; p.push(q(Math.cos(w) * rx * z, dy * z + Math.sin(w) * ry * z)); } return p; };
    poly(K, E(35, 36, 0, 1), "#CDB8FF"); poly(K, [q(-35 * z, 0), q(-35 * z, -8 * z), q(35 * z, -8 * z), q(35 * z, 0)], "#8F72E0"); { const p = []; for (let i = 0; i <= 8; i++) { const w = Math.PI * (1.12 + i * 0.035); p.push(q(Math.cos(w) * 28 * z, Math.sin(w) * 30 * z)); } p.forEach((v, i) => { if (i) seg1(K, p[i - 1], v, "#EFE9FF", 3); }); }
    poly(K, E(50, 6, 0, 0), "#B69CFF"); poly(K, E(46, 3, -1, 0), "#CDB8FF", null); };
  /* a plain phone; (x, y) its middle */
  const phonP = (K, x, y, w = 14, h = 24) => { x = Math.round(x - w / 2); y = Math.round(y - h / 2); K.rbox(x, y, w, h, "#FFFFFF"); K.vgrad(x + 2, y + 3, w - 4, h - 7, "#CFE4FB", "#F4FBFF", 4); K.R(x + Math.floor(w / 2) - 1, y + h - 3, 3, 1, "#A9B4C8"); K.R(x + 3, y + 5, 2, 5, "#FFFFFF"); };
  /* a very small desk with its computer; x the middle, f the floor */
  const deskM = (K, x, f, o = {}) => { x = Math.round(x); f = Math.round(f); [-8, 7].forEach((a) => K.R(x + a, f - 7, 2, 7, OUTL)); K.rbox(x - 10, f - 9, 21, 4, "#EBCFA3"); K.R(x - 9, f - 8, 19, 1, "#FBE9C6"); if (!o.bare) { K.rbox(x - 5, f - 15, 11, 7, "#FFFFFF"); K.R(x - 1, f - 12, 3, 1, "#A9B4C8"); } };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1,
    build(svg) {
      return pxHero16(svg, "Gemini custom apps on your phone", (K, t) => {
        const { R, rbox } = K, w = (2 * Math.PI * t) / 4, sw = Math.sin(w), HN = "oscT", X = 118, Y = 55;
        /* the sunny street */
        K.vgrad(0, 0, 320, 96, "#BFE6FF", "#F6FCFF", 7); sunC(K, 22, 18, 10); cloudS(K, 66 + Math.round(sw * 1.5), 16); cloudS(K, 300, 22);
        const LN = "#B9C3D6", front = (x, y, W, c, r, n) => { rbox(x, y, W, 104 - y, c, LN); poly(K, [[x - 4, y], [x + 7, y - 12], [x + W - 7, y - 12], [x + W + 4, y]], r, LN); for (let i = 0; i < n; i++) [y + 8, y + 32].forEach((v) => { const a = x + Math.round(((i + 0.5) * W) / n) - 6; if (v > 86) return; rbox(a, v, 13, 15, "#FFFFFF", LN); R(a + 2, v + 2, 9, 11, "#DDF0FD"); R(a + 6, v + 1, 1, 13, "#FFFFFF"); }); };
        front(-10, 44, 54, "#EFEAFF", "#D9CCFF", 3); front(48, 34, 50, "#E3F8ED", "#BFEBD3", 3); front(100, 76, 48, "#FFF8DC", "#FFEFB0", 3); front(152, 74, 52, "#E8F3FE", "#C6DFF8", 3); front(208, 76, 50, "#EFEAFF", "#D9CCFF", 3); front(262, 68, 64, "#E3F8ED", "#BFEBD3", 3);
        R(0, 104, 320, 14, "#F6EFDF"); R(0, 104, 320, 1, "#D8CDB4"); R(0, 118, 320, 3, "#D9DEE8"); R(0, 121, 320, 60, "#E6EAF1"); for (let i = -1; i < 9; i++) poly(K, [[i * 40 + 14, 124], [i * 40 + 34, 124], [i * 44 + 22, 180], [i * 44 - 4, 180]], "#FFFFFF", null);
        treeV(K, 296, 114, 40, 1.2);
        /* the passer by and the dog */
        { const PX = 40, f = 141; ell(K, 40, f, 34, 2, "#CDD4E0"); dogF(K, 20, f, 0.04, 1, t * 9); stand(K, "pamY", PX, f, { d: 1, wide: 1 }); const h = [PX + 1, 128]; rest(K, "pamY", PX, 70, 1); { const p = spline([h, [PX - 5, 130], [26, 126]]); p.forEach((q) => R(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 3, 3, OUTL)); p.forEach((q) => R(Math.round(q[0]), Math.round(q[1]), 1, 1, "#CDB8FF")); } rest(K, "pamY", PX, 70, -1); }
        /* the person under the office */
        const thick = (a, e, b, c, W = 9) => { [[OUTL, W + 2], [c, W]].forEach(([k, v]) => { seg1(K, a, e, k, v); seg1(K, e, b, k, v); }); };
        tri(clip(K, 0, 0, 320, 181), HN, X, Y);
        /* the eyes look up at the sheet, one of them half shut */
        { const sk = tint(HN, 8, 10); [[15, 5], [30, 3]].forEach(([a, h]) => { R(X + a - 1, Y + 24, 8, 8, sk); R(X + a - 1, Y + 31 - h - 1, 8, 1, OUTL); R(X + a, Y + 31 - h, 6, h, "#FAF8F4"); R(X + a + 2, Y + 31 - h, 3, Math.min(3, h), OUTL); }); R(X + 14, Y + 22, 8, 2, tint(HN, 4, 3)); R(X + 29, Y + 25, 8, 2, tint(HN, 4, 3)); }
        /* the office on the head */
        const F = Y + 1, CX = X + 27; rbox(CX - 45, F, 91, 4, "#CDB8FF"); R(CX - 44, F + 1, 89, 1, "#E6DEFF");
        rbox(CX - 43, F - 20, 11, 20, "#C9D6FF"); [F - 18, F - 12, F - 6].forEach((y) => { rbox(CX - 42, y - 1, 9, 6, "#E3EAFF", "#8E9BB3"); R(CX - 39, y + 1, 3, 1, OUTL); }); poly(K, [[CX - 41, F - 25], [CX - 34, F - 25], [CX - 35, F - 20], [CX - 40, F - 20]], "#FFFFFF"); lump(K, [[CX - 40, F - 29, 2, 3], [CX - 35, F - 29, 2, 3], [CX - 38, F - 32, 2, 3]], "#7FD8AE");
        [[-19, SK, 0], [4, MA, 1]].forEach(([a, C, i]) => { const x = CX + a, u = Math.floor(t * 8 + i) % 2; mini(K, x, F - 4, C, { d: 0, legs: 0, aL: [x - 6, F - 10 - u], aR: [x + 6, F - 11 + u] }); deskM(K, x, F); [[x - 7, F - 10 - u], [x + 7, F - 11 + u]].forEach((h) => { pxDisc(K, h[0], h[1], 2, OUTL); pxDisc(K, h[0], h[1], 1, C.l); }); });
        { const x = CX + 29; deskM(K, x, F); R(x + 9, F - 21, 1, 12, OUTL); R(x + 5, F - 21, 5, 1, OUTL); poly(K, [[x + 1, F - 17], [x + 8, F - 17], [x + 6, F - 22], [x + 3, F - 22]], YLW); }
        /* one agent lies over the edge and holds the sheet */
        { const x = CX + 13, y = F + 3, b = Math.round(sw * 0.7), px = CX + 2, py = Y + 15 + b; rbox(x - 6, y - 9, 13, 8, LI.c); R(x - 5, y - 8, 11, 1, LI.l); [-6, 6].forEach((a, i) => { const k = Math.round(Math.sin(w * 2 + i * 2)); ell(K, x + a, y - 9 + k, 4, 3, OUTL); ell(K, x + a, y - 9 + k, 3, 2, LI.l); }); [[-7, px - 7], [7, px + 9]].forEach(([a, h]) => { seg1(K, [x + a, y + 10], [h, py + 3], OUTL, 4); seg1(K, [x + a, y + 10], [h, py + 3], LI.c, 2); });
          rbox(px - 8, py, 18, 11, "#FFFFFF"); [[8, 5], [5, 13], [2, 13]].forEach(([a, l]) => R(px + 7 - l, py + a, l, 1, "#A9AFBF")); [px - 8, px + 9].forEach((h) => { pxDisc(K, h, py + 4, 2, OUTL); pxDisc(K, h, py + 4, 1, LI.l); });
          rbox(x - 9, y - 4, 19, 14, LI.c); R(x - 8, y - 3, 17, 1, LI.l); rbox(x - 7, y - 1, 15, 9, "#FFFFFF", "#FFFFFF"); [-4, 2].forEach((a) => R(x + a, y + 2, 2, 3, OUTL)); R(x - 2, y + 6, 4, 1, OUTL); [x - 11, x + 9].forEach((a) => rbox(a, y + 1, 3, 6, YLW)); }
        /* the hat goes up */
        { const c = [234, 45 + Math.round(sw * 1.4)], a = 0.42, sl = tint(HN, 6, 21), sk = tint(HN, 8, 10), h = turn2(c, a)(4, 6); bowl(K, c, a); thick([X + 46, Y + 71], [205, 119], h, sl); rbox(h[0] - 6, h[1] - 7, 13, 11, sk); [-3, 0, 3].forEach((q) => R(Math.round(h[0]) + q, Math.round(h[1]) - 6, 1, 5, "#B98A66")); }
        /* the phone */
        { const sl = tint(HN, 6, 21), sk = tint(HN, 8, 10), h = [97, 114]; thick([X + 8, Y + 71], [103, 138], h, sl); phonP(K, 94, 104, 17, 28); rbox(h[0] - 6, h[1] - 5, 12, 10, sk); }
      }, () => () => {});
    },
  };
  SC.tulip = {
    dur: 23.4, still: 19.6,
    build(svg, api) {
      const N = "jimS", X1 = 128, FL = 143, TX = 54, TY = 76, SW = [181, 84];
      const IN = 1.8, IN1 = 3.6, DP = 4, DP1 = 6.6, UPW = 7, UPW1 = 8.6, HIT = 9, CLO = 9.15, LK = 10.1, LKD = 12, LKS = 13.8, RC = 14.6, CK = 15.5, OPN = 15.65;
      const petal = (K, p, c, line = OUTL) => { const s = spline(p.concat([p[0]])); poly(K, s, c, null); s.forEach((q) => K.R(Math.round(q[0]), Math.round(q[1]), 1, 1, line)); };
      const mixP = (a, b, u) => a.map((p, i) => [TX + lerp(p[0], b[i][0], u), TY + lerp(p[1], b[i][1], u)]);
      const flip2 = (p) => p.map(([x, y]) => [-x, y]).reverse();
      /* the petals: closed and open, from the foot of the flower */
      const BL = [[[0, -4], [-20, -22], [-14, -48], [0, -60], [6, -30]], [[-4, -14], [-34, -30], [-36, -62], [-22, -58], [-6, -34]]], BC = [[[0, -4], [-14, -30], [0, -58], [14, -30]], [[0, -14], [-19, -40], [0, -70], [19, -40]]], FS = [[[0, 0], [-25, -20], [-20, -46], [-3, -61], [9, -34]], [[-6, -2], [-34, -13], [-50, -45], [-32, -38], [-14, -18]]], FC = [[[0, 0], [-15, -20], [-12, -38], [0, -52], [12, -38], [15, -20]], [[0, 1], [-24, -6], [-35, -22], [0, -17], [35, -22], [24, -6]]];
      const office = (K, u, t) => { if (u < 0.12) return; const F = TY - 16, Z = zoomP(K, TX, F, Math.min(1, 0.35 + u * 0.65), Math.min(1, 0.3 + u * 0.7)), mug = t > CK; ell(Z, TX, F - 4, 31, 5, "#FFF6BF"); [[-14, SK, 0], [14, MA, 1]].forEach(([a, C, i]) => { const x = TX + a, w = u > 0.95 ? Math.floor(t * 8 + i) % 2 : 0, wd = t > CLO - 0.2 && t < OPN + 0.2; mini(Z, x, F - 6, C, { legs: 0, d: 0, aL: [x - 7, F - 10], aR: [x + 7, F - 10], happy: !wd && t > OPN && t < OPN + 3 ? 1 : 0 }); if (mug && i) mugE(Z, x + 1, F - 29, "#CDB8FF"); deskM(Z, x, F); [[x - 7, F - 10 - w], [x + 7, F - 11 + w]].forEach((h) => { pxDisc(Z, h[0], h[1], 2, OUTL); pxDisc(Z, h[0], h[1], 1, C.l); }); }); if (!mug) mugE(Z, TX + 1, F - 1, "#CDB8FF"); };
      const tulip = (K, u, t) => { const { R, rbox } = K, k = (a) => mixP(a[0], a[1], u), kr = (a) => mixP(flip2(a[0]), flip2(a[1]), u);
        petal(K, k(BL), "#F2CF33"); petal(K, kr(BL), "#F2CF33"); petal(K, k(BC), "#FFE668"); if (u > 0.5) { seg1(K, [TX, TY - 60], [TX, TY - 40], "#F2CF33"); } office(K, u, t);
        /* a foot in a sock that did not make it in */
        if (u < 0.2 && t > CLO) { const w = t > LK - 0.3 && t < CK ? Math.sin(t * 11) * 2.2 : 0, a = [TX + 14, TY - 36], b = [TX + 30, TY - 37 + w * 0.4], c = [TX + 33, TY - 43 + w]; seg1(K, a, b, OUTL, 7); seg1(K, b, c, OUTL, 7); seg1(K, a, b, "#8FC3F7", 5); seg1(K, [TX + 25, TY - 37 + w * 0.3], b, "#FFFFFF", 5); seg1(K, b, c, "#FFFFFF", 5); R(Math.round(TX + 25), Math.round(TY - 39 + w * 0.3), 1, 5, "#B69CFF"); R(Math.round(TX + 27), Math.round(TY - 39 + w * 0.3), 1, 5, "#B69CFF"); pxDisc(K, Math.round(c[0]), Math.round(c[1]), 2, "#B69CFF"); }
        petal(K, k(FS), "#FFDF45"); petal(K, kr(FS), "#FFDF45"); petal(K, k(FC), "#FFE97A"); if (u < 0.5) [[-14, -44, 10], [13, -46, 11]].forEach(([a, b, l]) => R(TX + a, TY + b, 1, l, "#FFF6BF")); else { [[-16, -12], [16, -12], [0, -12]].forEach(([a, b]) => R(TX + a, TY + b, 1, 7, "#F2CF33")); [[-38, -33], [38, -33]].forEach(([a, b]) => R(TX + a, TY + b, 2, 1, "#FFF6BF")); } void rbox; };
      const plate = (K, on) => { const { R, rbox } = K, [x, y] = SW; rbox(x - 7, y - 10, 15, 21, "#FFFFFF"); R(x - 6, y + 9, 13, 1, "#DDE4EE"); rbox(x - 3, y - 6, 7, 13, "#EEF2F8"); if (on) { rbox(x - 2, y - 8, 5, 8, "#A6E6C8"); R(x - 1, y - 7, 3, 1, "#FFFFFF"); } else { rbox(x - 2, y, 5, 8, "#CBC6D8"); R(x - 1, y + 5, 3, 1, "#FFFFFF"); } };
      const dust = (K, h, a) => { const q = turn2(h, a), p = q(0, -13), e = q(0, -20); seg1(K, q(0, 5), p, OUTL, 4); seg1(K, q(0, 5), p, "#C9A777", 2); const B = [[0, -18, 5, 5], [-4, -22, 4, 4], [4, -22, 4, 4], [0, -26, 5, 5]].map(([x, y, i, j]) => [...q(x, y), i, j]); lump(K, B, "#CDB8FF"); B.forEach(([x, y], i) => K.R(Math.round(x) - 2 + (i % 2), Math.round(y) - 1, 3, 1, "#EFE9FF")); void e; };
      const note = (K, x, y) => { x = Math.round(x); y = Math.round(y); pxDisc(K, x, y, 2, "#6C8EF5"); K.R(x + 2, y - 9, 1, 9, "#6C8EF5"); K.R(x + 2, y - 9, 4, 2, "#6C8EF5"); };
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K, on = t < HIT || t > CK;
        /* the room */
        K.vgrad(0, 0, 200, 138, "#FFFFFF", "#F1FAF5", 6); for (let x = 116; x < 200; x += 12) R(x, 0, 1, 133, "#E3F3EA"); R(0, 133, 200, 5, "#FFFFFF"); R(0, 133, 200, 1, "#DDE8E2"); R(0, 138, 200, 12, "#EFE0C3"); R(0, 138, 200, 1, "#D8C7A4");
        rbox(-6, -6, 117, 102, "#FFFFFF"); K.vgrad(-6, 0, 113, 92, "#BFE6FF", "#F6FCFF", 7); { const D = clip(K, 0, 0, 107, 91); cloudS(D, 12 + Math.round(t * 0.3), 10); cloudS(D, 92 + Math.round(t * 0.3), 26); ell(D, 20, 96, 50, 14, "#D5F2DF"); ell(D, 90, 98, 40, 16, "#C6EED2"); } poly(K, [[122, 14], [150, 4], [168, 46], [140, 56]], "#FFFBE2", null); poly(K, [[154, 2], [174, -6], [192, 37], [172, 44]], "#FFFBE2", null); R(107, 0, 1, 92, OUTL); R(0, 91, 108, 1, OUTL);
        rbox(-6, 100, 125, 7, "#EBCFA3"); R(-5, 101, 123, 1, "#FBE9C6"); R(0, 107, 112, 26, "#F6FBF8"); for (let x = 6; x < 108; x += 12) { rbox(x, 111, 9, 20, "#FFFFFF", "#CBD6E2"); }
        /* the wire that joins switch and flower pot */
        { const p = [[SW[0], SW[1] + 10], [SW[0], 126], [122, 126], [122, 97], [68, 97]]; p.forEach((q, i) => { if (i) seg1(K, p[i - 1], q, on ? "#7FD8AE" : "#C3CCDA", 2); }); }
        plate(K, on);
        /* the pot, the stem, the tulip */
        const u = t < HIT ? 1 : t < OPN ? 1 - cl((t - CLO) / 0.25) : Math.min(1.06, bk(cl((t - OPN) / 0.7))), jig = t > CLO + 0.2 && t < CLO + 0.8 ? Math.round(Math.sin(t * 40)) : t > DP && t < DP1 ? Math.round(Math.sin(t * 9) * 0.6) : 0, G = slide(K, jig, 0);
        rbox(TX - 2, TY - 2, 5, 12, "#7FD8AE"); [[-1, 0], [1, 0]].forEach(([k]) => petal(K, [[TX, 86], [TX + k * 13, 82], [TX + k * 24, 70], [TX + k * 14, 88], [TX, 90]], "#7FD8AE"));
        poly(K, [[TX - 15, 86], [TX + 15, 86], [TX + 11, 101], [TX - 11, 101]], "#FFFFFF"); rbox(TX - 17, 82, 35, 6, "#FFFFFF"); R(TX - 15, 83, 31, 1, "#EEF2F8"); R(TX - 9, 90, 2, 8, "#E3EAF5");
        tulip(G, u, t); if (t > CLO + 0.15 && t < CLO + 0.7) { const z = (t - CLO) * 14; [[-1, -1], [1, -1], [-1, 0], [1, 0]].forEach(([a, b]) => { const x = TX + a * (30 + z), y = TY - 34 + b * (16 + z * 0.6); seg1(K, [x, y], [x + a * 5, y + b * 3], "#A9B4C8", 2); }); }
        /* the person */
        if (t < IN) return; const mv = t < IN1, X = lerp(204, X1, mov(t, IN, IN1)), hum = t < HIT, b = hum ? Math.round(Math.abs(Math.sin(t * 5)) * 1.4) : 0, stp = ft(t, mv, 7), look1 = t < LK ? -1 : t < LKD ? -1 : t < LKS ? -1 : t < CK + 0.5 ? 1 : -1, shock = t > HIT + 0.15 && t < LKD;
        const Y = stand(K, N, X, FL, { step: stp, d: look1, up: t > UPW && t < UPW1 ? 1 : 0, dy: hum ? -b + 1 : 0, wide: shock ? 1 : 0 }); if (hum && !mv) smile(K, N, X, Y + 1 - b); if (t > OPN + 0.6) smile(K, N, X, Y);
        /* the right arm: the elbow that hits the switch, later the hand that puts it right */
        { const s = [X + 31, Y + 46], hit = t < HIT ? mov(t, HIT - 0.45, HIT) : 1 - mov(t, HIT + 0.25, HIT + 0.7), rc = t < CK + 0.2 ? mov(t, RC, CK - 0.12) : 1 - mov(t, CK + 0.3, CK + 0.9); const e0 = [X + 35, Y + 52], h0 = [X + 35, Y + 58], e1 = [SW[0] - 6, SW[1] + 5], h1 = [X + 33, Y + 40], e2 = [X + 40, Y + 44], h2 = [SW[0] - 3, SW[1] + (t < CK - 0.12 ? 8 : 0)]; const L = (a, b2, c) => [0, 1].map((i) => a[i] + (b2[i] - a[i]) * hit + (c[i] - a[i]) * rc); arm2(K, N, s, L(e0, e1, e2), L(h0, h1, h2)); if (t > HIT && t < HIT + 0.4) [[-1, -1], [1, -1], [1, 1]].forEach(([a, c]) => seg1(K, [SW[0] + a * 11, SW[1] + c * 12], [SW[0] + a * 15, SW[1] + c * 16], "#6C8EF5", 2)); if (t > CK && t < CK + 0.4) [[1, -1], [1, 1]].forEach(([a, c]) => seg1(K, [SW[0] + a * 11, SW[1] + c * 12], [SW[0] + a * 15, SW[1] + c * 16], "#6C8EF5", 2)); }
        /* the left arm with the feather duster */
        { const s = [X + 5, Y + 46], w = Math.sin(t * 9), K0 = [[0, X - 7, Y + 40, X - 10, Y + 28, -0.2], [IN1, X - 7, Y + 40, X - 10, Y + 28, -0.2], [DP, 112, 112, 98, 97, -1.35], [DP1, 112, 112, 98, 97, -1.35], [UPW, 116, 98, 112, 74, -0.5], [UPW1, 116, 98, 112, 74, -0.5], [HIT, 116, 100, 110, 84, -0.9], [LK, 117, 104, 110, 92, -0.5], [LKD - 0.2, 117, 104, 110, 92, -0.5], [LKD + 0.3, 116, 106, 113, 90, 0.05], [LKS, 116, 106, 113, 90, 0.05], [LKS + 0.5, 121, 117, 115, 110, -2.15], [40, 121, 117, 115, 110, -2.15]], p = kfE(t, K0), du = t > DP && t < DP1 ? [w * 3, Math.cos(t * 4.5) * 5, w * 0.12] : t > UPW && t < UPW1 ? [w * 2, Math.cos(t * 5) * 5, w * 0.2] : [0, 0, 0], h = [p[2] + du[0], p[3] + du[1]]; dust(K, h, p[4] + du[2]); arm2(K, N, s, [p[0], p[1]], h); if ((t > DP && t < DP1) || (t > UPW && t < UPW1)) for (let i = 0; i < 4; i++) { const v = (t * 1.3 + i * 0.25) % 1, q = turn2(h, p[4])(0, -26); K.R(Math.round(q[0] - 3 - v * 12 + i * 2), Math.round(q[1] - v * 9 + i * 3 - 4), 2, 1, "#C9CFDC"); } }
        if (hum && t > IN + 0.4) [0, 0.5].forEach((o) => { const v = (t * 0.55 + o) % 1; if (v < 0.85) note(K, X + 6 + Math.sin(v * 7) * 3 - o * 14, Y - 4 - v * 24); });
      }, (g) => { const Q = (s, z = 19) => mpl(g, s, { size: z, fill: "#FFFFFF" }).g, A = Q("History on"), B = Q("History off"); return (t) => { if (t < 12) popQ(A, t, 0.7, 170, 62, HIT); else popQ(A, t, CK + 0.1, 170, 62); popQ(B, t, HIT + 0.15, 170, 62, CK - 0.15); }; });
    },
  };
  SC.beanstalk = {
    dur: 24.4, still: 20.4,
    build(svg, api) {
      const N = "kelL", GR = 142, PX = 80, PT = 127;
      const DN = 3.2, DR = 3.9, PAT = 4.4, RU = 5.2, UPP = 5.5, UPP1 = 6.5, G1 = 6.4, G1E = 8.2, H1 = 8.4, G2 = 10.2, G2E = 12, H2 = 12.2, WN = 14.2, WV = 14.8, WC = 16.2, WT = 17.2;
      const STK = spline([[PX, PT + 4], [PX - 5, 114], [PX + 4, 98], [PX - 4, 80], [PX + 4, 62], [PX - 4, 42], [PX + 3, 24], [PX - 3, 8], [PX + 5, 3]]), SN = STK.length, HS = [[PX + 23, 87], [PX + 23, 40]], TP = [0.02, 0.56, 1];
      /* a small white office that hangs on the stalk like a fruit; f its foot */
      const offH = (K, x, f, k, op, wv, t) => { if (k <= 0) return; const Z = Math.abs(k - 1) < 0.02 ? K : zoomP(K, x - 17, f - 20, k), { R, rbox } = Z; rbox(x - 16, f - 25, 33, 25, "#FFFFFF"); R(x - 15, f - 3, 31, 2, "#E6DEFF"); poly(Z, [[x - 19, f - 25], [x - 12, f - 34], [x + 12, f - 34], [x + 19, f - 25]], "#B69CFF"); R(x - 10, f - 32, 21, 1, "#E6DEFF"); rbox(x + 6, f - 38, 5, 6, "#FFFFFF");
        rbox(x - 10, f - 22, 21, 17, op > 0.4 ? "#DDF0FD" : "#CFE4FB"); if (op > 0.4) { const D = clip(Z, x - 9, f - 21, x + 10, f - 6), y = f - 4 + Math.round((1 - cl((op - 0.4) / 0.6)) * 14); mini(D, x - 2, y + 1, SK, { d: 0, happy: wv ? 1 : 0, legs: 0, aL: [x - 8, y - 4], aR: [x + 4, y - 4] }); const a = wv ? Math.sin(t * 9) * 3 : 0; if (op > 0.95) { const h = wv ? [x + 14 + a, f - 21] : [x + 8, f - 7]; seg1(Z, [x + 5, f - 9], h, OUTL, 4); seg1(Z, [x + 5, f - 9], h, SK.c, 2); pxDisc(Z, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(Z, Math.round(h[0]), Math.round(h[1]), 2, SK.l); } R(x - 10, f - 6, 21, 1, OUTL); } else { R(x, f - 21, 1, 15, OUTL); R(x - 8, f - 20, 2, 6, "#FFFFFF"); R(x + 3, f - 20, 2, 6, "#FFFFFF"); } rbox(x - 12, f - 6, 25, 3, "#7FD8AE"); };
      const leaf = (K, x, y, k, z) => { if (z <= 0) return; const L = 11 * z; const p = spline([[x, y], [x + k * L * 0.5, y - 5 * z], [x + k * L, y - 3 * z], [x + k * L * 0.6, y + 2 * z], [x, y]]); poly(K, p, "#7FD8AE", null); p.forEach((q) => K.R(Math.round(q[0]), Math.round(q[1]), 1, 1, OUTL)); };
      const balc = (K, f) => { const { R, rbox } = K; rbox(100, f, 104, 5, "#FFFFFF"); R(101, f + 3, 102, 1, "#DDE4EE"); [108, 190].forEach((x) => poly(K, [[x, f + 5], [x + 6, f + 5], [x, f + 12]], "#FFFFFF")); };
      const rail = (K, f) => { const { R, rbox } = K; for (let x = 104; x < 200; x += 7) { R(x, f - 12, 3, 12, "#FFFFFF"); R(x, f - 12, 1, 12, "#A9B4C8"); R(x + 2, f - 12, 1, 12, "#A9B4C8"); } rbox(100, f - 15, 104, 4, "#A6E6C8"); R(101, f - 14, 102, 1, "#DDF7EA"); };
      const canW = (K, c, a) => { const q = turn2(c, a), P = (...l) => l.map(([x, y]) => q(x, y)); const h = spline(P([-4, -5], [-9, -9], [-10, 0], [-5, 4])); h.forEach((v) => K.R(Math.round(v[0]) - 1, Math.round(v[1]) - 1, 3, 3, OUTL)); h.forEach((v) => K.R(Math.round(v[0]), Math.round(v[1]), 1, 1, "#8FAAF8")); poly(K, P([5, 2], [13, -7], [15, -5], [6, 6]), "#8FAAF8"); poly(K, P([11, -9], [17, -4], [15, -2], [10, -7]), "#C9D6FF"); poly(K, P([-6, -7], [6, -7], [7, 7], [-7, 7]), "#8FAAF8"); poly(K, P([-4, -5], [-2, -5], [-3, 5], [-5, 5]), "#C9D6FF", null); return q(15, -5); };
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K, rum = t > RU && t < G1E ? Math.round(Math.sin(t * 46)) : 0;
        /* sky, garden and the front of the house */
        K.vgrad(0, 0, 200, 122, "#BFE6FF", "#F6FCFF", 7); sunC(K, 20, 18, 9); cloudS(K, 40 + Math.round(t * 0.4), 34); ell(K, 14, 122, 60, 14, "#D5F2DF"); ell(K, 70, 124, 40, 9, "#D5F2DF"); R(0, 122, 200, 28, "#C6EED2"); R(0, 122, 200, 1, "#A9DDBB"); for (let i = 0; i < 22; i++) { const x = (i * 67 + 9) % 200, y = 128 + ((i * 37) % 20); R(x, y, 1, 2, "#A3DAB6"); R(x + 2, y - 1, 1, 3, "#A3DAB6"); }
        rbox(94, -4, 110, 128, "#FFF9E3"); for (let y = 6; y < 122; y += 9) R(95, y, 105, 1, "#F6ECC8"); rbox(94, 118, 110, 6, "#EAE6F5");
        [6, 55].forEach((y) => { rbox(180, y, 26, 42, "#E6F4FF"); R(182, y + 3, 2, 14, "#FFFFFF"); });
        lump(K, [[106, 118, 8, 6], [118, 115, 9, 8], [131, 118, 8, 6], [160, 117, 9, 7], [173, 114, 9, 9], [187, 117, 9, 7]], "#7FD8AE"); [[104, 114], [115, 109], [129, 114], [157, 112], [170, 107], [185, 112]].forEach(([x, y]) => R(x, y, 5, 1, "#BFF0D8")); [[112, 117], [167, 116], [181, 118], [124, 113]].forEach(([x, y], i) => { pxDisc(K, x, y, 1, i % 2 ? "#FFDF45" : "#FFFFFF"); });
        balc(K, 48); balc(K, 97);
        /* below: a computer on a little table */
        { const x = 160, f = 82; [x - 13, x + 11].forEach((a) => R(a, f, 2, 15, "#A37853")); rbox(x - 17, f - 3, 35, 4, "#EBCFA3"); rbox(x - 3, f - 7, 7, 5, "#C9CFDC"); rbox(x - 14, f - 26, 29, 20, "#FFFFFF"); K.vgrad(x - 12, f - 24, 25, 15, "#A9D0F7", "#DDF0FD", 4); R(x - 10, f - 22, 2, 7, "#FFFFFF"); }
        rail(K, 48); rail(K, 97);
        /* above: a phone in the flower box */
        { const x = 160, f = 33; phonP(K, x, f - 18, 16, 26); K.vgrad(x - 6, f - 28, 12, 19, "#A9D0F7", "#DDF0FD", 4); R(x - 5, f - 26, 2, 6, "#FFFFFF"); rbox(x - 22, f - 6, 45, 9, "#CDB8FF"); R(x - 21, f - 5, 43, 1, "#E6DEFF"); [[-17, "#FFDF45"], [-11, "#FFFFFF"], [11, "#FFDF45"], [17, "#FFFFFF"]].forEach(([a, c], i) => { const y = f - 9 - (i % 2) * 2; R(x + a, y, 1, 4, "#5FC296"); pxDisc(K, x + a, y - 1, 2, OUTL); pxDisc(K, x + a, y - 1, 1, c); }); }
        /* the stalk */
        const gu = t < G1 ? 0 : t < G2 ? lerp(TP[0], TP[1], mov(t, G1, G1E)) : lerp(TP[1], TP[2], mov(t, G2, G2E)), n = Math.floor(gu * (SN - 1));
        if (n > 1) { const p = STK.slice(0, n + 1); p.forEach((q) => pxDisc(K, Math.round(q[0]), Math.round(q[1]), 3, OUTL)); p.forEach((q) => pxDisc(K, Math.round(q[0]), Math.round(q[1]), 2, "#7FD8AE")); p.forEach((q, i) => { if (i % 7 < 4) R(Math.round(q[0]) - 1, Math.round(q[1]), 1, 1, "#DDF7EA"); }); for (let i = 1; i < 12; i++) { const j = Math.floor((i / 12) * (SN - 1)), z = cl((n - j) / 12); if (Math.abs(STK[j][1] - 66) < 12 && i % 2 || Math.abs(STK[j][1] - 20) < 14 && i % 2) continue; leaf(K, STK[j][0], STK[j][1], i % 2 ? 1 : -1, z); } if (gu < 1) { const q = p[p.length - 1]; leaf(K, q[0], q[1] - 1, -1, 0.8); leaf(K, q[0], q[1] - 1, 1, 0.8); } }
        /* the two houses, the same on each floor */
        HS.forEach(([x, f], i) => { const a = i ? H2 : H1, k = pop(t, a); if (k > 0) { const s0 = [PX + 1, f - 22], s1 = [x - 16, f - 20]; seg1(K, s0, s1, OUTL, 4); seg1(K, s0, s1, "#7FD8AE", 2); offH(K, x, f, k, cl((t - WN) / 0.5), t > WV, t); if (t < a + 0.5) { const z = (t - a) * 16; [[-1, -1], [1, -1], [1, 1]].forEach(([p, q]) => seg1(K, [x + p * (18 + z), f - 16 + q * (16 + z * 0.6)], [x + p * (22 + z), f - 16 + q * (19 + z * 0.6)], "#8E9BB3", 2)); } } });
        /* the pot */
        { const x = PX + rum; ell(K, PX, GR + 1, 16, 2, "#A3DAB6"); rbox(x - 13, PT, 27, 5, "#FFFFFF"); poly(K, [[x - 11, PT + 5], [x + 11, PT + 5], [x + 8, GR], [x - 8, GR]], "#FFFFFF"); R(x - 11, PT + 1, 23, 2, t > DR ? "#A9805A" : "#EEF2F8"); R(x - 7, PT + 7, 2, 6, "#E3EAF5"); if (t > RU && t < G1E) [[-18, 0], [19, 1]].forEach(([a, i]) => R(PX + a + (Math.floor(t * 12 + i) % 2) * 2, PT + 4, 1, 6, "#8E9BB3")); }
        /* the person: kneels, gets up, steps back */
        { const up = mov(t, UPP, UPP1), X = lerp(24, 8, up), Y = lerp(GR - 58, GR - 71, up), happy = t > H1 && t < H1 + 1.4 || t > WV, lk = up > 0.5 ? 1 : 1, hi = t > G1 && t < WC + 4 ? 1 : 0; ell(K, Math.round(X + 18), GR + 1, 24, 2, "#A3DAB6");
          if (up < 0.5) { bust(clip(K, 0, 0, 400, Y + 53), N, X, Y, { d: lk, up: 0 }); [X + 2, X + 19].forEach((x) => { rbox(x, Y + 47, 15, 11, "#363846"); R(Math.round(x) + 2, Math.round(Y) + 49, 8, 1, "#4B4E60"); }); } else stand(K, N, X, GR, { d: lk, up: hi, step: up < 1 ? ft(t, 1, 6) : 0, wide: t > G1 && t < H1 ? 1 : 0 }); if (happy) smile(K, N, Math.round(X), Math.round(Y));
          /* the watering can stands ready, later it waves */
          const wave = t > WC, w = wave ? Math.sin((t - WC) * 6) : 0, sL = [X + 5, Y + 46], sR = [X + 31, Y + 46];
          if (up < 0.5) { const hb = t < DN ? [62, 108 + Math.sin(t * 2.2) * 0.8] : t < DR ? kfE(t, [[DN, 62, 108], [DR, 75, 117]]) : t < PAT + 0.7 ? [77, 121 + Math.abs(Math.sin((t - DR) * 7)) * 3] : [66, 122]; canW(K, [14, GR - 8], 0); arm2(K, N, sL, [X - 1, Y + 50], [X + 7, Y + 51]); arm2(K, N, sR, [X + 38, Y + 47], hb); if (t < DR + 0.45) { const d = t > DR ? (t - DR) * 24 : 0, bx = Math.round(hb[0] + 5), by = Math.round(hb[1] - 2 + d); if (by < PT + 1) { ell(K, bx, by, 3, 4, OUTL); ell(K, bx, by, 2, 3, "#7FD8AE"); R(bx - 1, by - 2, 1, 2, "#FFFFFF"); } if (t < DN && t > 0.6) [[-1, -8], [7, -5], [8, 3]].forEach(([a, b], i) => { if (Math.floor(t * 3 + i) % 3) plus(K, bx + a, by + b, "#DDBF3A"); }); } }
          else { const a0 = [X + 40, Y + 56], h0 = [X + 40, Y + 62], u = mov(t, WC - 0.5, WC), h = [lerp(h0[0], X + 42 + w * 1.4, u), lerp(h0[1], Y + 29, u)], e = [lerp(a0[0], X + 47, u), lerp(a0[1], Y + 48, u)], pour = mov(t, WT - 0.3, WT + 0.2), ca = lerp(0, 2.5, pour) + w * 0.12; rest(K, N, Math.round(X), Math.round(Y), -1); const c = [h[0] + lerp(6, -3, pour), h[1] + lerp(2, -7, pour)], tip = canW(K, c, ca); arm2(K, N, sR, e, h); if (pour > 0.9) { const gx = Math.round(tip[0]), y0 = Math.round(tip[1]) + 2, y1 = GR - 4; for (let i = 0; i < 9; i++) { const v = ((t * 1.7 + i / 9) % 1), y = Math.round(lerp(y0, y1, v)); R(gx - 2 + (i % 3) * 2, y, 1, 4, "#6CB6F5"); } [[-5, 0], [5, 0], [-3, 1], [4, 1]].forEach(([a, k]) => { if (Math.floor(t * 8 + a) % 2) R(gx + a, y1 - 1 - k * 3, 2, 1, "#6CB6F5"); }); ell(K, gx, GR + 2, Math.min(15, Math.round((t - WT) * 5)), 1, "#A9D8F7"); } } }
      }, (g) => { const Q = (s, z = 19) => mpl(g, s, { size: z, fill: "#FFFFFF" }).g, A = Q("connect once"), B = Q("web app"), C = Q("mobile app"); return (t) => { popQ(A, t, 0.7, 121, 133); popQ(B, t, H1 + 0.6, 160, 91); popQ(C, t, H2 + 0.6, 160, 42); }; });
    },
  };
  SC.cottages = {
    dur: 26.8, still: 24.4,
    build(svg, api) {
      const N = "kevB", X = 122, GR = 142, AX = 32, AF = 140, AZ = 0.88, BT = [185, 106], CD = [79, 113];
      const NOD = 2.6, CRD = 3.7, LB = 5.5, COM = 6, FNG = 9.4, STOP = 10.5, BND = 11.2, TK = 12.3, WR = 13.2, CH = 14.1, UP = 14.9, LOOK = 15.3, OUT = 16.3, PR = 19.4, RUN = 19.9, RUN1 = 23.6;
      const CL = ["#FFFFFF", "#CDB8FF", "#A6E6C8", "#FFE98F", "#BFDDFB"], RC = ["#8F72E0", "#5FC296", "#6C8EF5", "#8F72E0", "#5FC296"];
      const cot = (K, x, f, z, i, o = {}) => { x = Math.round(x); f = Math.round(f); const { R, rbox } = K, { step = 0, ex = 0, dy = 0, door = 0, puffs = 0 } = o, w = Math.round(9 * z) | 1, h = Math.round(7 * z), l = Math.max(3, Math.round(3.4 * z)), q = (w - 1) / 2, y = f - l - h + Math.round(dy); [-1, 1].forEach((k, j) => { const a = x + k * Math.max(2, Math.round(2.4 * z)), u = step === j + 1 ? 1 : 0; R(a, y + h, 1, f - y - h - u, OUTL); R(a - 1, f - 1 - u, 3, 1, OUTL); }); rbox(x - q, y, w, h, CL[i % 5]); poly(K, [[x - q - 2, y], [x, y - Math.round(5.4 * z)], [x + q + 2, y]], RC[i % 5]);
        const e = Math.max(2, Math.round(2 * z)), eh = Math.max(2, Math.round(2 * z)); [-1, 1].forEach((k) => R(x + k * e + ex - (z > 1.35 ? 1 : 0), y + 2, z > 1.35 ? 2 : 1, eh, OUTL)); if (door) { const dh = Math.max(3, Math.round(3.4 * z)), dw = Math.max(3, Math.round(3 * z)), a = x - Math.floor(dw / 2); R(a, y + h - dh, dw, dh - 1, door === 2 ? OUTL : "#C9A777"); if (door === 2) poly(K, [[a + dw, y + h - dh], [a + dw + 4, y + h - dh + 1], [a + dw + 4, y + h + 1], [a + dw, y + h - 1]], "#C9A777"); } if (puffs) puff(K, x + q + 4 + puffs * 5, y + 2 - puffs * 4, 2 - puffs); };
      /* thirty houses: where each of them stands, when it comes, whether it stays */
      const HO = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) HO.push({ i: r * 7 + c * 3, x: 9 + c * 11.7 + (r % 2) * 1.5, f: 61 + r * 15.5, z: 0.92 + r * 0.09, on: COM + (9 - c) * 0.17 + r * 0.12, off: OUT + c * 0.13 + r * 0.1, r, c });
      const last = HO.find((h) => h.r === 2 && h.c === 0); last.on = 9; const slam = HO.find((h) => h.r === 2 && h.c === 3); slam.off = OUT + 0.2; const stay = [7, 8, 9].map((c) => HO.find((h) => h.r === 2 && h.c === c)); stay.forEach((h, k) => { h.st = k + 1; }); HO.splice(HO.indexOf(slam), 1); HO.push(slam);
      /* the way over the meadow */
      const way = spline([[AX, AF], [48, 141], [78, 134], [100, 122], [98, 108], [74, 100], [50, 92], [46, 82], [62, 75], [84, 71]]), WN = way.length, at = (u) => { const i = Math.max(0, Math.min(WN - 1.001, u * (WN - 1))), a = way[Math.floor(i)], b = way[Math.floor(i) + 1], f = i % 1; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), b[0] >= a[0] ? 1 : -1]; }, scl = (f) => lerp(0.5, 0.88, cl((f - 72) / 68));
      /* where the three wait beside the way, and how far along the way that is */
      const WAIT = [[72, 91], [89, 95], [106, 98]].map(([x, f]) => { let b = 0, m = 1e9; way.forEach((p, i) => { const d = Math.hypot(p[0] - x, (p[1] - f) * 1.5); if (d < m) { m = d; b = i; } }); return [x, f, b / (WN - 1)]; });
      const run = (t) => (t < RUN ? 0 : 0.735 * mov(t, RUN, RUN1) + 0.004 * Math.max(0, t - RUN1));
      const three = (K, h) => { const { rbox } = K, sk = tint(N, 8, 10), x = Math.round(h[0]), y = Math.round(h[1]); [[-3, -8, -13], [0, 0, -16], [3, 8, -13]].forEach(([a, b, c]) => { seg1(K, [x + a, y - 3], [x + b, y + c], OUTL, 5); seg1(K, [x + a, y - 3], [x + b, y + c], sk, 3); }); rbox(x - 6, y - 4, 13, 9, sk); K.R(x - 4, y - 5, 3, 3, sk); K.R(x - 1, y - 5, 3, 3, sk); K.R(x + 2, y - 5, 3, 3, sk); };
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K;
        /* the meadow with its path */
        K.vgrad(0, 0, 200, 48, "#BFE6FF", "#F6FCFF", 6); sunC(K, 176, 17, 9); cloudS(K, 24 + Math.round(t * 0.4), 14); cloudS(K, 118 + Math.round(t * 0.4), 22); [[30, 60, 12], [110, 70, 9], [184, 50, 14]].forEach(([x, a, b]) => ell(K, x, 50, a, b, "#D5F2DF")); R(0, 48, 200, 102, "#C6EED2"); R(0, 48, 200, 1, "#A9DDBB");
        way.forEach((p) => ell(K, Math.round(p[0]), Math.round(p[1]) + 1, Math.round(lerp(4, 17, cl((p[1] - 70) / 70))), Math.round(lerp(1, 5, cl((p[1] - 70) / 70))), "#F6EBD3")); ell(K, 60, 143, 80, 5, "#F6EBD3");
        for (let i = 0; i < 40; i++) { const x = (i * 67 + 13) % 200, y = 56 + ((i * 37) % 88); if (way.some((p) => Math.abs(p[0] - x) < 18 && Math.abs(p[1] - y) < 7) || y > 134) continue; R(x, y, 1, 2, "#A3DAB6"); R(x + 2, y - 1, 1, 3, "#A3DAB6"); if (i % 5 === 0) { R(x + 5, y, 1, 3, "#5FC296"); pxDisc(K, x + 5, y - 1, 1, i % 2 ? "#FFDF45" : "#FFFFFF"); } }
        /* the houses */
        HO.forEach((h) => { if (h.st && t > PR - 1.2) return; if (t < h.on) return; const from = -12, d = Math.abs(h.x - from), T1 = h === last ? d / 9 : d / 62, u = cl((t - h.on) / T1); let x = lerp(from, h.x, u), f = h.f, z = h.z, mv = u < 1, ex = mv ? 1 : t < LOOK ? 1 : t < OUT ? [1, -1, 0][Math.floor(t * 2.4 + h.i) % 3] : h.st ? 1 : 0, o = {};
          if (h === last && !mv && t < STOP + 1.6) o.puffs = (t * 1.5) % 1; if (h === last && !mv) o.dy = t < STOP + 1.6 ? Math.sin(t * 9) * 0.8 : 0;
          if (!h.st && t > h.off) { const w = h === slam ? kfE(t, [[h.off, h.x, h.f, h.z], [h.off + 0.7, 50, 101, 1.8], [h.off + 1.5, 50, 101, 1.8], [h.off + 2.9, -20, 101, 1.8]]) : [h.x - (t - h.off) * 58, h.f, h.z]; x = w[0]; f = w[1]; z = w[2]; mv = h === slam ? t < h.off + 0.7 || t > h.off + 1.5 : 1; ex = -1; if (h === slam) { o.door = t < h.off + 1 ? 2 : 1; if (t > h.off + 1 && t < h.off + 1.4) [[-1, -1], [1, -1], [-1, 0.2], [1, 0.2]].forEach(([p, q]) => seg1(K, [x + p * 13, f - 12 + q * 9], [x + p * 17, f - 12 + q * 12], "#6C8EF5", 2)); if (t > h.off + 1 && t < h.off + 1.2) x += Math.round(Math.sin(t * 60)); } if (x < -14) return; }
          const st = mv ? 1 + (Math.floor(t * 9 + h.i) % 2) : 0; if (mv) o.dy = st === 1 ? -1 : 0; cot(K, x, f, z, h.i, { ...o, step: st, ex }); });
        /* the post with its button */
        { const on = t > PR && t < PR + 0.35; ell(K, BT[0], GR, 11, 2, "#A3DAB6"); rbox(BT[0] - 3, 114, 7, GR - 114, "#C9A777"); R(BT[0] - 2, 115, 1, GR - 117, "#E3C79A"); rbox(BT[0] - 10, BT[1] - 10, 21, 20, "#FFFFFF"); R(BT[0] - 9, BT[1] + 8, 19, 1, "#DDE4EE"); pxDisc(K, BT[0], BT[1], 7, OUTL); pxDisc(K, BT[0], BT[1], 6, on || t > PR ? "#5FC296" : "#A6E6C8"); if (!on) { pxDisc(K, BT[0], BT[1] - 1, 4, t > PR ? "#8FDBB8" : "#DDF7EA"); } if (on || (t > PR && t < PR + 0.5)) [[-1, -1], [1, -1], [1, 1]].forEach(([a, b]) => seg1(K, [BT[0] + a * 12, BT[1] + b * 12], [BT[0] + a * 15, BT[1] + b * 15], "#6C8EF5", 2)); }
        /* the person */
        const bn = t < UP ? mov(t, BND, BND + 0.8) : 1 - mov(t, UP, UP + 0.6), lean = -0.3 * bn, ld = t < FNG ? -1 : t < STOP ? 1 : t < PR - 0.7 ? -1 : t < PR + 0.4 ? 1 : -1, hap = t > PR + 0.3, talk = t > 0.6 && t < 3.2; ell(K, X + 18, GR, 24, 2, "#A3DAB6"); const Y = stand(K, N, X, GR, { d: ld, lean, dy: bn * 4, up: hap ? 1 : 0, wide: t > STOP && t < BND + 0.4 ? 1 : 0 });
        if (hap) smile(K, N, X, Y); else if (talk && Math.floor(t * 5) % 2) { R(X + 14, Y + 26, 8, 5, "#9E5650"); R(X + 15, Y + 27, 6, 1, "#FFFFFF"); }
        const sx = Math.round(18 * lean), sL = [X + 5 + sx, Y + 46], sR = [X + 31 + sx, Y + 46];
        /* the right hand and the button */
        { const u = t < STOP + 0.6 ? mov(t, FNG, FNG + 0.9) : t < PR - 0.8 ? 1 - 0.35 * mov(t, BND, BND + 0.6) : lerp(0.65, 1, mov(t, PR - 0.8, PR - 0.3)), p = t > PR - 0.12 ? 1 : 0, h = [lerp(X + 36, BT[0] - 11, u), lerp(Y + 58, BT[1] - 5 + p * 4, u)], e = [lerp(X + 36, X + 43, u), lerp(Y + 52, Y + 49, u)]; arm2(K, N, sR, e, h); if (u > 0.5) rbox(h[0] + 2, h[1] - 2, 7, 4, tint(N, 8, 10)); }
        /* the messenger, before it runs */
        const r = run(t), sc = t < RUN ? AZ : scl(at(r)[1]), ap = t < RUN ? [AX, AF, 1] : at(r);
        const bag = (x, f, z) => { const q = (v) => Math.round(v * z); seg1(K, [x + q(8), f - q(19)], [x - q(9), f - q(9)], OUTL, 2); rbox(x - q(16), f - q(12), q(11), q(9), "#EBCFA3"); R(x - q(16) + 1, f - q(9), q(11) - 2, 1, "#C29468"); };
        if (t < RUN) { const nod = t > NOD && t < CRD + 0.2 ? Math.abs(Math.sin(t * 15)) * 3 : 0, wr = t > CRD + 0.3 && t < LB, cu = mov(t, CRD - 0.1, CRD + 0.3); ell(K, AX, AF, 13, 1, "#DDCBA2"); botS(K, AX, AF, AZ, LI, { na: 1, d: 2, dy: nod, happy: (t > NOD && t < CRD) || t > PR ? 1 : 0, up: wr ? -1 : 0, wide: t > CH && t < CH + 1.6 ? 1 : 0 }); bag(AX, AF, AZ);
          if (cu > 0) { const y = lerp(136, CD[1] - 11, cu); rbox(CD[0] - 31, y, 63, 22, "#FFFFFF"); R(CD[0] - 30, Math.round(y) + 20, 61, 1, "#DDE4EE"); if (t < LB + 0.2 && wr) waves(K, CD[0] - 24, y + 9, Math.round(run1(t, CRD + 0.4, LB) * 46)); armB(K, AX, AF, AZ, -1, [AX + 2, AF - 8], [CD[0] - 31, y + 19], LI); } else armB(K, AX, AF, AZ, -1, [AX - 13, AF - 12], [AX - 12, AF - 7], LI);
          const has = t < TK + 0.35, h = cu <= 0 ? [AX + 12, AF - 7] : wr ? [CD[0] - 22 + run1(t, CRD + 0.4, LB) * 44, CD[1] - 3 + Math.sin(t * 22) * 2] : t < TK + 0.35 ? kfE(t, [[LB, CD[0] + 14, CD[1] - 5], [LB + 0.4, CD[0] - 25, CD[1] - 16], [TK - 0.5, CD[0] - 25, CD[1] - 16], [TK, CD[0] + 2, CD[1] - 16]]) : kfE(t, [[TK + 0.35, CD[0] + 2, CD[1] - 16], [TK + 0.9, AX + 14, AF - 9], [30, AX + 14, AF - 9]]); if (has && cu > 0.3) pencil(K, [h[0] + 4, h[1] - 9], wr ? [h[0] - 3, h[1] + 5] : [h[0] - 2, h[1] + 4]); armB(K, AX, AF, AZ, 1, cu <= 0 ? [AX + 13, AF - 12] : t > LB + 0.4 && t < TK + 0.7 ? [Math.min(h[0] - 1, CD[0] - 27), CD[1] - 11] : [(AX + 8 + h[0]) / 2, (AF - 13 + h[1]) / 2 + (t > TK + 0.35 ? 0 : 4)], h, LI); }
        /* the three that stay come up to the messenger, then all run */
        if (t > PR - 1.2) { const L = stay.map((h, k) => { const a = mov(t, PR - 1.1 + k * 0.08, PR - 0.2), W0 = WAIT[k], p0 = [lerp(h.x, W0[0], a), lerp(h.f, W0[1], a), lerp(h.z, 1.45, a)], rk = r - 0.092 - k * 0.064; if (rk < W0[2]) return { h, x: p0[0], f: p0[1], z: p0[2], mv: (a > 0 && a < 1) || t > RUN, k: t > RUN ? -1 : 1 }; const q = at(rk), j = io(cl((rk - W0[2]) / 0.06)); return { h, x: lerp(p0[0], q[0], j), f: lerp(p0[1], q[1], j), z: lerp(p0[2], lerp(1.05, 1.6, cl((q[1] - 72) / 68)), j), mv: 1, k: q[2] }; }).sort((a, b) => a.f - b.f); const msg = () => { if (t < RUN) return; const [x, f, k] = ap, z = sc, u = Math.floor(t * 9) % 2, g = f - u, q = (v) => v * z; ell(K, Math.round(x), Math.round(f), Math.round(q(13)), 1, "#DDCBA2"); botS(K, x, g, z, LI, { na: 1, step: 1 + u, d: k * 2, happy: 1 }); bag(Math.round(x), Math.round(g), z); armB(K, x, g, z, -1, [x - q(17), g - q(24)], [x - q(14), g - q(43)], LI); armB(K, x, g, z, 1, [x + q(17), g - q(24)], [x + q(14), g - q(43)], LI); rbox(x - 30, g - q(43) - 17, 61, 17, "#FFFFFF"); [-1, 1].forEach((s) => paw1(K, [x + s * q(14), g - q(43)], z, LI)); }; let done = 0; L.forEach((v) => { if (!done && t >= RUN && v.f >= ap[1]) { msg(); done = 1; } const st = v.mv ? 1 + (Math.floor(t * 10 + v.h.i) % 2) : 0; cot(K, v.x, v.f, v.z, v.h.i, { step: st, dy: st === 1 ? -1 : 0, ex: v.k }); }); if (!done) msg(); }
        /* the left hand: three fingers, later the pencil */
        { const f3 = t < 3.4 ? mov(t, 0.8, 1.3) : 1 - mov(t, 3.4, 3.9), h0 = [X - 1 + sx, Y + 57], e0 = [X + 0 + sx, Y + 52]; if (t < TK - 0.6) { const h = [lerp(h0[0], X - 13, f3), lerp(h0[1], Y + 28 + Math.sin(t * 5) * f3, f3)], e = [lerp(e0[0], X - 11, f3), lerp(e0[1], Y + 50, f3)]; arm2(K, N, sL, e, h); if (f3 > 0.7) three(K, h); } else { const wr = t > WR && t < CH + 0.5, h = wr ? [CD[0] + 12 + Math.sin(t * 13) * 7, CD[1] - 2 + Math.sin(t * 21) * 2] : kfE(t, [[TK - 0.6, h0[0], h0[1]], [TK, CD[0] + 10, CD[1] - 15], [TK + 0.35, CD[0] + 10, CD[1] - 15], [WR, CD[0] + 12, CD[1] - 2], [CH + 0.5, CD[0] + 12, CD[1] - 2], [UP + 0.6, X - 3, Y + 57]]), u = cl((sL[0] - h[0]) / 40), e = [lerp(X - 1 + sx, (sL[0] + h[0]) / 2 + 2, u), lerp(Y + 52, (sL[1] + h[1]) / 2 + 7, u)]; if (t > TK + 0.35) pencil(K, [h[0] + 4, h[1] - 10], [h[0] - 5, h[1] + 6]); arm2(K, N, sL, e, h); } }
        /* what the person asks for */
        if (t > 1 && t < 4.4) { const k = t < 4.1 ? pop(t, 1) : 1 - cl((t - 4.1) / 0.3), Z = zoomP(K, 100, 66, k); if (k > 0) { bub(Z, 88, 50, 58, 26, { lines: 0, tail: 1 }); [70, 88, 106].forEach((x, i) => cot(Z, x, 59, 1.3, i + 1, { ex: 0 })); } }
      }, (g) => { const Q = (s, z = 19) => mpl(g, s, { size: z, fill: "#FFFFFF" }).g, A = Q("thirty venues"), B = Q("three venues"), C = Q("confirm"); return (t) => { popQ(A, t, LB, CD[0], CD[1], WR - 0.1); if (t < RUN) popQ(B, t, CH, CD[0], CD[1]); else { const p = at(run(t)), z = scl(p[1]), u = Math.floor(t * 9) % 2; popQ(B, t, CH, Math.round(p[0]), Math.round(p[1] - u - 43 * z - 8.5)); } popQ(C, t, 8.6, 179, 86); }; });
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
