/* Bright coded scenes for "Munder Difflin in Grok Bot". Vanilla JS, no library.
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
  const ladder = (K, a, b, w = 6) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], v = [-u[1] * w, u[0] * w]; for (let i = 7; i < d - 3; i += 10) { const p = [a[0] + u[0] * i, a[1] + u[1] * i]; seg1(K, [p[0] - v[0], p[1] - v[1]], [p[0] + v[0], p[1] + v[1]], OUTL, 4); seg1(K, [p[0] - v[0], p[1] - v[1]], [p[0] + v[0], p[1] + v[1]], "#F6DFB8", 2); } [-1, 1].forEach((s) => { const p = [a[0] + v[0] * s, a[1] + v[1] * s], q = [b[0] + v[0] * s, b[1] + v[1] * s]; seg1(K, p, q, OUTL, 5); seg1(K, p, q, "#EBCFA3", 3); }); };
  const kneelH = (K, n, X, f, o = {}) => { const Y = f - 64; K.rbox(X - 1, f - 7, 11, 6, "#6C8EF5"); bust(clip(K, 0, 0, 400, f - 7), n, X, Y, o); [X + 4, X + 19].forEach((x) => { K.rbox(x, f - 11, 14, 11, "#363846"); K.R(x + 2, f - 10, 9, 1, "#4E5164"); }); return Y; };
  /* a wicker basket; (x, f) the middle of its foot. part 1 is what lies in front of its load */
  const baskW = (K, x, f, part) => { x = Math.round(x); f = Math.round(f); if (!part) { const p = spline([[x - 19, f - 20], [x - 13, f - 36], [x, f - 42], [x + 13, f - 36], [x + 19, f - 20]]); p.forEach((q) => K.R(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 4, 4, OUTL)); p.forEach((q, i) => K.R(Math.round(q[0]), Math.round(q[1]), 2, 2, i % 6 < 3 ? "#EBCFA3" : "#C9A777")); ell(K, x, f - 20, 21, 4, OUTL); ell(K, x, f - 20, 20, 3, "#C9A777"); return; } poly(K, [[x - 21, f - 19], [x + 21, f - 19], [x + 16, f], [x - 16, f]], "#EBCFA3"); for (let j = 0; j < 3; j++) for (let i = -4; i < 5; i++) { const q = i * 4 + (j % 2) * 2 - 1; if (Math.abs(q) < 16 - j) K.R(x + q, f - 14 + j * 4, 2, 2, "#C9A777"); } K.rbox(x - 23, f - 21, 46, 5, "#F6DFB8"); for (let i = 0; i < 11; i++) K.R(x - 20 + i * 4, f - 19, 2, 1, "#C9A777"); };
  /* a parcel on two legs, 19 wide; f the ground */
  const parW = (K, x, f, c, o = {}) => { const { step = 0, d = 0, up = 0, happy = 0, wide = 0, tilt = 0, dy = 0, flat = 0 } = o; x = Math.round(x); f = Math.round(f); const go = (Q) => { if (!flat) [[-4, 1], [4, 2]].forEach(([a, k]) => { const l = step === k ? 2 : 0; Q.R(x + a, f - 7, 2, 6 - l, OUTL); Q.rbox(x + a - 2, f - 3 - l, 6, 3, YLW); }); const y = f - 21 + Math.round(dy); Q.rbox(x - 10, y, 21, 15, c); Q.R(x - 9, y + 1, 19, 1, "#FFFFFF"); Q.R(x - 1, y + 1, 3, 3, "#FFFFFF"); Q.R(x - 9, y + 3, 19, 1, "#FFFFFF"); [-4, 4].forEach((a) => { const q = x + a + d; if (happy) { Q.R(q - 1, y + 7, 3, 1, OUTL); Q.P(q - 2, y + 8, OUTL); Q.P(q + 2, y + 8, OUTL); } else { if (wide) Q.rbox(q - 2, y + 5, 5, 6, "#FFFFFF"); Q.R(q - (wide ? 0 : 1), y + 6 - up, 2, 3, OUTL); } }); Q.R(x - 1 + d, y + 11, 3, 1, OUTL); }; if (tilt) spinB(K, x, f, tilt, go); else go(K); };
  /* the small quick terrier with its reading glasses, looks to the left; h moves its head forward, sit puts it down */
  const terrE = (K, x, f, o = {}) => { x = Math.round(x); f = Math.round(f); const { h = 0, hy = 0, sit = 0, tl = 0, happy = 0, step = 0 } = o, W = "#F7F3EA", G = "#C9B79A"; const T = [x + 11, f - (sit ? 9 : 17)]; seg1(K, T, [T[0] + 4 + Math.sin(tl) * 2, T[1] - 7], OUTL, 4); seg1(K, T, [T[0] + 4 + Math.sin(tl) * 2, T[1] - 7], W, 2);
    if (sit) { lump(K, [[x + 6, f - 8, 8, 7], [x, f - 13, 6, 7]], W); ell(K, x + 9, f - 10, 4, 4, G); [-5, 1].forEach((a) => K.rbox(x + a, f - 9, 4, 9, W)); K.rbox(x + 7, f - 4, 8, 4, W); } else { [[-7, 1], [-2, 2], [6, 2], [10, 1]].forEach(([a, k]) => K.rbox(x + a, f - 8, 4, 8 - (step === k ? 2 : 0), W)); lump(K, [[x + 2, f - 13, 11, 6]], W); ell(K, x + 6, f - 15, 5, 3, G); }
    const hx = Math.round(x - 8 - h), Y = Math.round(f - (sit ? 25 : 23) + hy); [[hx + 1, 1], [hx + 7, 1]].forEach(([a]) => poly(K, [[a - 2, Y - 5], [a + 1, Y - 12], [a + 4, Y - 5]], G)); lump(K, [[hx + 2, Y, 7, 6], [hx - 6, Y + 3, 4, 3], [hx - 3, Y + 6, 4, 3]], W); K.R(hx - 11, Y + 1, 3, 3, OUTL); K.R(hx - 7, Y + 6, 5, 1, "#9E5650"); [-4, 5].forEach((a) => { ring(K, hx + a, Y - 1, 4, 1, "#6C8EF5"); if (happy) K.R(hx + a - 1, Y - 1, 3, 1, OUTL); else { K.R(hx + a - 1, Y - 1, 2, 2, OUTL); } }); K.R(hx, Y - 2, 2, 1, "#6C8EF5"); K.R(hx + 9, Y - 2, 3, 1, "#6C8EF5"); };
  /* the enormous St Bernard, asleep; (x, f) the middle of its belly on the ground, br its breath */
  const bernD = (K, x, f, br = 0, o = {}) => { x = Math.round(x); f = Math.round(f); const W = "#FFFFFF", B = "#C99B66", L = "#E9C99B", b = Math.round(br * 2); { const p = spline([[x + 30, f - 8], [x + 39, f - 4], [x + 33, f - 2], [x + 22, f - 2]]); [[OUTL, 5], [W, 4]].forEach(([c, r]) => p.forEach((q) => pxDisc(K, Math.round(q[0]), Math.round(q[1]), r, c))); }
    lump(K, [[x + 5, f - 15 - b, 30, 14 + b], [x - 12, f - 12, 16, 11], [x + 22, f - 11, 14, 10]], W); [[x + 12, f - 21 - b, 15, 7], [x + 27, f - 13, 7, 6]].forEach((q) => ell(K, ...q, B)); [[x - 2, f - 27 - b], [x + 18, f - 28 - b], [x + 30, f - 20]].forEach(([a, c]) => { K.R(a, c, 4, 1, OUTL); }); lump(K, [[x + 14, f - 4, 11, 4]], W); [x + 7, x + 11].forEach((a) => K.R(a, f - 4, 1, 4, OUTL));
    const hx = x - 27, hy = f - 13; lump(K, [[hx - 6, f - 4, 9, 3], [hx + 12, f - 4, 8, 3]], W); K.rbox(hx + 11, hy - 1, 7, 12, "#7FD8AE"); lump(K, [[hx, hy - 1, 13, 10], [hx, hy + 4, 14, 6]], W); { const D = clip(K, hx - 14, hy - 12, hx - 3, hy + 2), E = clip(K, hx + 4, hy - 12, hx + 15, hy + 2); ell(D, hx, hy - 1, 13, 10, B); ell(E, hx, hy - 1, 13, 10, B); } [-1, 1].forEach((k) => { const tw = o.ear && k > 0 ? 4 : 0; poly(K, [[hx + k * 9, hy - 9], [hx + k * 15, hy - 7 - tw], [hx + k * 18, hy + 3 - tw * 2], [hx + k * 13, hy + 5 - tw]], B); });
    K.R(hx - 8, hy - 1, 5, 1, OUTL); K.R(hx + 4, hy - 1, 5, 1, OUTL); K.R(hx - 9, hy - 2, 1, 1, OUTL); K.R(hx + 9, hy - 2, 1, 1, OUTL); K.rbox(hx - 3, hy + 1, 7, 5, OUTL); K.R(hx - 2, hy + 2, 2, 1, "#8E9BB3"); K.R(hx, hy + 6, 1, 2, OUTL); K.R(hx - 6, hy + 8, 13, 1, OUTL); K.R(hx - 7, hy + 7, 1, 1, OUTL); K.R(hx + 7, hy + 7, 1, 1, OUTL); void L; };
  /* the same dog on its back, four paws in the air */
  const bernB = (K, x, f, w = 0) => { x = Math.round(x); f = Math.round(f); const W = "#FFFFFF", B = "#C99B66"; [[-16, -1], [-5, 1], [14, -1], [24, 1]].forEach(([a, k]) => { const q = Math.round(Math.sin(w * 6 + a) * 2), p = [x + a + q, f - 36]; seg1(K, [x + a, f - 20], p, OUTL, 9); seg1(K, [x + a, f - 20], p, W, 7); lump(K, [[p[0] + k, p[1], 5, 4]], W); [-2, 1].forEach((z) => K.R(Math.round(p[0] + k + z), Math.round(p[1]) - 4, 1, 3, OUTL)); }); lump(K, [[x + 5, f - 14, 30, 13], [x - 12, f - 12, 16, 11]], W); ell(K, x + 5, f - 18, 21, 7, "#FBEFDC"); ell(K, x + 28, f - 7, 6, 5, B); K.rbox(x - 25, f - 17, 6, 15, "#7FD8AE");
    const hx = x - 34, hy = f - 11; [-1, 1].forEach((k) => poly(K, [[hx + k * 8, hy + 5], [hx + k * 15, hy + 8], [hx + k * 13, hy + 11], [hx + k * 5, hy + 10]], B)); lump(K, [[hx, hy, 13, 10]], W); { const D = clip(K, hx - 14, hy, hx - 3, hy + 12), E = clip(K, hx + 4, hy, hx + 15, hy + 12); ell(D, hx, hy, 13, 10, B); ell(E, hx, hy, 13, 10, B); } [-8, 4].forEach((a) => { K.R(hx + a, hy + 3, 5, 1, OUTL); K.P(hx + a - 1, hy + 2, OUTL); K.P(hx + a + 5, hy + 2, OUTL); }); K.rbox(hx - 3, hy - 5, 7, 5, OUTL); K.R(hx - 6, hy - 7, 13, 1, OUTL); K.P(hx - 7, hy - 6, OUTL); K.P(hx + 7, hy - 6, OUTL); K.rbox(hx - 2, hy - 10, 5, 4, "#F2A9BC"); };
  if (!CAST.pamY) wear("pamY", "pam", { 14: "#FFDF7A", 15: "#DDBF3A" });
  /* an agent whose body and head turn on their own: n is the neck, a the turn */
  const bodyR = (K, n, a, s, C, o = {}) => { const x = Math.round(n[0]), y = Math.round(n[1]); spinB(K, x, y, a, (Q) => botS(clip(Q, x - 30, y, x + 30, y + 60), x, y + Math.round(21 * s), s, C, { na: 1, ...o })); };
  const headR = (K, n, a, s, C, o = {}) => { const x = Math.round(n[0]), y = Math.round(n[1]); spinB(K, x, y, a, (Q) => botS(clip(Q, x - 40, y - 60, x + 40, y + Math.round(2 * s)), x, y + Math.round(20 * s), s, C, { na: 1, ...o })); };
  const limR = (K, q, e, h, s, C) => { [[OUTL, 5], [C.c, 3]].forEach(([c, z]) => { seg1(K, q, e, c, z); seg1(K, e, h, c, z); }); paw1(K, h, s, C); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1,
    build(svg) {
      return pxHero16(svg, "Munder Difflin in Grok Bot", (K, t) => {
        const { R, rbox } = K, w = (2 * Math.PI * t) / 4, sw = Math.sin(w) * 1.2;
        /* sky, and the old town far below */
        K.vgrad(0, 0, 320, 130, "#BFE6FF", "#F6FCFF", 7); sunC(K, 160, 20, 10); cloudS(K, 196 + Math.round(sw), 14); cloudS(K, 182, 78); [[230, 134, 60, 22], [310, 132, 50, 28]].forEach((q) => ell(K, ...q, "#D5F2DF"));
        [[186, 116, 18, "#FFE9A8", "#CDB8FF"], [204, 108, 20, "#FFFFFF", "#8FAAF8"], [224, 118, 18, "#DDF7EA", "#FFE27A"], [242, 110, 20, "#FFF1CC", "#7FD8AE"], [262, 116, 20, "#EFE9FF", "#8FAAF8"], [282, 106, 18, "#FFFFFF", "#CDB8FF"], [300, 114, 22, "#DDF1FF", "#7FD8AE"]].forEach(([x, y, a, c, r]) => { rbox(x, y, a, 80, c); poly(K, [[x - 2, y + 1], [x + a / 2, y - 9], [x + a + 1, y + 1]], r); [4, a - 8].forEach((b) => { rbox(x + b, y + 7, 5, 7, "#CFEBFF"); rbox(x + b, y + 19, 5, 7, "#CFEBFF"); }); });
        /* our bright office on the left, cut open, with its window wide open */
        rbox(-4, 46, 140, 150, "#FFFFFF"); R(-3, 52, 132, 88, "#FFFDF4"); for (let x = 8; x < 128; x += 14) R(x, 52, 1, 78, "#E4F0F8"); R(-3, 130, 132, 50, "#F6EBD3"); R(-3, 130, 132, 1, "#D8C7A4"); poly(K, [[-6, 47], [4, 36], [130, 36], [142, 47]], "#7FD8AE"); R(5, 38, 124, 1, "#DDF7EA"); winS(K, 6, 60, 32, 30); rbox(48, 62, 18, 22, "#FFFFFF"); R(50, 64, 14, 18, "#EFE9FF"); lump(K, [[57, 75, 4, 4]], "#FFE27A"); rbox(-4, 112, 26, 5, "#EBCFA3"); rbox(14, 116, 4, 16, "#C9A777"); rbox(0, 98, 16, 12, "#C9D3E4"); R(2, 100, 12, 8, "#F4FAFF"); R(7, 110, 3, 2, OUTL);
        R(128, 66, 10, 58, "#EAF6FF"); R(127, 65, 10, 1, OUTL); rbox(126, 122, 16, 5, "#EBCFA3"); poly(K, [[137, 64], [151, 58], [151, 78], [137, 80]], "#FFFFFF"); poly(K, [[140, 66], [148, 62], [148, 75], [140, 77]], "#CFEBFF", null);
        /* the cloud house on the right */
        lump(K, [[222, 74, 20, 8], [252, 78, 26, 10], [286, 75, 26, 10], [312, 78, 16, 8], [240, 70, 20, 8], [272, 68, 24, 9], [300, 70, 18, 8]], "#FFFFFF"); [[226, 78, 14], [262, 84, 18], [298, 80, 14]].forEach(([x, y, a]) => R(x, y, a, 1, "#D3E3F2"));
        rbox(236, 22, 56, 46, "#FFF1CC"); R(237, 23, 54, 1, "#FFFFFF"); poly(K, [[230, 23], [264, 1], [298, 23]], "#CDB8FF"); poly(K, [[236, 21], [264, 3], [262, 9], [244, 21]], "#E6DEFF", null); rbox(241, 30, 15, 38, "#FFFFFF"); R(243, 32, 11, 34, "#CFEBFF"); R(248, 32, 1, 34, "#FFFFFF"); rbox(266, 32, 18, 17, "#FFFFFF"); K.vgrad(268, 34, 14, 13, "#BFE3FA", "#F4FBFF", 3); R(274, 33, 2, 15, "#FFFFFF"); rbox(264, 49, 22, 4, "#EBCFA3"); [268, 275, 282].forEach((x, i) => { pxDisc(K, x, 47, 2, "#7FD8AE"); K.R(x - 1, 45, 2, 2, ["#FFE27A", "#F7C6DD", "#FFFFFF"][i]); });
        /* the laundry */
        rbox(312, 26, 3, 46, "#C9A777"); seg1(K, [292, 30], [312, 28], "#8E9BB3", 1); [[295, "#8FC3F7", 7], [304, "#FFE27A", 6]].forEach(([x, c, a], i) => { const q = Math.round(sw * (i ? 1 : 0.6)); poly(K, [[x, 30], [x + a, 30], [x + a + q, 40], [x + q, 40]], c); });
        /* the rope and the basket with the cat in it */
        const BX = 182 + Math.round(sw * 0.5), BF = 134, hx = 184, hy = 41;
        seg1(K, [hx, hy], [BX, BF - 40], OUTL, 3); seg1(K, [hx, hy], [BX, BF - 40], "#F6DFB8", 1); for (let y = hy + 3; y < BF - 42; y += 5) R(Math.round(lerp(hx, BX, (y - hy) / (BF - 40 - hy))), y, 1, 2, "#C9A777");
        baskW(K, BX, BF, 0); cat(clip(K, 0, 0, 320, BF - 12), BX + 5, BF + 2, 0.66, { d: -1, eyes: Math.floor(t * 2) % 8 === 5 ? 0 : 1 });
        /* the balcony and the Bot that leans over it */
        { const C = LI, s = 0.86; rbox(204, 62, 36, 6, "#EBCFA3"); R(205, 63, 34, 1, "#FBE9C6"); bodyR(K, [204, 43], -1.05, s, C); [205, 213, 221, 229].forEach((x) => rbox(x, 48, 3, 15, "#FFFFFF")); rbox(202, 45, 36, 4, "#FFFFFF"); limR(K, [204, 38], [194, 42], [hx + 1, hy + 9], s, C); limR(K, [207, 46], [200, 58], [hx + 1, hy + 17], s, C); headR(K, [199, 42], -0.3, s, C, { d: -2, up: -1, happy: 0 });
          [[232, "#7FD8AE", "#FFE27A"], [224, "#A6E6C8", "#F7C6DD"]].forEach(([x, c, l]) => { pxDisc(K, x, 41, 3, OUTL); pxDisc(K, x, 41, 2, c); K.R(x - 1, 39, 2, 2, l); poly(K, [[x - 3, 43], [x + 3, 43], [x + 2, 47], [x - 2, 47]], "#FFE27A"); }); }
        /* three of our agents: two reach out, one holds their legs */
        { const C = MA, s = 0.86, N1 = [124, 88], N2 = [124, 115];
          bodyR(K, N1, 1.35, s, C); bodyR(K, N2, 1.35, s, C);
          limR(K, [125, 82], [140, 78], [156, 78], s, C);
          { const c = [161, 82], z = turn2(c, 0.18), q = turn2([c[0] + 2, c[1] + 1], 0.26); poly(K, [q(-8, -11), q(8, -11), q(8, 11), q(-8, 11)], "#E6EDF6"); poly(K, [z(-8, -11), z(8, -11), z(8, 11), z(-8, 11)], "#FFFFFF"); for (let i = 0; i < 5; i++) { const a = z(-5, -8 + i * 4), b = z(i === 4 ? 0 : 5, -8 + i * 4); seg1(K, a, b, "#A9AFBF", 1); } }
          headR(K, [131, 92], 0.2, s, C, { d: 2, up: 0, happy: 1 }); limR(K, [125, 94], [140, 99], [153, 90], s, C);
          limR(K, [125, 109], [140, 106], [156, 106], s, C);
          { const c = [167, 108]; lump(K, [[c[0], c[1], 11, 6]], "#E9C07A"); K.R(c[0] - 8, c[1] - 5, 12, 1, "#FBE3B5"); [-6, 0, 6].forEach((a) => seg1(K, [c[0] + a - 1, c[1] - 3], [c[0] + a + 2, c[1] + 1], "#FFF1CC", 2)); }
          headR(K, [131, 119], 0.12, s, C, { d: 2, up: 1 }); limR(K, [125, 121], [142, 126], [156, 113], s, C);
          const x = 84, f = 143; ell(K, x, f, 15, 1, "#DDCBA2"); const L1 = [106, 92], L2 = [106, 119]; spinB(K, x, f, -0.14, (Q) => botS(Q, x, f, s, C, { na: 1, d: 1, strain: 1 })); limR(K, [x + 6, f - 14], [x + 15, f - 28], [L1[0] - 1, L1[1] + 3], s, C); limR(K, [x - 8, f - 12], [x + 6, f - 8], [L2[0] - 1, L2[1] + 1], s, C); const u = (t * 1.5) % 1; puff(K, x - 20 - u * 6, f - 22 - u * 8, 3 * (1 - u)); }
        baskW(K, BX, BF, 1); [-1, 1].forEach((k) => { K.rbox(BX + 5 + k * 5 - 3, BF - 23, 6, 5, "#FFFFFF"); });
      }, () => () => {});
    },
  };
  SC.housenumber = {
    dur: 21, still: 18.4,
    build(svg, api) {
      const N = "oscB", M = "pamY", DL = 66, DR = 144, SY = 31, D0 = 1.4, D1 = 5.4, TL = 5.8, HG = 7, HG1 = 8.2, LV = 9.6, DN = 10.4, LK = 10.8, TP = 12.3, OP = 14.2, OP1 = 14.9;
      const tiltL = (t) => (t < TL ? Math.sin(t * 5) * 1.6 * (t > D0 && t < D1 ? 1 : 0.4) : t < TP ? 7 * bk(cl((t - TL) / 0.4)) : 7 * (1 - mov(t, TP, TP + 0.12)) + (t < TP + 0.8 ? Math.sin((t - TP) * 20) * 1.6 * (1 - (t - TP) / 0.8) : 0));
      const posR = (t) => [lerp(105, DR, mov(t, HG, HG + 0.6)), lerp(83, SY, mov(t, HG + 0.4, HG1))];
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K;
        /* the white wall in the sun */
        K.vgrad(0, 0, 200, 126, "#FFFFFF", "#FFFCF0", 5); poly(K, [[0, 0], [40, 0], [0, 60]], "#FFF6D6", null); poly(K, [[70, 0], [120, 0], [20, 126], [0, 126], [0, 90]], "#FFF9E3", null); [[6, 20], [92, 60], [96, 20], [176, 40], [186, 70], [12, 100], [100, 104], [178, 14]].forEach(([x, y]) => { R(x, y, 10, 1, "#EDE7D6"); R(x + 4, y + 3, 7, 1, "#EDE7D6"); }); R(0, 118, 200, 8, "#EAE6F5"); R(0, 118, 200, 1, "#D3CDE6"); R(0, 126, 200, 24, "#F1E6CD"); R(0, 126, 200, 1, "#C9B78F"); for (let x = 10; x < 200; x += 30) seg1(K, [x, 127], [x - 8, 149], "#E3D4B2");
        /* two equal doors, with the same office behind them */
        const op = mov(t, OP, OP1); [DL, DR].forEach((x) => { rbox(x - 25, 40, 51, 87, "#FFFFFF"); if (op > 0.02) { const D = clip(K, x - 21, 44, x + 22, 126); D.R(x - 21, 44, 43, 82, "#FFFDF4"); for (let a = -17; a < 22; a += 8) D.R(x + a, 44, 1, 62, "#E4F0F8"); D.R(x - 21, 106, 43, 20, "#F6EBD3"); D.R(x - 21, 106, 43, 1, "#D8C7A4"); D.rbox(x - 17, 52, 18, 16, "#FFFFFF"); D.R(x - 15, 54, 14, 12, "#CFEBFF"); pxDisc(D, x - 10, 58, 2, YLW); D.rbox(x + 7, 54, 11, 13, "#EFE9FF"); D.rbox(x - 24, 98, 20, 5, "#EBCFA3"); D.rbox(x - 10, 102, 3, 14, "#C9A777"); D.rbox(x - 20, 87, 12, 10, "#C9D3E4"); D.R(x - 18, 89, 8, 6, "#F4FAFF");
            const s = 0.82, ax = x - 5, wv = Math.sin(t * 9) * 3; ell(D, ax, 124, 12, 1, "#DDCBA2"); botS(D, ax, 124, s, MA, { na: 1, happy: 1 }); armB(D, ax, 124, s, -1, [ax - 11, 115], [ax - 11, 118], MA); armB(D, ax, 124, s, 1, [ax + 13, 108], [ax + 13 + wv * 0.5, 94 - Math.abs(wv) * 0.4], MA); }
          const wd = Math.round(lerp(43, 6, op)); rbox(x - 22, 43, wd + 1, 84, "#7FD8AE"); if (wd > 16) { R(x - 21, 44, wd - 1, 1, "#DDF7EA"); [[50, 28], [84, 34]].forEach(([y, h]) => { rbox(x - 17, y, wd - 9, h, "#A6E6C8"); R(x - 16, y + 1, wd - 11, 1, "#DDF7EA"); }); K.rbox(x - 22 + wd - 6, 80, 4, 5, YLW); } rbox(x - 27, 126, 55, 4, "#E1E6EF"); });
        /* the Bot on its ladder at the right door */
        { const x = 105, s = 0.8, [sx, sy] = posR(t), f = t < HG - 0.8 ? 92 : 92, up = t > HG - 0.1; ladder(K, [105, 131], [105, 92], 7); const lk = t > LK && t < TP + 1; botS(K, x, f, s, LI, { na: 1, d: up && t < DN ? 2 : lk ? -2 : 2, up: up && t < DN ? 2 : 0, happy: (t > DN - 0.4 && t < LK) || t > TP + 0.6 ? 1 : 0 });
          if (t < HG) { [-1, 1].forEach((k) => armB(K, x, f, s, k, [x + k * 14, 84], [x + k * 20, 86], LI)); } else if (t < DN) { const lv = t > HG1 + 0.4; armB(K, x, f, s, -1, [x - 12, f - 9], [x - 11, f - 6], LI); armB(K, x, f, s, 1, [x + 20, lerp(85, 66, mov(t, HG + 0.4, HG1))], lv ? [DR - 14, SY + 7] : [lerp(x + 20, DR - 22, mov(t, HG, HG1)), sy + lerp(3, 6, mov(t, HG, HG1))], LI); }
          else { armB(K, x, f, s, -1, [x - 12, f - 9], [x - 11, f - 6], LI); armB(K, x, f, s, 1, [x + 14, f - 14], [x + 17, f - 8], LI); }
          /* the spirit level on top of the sign */
          if (t > HG1 + 0.2 && t < DN) { const u = mov(t, HG1 + 0.2, HG1 + 0.6), y = SY - 11, w = Math.round(lerp(7, 17, u)), bb = Math.round(Math.sin((t - HG1) * 5) * 4 * Math.max(0, 1 - (t - HG1) / 1.4)); rbox(DR - w, y, w * 2 + 1, 7, YLW); R(DR - w + 1, y + 1, w * 2 - 1, 1, "#FFF6BF"); rbox(DR - 6, y + 1, 13, 5, "#DDF7EA"); R(DR - 3, y + 2, 1, 3, OUTL); R(DR + 3, y + 2, 1, 3, OUTL); R(DR - 1 + bb, y + 2, 3, 2, "#FFFFFF"); R(DR - 1 + bb, y + 4, 3, 1, "#7FD8AE"); } }
        /* the person on the ladder at the left door */
        { const X = 5, f = 118, Y = f - 71, wk = t > D0 && t < D1, buzz = wk && Math.sin(t * 2.2) > -0.4 ? 1 : 0, j = buzz ? Math.round(Math.sin(t * 60)) : 0, sq = t < TL + 0.4, sk = tint(N, 8, 10); ladder(K, [X + 18, 138], [X + 18, f], 12); stand(K, N, X, f, { d: 2, up: t > LK && t < TP + 1 ? 0 : 1, smile: t > TP + 0.5 ? 1 : 0 });
          if (sq) { K.R(X + 20, Y + 17, 7, 5, sk); K.R(X + 20, Y + 19, 6, 1, OUTL); K.R(X + 21, Y + 20, 5, 1, tint(N, 8, 10)); }
          if (t < D1) [0, 4].forEach((a) => { if (a && t > 3.4) return; K.R(X + 14 + a, Y + 29, 1, 5, "#6A7488"); K.R(X + 13 + a, Y + 34, 3, 2, "#8E9BB3"); });
          const h1 = [X + 46, SY + 8];
          if (t < TL + 0.2) { arm2(K, N, [X + 31, Y + 46], [X + 42, Y + 28], h1); K.R(h1[0] - 3, h1[1] - 5, 4, 4, sk); K.R(h1[0] - 3, h1[1] - 4, 4, 2, "#FFFFFF");
            const d = [X + 27 + j, SY], h = [X + 14 + j, SY + 11]; K.rbox(d[0] - 16, d[1] - 4, 17, 8, "#6C8EF5"); K.R(d[0] - 15, d[1] - 3, 15, 1, "#A9BDFA"); K.rbox(d[0] - 15, d[1] + 3, 6, 9, "#6C8EF5"); K.rbox(d[0], d[1] - 2, 3, 4, "#C9D3E4"); seg1(K, [d[0] + 3, d[1]], [d[0] + 8, d[1]], OUTL, 1); arm2(K, N, [X + 5, Y + 46], [X - 3, Y + 22], h); if (buzz) for (let i = 0; i < 3; i++) { const u = (t * 3 + i / 3) % 1; puff(K, d[0] + 9 + i * 2, d[1] + 4 + u * 10, 2 * (1 - u) + 0.4, "#F1E6CD"); } }
          else { rest(K, N, X, Y, -1); const u = Math.min(mov(t, TP - 0.5, TP), 1 - mov(t, TP + 0.35, TP + 0.8)); if (u > 0.02) { const h = [lerp(X + 35, h1[0], u), lerp(Y + 57, h1[1], u)]; arm2(K, N, [X + 31, Y + 46], [lerp(X + 35, X + 42, u), lerp(Y + 52, Y + 30, u)], h); K.R(Math.round(h[0]) - 2, Math.round(h[1]) - 2, 4, 2, "#FFFFFF"); } else { rest(K, N, X, Y, 1); K.R(X + 33, Y + 57, 4, 2, "#FFFFFF"); } } }
        /* the person in the deck chair */
        { const X = 160, f = 148, Y = 78, pt = t > 6 && t < DN, tw = pt ? Math.sin(t * 6) * 2 : 0; const T = Y - 5; [X - 3, X + 39].forEach((a) => { seg1(K, [a, f], [a, T], OUTL, 5); seg1(K, [a, f], [a, T], "#EBCFA3", 3); }); rbox(X - 1, T + 2, 39, 58, "#8FC3F7"); for (let i = 0; i < 4; i++) R(X + 3 + i * 9, T + 3, 5, 56, "#DCEEFF"); rbox(X - 5, T - 2, 47, 5, "#EBCFA3"); R(X - 4, T - 1, 45, 1, "#FBE9C6"); bust(clip(K, 0, 0, 400, Y + 54), M, X, Y + 2, { d: t > LK && t < TP + 1 ? -2 : -2, up: pt ? 2 : 0, smile: 1 }); { const y = Y + 18; K.R(X + 8, y, 20, 2, OUTL); [9, 20].forEach((a) => { K.R(X + a, y, 8, 6, OUTL); K.R(X + a + 1, y + 1, 3, 1, "#8FC3F7"); }); }
          rbox(X - 5, Y + 53, 46, 6, "#8FC3F7"); rbox(X + 20, Y + 55, 11, 9, "#363846"); rbox(X + 18, f - 9, 14, 7, "#6C8EF5");
          { const hip = [X + 11, Y + 58], a = pt ? [X - 10, Y + 42 + tw] : [X + 4, f - 8]; if (pt) { seg1(K, hip, a, OUTL, 11); seg1(K, hip, a, "#363846", 9); rr(K, [a[0] - 3, a[1] - 5], 8, 15, -0.5, 3, "#6C8EF5"); } else { rbox(X + 5, Y + 55, 11, 9, "#363846"); rbox(X + 3, f - 9, 14, 7, "#6C8EF5"); } }
          const sip = Math.max(0, Math.sin(t * 0.9 - 0.4)) * (pt ? 0.3 : 1), h = [X + 33 - sip * 5, Y + 52 - sip * 8]; { const g = [h[0], h[1] - 2]; poly(K, [[g[0] - 5, g[1] - 13], [g[0] + 5, g[1] - 13], [g[0] + 4, g[1]], [g[0] - 4, g[1]]], "#EAF6FF"); K.R(Math.round(g[0]) - 3, Math.round(g[1]) - 8, 7, 7, "#FFE27A"); seg1(K, [g[0] + 1, g[1] - 4], [g[0] + 5, g[1] - 18], "#7FD8AE", 2); K.R(Math.round(g[0]) - 2, Math.round(g[1]) - 9, 3, 3, "#FFFFFF"); } arm2(K, M, [X + 31, Y + 48], [X + 38, Y + 56], h); arm2(K, M, [X + 5, Y + 48], [X - 2, Y + 54], [X + 3, Y + 58]); }
        /* the screws of the signs */
        if (t > TP && t < TP + 0.7) [-1, 1].forEach((k) => plus(K, DL + k * 28, SY - 6 - (t - TP) * 6, "#6C8EF5"));
      }, (g) => { const Q = (s, z = 18, c = "#FFFFFF") => mpl(g, s, { size: z, fill: c }).g, S1 = Q("mcp.harnessmd.com/mcp", 15.5, "#EAF6FF"), S2 = Q("mcp.harnessmd.com/mcp", 15.5, "#EAF6FF"), A = Q("you fill it in"), B = Q("you ask a Bot"); return (t) => { popQ(A, t, 0.6, DL, 11); popQ(B, t, 6, DR, t > HG1 + 0.1 && t < DN + 0.1 ? 11 : 11); see(S1, 1); put(S1, DL * 4, SY * 4, 1, 1, tiltL(t)); const p = posR(t); see(S2, 1); put(S2, p[0] * 4, p[1] * 4, 1, 1, 0); }; });
    },
  };
  SC.bernard = {
    dur: 24.8, still: 19.6,
    build(svg, api) {
      const F = 138, N = "oscB", C = ["#CDB8FF", "#FFE27A", "#A6E6C8", "#A9BDFA"], S1 = 2.6, G1 = 3.5, S2 = 4.5, G2 = 5.4, S3 = 6.4, BL = 7, PI = 7.2, PA = 8.4, TH = 8.8, G3 = 9.6, CL = 10.4, CL1 = 12.8, WA = 12.9, WB = 14.4, YE = 15.2, RO = 17.6, RO1 = 18.4, GO = 18.5, GI = 20.2, BK = 20.4, BK1 = 21.2, DX = 156;
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K;
        /* the sunny garden */
        K.vgrad(0, 0, 200, 84, "#C6E9FF", "#F6FCFF", 6); sunC(K, 24, 20, 9); cloudS(K, 74 + Math.round(t * 0.3), 18); cloudS(K, 46, 40); ell(K, 40, 92, 70, 16, "#D5F2DF"); treeV(K, 12, 104, 54, 1.2); treeV(K, 100, 102, 40, 0.95); R(0, 92, 200, 58, "#C6EED2"); R(0, 92, 200, 1, "#A9DDBB"); for (let i = 0; i < 9; i++) lump(K, [[i * 14 - 2, 96, 8, 6]], "#7FD8AE"); for (let i = 0; i < 9; i++) R(i * 14 - 6, 92, 5, 1, "#BFF0D8"); for (let i = 0; i < 18; i++) { const x = (i * 47 + 5) % 118, y = 106 + (i * 13) % 12; R(x, y, 1, 2, "#A3DAB6"); R(x + 2, y - 1, 1, 3, "#A3DAB6"); }
        [[8, 112, "#FFE27A"], [30, 108, "#CDB8FF"], [100, 110, "#FFFFFF"], [112, 113, "#FFE27A"]].forEach(([x, y, c]) => { R(x, y, 1, 4, "#7FCB9B"); pxDisc(K, x, y - 1, 2, c); K.P(x, y - 1, "#DDBF3A"); });
        R(0, 120, 200, 24, "#F6EBD3"); R(0, 120, 200, 1, "#DCC79C"); R(0, 144, 200, 1, "#DCC79C"); for (let i = 0; i < 14; i++) R((i * 31 + 7) % 200, 124 + (i * 11) % 18, 5, 1, "#E6D5AF");
        /* the office door */
        rbox(118, 10, 90, 111, "#FFFDF4"); for (let y = 48; y < 118; y += 9) R(120 + (y % 2) * 60, y, 10, 1, "#EDE4CC"); rbox(114, 4, 94, 8, "#7FD8AE"); R(115, 5, 90, 1, "#DDF7EA"); const dop = t > GO && t < BK ? Math.min(mov(t, GO, GO + 0.4), 1 - mov(t, GI, BK)) : 0; rbox(DX - 25, 34, 51, 87, "#FFFFFF"); if (dop > 0.02) { R(DX - 22, 37, 45, 84, "#FFFBE6"); R(DX - 22, 106, 45, 15, "#F6EBD3"); R(DX - 22, 106, 45, 1, "#D8C7A4"); botS(clip(K, DX - 22, 0, DX + 23, 121), DX + 6, 118, 0.8, MA, { happy: 1, aL: [DX - 9, 98] }); } { const w = Math.round(lerp(45, 7, dop)); rbox(DX + 23 - w - 1, 36, w + 1, 85, "#8FAAF8"); if (w > 18) { R(DX + 24 - w, 37, w - 1, 1, "#DCE4FF"); rbox(DX + 27 - w, 42, w - 8, 24, "#CFEBFF"); rbox(DX + 27 - w, 72, w - 8, 40, "#A9BDFA"); K.rbox(DX + 24 - w + 3, 82, 4, 5, YLW); } }
        rbox(DX - 32, 121, 66, 7, "#A6E6C8"); R(DX - 31, 122, 64, 1, "#DDF7EA");
        /* the person, who first helps with the third one and then goes to the big dog */
        const X = kfE(t, [[PI, -44], [PA, 16], [WA, 16], [WB, 82], [40, 82]])[0], kn = t > WB, go = (t > PI && t < PA) || (t > WA && t < WB), th = t > TH - 0.3 && t < G3 + 0.6;
        const person = () => { if (t < PI) return; if (kn) { const f = 132, Y = f - 64 + Math.round(mov(t, WB, WB + 0.3) * 0), wh = t > YE - 0.3 && t < RO ? 1 : 0; kneelH(K, N, X, f, { d: 2, lean: 0.16 * mov(t, WB + 0.1, WB + 0.6), smile: t > RO + 0.3 ? 1 : 0, ah: wh && t < YE + 0.9 ? 1 : 0 }); const q = 0.16 * mov(t, WB + 0.1, WB + 0.6) * 18; arm2(K, N, [X + 5 + q, Y + 46], [X + 2, Y + 53], [X + 12, Y + 56]); const u = mov(t, WB + 0.3, WB + 0.8), pet = t > BK1 ? Math.sin(t * 6) * 2 : 0, h = t > RO - 0.1 && t < BK1 ? [X + 38, Y + 52] : [lerp(X + 35, X + 43, u) + pet, lerp(Y + 55, Y + 37, u)]; arm2(K, N, [X + 31 + q, Y + 46], [X + 42, Y + 50], h); return; }
          const f = 126, Y = f - 71; ell(K, X + 18, f, 19, 1, "#E3D3AC"); stand(K, N, X, f, { d: 2, up: th ? -1 : 0, step: ft(t, go, 8), smile: th || t > G3 ? 1 : 0 }); rest(K, N, X, Y, -1); if (th) { const u = Math.min(mov(t, TH - 0.3, TH), 1 - mov(t, G3 + 0.3, G3 + 0.6)), h = [lerp(X + 35, X + 45, u), lerp(Y + 57, Y + 42, u)]; if (u > 0.5) K.rbox(Math.round(h[0]) - 1, Math.round(h[1]) - 9, 4, 8, tint(N, 8, 10)); arm2(K, N, [X + 31, Y + 46], [X + 40, Y + 53], h); } else rest(K, N, X, Y, 1); };
        if (!kn) person();
        /* the terrier: beside the path, and once in the way */
        { const bl = Math.min(mov(t, BL, BL + 0.3), 1 - mov(t, TH + 0.2, TH + 0.6)), sn = [S1, S2, S3].find((a) => t > a - 0.1 && t < a + 0.75), h = sn !== undefined ? Math.sin(run1(t, sn - 0.1, sn + 0.75) * Math.PI) * 5 + Math.sin(t * 16) * 0.8 : 0; const x = lerp(72, 66, bl), f = lerp(127, F, bl); if (bl < 0.5) { ell(K, x + 2, f, 14, 1, "#A9DDBB"); terrE(K, x, f, { h, hy: h * 0.7, tl: t * 9, step: ft(t, bl > 0.05, 9), happy: t > G3 + 0.4 ? 1 : 0 }); } }
        const bl = Math.min(mov(t, BL, BL + 0.3), 1 - mov(t, TH + 0.2, TH + 0.6));
        /* the big dog, asleep on the mat; it rolls over and back */
        const ro = Math.min(mov(t, RO, RO1), 1 - mov(t, BK, BK1)), dx = Math.round(ro * 18), dyy = Math.round(ro * 8), big = () => { ell(K, DX + 6 + dx, 137 + dyy, 36, 2, "#DCC79C"); if (ro < 0.5) bernD(K, DX + 6 + dx, 137 + dyy, (1 + Math.sin(t * 2.2)) / 2, { ear: t > WB + 0.8 && t < RO }); else bernB(K, DX + 12 + dx, 138 + dyy, t); };
        if (kn) person();
        /* the parcels */
        const P = [
          [[0.2, -14], [S1 - 0.3, 46], [G1, 46], [G1 + 2.2, 113], [40, 113]],
          [[0.9, -40], [S1 - 0.3, 20], [G1 + 0.1, 20], [S2 - 0.2, 46], [G2, 46], [G2 + 2, 92], [40, 92]],
          [[1.4, -66], [S1 - 0.3, -6], [G1 + 0.1, -6], [S2 - 0.2, 20], [G2 + 0.1, 20], [S3 - 0.1, 44], [G3, 44], [G3 + 1.2, 71], [40, 71]],
          [[4, -40], [S3, -6], [G3 + 0.2, -6], [G3 + 1.2, 22], [40, 22]]];
        const front = []; P.forEach((p, i) => { let x = kf1(t, p), f = F + 4, o = { d: 2, step: ft(t, goesK(t, p.map((q) => [q[0], q[1], 0])), 8) };
          if (i === 0) { const ln = t > G1 + 2.2 && t < GO; if (ln) { o.tilt = 0.2 * mov(t, G1 + 2.2, G1 + 2.6); o.happy = 0; x += 3 * mov(t, G1 + 2.2, G1 + 2.6); o.up = 0; } if (t > GO) { const u = mov(t, GO, GI - 0.4); x = lerp(116, DX - 14, Math.min(1, u * 1.15)); f = lerp(F + 4, 119, Math.min(1, u * 1.5)); o.happy = 1; o.step = ft(t, u < 1, 10); if (u >= 1 || t > GI - 0.3) return; } }
          if (i === 1 && t > CL && t < CL1) { const a = run1(t, CL, CL + 1.2), b = run1(t, CL + 1.3, CL1 - 0.2); x = t < CL + 1.3 ? lerp(92, 134, io(a)) : lerp(134, 92, io(b)); f = t < CL + 1.3 ? lerp(F + 4, 118, Math.sin((io(a) * Math.PI) / 2)) : lerp(118, F + 4, io(b)); o = { d: 2, step: t < CL + 1.2 ? ft(t, 1, 10) : 0, tilt: t < CL + 1.3 ? -0.15 : 0.35 * Math.sin(b * Math.PI) + 0.1, wide: t > CL + 1.3 ? 1 : 0 }; }
          if (i === 2 && t > BL && t < G3) { o.wide = t < TH ? 1 : 0; o.d = t > PA - 0.4 && t < TH + 0.2 ? -2 : 2; } if (t > YE && t < RO1 + 0.6) { o.wide = 1; o.up = 0; } if (t > GI && i) o.happy = 0;
          front.push([x, f, C[i], o, i]); });
        const draw = (q) => { if (q[0] > -14) { ell(K, q[0], q[1], 11, 1, "#DCC79C"); parW(K, ...q.slice(0, 4)); } };
        const climb = front.filter((q) => q[4] === 1 && t > CL && t < CL1), first = front.filter((q) => q[4] === 0 && t > GO), other = front.filter((q) => !climb.includes(q) && !first.includes(q)); first.forEach(draw); big(); climb.forEach(draw); other.forEach(draw);
        if (bl >= 0.5) { ell(K, 68, F, 14, 1, "#DCC79C"); terrE(K, lerp(72, 68, bl), lerp(127, F + 3, bl), { sit: 1, tl: t * 4, hy: 0 }); }
        /* the tail of the speech bubble */
        if (t > YE + 0.1 && t < RO1 + 1.4) poly(K, [[121, 71], [127, 70], [118, 83]], "#FFFFFF");
      }, (g) => { const Q = (s, z = 18) => mpl(g, s, { size: z, fill: "#FFFFFF" }).g, A = Q("Auto-review"), B = Q("Ask me before each hand off", 17), Y = Q("yes", 24); return (t) => { if (t < 13.7) popQ(A, t, 1.6, 66, 84, WA); else popQ(A, t, WB, 64, 84); popQ(B, t, G1 + 1.6, 161, 24); popQ(Y, t, YE, 127, 65, RO1 + 1.4); }; });
    },
  };
  SC.afteryou = {
    dur: 23, still: 20.8,
    build(svg, api) {
      const N = "oscB", F = 141, B1 = 2.4, BW = 2.6, BG = 3.7, L2 = 12, SA = 7.4, SB = 15.6, BD = 15.8, BD1 = 16.8, ST = 19.4;
      /* one row of Bots: when each one stands at the door, and what it carries */
      const AT = [0, 6, 8.6, 11, 13.2, 15, 16.4, 17.8, 19.2, 20.6, 22, 23.4], V = 21;
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K;
        /* outside: the sun, the pavement. inside: the bright office */
        K.vgrad(0, 0, 130, 120, "#C6E9FF", "#F6FCFF", 6); sunC(K, 20, 18, 9); cloudS(K, 58, 20); ell(K, 40, 122, 60, 22, "#D5F2DF"); R(0, 118, 126, 32, "#EEF1F6"); R(0, 118, 126, 1, "#C9CFDC"); for (let x = 10; x < 126; x += 26) seg1(K, [x, 119], [x - 10, 149], "#DCE2EC");
        R(126, 0, 74, 150, "#FFFDF4"); for (let x = 134; x < 200; x += 12) R(x, 8, 1, 106, "#E4F0F8"); R(126, 114, 74, 36, "#F6EBD3"); R(126, 114, 74, 1, "#D8C7A4"); for (let y = 123; y < 150; y += 9) R(126, y, 74, 1, "#EADBBB"); winS(K, 148, 18, 46, 34); rbox(112, 4, 100, 7, "#7FD8AE"); R(113, 5, 90, 1, "#DDF7EA");
        /* the table with the cups, and our agent */
        { const x = 188, n = Math.min(9, 2 + AT.filter((a, i) => i && Math.min(t, ST) > a - 1.2).length), s = 0.82, q = AT.findIndex((a, i) => i && t > a - 1.2 && t < a - 0.5), busy = q > 0 && t < ST; botS(K, x + (busy ? Math.sin(t * 10) : 0), 116, s, MA, { na: 1, d: busy ? -1 : -3, happy: t > ST ? 1 : 0, wide: t > 8 && t < ST && !busy ? 1 : 0 }); rbox(150, 98, 56, 5, "#FFFFFF"); R(151, 101, 54, 1, "#D9E4EE"); [154, 196].forEach((a) => rbox(a, 102, 4, 18, "#EBCFA3")); for (let i = 0; i < n; i++) mugE(K, 153 + (i % 3) * 9, 98 - Math.floor(i / 3) * 9, ["#8FC3F7", "#CDB8FF", "#FFE27A"][i % 3]); if (busy) { const h = [157 + ((n - 1) % 3) * 9, 93 - Math.floor((n - 1) / 3) * 9]; armB(K, x, 116, s, -1, [Math.max(h[0] + 3, 174), 96], h, MA); } }
        /* the frame of the door */
        rbox(122, 10, 6, 109, "#FFFFFF"); 
        /* the glass door, open to the outside */
        poly(K, [[122, 34], [100, 27], [100, 130], [122, 119]], "#FFFFFF"); poly(K, [[119, 38], [103, 33], [103, 123], [119, 114]], "#CFEBFF"); seg1(K, [107, 62], [115, 46], "#FFFFFF", 2); seg1(K, [107, 70], [115, 54], "#FFFFFF", 1); K.rbox(98, 78, 4, 14, YLW);
        /* the person who holds it */
        const X = Math.round(kfE(t, [[SA, 56], [SA + 0.9, 46], [11, 46], [11.8, 26], [14.2, 26], [SB, 4], [40, 4]])[0]), f = 126, Y = f - 71, go = [[SA, SA + 0.9], [11, 11.8], [14.2, SB]].some(([a, b]) => t > a && t < b), let0 = t > 5 && t < 6.2 ? Math.sin(run1(t, 5, 6.2) * Math.PI) : 0, slack = Math.round(mov(t, SA, SB) * 5 + Math.sin(t * 2) * 0.6 * mov(t, SA, SB));
        ell(K, X + 18, f, 19, 1, "#D3DAE6"); stand(K, N, X, f, { d: 2, step: ft(t, go, 7), smile: t < 4.6 || (t > BD1 && t < 40) ? 1 : 0, wide: t > 6 && t < BD1 - 0.4 ? 1 : 0, up: t > BD && t < BD1 + 1 ? 1 : 0 }); rest(K, N, X, Y, -1);
        const h = [99 - let0 * 9, 84 + let0 * 3], q0 = [X + 31, Y + 46]; { const p = spline([q0, [lerp(q0[0], h[0], 0.3), lerp(q0[1], h[1], 0.3) + slack], [lerp(q0[0], h[0], 0.7), lerp(q0[1], h[1], 0.7) + slack], h]), sl = tint(N, 6, 21); p.forEach((q) => K.R(Math.round(q[0]) - 3, Math.round(q[1]) - 3, 7, 7, OUTL)); p.forEach((q) => K.R(Math.round(q[0]) - 2, Math.round(q[1]) - 2, 5, 5, sl)); hand(K, N, h); }
        /* the small bird */ const by = (() => { const sg = [q0, [lerp(q0[0], h[0], 0.3), lerp(q0[1], h[1], 0.3) + slack], [lerp(q0[0], h[0], 0.7), lerp(q0[1], h[1], 0.7) + slack], h], p = spline(sg); return p.reduce((a, q) => (Math.abs(q[0] - 62) < Math.abs(a[0] - 62) ? q : a), p[0])[1] - 5; })();
        if (t > BD) { const u = mov(t, BD, BD1), x = lerp(120, 62, u), y = lerp(18, by, u) - Math.sin(u * Math.PI) * 6, fl = u < 1; ell(K, Math.round(x), Math.round(y - 5), 7, 5, OUTL); ell(K, Math.round(x), Math.round(y - 5), 6, 4, "#8FC3F7"); ell(K, Math.round(x - 1), Math.round(y - 3), 3, 2, "#EAF6FF"); pxDisc(K, Math.round(x + 5), Math.round(y - 10), 4, OUTL); pxDisc(K, Math.round(x + 5), Math.round(y - 10), 3, "#8FC3F7"); R(x + 6, y - 11, 2, 2, OUTL); poly(K, [[x + 9, y - 11], [x + 13, y - 9], [x + 9, y - 8]], YLW); poly(K, [[x - 6, y - 6], [x - 13, y - 8], [x - 11, y - 3]], "#6FA3DC"); if (fl) { const w = Math.sin(t * 22) * 6; poly(K, [[x - 2, y - 7], [x + 3, y - 7], [x - 3, y - 10 - w]], "#6FA3DC"); } else { R(x - 2, y, 1, 2, OUTL); R(x + 1, y, 1, 2, OUTL); } }
        /* the row of Bots */
        AT.forEach((a, i) => { let x, bow = 0, stop = 0; if (i === 0) { x = kfE(t, [[0.1, -18], [B1, 84], [BG, 84], [BG + 3.6, 222], [40, 222]])[0]; bow = t > BW && t < BG - 0.1 ? Math.sin(run1(t, BW, BG - 0.1) * Math.PI) : 0; stop = t > B1 && t < BG; } else { const T = Math.min(t, ST); x = 84 + (T - a) * V * (i === 4 && T > a - 3 ? 1.25 : 1); stop = t > ST; if (i === 1) { const nd = t > a && t < a + 0.7; bow = nd ? Math.sin(run1(t, a, a + 0.7) * Math.PI) * 0.45 : 0; if (t > a) x = 84 + Math.max(0, t - a - 0.7) * V * 1.3; stop = nd; } }
          if (x < -22 || x > 226) return; const s = 0.74, sk = i === 4, st = sk ? 0 : ft(t + i * 0.13, !stop, 7), f = F - (sk ? 3 : 0), C = LI; ell(K, x, F, 11, 1, x > 126 ? "#DDCBA2" : "#D3DAE6");
          const body = (Q) => botS(Q, x, f, s, C, { na: 1, d: stop && i > 5 ? 1 : 2, step: st, happy: sk || bow > 0.2 || (t > ST + 0.2 && i % 2) ? 1 : 0, dy: i === 1 ? bow * 5 : 0 });
          if (i === 2) { const c = [x, f - 38]; ladder(K, [c[0] - 26, c[1] + 2], [c[0] + 26, c[1] - 3], 4); }
          if (i === 0 && bow > 0.03) spinB(K, x, f - 9, bow * 0.42, body); else body(K);
          if (i === 2) [-1, 1].forEach((k) => armB(K, x, f, s, k, [x + k * 14, f - 20], [x + k * 13, f - 33], C));
          else if (i === 3) { const p = [x + 15, f - 6]; seg1(K, [p[0], p[1] - 9], [p[0] + 1, p[1] - 32], OUTL, 4); seg1(K, [p[0], p[1] - 9], [p[0] + 1, p[1] - 32], "#D6B98A", 2); [[-12, 3, -7, -4], [12, 3, 8, -4], [-8, -8, -5, -7], [9, -8, 6, -7], [0, -11, 1, -6]].forEach(([a1, b1, c1, d1]) => { const z = [p[0] + 1, p[1] - 33], q = spline([z, [z[0] + c1, z[1] + d1], [z[0] + a1, z[1] + b1]]); q.forEach((e) => K.R(Math.round(e[0]) - 1, Math.round(e[1]) - 1, 4, 4, OUTL)); q.forEach((e) => K.R(Math.round(e[0]), Math.round(e[1]), 2, 2, "#7FD8AE")); }); poly(K, [[p[0] - 6, p[1] - 11], [p[0] + 6, p[1] - 11], [p[0] + 5, p[1]], [p[0] - 5, p[1]]], "#FFE27A"); [-1, 1].forEach((k) => armB(K, x, f, s, k, k < 0 ? [x + 1, f - 5] : [x + 9, f - 14], [p[0] + k * 5 - 1, p[1] - (k < 0 ? 3 : 7)], C)); }
          else if (sk) { [-5, 4].forEach((b) => { [-2, 2].forEach((z) => { pxDisc(K, Math.round(x + b + z), F - 1, 2, OUTL); K.P(Math.round(x + b + z), F - 1, YLW); }); }); const w = Math.sin(t * 6) * 3; armB(K, x, f, s, -1, [x - 14, f - 14], [x - 19, f - 17 + w], C); armB(K, x, f, s, 1, [x + 14, f - 14], [x + 19, f - 17 - w], C); for (let j = 0; j < 3; j++) if (!stop) R(x - 30 + j * 3, f - 24 + j * 8, 8, 1, "#B69CFF"); }
          else if (!(i === 0 && bow > 0.03)) { const w = stop ? 0 : Math.sin((t + i) * 8) * 3; [-1, 1].forEach((k) => armB(K, x, f, s, k, [x + k * 9, f - 9], [x + k * 9 + w * k, f - 6], C)); } });
      }, (g) => { const Q = (s) => mpl(g, s, { size: 18, fill: "#FFFFFF" }).g, A = Q("you connect one app"), B = Q("every Bot can use it"); return (t) => { popQ(A, t, B1 + 0.3, 82, t > 0 ? 40 : 40); popQ(B, t, L2, 83, 60); }; });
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
