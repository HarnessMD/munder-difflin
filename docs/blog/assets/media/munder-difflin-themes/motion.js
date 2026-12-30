/* Bright coded scenes for "Change the look of your office". Vanilla JS, no library.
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
  const bodyR = (K, n, a, s, C, o = {}) => { const x = Math.round(n[0]), y = Math.round(n[1]); spinB(K, x, y, a, (Q) => botS(clip(Q, x - 30, y, x + 30, y + 60), x, y + Math.round(21 * s), s, C, { na: 1, ...o })); };
  const headR = (K, n, a, s, C, o = {}) => { const x = Math.round(n[0]), y = Math.round(n[1]); spinB(K, x, y, a, (Q) => botS(clip(Q, x - 40, y - 60, x + 40, y + Math.round(2 * s)), x, y + Math.round(20 * s), s, C, { na: 1, ...o })); };
  const limR = (K, q, e, h, s, C) => { [[OUTL, 5], [C.c, 3]].forEach(([c, z]) => { seg1(K, q, e, c, z); seg1(K, e, h, c, z); }); paw1(K, h, s, C); };
  const beam = (K, n, x, y) => { K.R(x + 10, y + 24, 16, 8, tint(n, 8, 10)); K.R(x + 11, y + 25, 14, 1, "#9E5650"); K.R(x + 12, y + 26, 12, 2, "#FFFFFF"); K.R(x + 12, y + 28, 12, 1, "#9E5650"); K.R(x + 14, y + 29, 8, 1, "#9E5650"); K.R(x + 9, y + 24, 2, 1, "#9E5650"); K.R(x + 25, y + 24, 2, 1, "#9E5650"); };
  const canW = (K, x, f, c, a = 0) => { x = Math.round(x); f = Math.round(f); const D = (Q) => { seg1(Q, [x + 7, f - 5], [x + 15, f - 13], OUTL, 4); seg1(Q, [x + 7, f - 5], [x + 15, f - 13], c, 2); Q.rbox(x + 13, f - 17, 6, 5, c); ring(Q, x - 8, f - 8, 5, 3, OUTL); ring(Q, x - 8, f - 8, 4, 1, c); Q.rbox(x - 7, f - 14, 15, 14, c); Q.R(x - 5, f - 12, 2, 9, "#FFFFFF"); seg1(Q, [x - 5, f - 15], [x, f - 20], OUTL, 3); seg1(Q, [x, f - 20], [x + 5, f - 15], OUTL, 3); }; a ? spinB(K, x, f - 18, a, D) : D(K); };
  const lensM = (K, m, g) => { seg1(K, g, m, OUTL, 4); seg1(K, g, m, "#CDB8FF", 2); const x = Math.round(m[0]), y = Math.round(m[1]); pxDisc(K, x, y, 9, OUTL); pxDisc(K, x, y, 8, "#CDB8FF"); pxDisc(K, x, y, 6, OUTL); pxDisc(K, x, y, 5, "#EAF8FF"); K.R(x - 3, y - 3, 3, 1, "#FFFFFF"); K.R(x - 4, y - 2, 1, 3, "#FFFFFF"); };
  const snailB = (K, x, f, k) => { x = Math.round(x); f = Math.round(f); const c = "#FFE9B0"; ell(K, x, f + 1, 18, 1, SHD); K.rbox(x - 15, f - 4, 31, 5, c); K.rbox(x + 10, f - 14, 8, 14, c); K.R(x + 9, f - 3, 6, 3, c); [0, 5].forEach((a) => { seg1(K, [x + 11 + a, f - 14], [x + 11 + a + k * 3, f - 21], OUTL, 1); pxDisc(K, x + 11 + a + k * 3, f - 22, 2, OUTL); pxDisc(K, x + 11 + a + k * 3, f - 22, 1, "#FFFFFF"); K.P(x + 11 + a + k * 4, f - 22, OUTL); }); K.R(x + 13 + k * 2, f - 9, 3, 1, OUTL); pxDisc(K, x - 1, f - 11, 10, OUTL); pxDisc(K, x - 1, f - 11, 9, "#CDB8FF"); pxDisc(K, x - 1, f - 11, 6, "#8F72E8"); pxDisc(K, x - 1, f - 11, 5, "#E6DEFF"); pxDisc(K, x - 1, f - 11, 2, "#8F72E8"); K.R(x - 6, f - 18, 4, 1, "#F1EBFF"); };
  wear("kelY", "kelly", { 14: "#FFDF7A", 15: "#FFF0B8", 16: "#DDBF3A" });
  wear("angB", "angela", { 12: "#8FC3F7", 13: "#CFE4FF", 14: "#6FA3DC", 15: "#8FC3F7" });
  wear("oscY", "oscar", { 11: "#FFDF7A", 12: "#DDBF3A" });
  /* a leg with a knee and a blue shoe; k is where the toe points */
  const legJ = (K, a, e, b, w, c, k, shoe = "#6C8EF5") => { [[OUTL, w + 2], [c, w]].forEach(([q, z]) => { seg1(K, a, e, q, z); seg1(K, e, b, q, z); }); const x = Math.round(b[0]), y = Math.round(b[1]); K.rbox(x - 6 + k * 2, y - 2, 13, 6, shoe); K.R(x - 4 + k * 2, y - 1, 5, 1, "#A9BDFA"); };
  /* a duck: k is the way it looks, up lifts its head, sit folds the legs away */
  const duckW = (K, x, f, k, o = {}) => { x = Math.round(x); f = Math.round(f); const { step = 0, up = 0, sit = 0, happy = 0, t = 0 } = o, by = f - (sit ? 5 : 9), W = "#FFFFFF"; if (!sit) [[-2, 1], [3, 2]].forEach(([a, i]) => { const u = step === i ? 2 : 0; K.R(x + a, f - 5, 1, 5 - u, OUTL); K.R(x + a - (k < 0 ? 3 : 0), f - 1 - u, 4, 1, YLD); });
    const tl = sit && happy ? Math.round(Math.sin(t * 9)) : 0, hx = x + k * (up ? 7 : 8), hy = by - (up ? 13 : 11); poly(K, [[x - k * 6, by - 3], [x - k * 14, by - 7 + tl], [x - k * 9, by + 2]], W); lump(K, [[x, by, 9, 5], [x + k * 6, by - 5, 3, 5], [hx, hy, 4, 4]], W); K.R(x + k * 6 - 2, by - 4, 5, 2, "#CDB8FF"); K.R(x - 5, by - 1, 8, 1, "#C9CFDC"); K.R(x - 4, by + 1, 6, 1, "#C9CFDC");
    if (up) poly(K, [[hx + k * 3, hy - 3], [hx + k * 8, hy - 7], [hx + k * 5, hy + 1]], YLW); else poly(K, [[hx + k * 4, hy - 1], [hx + k * 10, hy + 1], [hx + k * 4, hy + 3]], YLW); const ex = hx + k; if (happy) { K.R(ex - 1, hy - 1, 3, 1, OUTL); K.P(ex - 2, hy, OUTL); K.P(ex + 2, hy, OUTL); } else K.R(ex - (k < 0 ? 1 : 0), hy - 2, 2, 2, OUTL); };
  /* a tea cup on a saucer */
  const teaC = (K, x, y, c = "#8FC3F7") => { x = Math.round(x); y = Math.round(y); K.rbox(x - 5, y, 11, 3, "#FFFFFF"); K.rbox(x + 2, y - 4, 4, 4, c); K.rbox(x - 3, y - 5, 7, 6, c); K.R(x - 2, y - 4, 5, 1, "#FFFFFF"); };
  /* a small leaf from a tree */
  const leafT = (K, x, y, c, k = 1, s = 1) => { x = Math.round(x); y = Math.round(y); const D = c ? ["#FFE27A", "#B08F26"] : ["#7FD8AE", "#3F9A72"], q = (a, b) => [x + k * a * s, y + b * s]; seg1(K, q(-6, 4), q(-3, 1), D[1], 1); poly(K, [q(-4, 2), q(-3, -2), q(0, -4), q(5, -4), q(4, 0), q(1, 3)], D[0], D[1]); seg1(K, q(-4, 2), q(2, -2), D[1], 1); };
  /* a rake: a is the end of the handle, b the head on the ground, k the side its teeth point to */
  const rakeT = (K, a, b, c = "#8FAAF8", v = 1) => { seg1(K, a, b, OUTL, 4); seg1(K, a, b, "#EBCFA3", 2); const x = Math.round(b[0]), y = Math.round(b[1]); [-8, -4, 0, 4, 8].forEach((q) => { seg1(K, [x, y], [x + q, y + 8 * v], OUTL, 3); }); [-8, -4, 0, 4, 8].forEach((q) => { seg1(K, [x, y], [x + q, y + 8 * v], c, 1); }); K.rbox(x - 7, y + (v > 0 ? 2 : -5), 15, 4, c); };
  /* small sound lines round a point */
  const burst1 = (K, x, y, r, c = "#6C8EF5", D = [[-1, -0.7], [1, -0.7], [-1, 0.6], [1, 0.6]]) => D.forEach(([a, b]) => seg1(K, [x + a * r, y + b * r], [x + a * (r + 3), y + b * (r + 3)], c, 2));
  /* a small snail on its way to the right; k moves its eyes */
  const snailR = (K, x, f, k) => { x = Math.round(x); f = Math.round(f); const c = "#FFE9B0"; K.R(x - 11, f, 24, 1, "#A3DAB6"); K.R(x - 11, f - 4, 21, 4, OUTL); K.R(x - 10, f - 3, 20, 2, c); K.rbox(x + 6, f - 10, 6, 10, c); K.R(x + 4, f - 3, 5, 2, c); [[7, 5], [10, 13]].forEach(([a, b]) => { const e = [x + b + Math.round(k), f - 15]; seg1(K, [x + a, f - 10], e, OUTL, 1); K.R(e[0] - 1, e[1] - 1, 2, 2, OUTL); }); K.R(x + 9, f - 7, 1, 1, OUTL); K.R(x + 9, f - 5, 2, 1, OUTL); pxDisc(K, x - 2, f - 7, 7, OUTL); pxDisc(K, x - 2, f - 7, 6, "#CDB8FF"); pxDisc(K, x - 2, f - 7, 4, "#8F72E8"); pxDisc(K, x - 2, f - 7, 3, "#E6DEFF"); pxDisc(K, x - 2, f - 7, 1, "#8F72E8"); };
  /* a fist with the thumb up; h is the wrist, on its left */
  const thumbU = (K, n, h) => { const x = Math.round(h[0]), y = Math.round(h[1]), c = tint(n, 8, 10), d = "#8C5A3C"; K.rbox(x, y - 11, 5, 9, c); K.rbox(x - 1, y - 5, 12, 11, c); K.R(x + 1, y - 7, 3, 5, c); [-2, 1, 4].forEach((q, i) => i < 3 && K.R(x + 5, y + q - 1, 5, 1, d)); K.R(x + 4, y - 3, 1, 7, d); };
  wear("pamU", "pam", { 14: "#CDB8FF", 15: "#A58BEF" });
  /* a new backpack, a little too big: x is its middle, f its bottom */
  const bagN = (K, x, f, c, l, t = 0) => { x = Math.round(x); f = Math.round(f); K.rbox(x - 4, f - 27, 9, 5, c); K.rbox(x - 10, f - 25, 20, 25, c); K.R(x - 9, f - 24, 18, 1, "#FFFFFF"); K.R(x - 8, f - 21, 2, 9, l); K.rbox(x - 8, f - 11, 14, 9, l); K.R(x - 3, f - 9, 5, 1, OUTL); { const y = f - 19; seg1(K, [x - 9, y], [x - 13, y + 3], OUTL, 1); K.rbox(x - 17 + Math.round(t), y + 3, 6, 5, "#FFFFFF"); } };
  /* a flat open hand that says stop */
  const palmU = (K, n, h) => { const x = Math.round(h[0]), y = Math.round(h[1]), c = tint(n, 8, 10); K.rbox(x - 6, y - 7, 12, 11, c); [-6, -3, 0, 3].forEach((a) => K.rbox(x + a, y - 14, 4, 9, c)); K.R(x - 4, y - 7, 9, 4, c); K.rbox(x + 5, y - 6, 5, 4, c); K.R(x + 4, y - 5, 2, 2, c); };
  const bellB = (K, x, y, s = 1) => { x = Math.round(x); y = Math.round(y); const w = Math.round(6 * s), h = Math.round(7 * s), D = clip(K, 0, 0, 400, y); ell(D, x, y, w + 1, h + 1, OUTL); ell(D, x, y, w, h, "#FFDF45"); K.R(x - w - 1, y, w * 2 + 3, 1, OUTL); K.R(x - Math.round(3 * s), y - Math.round(5 * s), Math.max(1, Math.round(2 * s)), Math.max(1, Math.round(2 * s)), "#FFFFFF"); if (s > 0.7) { K.R(x - 1, y - h - 2, 3, 2, OUTL); K.rbox(x + w, y - 3, 5, 3, YLW); K.R(x - 1, y + 1, 3, 2, OUTL); } else K.R(x + w + 1, y - 1, 2, 1, OUTL); };
  /* eyebrows that go up, over a bust at (x, y) */
  const browU = (K, n, x, y, up) => { [10, 20].forEach((a, i) => { K.R(x + a, y + 14 - up, 5, 1, "#6B4A2A"); K.R(x + a + (i ? 0 : 1), y + 13 - up, 4, 1, "#6B4A2A"); }); };
  /* a small mouth that blows */
  const blowM = (K, n, x, y) => { K.R(x + 10, y + 24, 16, 8, tint(n, 8, 10)); K.rbox(x + 12, y + 25, 6, 5, "#9E5650"); };
  /* a fist with the first finger up: wait */
  const waitF = (K, n, h) => { const x = Math.round(h[0]), y = Math.round(h[1]), c = tint(n, 8, 10); K.rbox(x - 5, y - 13, 5, 11, c); K.rbox(x - 5, y - 4, 12, 9, c); K.R(x - 4, y - 5, 3, 3, c); [2, 4].forEach((a) => K.R(x + a, y - 3, 1, 4, OUTL)); K.rbox(x - 7, y, 8, 4, c); };
  /* a striped sailor shirt: the body gets even stripes, the sleeve is striped along its length */
  const STB = "#6C8EF5", STW = "#FFFFFE"; wear("oscS", "oscar", { 11: "#FFFFFE", 12: "#FFFFFD" });
  const stripeP = (K) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const c = this.fillStyle; if (c !== "#FFFFFE" && c !== "#FFFFFD") { K.R(x, y, w, h, c); return; } for (let j = 0; j < h; j++) K.R(x, y + j, w, 1, (Math.round(y + j) + 600) % 6 < 3 ? STB : c === "#FFFFFD" ? "#E3E9F7" : STW); } });
  const stArm = (K, pts, w, off = 0) => { const q = spline(pts), a = Math.floor(w / 2); q.forEach(([x, y]) => pxDisc(K, Math.round(x), Math.round(y), a + 1, OUTL)); let L = off; q.forEach(([x, y], i) => { if (i) L += Math.hypot(x - q[i - 1][0], y - q[i - 1][1]); pxDisc(K, Math.round(x), Math.round(y), a, Math.floor(L / 5) % 2 ? STW : STB); }); return L; };
  /* the three coding tools as small robots: 0 round, 1 square, 2 flat and folding. fold 0 to 1 opens the flat one, sock dresses the feet, boot gives the right foot a boot */
  const PK = { c: "#F4B3D0", l: "#FFEAF3" }, RC = [PK, YE, LI];
  const faceK = (K, x, y, s, o) => { const r = (v) => Math.max(1, Math.round(v * s)), { d = 0, up = 0, happy = 0, oh = 0 } = o, e = Math.round(4 * s); [-1, 1].forEach((k) => { const a = x + k * e + d - 1; if (happy) { K.R(a, y - 1 - up, r(2), 1, OUTL); K.P(a - 1, y - up, OUTL); K.P(a + r(2), y - up, OUTL); } else { K.R(a, y - 2 - up, r(2), r(4), OUTL); K.P(a, y - 2 - up, "#FFFFFF"); } K.R(x + k * Math.round(7 * s) + d - 1, y + r(2), r(2), 1, "#F2A9BC"); }); if (oh) K.rbox(x - 1 + d, y + r(2), 3, 4, "#9E5650"); else { K.R(x - 1 + d, y + r(3), 3, 1, OUTL); K.P(x - 2 + d, y + r(3) - 1, OUTL); K.P(x + 2 + d, y + r(3) - 1, OUTL); } };
  const robK = (K, k, x, f, s, o = {}) => { x = Math.round(x); f = Math.round(f); const { R, rbox } = K, r = (v) => Math.round(v * s), C = o.C || RC[k], { step = 0, aL, aR, eL, eR, sock = 0, sit = 0, fold = 1, na = 0, nl = 0 } = o, cy = k === 2 ? f - r(9 + 16 * fold) : k ? f - r(17) : f - r(sit ? 11 : 16), hw = [10, 10, 12][k];
    const arm = (m, e, h) => { const q = [x + m * r(hw), k === 2 ? cy + r(2) : cy + r(3)]; h = h || [x + m * r(hw + 4), cy + r(9)]; e = e || [(q[0] + h[0]) / 2, (q[1] + h[1]) / 2]; [[OUTL, 3], [C.c, 1]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); pxDisc(K, Math.round(h[0]), Math.round(h[1]), Math.max(2, r(2)), OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), Math.max(1, r(2) - 1), C.l); };
    if (!na) { if (k !== 2 || fold > 0.8) { arm(-1, eL, aL); arm(1, eR, aR); } }
    if (k !== 2 && !nl) { if (sit) [-6, 6].forEach((a) => { pxDisc(K, x + r(a), f - 2, 3, OUTL); pxDisc(K, x + r(a), f - 2, 2, C.l); }); else [-5, 5].forEach((a, i) => { const u = step === i + 1 ? r(2) : 0, q = x + r(a); if (o.bootOn && i) return; rbox(q - 1, f - r(8) - u, 4, r(8), sock ? "#FFFFFF" : C.c); if (sock) { for (let j = 0; j < 2; j++) R(q, f - r(6) - u + j * 3, 2, 1, "#8F72E8"); rbox(q - 2, f - r(3) - u, r(6), r(3) + 1, "#CDB8FF"); } else rbox(q - 2, f - 3 - u, r(6), 4, C.c); }); }
    if (k === 0) { R(x, cy - r(14), 1, 5, OUTL); pxDisc(K, x, cy - r(14), 2, OUTL); pxDisc(K, x, cy - r(14), 1, YLW); pxDisc(K, x, cy, r(10) + 1, OUTL); pxDisc(K, x, cy, r(10), C.c); pxDisc(K, x, cy, r(8), C.l); R(x - r(6), cy - r(8), r(5), 1, "#FFFFFF"); faceK(K, x, cy, s, o); }
    if (k === 1) { [-4, 4].forEach((a) => { R(x + r(a), cy - r(14), 1, r(4), OUTL); R(x + r(a) - 1, cy - r(15), 3, 2, OUTL); }); rbox(x - r(10), cy - r(10), r(10) * 2 + 1, r(20), C.c); R(x - r(10) + 1, cy - r(10) + 1, r(10) * 2 - 1, 1, C.l); rbox(x - r(8), cy - r(7), r(8) * 2 + 1, r(12), "#FFFFFF", "#FFFFFF"); faceK(K, x, cy - 1, s, o); [-3, 0, 3].forEach((a) => R(x + r(a), cy + r(7), 1, 1, OUTL)); }
    if (k === 2) { const n = 4, h = 16 * fold * s; for (let i = 0; i < n; i++) { const w = i % 2 ? r(7) : r(10), y = Math.round(f - (h * (i + 1)) / n), z = Math.max(2, Math.ceil(h / n) + 1); rbox(x - w, y, w * 2 + 1, z, i % 2 ? C.c : C.l); } rbox(x - r(13), cy - r(6), r(13) * 2 + 1, r(12), C.c); R(x - r(13) + 1, cy - r(6) + 1, r(13) * 2 - 1, 1, C.l); rbox(x - r(11), cy - r(4), r(11) * 2 + 1, r(9), "#FFFFFF", "#FFFFFF"); faceK(K, x, cy - 1, s, o); [-1, 1].forEach((m) => { seg1(K, [x + m * r(6), cy - r(6)], [x + m * r(9), cy - r(10)], OUTL, 1); R(x + m * r(9) - 1, cy - r(11), 2, 2, OUTL); }); }
    return cy; };
  /* a mint key ring with one key */
  const keyR = (K, x, y) => { x = Math.round(x); y = Math.round(y); ring(K, x, y, 5, 4, OUTL); ring(K, x, y, 4, 2, MNT); K.R(x - 1, y - 4, 2, 1, "#DDF7EA"); K.rbox(x - 1, y + 5, 4, 9, MNT); K.rbox(x + 2, y + 9, 4, 4, MNT); K.R(x, y + 6, 1, 6, "#DDF7EA"); };
  /* OUR GREENHOUSE, the same in every picture of this page: glass wall, lawn, lemon trees, wooden tables. ln is the line round things, soft when it is only painted */
  const GSOFT = "#8FC9AC";
  const leafG = (K, x, y, k, c = "#7FD8AE") => { K.R(x - 1, y - 1, 4, 3, c); K.P(x + (k > 0 ? 3 : -2), y, c); K.R(x, y - 1, 2, 1, "#BFF0D8"); };
  const glassW = (K0, x0, y0, x1, fy, off = 0, t = 0) => { x0 = Math.round(x0); x1 = Math.round(x1); if (x1 <= x0) return; const K = clip(K0, x0, y0, x1, fy), h = fy - y0, { R } = K, P = 28; K.vgrad(x0, y0, x1 - x0, h, "#C9E9FB", "#F4FCF0", 6); for (let i = -1; i < 14; i++) { const x = off + i * 62; ell(K, x, fy - 8, 38, Math.round(h * 0.26), "#D5F2DF"); ell(K, x + 32, fy - 6, 30, Math.round(h * 0.17), "#C3EBCF"); }
    for (let i = Math.floor((x0 - off) / P) - 1; off + i * P < x1 + P; i++) { const x = off + i * P; poly(K, [[x + 8, y0 + 40], [x + 14, y0 + 40], [x + 5, fy - 20], [x + 2, fy - 20], [x + 2, y0 + 62]], "rgba(255,255,255,0.45)", null); for (let j = 0; j < 10; j++) { const w = Math.round(14 - Math.sqrt(Math.max(0, 196 - (14 - j * 1.4) ** 2))); R(x, y0 + 4 + j, w, 1, "#FFFFFF"); R(x + P - w, y0 + 4 + j, w, 1, "#FFFFFF"); if (w > 0) { R(x + w, y0 + 4 + j, 1, 1, "#A9DDC4"); R(x + P - w - 1, y0 + 4 + j, 1, 1, "#A9DDC4"); } } R(x - 2, y0, 5, h, "#A9DDC4"); R(x - 1, y0, 3, h, "#FFFFFF"); }
    R(x0, y0, x1 - x0, 5, "#FFFFFF"); R(x0, y0 + 5, x1 - x0, 1, "#A9DDC4"); { const y = y0 + Math.round(h * 0.42); R(x0, y - 1, x1 - x0, 4, "#A9DDC4"); R(x0, y, x1 - x0, 2, "#FFFFFF"); }
    R(x0, fy - 12, x1 - x0, 12, "#EBCFA3"); R(x0, fy - 12, x1 - x0, 1, "#C9A56F"); R(x0, fy - 11, x1 - x0, 1, "#F8E6C6"); R(x0, fy - 6, x1 - x0, 1, "#D9BC8C");
    for (let i = Math.floor((x0 - off) / 56) - 1; off + i * 56 < x1 + 20; i++) { const x = off + i * 56 + 28; for (let j = 0; j < 7; j++) { const a = x + Math.round(Math.sin(j * 1.1 + i + t * 1.2) * 2), y = y0 + 5 + j * 4; R(a, y, 1, 4, "#5FC296"); leafG(K, a + (j % 2 ? 2 : -4), y + 2, j % 2 ? 1 : -1); } } };
  const lawnF = (K, x0, y0, x1, y1) => { x0 = Math.round(x0); x1 = Math.round(x1); if (x1 <= x0) return; K.R(x0, y0, x1 - x0, y1 - y0, "#C6EED2"); K.R(x0, y0, x1 - x0, 1, "#8FCFAA"); for (let i = 0; i < 90; i++) { const x = (i * 67 + 13) % 330, y = y0 + 4 + ((i * 37) % Math.max(1, y1 - y0 - 6)); if (x > x0 + 1 && x < x1 - 4) { K.R(x, y, 1, 2, "#9AD6B0"); K.R(x + 2, y - 1, 1, 3, "#9AD6B0"); } } };
  const lemonF = (K, x, y, s = 1, ln = OUTL) => { x = Math.round(x); y = Math.round(y); const a = Math.round(2 * s), b = Math.round(3 * s); ell(K, x, y, a + 1, b + 1, ln); ell(K, x, y, a, b, YLW); K.R(x - 1, y - b + 1, 1, Math.max(1, b - 1), "#FFFBE0"); };
  const LEM = [[-9, -2], [8, -4], [-3, -12], [3, 3], [12, 3], [-13, 5]];
  const lemonT = (K, x, f, h, o = {}) => { x = Math.round(x); f = Math.round(f); const { ln = OUTL, pot = "#CDB8FF", sw = 0, skip = -1 } = o, y = f - h; K.rbox(x - 2, y + 4, 5, h - 14, "#C9A777", ln); const E = [[-11, 3, 8, 7], [11, 3, 8, 7], [-6, -7, 9, 7], [7, -8, 9, 7], [0, 0, 11, 9]].map(([a, b, p, q]) => [x + a + sw, y + b, p, q]); E.forEach(([a, b, p, q]) => ell(K, Math.round(a), Math.round(b), p + 1, q + 1, ln)); E.forEach(([a, b, p, q]) => ell(K, Math.round(a), Math.round(b), p, q, "#7FD8AE")); E.forEach(([a, b], i) => { K.R(Math.round(a) - 5, Math.round(b) - 4, 5, 1, "#BFF0D8"); K.R(Math.round(a) + 1, Math.round(b) + 2, 4, 1, "#5FC296"); }); LEM.forEach(([a, b], i) => { if (i !== skip) lemonF(K, x + a + sw, y + b, 1, ln); }); poly(K, [[x - 9, f - 13], [x + 9, f - 13], [x + 6, f], [x - 6, f]], pot, ln); K.rbox(x - 11, f - 16, 23, 5, pot, ln); K.R(x - 10, f - 15, 21, 1, "#FFFFFF"); };
  /* a wooden table and a plain gray office desk of the same size */
  const tableW = (K, x, y, w, f, ln = OUTL) => { x = Math.round(x); y = Math.round(y); f = Math.round(f); const a = x - Math.floor(w / 2); [a + 3, a + w - 7].forEach((q) => K.rbox(q, y + 4, 4, f - y - 4, "#D9B988", ln)); K.rbox(a + 3, y + 8, w - 6, 4, "#D9B988", ln); K.rbox(a, y, w, 6, "#EBCFA3", ln); K.R(a + 1, y + 1, w - 2, 1, "#F8E6C6"); K.R(a + 4, y + 3, 7, 1, "#C9A56F"); K.R(a + w - 14, y + 3, 6, 1, "#C9A56F"); };
  const deskG = (K, x, y, w, f, ln = OUTL) => { x = Math.round(x); y = Math.round(y); f = Math.round(f); const a = x - Math.floor(w / 2); K.rbox(a + 2, y + 4, w - 4, f - y - 4, "#E9EDF4", ln); K.R(a + 4, y + 7, w - 8, 1, "#FFFFFF"); K.rbox(a, y, w, 5, "#C9D1DE", ln); K.R(a + 1, y + 1, w - 2, 1, "#EEF2F8"); };
  /* the plain office: cream wall, clock, filing cabinet */
  const clockO = (K, x, y, r, ln = OUTL) => { pxDisc(K, x, y, r, ln); pxDisc(K, x, y, r - 1, "#FFFFFF"); [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([a, b]) => K.R(x + a * (r - 3), y + b * (r - 3), 1, 1, "#8E9BB3")); seg1(K, [x, y], [x, y - r + 4], ln, 1); seg1(K, [x, y], [x + r - 5, y + 2], ln, 1); };
  const cabO = (K, x, f, n = 3, ln = OUTL) => { const h = n * 14 + 2; K.rbox(x - 12, f - h, 25, h, "#D3DBE8", ln); for (let i = 0; i < n; i++) { K.rbox(x - 10, f - h + 2 + i * 14, 21, 12, "#EEF2F8", ln === OUTL ? "#8E9BB3" : ln); K.R(x - 3, f - h + 7 + i * 14, 7, 2, ln); } };
  const plainW = (K0, x0, y0, x1, fy) => { x0 = Math.round(x0); x1 = Math.round(x1); if (x1 <= x0) return; const K = clip(K0, x0, y0, x1, fy); K.vgrad(x0, y0, x1 - x0, fy - y0, "#F7F9FD", "#FFFDF6", 4); K.R(x0, fy - 5, x1 - x0, 5, "#FFFFFF"); K.R(x0, fy - 5, x1 - x0, 1, "#D5DCE8"); };
  const grayF = (K, x0, y0, x1, y1) => { x0 = Math.round(x0); x1 = Math.round(x1); if (x1 <= x0) return; K.R(x0, y0, x1 - x0, y1 - y0, "#DDE2EB"); K.R(x0, y0, x1 - x0, 1, "#B9C3D6"); for (let y = y0 + 10; y < y1; y += 11) K.R(x0, y, x1 - x0, 1, "#CDD4E0"); };
  /* an open laptop from behind the desk */
  const lapB = (K, x, y, ln = OUTL) => { x = Math.round(x); y = Math.round(y); K.rbox(x - 8, y - 10, 17, 10, "#DCE4F2", ln); K.R(x - 7, y - 9, 15, 1, "#FFFFFF"); K.R(x - 1, y - 5, 3, 2, "#A9B4C8"); };
  const catW = (K, x, f, k = 1, o = {}) => { x = Math.round(x); f = Math.round(f); const { s = 0, wide = 0, up = 0, d = 0, paw = 0 } = o, C = CATC, T = spline([[x - k * 10, f - 12], [x - k * 17, f - 14], [x - k * 18, f - 22], [x - k * 14, f - 26]]); T.forEach((p) => K.R(Math.round(p[0]) - 2, Math.round(p[1]) - 2, 5, 5, OUTL)); T.forEach((p, i) => K.R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 3, 3, Math.floor(i / 5) % 3 === 2 ? C.s : C.b));
    [[-9, 0], [-4, 1], [4, 1], [9, 0]].forEach(([a, q], i) => { const l = s && Math.floor(s) % 2 === q ? 2 : paw && i === 3 ? paw : 0; K.rbox(x + k * a - 2, f - 7 - l, 5, 7, i % 3 ? C.s : C.b); K.R(x + k * a - 1, f - 3 - l, 3, 2, C.w); });
    lump(K, [[x, f - 11, 12, 5]], C.b); [-6, -1, 4].forEach((a) => K.R(x + a, f - 16, 2, 5, C.s)); const hx = x + k * 12, hy = f - 18 - up; [-1, 1].forEach((q) => poly(K, [[hx + q * 8, hy - 3], [hx + q * 7, hy - 12], [hx + q * 2, hy - 7]], C.b)); lump(K, [[hx, hy, 9, 7]], C.b); [-3, 0, 3].forEach((a) => K.R(hx + a, hy - 7, 1, 3, C.s)); ell(K, hx + d, hy + 4, 4, 2, C.w); K.R(hx - 1 + d, hy + 2, 2, 1, C.n); [-5, 3].forEach((a) => { if (wide) { K.R(hx + a + d - 1, hy - 3, 4, 4, "#FFFFFF"); K.R(hx + a + d, hy - 2, 2, 3, OUTL); } else { K.R(hx + a + d - 1, hy - 1, 4, 1, OUTL); K.R(hx + a + d, hy, 2, 2, OUTL); } }); };
  const ladder = (K, x, f, h) => { x = Math.round(x); [[-1], [1]].forEach(([k]) => { seg1(K, [x + k * 11, f], [x + k * 7, f - h], OUTL, 4); seg1(K, [x + k * 11, f], [x + k * 7, f - h], "#A9CFF5", 2); }); for (let y = 8; y < h - 3; y += 9) { const w = Math.round(lerp(10, 7, y / h)); K.rbox(x - w, f - y, w * 2 + 1, 3, "#DCEEFF"); } K.rbox(x - 9, f - h - 1, 19, 4, "#DCEEFF"); };
  /* cut by rows: q(y) gives the open part [from, to] of each row */
  const rowP = (K, q) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { x = Math.round(x); y = Math.round(y); for (let j = 0; j < h; j++) { const e = q(y + j); if (!e) continue; const a = Math.max(x, Math.round(e[0])), b = Math.min(x + w, Math.round(e[1])); if (b > a) K.R(a, y + j, b - a, 1, this.fillStyle); } } });
  /* a straw hat for a small agent, x is the middle, y the brim */
  const strawS = (K, x, y, ln = OUTL) => { x = Math.round(x); y = Math.round(y); ell(K, x, y, 16, 3, ln); ell(K, x, y, 15, 2, "#FFE9A8"); K.rbox(x - 8, y - 9, 17, 10, "#FFE9A8", ln); K.R(x - 7, y - 8, 13, 1, "#FFF8DD"); K.R(x - 7, y - 3, 15, 3, "#B69CFF"); [-11, -4, 3, 10].forEach((a) => K.R(x + a, y + 1, 2, 1, "#E3C878")); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1,
    build(svg) {
      return pxHero16(svg, "Change the look of your office", (K, t) => {
        const { R, rbox } = K, w = (2 * Math.PI * t) / 4, sw = Math.sin(w), n = "kelY", CX0 = 24, CX1 = 232, T = 10, B = 108, MID = 134;
        /* the room round the cloth */
        K.vgrad(0, 0, 320, 122, "#EAF5FF", "#FFFDF4", 5); R(0, 119, 320, 5, "#FFFFFF"); R(0, 124, 320, 1, "#D8C7A4"); R(0, 125, 320, 60, "#EBD9BC"); [134, 143, 152, 161, 170].forEach((y) => R(0, y, 320, 1, "#DDC8A4")); winS(K, 262, 12, 46, 36);
        /* the painted cloth: left the plain office, right our greenhouse */
        R(CX0, T + 2, CX1 - CX0, B - T, "#C3CCDA"); plainW(K, CX0, T, MID, B); { const s = "#A9B4C8"; clockO(K, 62, 32, 11, "#8E9BB3"); cabO(K, 96, B - 2, 4, s); rbox(28, 56, 26, 20, "#FFFFFF", s); [61, 66, 71].forEach((y) => R(32, y, 18, 1, "#C9CFDC")); poly(K, [[84, 47], [108, 47]], "#FFFFFF", null); rbox(88, 42, 16, 8, "#CFE6FD", s); }
        glassW(K, MID, T, CX1, B, MID + 16, t); { const L = 188, D = clip(K, MID, T, CX1, B); lemonT(D, 156, B - 1, 46, { ln: GSOFT }); lemonT(D, 208, B - 1, 50, { ln: GSOFT, skip: 1 }); tableW(D, 183, B - 20, 26, B - 1, GSOFT); rbox(184, B - 27, 9, 7, "#8FC3F7", GSOFT); R(188, B - 33, 1, 6, "#5FC296"); leafG(K, 190, B - 32, 1); leafG(K, 184, B - 30, -1); }
        /* the seam and the soft folds of the cloth */
        for (let y = T; y < B; y++) { const q = MID + Math.round(Math.sin(y * 0.2) * 1.4); R(q - 2, y, 4, 1, "#FFFFFF"); } [CX0, 46, 78, 118, 150, 176, 204, 232].forEach((x, i) => { R(x + Math.round(sw), T, i % 2 ? 2 : 3, B - T, i % 2 ? "rgba(120,140,170,0.10)" : "rgba(255,255,255,0.35)"); });
        for (let x = CX0; x < CX1; x++) { const y = B + Math.round(Math.sin(x * 0.16 + w) * 1.2); R(x, y - 2, 1, 2, "#FFFFFF"); R(x, y, 1, 1, OUTL); R(x, T, 1, 1, OUTL); }
        /* where the lemon was: bare cloth */
        const hx = 216, hy = B - 1 - 50 - 4; ell(K, hx, hy, 3, 4, GSOFT); ell(K, hx, hy, 2, 3, "#FFFFFF");
        /* two tall wooden rollers */
        const roll = (x) => { ell(K, x + 9, 132, 15, 3, "#D3BF98"); rbox(x, 5, 19, 122, "#EBCFA3"); R(x + 2, 6, 3, 120, "#F8E6C6"); R(x + 14, 6, 3, 120, "#D9B988"); [[7, 8, 118], [11, 20, 96]].forEach(([a, b, h]) => R(x + a, b, 1, h, "#D9BC8C")); rbox(x - 3, 1, 25, 6, "#D9B988"); rbox(x - 4, 124, 27, 8, "#D9B988"); R(x - 2, 125, 23, 1, "#F8E6C6"); }; roll(9); roll(227);
        /* the crank and the person */
        const X = 282, Y = 71, c = [255, 98], a = w - 2.35, hd = [c[0] + 2 + Math.cos(a) * 12, c[1] + Math.sin(a) * 13]; ell(K, X + 18, 143, 21, 2, "#D3BF98"); rbox(245, 91, 11, 15, "#A9B4C8"); R(247, 93, 6, 1, "#FFFFFF");
        [[X + 6, 0], [X + 20, 1]].forEach(([x, i]) => { rbox(x + (i ? 3 : -3), Y + 57, 11, 12, "#363846"); rbox(x + (i ? 2 : -5), Y + 66, 14, 6, "#6C8EF5"); });
        const bob = Math.round(Math.sin(a) * 1); bust(K, n, X, Y + bob, { d: -1 }); { const y = Y + bob; R(X + 10, y + 24, 16, 8, tint(n, 8, 10)); rbox(X + 11, y + 25, 14, 6, "#9E5650"); R(X + 12, y + 26, 12, 2, "#FFFFFF"); rbox(X + 14, y + 27, 7, 6, "#F2A9BC"); R(X + 17, y + 28, 1, 3, "#E08BA4"); }
        arm2(K, n, [X + 31, Y + 46 + bob], [X + 35, Y + 55], [X + 29, Y + 61]);
        [[OUTL, 5], ["#8E9BB3", 3]].forEach(([q, z]) => seg1(K, c, hd, q, z)); pxDisc(K, c[0], c[1], 4, OUTL); pxDisc(K, c[0], c[1], 3, "#C9CFDC"); rbox(hd[0] - 1, hd[1] - 3, 12, 7, "#8F72E8"); arm2(K, n, [X + 5, Y + 46 + bob], [X - 4, Y + 53], [hd[0] + 7, hd[1]]);
        /* four small agents at their desks */
        const s = 0.82, F = 141, AX = [44, 90, 136, 188], C = [SK, LI, YE, MA]; AX.forEach((x, i) => { const ty = Math.floor(t * 6 + i) % 2, pick = i === 3; ell(K, x, F + 2, 19, 2, "#D3BF98"); botS(K, x, F - 4, s, C[i], { up: pick ? 2 : -2, d: pick ? -1 : 0, happy: 0, na: 1 }); if (pick) { const h = [182, 68 + Math.round(sw)]; armB(K, x, F - 4, s, -1, [x - 17, 106], h, C[i]); R(h[0], h[1] - 16, 1, 4, OUTL); poly(K, [[h[0] + 1, h[1] - 14], [h[0] + 5, h[1] - 17], [h[0] + 7, h[1] - 14], [h[0] + 4, h[1] - 12]], "#7FD8AE"); lemonF(K, h[0], h[1] - 7, 2); paw1(K, h, s, C[i]); } });
        AX.forEach((x, i) => { const ty = Math.floor(t * 6 + i) % 2, pick = i === 3; deskG(K, x, 126, 36, F); lapB(K, x - 1, 126); paw1(K, [x + 10, 124 - ty], s, C[i]); if (!pick) paw1(K, [x - 11, 123 + ty], s, C[i]); });
        [[28, "#8FC3F7"], [74, "#CDB8FF"], [120, "#7FD8AE"]].forEach(([x, q]) => { rbox(x - 2, 120, 6, 6, q); R(x - 1, 121, 4, 1, "#FFFFFF"); });
      }, () => () => {});
    },
  };
  SC.turf = {
    dur: 18.6, still: 17.4,
    build(svg, api) {
      const N = "ryanW", FY = 92, G = 147, F = 116, AX = [51, 97, 143], AC = [SK, LI, YE], IN = 1, IN1 = 3, SV = 3.1, TL = 4.6, TL1 = 5.5, RO = 5.9, RO1 = 10.2, LK = 11, LB = 11.6, BI = 13.4;
      /* where the roll is, and how thick it still is */
      const XR = (t) => (t < RO ? lerp(-44, 72, mov(t, IN, IN1)) : lerp(72, 196, run1(t, RO, RO1))), RR = (t) => (t < TL ? 34 : t < TL1 ? lerp(34, 31, run1(t, TL, TL1)) : lerp(31, 7, run1(t, RO, RO1) ** 0.9)), XL = (t) => lerp(72, -6, mov(t, TL, TL1));
      const TI = AX.map((x, i) => { if (!i) return [TL + 0.1, TL1 - 0.1]; let a = 0, b = 0; for (let q = RO; q < RO1; q += 0.05) { if (!a && XR(q) + RR(q) * 0.7 > x - 17) a = q; if (!b && XR(q) > x + 21) b = q; } return [a, b]; });
      const lawnR = (K, x, y, r, a) => { x = Math.round(x); y = Math.round(y); r = Math.round(r); pxDisc(K, x, y, r + 1, OUTL); pxDisc(K, x, y, r, "#7FD8AE"); for (let q = r - 3; q > 3; q -= 5) { pxDisc(K, x, y, q, "#5FC296"); if (q > 4) pxDisc(K, x, y, q - 1, "#EFE0BE"); if (q > 5) pxDisc(K, x, y, q - 3, "#7FD8AE"); } pxDisc(K, x, y, 2, OUTL); for (let i = 0; i < 16; i++) { const b = a + (i * Math.PI) / 8, c = Math.cos(b), s = Math.sin(b); if (r > 9) seg1(K, [x + c * (r - 1), y + s * (r - 1)], [x + c * (r + 2) - s * 2, y + s * (r + 2) + c * 2], "#5FC296", 1); } if (r > 12) { const b = a, c = Math.cos(b), s = Math.sin(b); seg1(K, [x + c * 4, y + s * 4], [x + c * (r - 2), y + s * (r - 2)], "#5FC296", 1); } };
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K, xr = t < TL ? 0 : t > RO1 ? 204 : XR(t), xl = t < TL ? 0 : XL(t), LN = "#A9B4C8";
        /* the plain office */
        plainW(K, 0, 0, 200, FY); grayF(K, 0, FY, 200, 150); { clockO(K, 72, 24, 11, "#8E9BB3"); cabO(K, 118, FY + 4, 3, LN); rbox(108, FY - 45, 19, 7, "#CFE6FD", LN); cabO(K, 73, FY + 4, 2, LN); rbox(160, 16, 30, 22, "#FFFFFF", LN); [21, 26, 31].forEach((y) => R(164, y, y === 31 ? 12 : 21, 1, "#C9CFDC")); }
        /* our greenhouse, where the lawn already lies */
        if (xr > xl) { const D = clip(K, xl, 0, xr, 150); glassW(D, Math.max(0, xl), 0, Math.min(200, xr), FY, 14, t); lawnF(D, Math.max(0, xl), FY, Math.min(200, xr), 150); lemonT(D, 73, FY + 7, 50, { sw: Math.round(Math.sin(t * 1.3) * 0.6) }); lemonT(D, 118, FY + 7, 54, { pot: "#8FC3F7", sw: Math.round(Math.sin(t * 1.3 + 1) * 0.6) }); lemonT(D, 176, FY + 7, 50, { pot: "#FFFFFF", sw: Math.round(Math.sin(t * 1.3 + 2) * 0.6) }); if (t < RO1) { R(Math.round(xr) - 2, 0, 2, FY, "#FFFFFF"); if (t < TL1) R(Math.round(xl), 0, 2, FY, "#FFFFFF"); } }
        /* the printer, later with a nest */
        { const g = xr > 24 && xl < 6, x = 15; if (g) tableW(K, x, 88, 26, F); else deskG(K, x, 88, 26, F); rbox(x - 11, 74, 23, 14, "#EEF2F8"); R(x - 10, 75, 21, 1, "#FFFFFF"); rbox(x - 8, 82, 17, 4, "#8E9BB3"); rbox(x - 6, 84, 13, 5, "#FFFFFF"); R(x + 6, 78, 3, 2, "#5FC296"); if (g) { const up = t > BI ? pop(t, BI) : 0, h = Math.round(up * 8), bx = x - 1, by = 69 - h; if (up > 0.1) { lump(clip(K, 0, 0, 200, 70), [[bx, by + 4, 5, 5], [bx + 1, by - 1, 4, 4]], "#8FC3F7"); poly(K, [[bx + 5, by - 2], [bx + 9, by], [bx + 5, by + 1]], YLW); R(bx + 2, by - 3, 2, 2, OUTL); R(bx - 3, by + 4, 4, 1, "#DCEEFF"); } poly(K, [[x - 10, 67], [x + 10, 67], [x + 6, 74], [x - 6, 74]], "#D9B988"); [[-8, 68, 5, 71], [-3, 72, 8, 68], [-6, 70, 2, 73]].forEach(([a, b, c, d]) => seg1(K, [x + a, b], [x + c, d], "#A98F66", 1)); leafG(K, x + 8, 66, 1); } }
        /* three agents that never look up */
        AX.forEach((x, i) => { const [a, b] = TI[i], feet = mov(t, a - 0.35, a) * (1 - mov(t, b + 0.25, b + 0.6)), dk = mov(t, a - 0.05, a + 0.3) * (1 - mov(t, b, b + 0.35)), f = F - Math.round(feet * 13), dy = Math.round(dk * 15), ty = Math.floor(t * 6 + i) % 2, g = i === 0 ? xl < x - 14 && t > TL : xr > x + 12, C = AC[i], hld = dk > 0.05, top = 95 - dy, tf = F + 4 - dy; ell(K, x, F + 5, 19 - Math.round(feet * 5), 2, g ? "#9AD6B0" : "#BFC8D6");
          botS(K, x, f - 9, 0.95, C, { up: -1, happy: 0, na: 1 }); if (g) tableW(K, x, top, 43, tf); else deskG(K, x, top, 43, tf); rbox(x - 8, top - 6, 16, 6, "#DCE4F2"); R(x - 7, top - 5, 14, 1, "#FFFFFF"); R(x - 1, top - 3, 2, 1, "#A9B4C8"); 
          if (i === 0) { rbox(x + 19, top - 7, 3, 5, "#FFFFFF"); rbox(x + 13, top - 9, 7, 9, "#8FC3F7"); R(x + 14, top - 8, 5, 1, "#FFFFFF"); } if (i === 1) { rbox(x + 12, top - 4, 10, 4, "#CDB8FF"); rbox(x + 13, top - 7, 9, 4, "#FFE27A"); rbox(x + 12, top - 10, 9, 4, "#7FD8AE"); } if (i === 2) { rbox(x + 12, top - 11, 10, 11, "#FFFFFF"); pxDisc(K, x + 17, top - 7, 2, YLW); R(x + 14, top - 3, 6, 2, "#7FD8AE"); }
          const A = (k, e, h) => armB(K, x, f - 9, 0.95, k, e, h, C); if (hld) A(-1, [x - 23, top - 4], [x - 20, top + 5]); else A(-1, [x - 14, top - 5], [x - 10, top - 1 + ty]); A(1, [x + 11, top - 6], [x + 9, top - 1 - ty]); });
        /* the thick roll and the person */
        const x = XR(t), r = RR(t), walk = (t > IN && t < IN1) || (t > RO && t < RO1 + 0.5), flat = mov(t, RO1, RO1 + 0.4);
        if (t > TL - 0.02) { const a = Math.max(0, xl), b = Math.min(200, xr); }
        if (t > TL && t < TL1) { const q = xl; tube(K, [[72, G - 1], [q + 8, G - 2], [q + 2, G - 9]], 4, "#7FD8AE"); }
        const ph = t < RO ? 0 : 1, PX = t < IN ? -80 : t < RO1 ? x - r - 34 : lerp(196 - 7 - 34, 160, mov(t, RO1, RO1 + 0.6)), PY = G - 71 - (walk ? Math.round(Math.abs(Math.sin(t * 9))) : 0) + (t > LK ? Math.round(Math.sin(t * 5) * 0.8) : 0);
        const person = () => { const X = Math.round(PX), Y = PY, st = walk ? ft(t, 1, 6) : 0; ell(K, X + 18, G + 1, 20, 2, xr > X + 10 && t > TL1 ? "#9AD6B0" : "#BFC8D6"); [X + 6, X + 20].forEach((q, i) => { const l = st === i + 1 ? 3 : 0; rbox(q, Y + 58, 11, 10 - l, "#363846"); rbox(q - 1, Y + 66 - l, 13, 6, "#6C8EF5"); }); bust(K, N, X, Y, { d: t > LK - 0.3 ? -1 : 1, smile: t > SV && t < TL ? 1 : 0 }); if (t > LK) beam(K, N, X, Y);
          if (t < RO1) { const h = [x - r * 0.86, G - r - r * 0.35]; const h2 = [x - r * 0.98, G - r + 6]; if (t > TL - 0.6 && t < TL + 0.2) { arm2(K, N, [X + 5, Y + 46], [X + 14, Y + 58], [x - 2, G - r + 2]); } else arm2(K, N, [X + 5, Y + 46], [X + 15, Y + 58], [Math.min(h2[0], X + 44), Math.max(h2[1], Y + 48)]); arm2(K, N, [X + 31, Y + 46], [X + 36, Y + 50], [Math.min(h[0], X + 46), Math.max(h[1], Y + 40)]); }
          else { const u = mov(t, LK - 0.2, LK + 0.2), wp = Math.sin(t * 5) * 1.5; arm2(K, N, [X + 5, Y + 46], [X - 3, Y + 54], [lerp(X + 1, X + 8, u), lerp(Y + 60, Y + 56, u)]); arm2(K, N, [X + 31, Y + 46], [X + 42, Y + 34], [lerp(X + 35, X + 32, u) + wp * u, lerp(Y + 57, Y + 5, u)]); if (t < LK + 4) for (let i = 0; i < 2; i++) { const p = (t * 0.9 + i / 2) % 1; if (p < 0.8) puff(K, X - 3 - p * 6, Y + 32 + p * 3, 1.5 + p * 2); } } };
        if (t < RO1) { person(); if (t > IN) { ell(K, x, G + 1, r, 2, "#9AA5B8"); lawnR(K, x, G - r, r, x / Math.max(12, r)); } } else { if (flat < 1) rbox(188, G - 6 + flat * 5, 12, 7 - flat * 5, "#7FD8AE"); person(); }
        /* the tag on its string */
        if (t > IN && t < RO1 - 0.9) { const s = Math.sin(t * 3) * 1; seg1(K, [x, G - r], [x + s, G - r + 12], OUTL, 1); }
      }, (g) => { const Q = (s) => mpl(g, s, { size: 18, fill: "#FFFFFF" }).g, S0 = Q("Save"), L = ["names", "memory", "work"].map(Q); return (t) => { popQ(S0, t, SV - 0.4, XR(t) + Math.sin(t * 3), Math.min(141, G - RR(t) + 16), RO1 - 1.2); L.forEach((q, i) => popQ(q, t, LB + i * 0.5, AX[i], 53)); }; });
    },
  };
  SC.overlay = {
    dur: 21.6, still: 11.4,
    build(svg, api) {
      const N = "jimL", x0 = 52, x1 = 196, yT = 14, yB = 120, FY = 94, HG = 0.9, HG1 = 2.1, CP = 2.3, PA = 3.2, PA1 = 5.9, HA = 6.7, HA1 = 7.9, BK = 8.8, SL = 8.4, LF = 9.3, LF1 = 10, DR = 12.7, DR1 = 13.1, ND = 14.8, PR = 15.9, FA = 16.3, FA1 = 17.6, FI = 18.5, AX = [92, 140], AC = [SK, YE], AF = 114, as = 0.82, HX = AX[0], HY = AF - Math.round(41 * as) + 1, PX = 9, PY = 57;
      const room = (K, g, t, ln, hat) => { if (g) { glassW(K, x0, 10, x1, FY, 8, t); lawnF(K, x0, FY, x1, yB); lemonT(K, 67, FY + 7, 52, { ln, sw: Math.round(Math.sin(t * 1.3) * 0.5) }); lemonT(K, 116, FY + 5, 58, { ln, pot: "#8FC3F7", sw: Math.round(Math.sin(t * 1.3 + 1) * 0.5) }); lemonT(K, 172, FY + 7, 54, { ln, pot: "#FFFFFF", sw: Math.round(Math.sin(t * 1.3 + 2) * 0.5) }); }
        else { plainW(K, x0, 10, x1, FY); grayF(K, x0, FY, x1, yB); const s = "#A9B4C8"; clockO(K, 116, 32, 11, "#8E9BB3"); cabO(K, 170, FY + 4, 3, s); K.rbox(160, FY - 45, 19, 7, "#CFE6FD", s); K.rbox(62, 40, 26, 20, "#FFFFFF", s); [45, 50, 55].forEach((y) => K.R(66, y, y === 55 ? 10 : 18, 1, "#C9CFDC")); } };
      const folk = (K, g, t, ln, real) => AX.forEach((x, i) => { const ty = Math.floor(t * 6 + i) % 2, C = AC[i], fd = real && i === 0 && t > FI, find = i === 0 ? mov(t, FI, FI + 0.5) * (real ? 1 : 0) : 0, wow = fd && t < FI + 1.5; botS(K, x, AF, as, C, { up: fd ? 2 : -1, na: 1, oh: wow && t > FI + 0.4 ? 1 : 0, happy: fd && t > FI + 1.5 ? 1 : 0 }); if (g && i === 0 && (real || t > HA + 0.9)) strawS(K, HX, HY - (fd ? Math.round(find * 1 + (t > FI + 1.5 ? Math.abs(Math.sin(t * 5)) * 1.5 : 0)) : 0), ln);
        const top = 105; if (g) tableW(K, x, top, 38, yB, ln); else deskG(K, x, top, 38, yB); K.rbox(x - 8, top - 5, 16, 5, "#DCE4F2"); K.R(x - 7, top - 4, 14, 1, "#FFFFFF"); if (i) { K.rbox(x + 11, top - 7, 6, 7, "#8FC3F7"); K.R(x + 12, top - 6, 4, 1, "#FFFFFF"); } else { K.rbox(x - 18, top - 4, 9, 4, "#CDB8FF"); K.rbox(x - 17, top - 7, 8, 4, "#FFE27A"); }
        if (find > 0) armB(K, x, AF, as, 1, [x + 21, lerp(top - 6, HY + 12, find)], [lerp(x + 8, x + 16, find), lerp(top - 1, HY + 1, find)], C); else paw1(K, [x + 8, top - 1 - ty], as, C); paw1(K, [x - 8, top - 2 + ty], as, C); });
      /* the free edge of the sheet: how far the lifted corner opens each row */
      const HND = (u) => [lerp(54, 68, u), lerp(118, 50, u)], edge = (u) => { const h = HND(u), L = spline([[x0, yT], [lerp(x0, x0 + 3, u), lerp(60, 34, u)], h]), B = spline([h, [lerp(90, 92, u), lerp(yB, 57, u)], [lerp(120, 114, u), lerp(yB, 76, u)], [lerp(132, 128, u), lerp(yB, 98, u)], [136, yB]]), m = {}; [L, B].forEach((c) => c.forEach((p, i) => { const q = c[i + 1]; if (!q) return; const n = Math.max(1, Math.ceil(Math.abs(q[1] - p[1]) * 2)); for (let j = 0; j <= n; j++) { const y = Math.round(lerp(p[1], q[1], j / n)), x = lerp(p[0], q[0], j / n); m[y] = Math.max(m[y] || 0, x); } })); return { m, L, B, h }; };
      const xE = (t) => (t < PA + 0.4 ? lerp(x1 + 4, 152, run1(t, PA, PA + 0.4)) : lerp(152, x0 - 6, run1(t, PA + 0.4, PA1)));
      const jag = (y) => [0, 2, 3, 1, -1, -3, -2, 1, 4, 2, -2, 0][Math.floor(y / 3) % 12];
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K, SX = "#A9CFF5", u = mov(t, LF, LF1) * (1 - mov(t, DR, DR1)), E = u > 0.01 ? edge(u) : null, eg = (y) => (E && E.m[y] !== undefined ? E.m[y] : E && y > yT ? x0 : x0);
        /* the room round the stage */
        K.vgrad(0, 0, 200, 124, "#EDEBFF", "#FFFDF6", 5); R(0, 123, 200, 27, "#EBD9BC"); R(0, 123, 200, 1, "#C9B68F"); [132, 141].forEach((y) => R(0, y, 200, 1, "#DDC8A4"));
        rbox(x0 - 5, 4, x1 - x0 + 9, 122, "#FFFFFF"); R(x0 - 4, 121, x1 - x0 + 7, 4, "#EBCFA3"); R(x0 - 4, 121, x1 - x0 + 7, 1, "#C9A56F");
        const I = clip(K, x0, 9, x1, yB + 1), yb = t < HG ? yT : lerp(yT, yB, mov(t, HG, HG1)) + (t > HG1 && t < HG1 + 0.4 ? Math.round(Math.sin((t - HG1) * 16) * 1) : 0), fall = mov(t, FA, FA1), yf = lerp(yT, yB + 4, fall), done = t > FA1;
        if (done) { room(I, 1, t, OUTL); folk(I, 1, t, OUTL, 1); }
        else { room(I, 0, t); folk(I, 0, t);
          const xb = xE(t); if (t > PA) { const M = rowP(I, (y) => [Math.max(eg(y), xb + (t < PA1 ? jag(y) : 0)), y <= yb ? x1 : 0]); room(M, 1, 1, GSOFT); folk(M, 1, t, GSOFT); }
          if (t > HG) { const M = rowP(I, (y) => (y < yT || y > yb ? null : [eg(y), x1])); M.R(x0, yT, x1 - x0, yB - yT, t < PA ? "rgba(214,236,255,0.34)" : "rgba(255,255,255,0.16)"); [[74, 12], [96, 5], [150, 14], [174, 5]].forEach(([a, w]) => { for (let y = yT; y <= yb; y++) M.R(Math.round(a + (yB - y) * 0.28), y, w, 1, "rgba(255,255,255,0.30)"); }); if (!E) { R(x0, yT, 1, Math.round(yb) - yT, SX); R(x0, Math.round(yb), x1 - x0, 1, "#6FA8E8"); R(x0, Math.round(yb) - 1, x1 - x0, 1, "#FFFFFF"); } R(x1 - 1, yT, 1, Math.round(yb) - yT, SX); }
          if (E) { [["#6FA8E8", 2], ["#FFFFFF", 1]].forEach(([c, w], i) => [E.L, E.B].forEach((s) => s.forEach((p, k) => s[k + 1] && seg1(K, [p[0] + i, p[1] - i], [s[k + 1][0] + i, s[k + 1][1] - i], c, w)))); R(136, yB, x1 - 136, 1, "#6FA8E8"); }
          if (fall > 0) { const wv = (x) => yf + Math.sin(x * 0.12 + t * 6) * 3, M = pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let i = Math.round(x); i < Math.round(x) + w; i++) { const b = Math.min(y + h, Math.round(wv(i))); if (b > y) I.R(i, y, 1, b - y, this.fillStyle); } } }); room(M, 1, t, OUTL); folk(M, 1, t, OUTL, 1); for (let x = x0; x < x1; x++) { const y = Math.round(wv(x)); I.R(x, y - 1, 1, 1, "#6FA8E8"); I.R(x, y, 1, 3, "#FFFFFF"); I.R(x, y + 3, 1, 1, SX); } } }
        /* the wooden rail the sheet hangs from */
        rbox(x0 - 8, 8, x1 - x0 + 15, 5, "#EBCFA3"); R(x0 - 7, 9, x1 - x0 + 13, 1, "#F8E6C6"); if (t > HG && t < FA) [60, 90, 120, 150, 180].forEach((x) => { rbox(x, 11, 4, 5, "#B69CFF"); }); if (t < HG1) { const r = 1 - mov(t, HG, HG1); if (r > 0.05) { rbox(x0, 13, x1 - x0, 2 + Math.round(r * 5), "#E3F1FF"); R(x0 + 1, 14, x1 - x0 - 2, 1, "#FFFFFF"); } }
        /* the agent on the rolling ladder */
        const lx = t < PA1 ? lerp(178, 74, run1(t, PA + 0.4, PA1)) : kf1(t, [[PA1, 74], [PA1 + 0.2, 74], [HA - 0.1, 122], [HA1 + 0.1, 122], [BK, 181], [30, 181]]), F0 = 138, H0 = 52, af = F0 - H0 - 1, s = 0.82, pnt = t > PA && t < PA1, hatp = t > HA && t < HA1, after = t > FA1, C = LI; ell(K, Math.round(lx), F0 + 3, 15, 2, "#D3BF98"); ladder(K, lx, F0, H0); [-11, 11].forEach((k) => { pxDisc(K, Math.round(lx) + k, F0 + 1, 3, OUTL); pxDisc(K, Math.round(lx) + k, F0 + 1, 2, "#C9CFDC"); });
        const bx = pnt ? xE(t) : hatp ? HX + Math.sin((t - HA) * 11) * 11 : 0, by = pnt ? 66 + Math.sin((t - PA) * 15) * 42 : hatp ? HY - 4 + Math.sin((t - HA) * 5) * 4 : 0; 
        const hangs = t < HG1, hp = [lx - 11, 17], tired = t > BK && t < FA; botS(K, lx, af, s, C, { d: hangs ? 0 : after ? -1 : -1, up: hangs ? 2 : pnt ? (by < 60 ? 1 : -1) : hatp ? -2 : 0, happy: after || (t > HA1 && t < BK) ? 1 : 0, na: 1, tongue: pnt || hatp ? 1 : 0 });
        if (hangs) { armB(K, lx, af, s, -1, [lx - 14, 34], [lx - 9, 17], C); armB(K, lx, af, s, 1, [lx + 13, 34], [lx + 9, 17], C); }
        else if (pnt || hatp) { const h1 = [lx - 13, af - 14 + Math.sin(t * 15) * 3], h2 = [lx - 20, af - 18 + Math.sin(t * 15) * 6], L = hatp ? [lx - 17, af - 9] : [lerp(lx, bx, 0.5), lerp(af - 14, by, 0.4)]; [[OUTL, 4], ["#EBCFA3", 2]].forEach(([c, w]) => seg1(K, [lx - 5, af - 11], [bx + 2, by], c, w)); rbox(bx - 4, by - 7, 6, 15, "#FFFFFF"); R(Math.round(bx) - 3, Math.round(by) - 6, 2, 13, hatp ? "#FFE27A" : "#7FD8AE"); armB(K, lx, af, s, 1, [lx + 11, af - 9], [lx + 1, af - 9], C); armB(K, lx, af, s, -1, [lx - 13, af - 9], L[0] < lx - 18 ? [lx - 14, lerp(af - 11, by, 13 / Math.max(14, lx - bx))] : L, C); }
        else { const wv = after ? Math.sin(t * 8) * 2 : 0; armB(K, lx, af, s, -1, after ? [lx - 14, af - 20] : [lx - 14, af - 11], after ? [lx - 16 + wv, af - 28] : [lx - 9, af - 5], C); armB(K, lx, af, s, 1, [lx + 13, af - 11], [lx + 9, af - 5], C); }
        if (t > PA - 0.5) { const q = [lx + 11, F0 - 22]; rbox(q[0] - 3, q[1], 9, 9, "#FFFFFF"); R(Math.round(q[0]) - 2, q[1] + 1, 7, 2, "#7FD8AE"); }
        /* the button on its post */
        const dn = t > PR && t < PR + 0.5 ? 2 : 0, BX = 67; ell(K, BX, 148, 10, 2, "#D3BF98"); rbox(BX - 3, 134, 7, 13, "#FFFFFF"); rbox(BX - 9, 145, 19, 4, "#DCE4F2"); ell(K, BX, 131, 11, 4, OUTL); ell(K, BX, 131, 10, 3, "#DCE4F2"); ell(K, BX, 128 + dn, 8, 4, OUTL); ell(K, BX, 128 + dn, 7, 3, "#5FC296"); if (!dn) ell(K, BX, 127, 7, 3, "#7FD8AE"); R(BX - 4, 125 + dn, 5, 1, "#BFF0D8");
        /* the person */
        const lau = t > DR1 && t < ND - 0.2, nod = t > ND && t < PR - 0.2 ? Math.round(Math.abs(Math.sin((t - ND) * 7)) * 3) : 0, X = PX, Y = PY + (lau ? Math.round(Math.sin(t * 15) * 0.8) : 0), end = t > FA1; ell(K, X + 18, Y + 73, 20, 2, "#D3BF98"); [X + 6, X + 20].forEach((q) => { rbox(q, PY + 58, 11, 10, "#363846"); rbox(q - 1, PY + 66, 13, 6, "#6C8EF5"); }); bust(K, N, X, Y, { d: 1, dy: nod, up: u > 0.5 ? 0 : t > PA && t < HA1 ? 1 : 0, wide: u > 0.8 && t < LF1 + 1 ? 1 : 0, smile: t > HG1 && t < LF && !lau ? 1 : 0 }); if (lau || end) beam(K, N, X, Y); else if (nod || t > ND) smile(K, N, X, Y + nod);
        const S1 = [X + 31, Y + 46], rch = mov(t, LF - 0.45, LF) * (1 - mov(t, DR1 - 0.1, DR1 + 0.3)), prs = mov(t, PR - 0.5, PR - 0.05) * (1 - mov(t, PR + 0.5, PR + 1)); let h = [X + 35, Y + 57], e = [X + 38, Y + 53]; if (rch > 0) { const c = HND(u); h = [lerp(h[0], c[0], rch), lerp(h[1], c[1], rch)]; e = [lerp(e[0], X + 47, rch), lerp(e[1], lerp(Y + 60, Y + 28, u), rch)]; } if (prs > 0) { h = [lerp(h[0], BX - 2, prs), lerp(h[1], 122 + dn, prs)]; e = [lerp(e[0], X + 44, prs), lerp(e[1], Y + 50, prs)]; }
        arm2(K, N, S1, e, h); if (lau) arm2(K, N, [X + 5, Y + 46], [X - 1, Y + 55], [X + 15, Y + 53]); else rest(K, N, X, Y, -1);
      }, (g) => { const Q = (s) => mpl(g, s, { size: 18, fill: "#FFFFFF" }).g, A = Q("copy"), B = Q("Save"); return (t) => { popQ(A, t, CP, 66, 22, FA + 0.1); popQ(B, t, SL, 67, 141); }; });
    },
  };
  SC.hamsterball = {
    dur: 23.4, still: 22.4,
    build(svg, api) {
      const N = "angB", FY = 82, RN = 0.9, NN = 1.3, TH = 1.7, PR = 4, JP = 4.4, GO = 4.9, C1 = 9.4, B1 = 10.2, G2 = 10.7, C2 = 13, B2 = 13.8, SH = 14.1, SH1 = 15.4, WV = 15.7, WV1 = 17.2, G3 = 17.4, EN = 20.6, s0 = 0.72, AX = [84, 122], AC = [SK, YE], AF = 113, as = 0.8, PX = 5, PY = 75;
      /* the ball: x, floor, radius */
      const PT = [[GO, 122, 146, 20], [GO + 1.3, 176, 138, 19], [GO + 2, 178, 104, 17], [GO + 2.6, 160, 90, 16], [C1, 54, 90, 16]], P2 = [[G2, 78, 90, 16], [C2, 168, 90, 16]], P3 = [[G3, 154, 90, 16], [G3 + 0.8, 176, 96, 16.5], [G3 + 1.5, 178, 130, 18.5], [G3 + 2.1, 160, 145, 20], [EN, 118, 146, 20]];
      const lin = (t, q) => { if (t <= q[0][0]) return q[0].slice(1); for (let i = 0; i + 1 < q.length; i++) if (t < q[i + 1][0]) { const u = run1(t, q[i][0], q[i + 1][0]); return q[i].slice(1).map((v, j) => lerp(v, q[i + 1][j + 1], u)); } return q[q.length - 1].slice(1); };
      const ball = (t) => { if (t < C1) return t < GO ? PT[0].slice(1) : lin(t, PT); if (t < B1) { const u = run1(t, C1, B1); return [lerp(54, 78, u), 90 - Math.abs(Math.sin(u * Math.PI * 1.5)) * lerp(14, 4, u), 16]; } if (t < C2) return lin(t, P2); if (t < B2) { const u = run1(t, C2, B2); return [lerp(168, 154, u), 90 - Math.abs(Math.sin(u * Math.PI * 1.5)) * lerp(14, 4, u), 16]; } return t < G3 ? P3[0].slice(1) : lin(t, P3); };
      const flw = (K, x, y, i, k) => { if (k <= 0.1) return; const c = ["#CDB8FF", "#F9C6D8", "#FFFFFF", "#8FC3F7"][i % 4], r = i % 3 ? 1 : k > 0.7 ? 2 : 1, l = 5 + (i % 3) * 2; K.R(x, y, 1, l, GSOFT); leafG(K, x + (i % 2 ? 2 : -3), y + l - 2, i % 2 ? 1 : -1); [[0, -r - 1], [r + 1, 0], [0, r + 1], [-r - 1, 0]].forEach(([a, b]) => pxDisc(K, x + a, y + b, r, c === "#FFFFFF" ? "#D6E6F7" : c)); if (c === "#FFFFFF") [[0, -r - 1], [r + 1, 0], [0, r + 1], [-r - 1, 0]].forEach(([a, b]) => pxDisc(K, x + a, y + b, Math.max(1, r - 1), c)); pxDisc(K, x, y, 1, YLW); };
      /* where the painted flowers stand and when the ball goes by */
      const FL = []; for (let i = 0; i < 11; i++) { const x = 154 - i * 9.4, y = [66, 55, 70, 60][i % 4]; if (Math.abs(x - 62) > 12 && Math.abs(x - 139) > 12) FL.push([Math.round(x), y, GO + 2.6 + ((160 - x) / 106) * (C1 - GO - 2.6)]); } for (let i = 0; i < 9; i++) { const x = 72 + i * 10.6, y = [48, 41, 51][i % 3]; if ((x > 78 && x < 126 && y < 42) || Math.abs(x - 62) < 16 || Math.abs(x - 139) < 16) continue; FL.push([Math.round(x), y, G2 + ((x - 78) / 90) * (C2 - G2)]); }
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K, LN = "#8E9BB3", [bx, bf, br] = ball(t);
        /* the sunny office */
        plainW(K, 0, 0, 200, FY); R(0, FY, 200, 68, "#F0E2C6"); R(0, FY, 200, 1, "#C9B68F"); [94, 107, 121, 136].forEach((y) => R(0, y, 200, 1, "#E3D2AF")); winS(K, 84, 5, 36, 27); poly(K, [[104, 86], [138, 86], [166, 150], [118, 150]], "rgba(255,246,196,0.55)", null);
        [[62, G2 - 1.4, "#CDB8FF"], [139, GO + 3.3, "#8FC3F7"]].forEach(([x, a, pot]) => { const k = t > a ? pop(t, a) : 0; if (k > 0.1) lemonT(k > 0.99 && k < 1.01 ? K : zoomP(K, x, FY - 2, k), x, FY - 2, 38, { ln: GSOFT, pot }); });
        FL.forEach(([x, y, a], i) => flw(K, x, y, i, t > a ? pop(t, a) : 0));
        /* the big filing cabinet and the socket with the blue cable */
        const w1 = t > C1 && t < C1 + 0.5 ? Math.round(Math.sin((t - C1) * 40) * 1) : 0; { const x = 5 + w1; rbox(x, 24, 33, 64, "#D3DBE8", OUTL); R(x + 1, 25, 31, 1, "#FFFFFF"); for (let i = 0; i < 4; i++) { rbox(x + 3, 27 + i * 15, 27, 13, "#EEF2F8", LN); R(x + 12, 32 + i * 15, 9, 2, OUTL); } }
        const w2 = t > C2 && t < C2 + 0.7 ? Math.sin((t - C2) * 30) * 2 : 0; { const c = spline([[190, 66], [195, 74 + w2], [189, 84], [194, 98 + w2], [199, 104]]); [[OUTL, 4], ["#6C8EF5", 2]].forEach(([q, w]) => c.forEach((p, i) => c[i + 1] && seg1(K, p, c[i + 1], q, w))); rbox(183, 58, 13, 14, "#FFFFFF"); R(184, 59, 11, 1, "#EEF2F8"); pxDisc(K, 189, 65, 4, "#C9CFDC"); rbox(186, 62, 8, 7, "#8FC3F7"); }
        const front = bf > 116;
        const robo = () => { const s = s0 * (br / 20), run = (t > GO && t < C1) || (t > G2 && t < C2) || (t > G3 && t < EN), look1 = t < PR + 0.3, jump = t > JP && t < GO ? Math.sin(run1(t, JP, GO) * Math.PI) * 5 : 0, hit = (t > C1 && t < B1 + 0.3) || (t > C2 && t < B2), shr = mov(t, SH, SH + 0.25) * (1 - mov(t, SH1 - 0.2, SH1)), wav = t > WV && t < WV1, end = t > EN, x = Math.round(bx), f = Math.round(bf - 3 - jump), dir = t < GO + 1.9 ? 1 : t < C1 ? -1 : t < C2 ? 1 : t < G3 + 0.9 ? 1 : -1, tr = Math.round(br);
          ell(K, x, Math.round(t > C1 && t < B1 || t > C2 && t < B2 ? 90 : bf) + 1, tr - 3, 2, "#D9C6A0"); pxDisc(K, x, Math.round(bf) - tr, tr, OUTL); pxDisc(K, x, Math.round(bf) - tr, tr - 1, "#EAF5FF");
          const D = clipD(K, x, Math.round(bf) - tr, tr - 1), roll = bx / br; for (let i = 0; i < 6; i++) { const a = roll + (i * Math.PI) / 3; pxDisc(D, Math.round(x + Math.cos(a) * (tr - 4)), Math.round(bf - tr + Math.sin(a) * (tr - 4)), 1, "#A9CFF5"); } { const k = Math.cos(roll), q = Math.max(1, Math.round(Math.abs(k) * (tr - 1))); for (let a = 0; a < 40; a++) { const z = (a / 40) * Math.PI * 2; D.R(Math.round(x + Math.cos(z) * q), Math.round(bf - tr + Math.sin(z) * (tr - 1)), 1, 1, "#C4DFF8"); } }
          const o = { d: look1 ? -1 : shr > 0.4 ? 0 : wav ? -1 : dir, up: look1 ? 1 : wav ? -1 : 0, happy: jump || wav || end || (t > G3 && t < EN) ? 1 : 0, wide: hit ? 1 : 0, unsure: shr > 0.4 ? 1 : 0, step: run ? ft(t, 1, 11) : 0 }, r = (v) => v * s; o.aL = [x - r(14), f - r(9)]; o.aR = [x + r(14), f - r(9)];
          if (run) { const z = Math.sin(t * 22) * r(5); o.aL = [x - r(14), f - r(12) + z]; o.aR = [x + r(14), f - r(12) - z]; } if (jump || end) { const z = Math.sin(t * 9) * 1; o.aL = [x - r(17), f - r(24) + z]; o.aR = [x + r(17), f - r(24) - z]; } if (shr > 0.05) { o.aL = [x - r(18), f - r(lerp(9, 20, shr))]; o.aR = [x + r(18), f - r(lerp(9, 20, shr))]; o.eL = [x - r(14), f - r(10)]; o.eR = [x + r(14), f - r(10)]; } if (wav) o.aL = [x - r(18) + Math.sin(t * 12) * 1.5, f - r(26)]; if (t < 1.6 && t > 0.4) o.aL = [x - r(18) + Math.sin(t * 12) * 1.5, f - r(25)];
          botS(K, x, f, s, MA, o); { const y = f - Math.round(41 * s), h = Math.round(13 * s), k = dir > 0 && !look1 ? 1 : -1, c = clip(K, 0, y - 12, 200, y + 2); ell(c, x, y, h, Math.round(8 * s) + 1, OUTL); ell(c, x, y, h - 1, Math.round(8 * s), "#FFFFFF"); rbox(k > 0 ? x - h + 1 : x - h - 4, y - 1, h * 2 + 4, 3, "#8FC3F7"); R(x - 4, y - 4, 2, 2, "#B69CFF"); R(x + 3, y - 3, 2, 2, "#FFDE4D"); R(x, y - 5, 1, 1, "#F2A9BC"); }
          { const q = tr - 4, cy = Math.round(bf) - tr; for (let a = 0; a < 14; a++) { const z = Math.PI * (1.08 + a * 0.024); D.R(Math.round(x + Math.cos(z) * q), Math.round(cy + Math.sin(z) * q), 2, 2, "#FFFFFF"); } for (let a = 0; a < 6; a++) { const z = Math.PI * (0.1 + a * 0.02); D.R(Math.round(x + Math.cos(z) * q), Math.round(cy + Math.sin(z) * q), 2, 1, "#FFFFFF"); } } };
        if (!front) robo();
        /* boing */
        [[C1, 38, 74, 1], [C2, 184, 74, -1]].forEach(([a, x, y, k]) => { const u = run1(t, a, a + 0.55); if (u > 0 && u < 1) [[-1, -14], [-8, -10], [-11, -3], [-8, 5]].forEach(([p, q]) => seg1(K, [x + k * p * (0.6 + u * 0.5), y + q * (0.6 + u * 0.5)], [x + k * p * (1 + u), y + q * (1 + u)], "#8F72E8", 2)); });
        /* two agents at their desks */
        AX.forEach((x, i) => { const w = t > WV + 0.35 + i * 0.25 && t < WV1 + 0.7, ty = Math.floor(t * 6 + i) % 2, C = AC[i]; ell(K, x, 127, 19, 2, "#D9C6A0"); botS(K, x, AF, as, C, { d: w ? 1 : 0, up: w ? 2 : -1, happy: w ? 1 : 0, na: 1 }); if (w) armB(K, x, AF, as, 1, [x + 17, AF - 13], [x + 17 + Math.sin(t * 11 + i) * 2, AF - 25], C); deskG(K, x, 104, 38, 126); rbox(x - 8, 99, 16, 5, "#DCE4F2"); R(x - 7, 100, 14, 1, "#FFFFFF"); if (!w) paw1(K, [x + 8, 103 - ty], as, C); paw1(K, [x - 8, 102 + ty], as, C); });
        if (front) { const c = kfE(t, [[G3 + 1.3, 216, 146], [EN + 0.5, 164, 146]]); if (t > G3 + 1.3) { const go = t < EN + 0.5; robo(); ell(K, Math.round(c[0]), 147, 15, 2, "#D9C6A0"); catW(K, c[0], 146 - (go ? Math.abs(Math.sin(t * 9)) * 1.5 : 0), -1, { s: go ? t * 9 : 0, paw: !go && t < EN + 2 ? 3 + Math.round(Math.sin(t * 8) * 2) : 0 }); } else robo(); }
        /* the stand with two buttons */
        const BX = 57, BN = 77, dn = t > PR && t < PR + 0.4 ? 2 : 0; ell(K, 68, 147, 27, 2, "#D9C6A0"); rbox(51, 134, 6, 13, "#DCE4F2"); rbox(80, 134, 6, 13, "#DCE4F2"); rbox(43, 118, 51, 18, "#FFFFFF"); R(44, 119, 49, 1, "#EEF2F8"); [[BX - 5, dn, "#7FD8AE", "#5FC296", "#BFF0D8"], [BN + 2, 0, "#CDB8FF", "#A58BEF", "#E9DFFF"]].forEach(([x, d, c, e, l]) => { rbox(x - 9, 115, 19, 4, "#DCE4F2"); rbox(x - 7, 110 + d, 15, 6 - d, e); rbox(x - 7, 109 + d, 15, 4, c); R(x - 5, 110 + d, 6, 1, l); });
        /* the person */
        const thk = mov(t, TH, TH + 0.4) * (1 - mov(t, PR - 0.75, PR - 0.45)), prs = mov(t, PR - 0.45, PR) * (1 - mov(t, PR + 0.45, PR + 0.9)), gl = t > PR + 0.4, wt = t > WV && t < WV1 + 0.6, X = PX, Y = PY; ell(K, X + 18, 147, 20, 2, "#D9C6A0"); [X + 6, X + 20].forEach((q) => { rbox(q, Y + 58, 11, 10, "#363846"); rbox(q - 1, Y + 66, 13, 6, "#6C8EF5"); }); const tl = t > TH && t < PR - 0.6; bust(K, N, X, Y, { d: tl ? (Math.floor((t - TH) / 0.55) % 2 ? 1 : 0) : 1, up: tl ? 1 : t > GO + 2 && t < G3 + 0.8 ? 1 : 0, smile: t < TH || (gl && t < EN) ? 1 : 0, wide: (t > C1 && t < C1 + 0.7) || (t > C2 && t < C2 + 0.7) ? 1 : 0 }); if (t > EN || (t > SH1 && t < WV1)) beam(K, N, X, Y);
        { let h = [X + 35, Y + 57], e = [X + 38, Y + 53]; if (thk > 0) { h = [lerp(h[0], X + 22, thk), lerp(h[1], Y + 36, thk)]; e = [lerp(e[0], X + 36, thk), lerp(e[1], Y + 54, thk)]; } if (prs > 0) { h = [lerp(h[0], BX - 7, prs), lerp(h[1], 106 + dn, prs)]; e = [lerp(e[0], X + 41, prs), lerp(e[1], Y + 50, prs)]; } arm2(K, N, [X + 31, Y + 46], e, h); rest(K, N, X, Y, -1); }
      }, (g) => { const Q = (s) => mpl(g, s, { size: 18, fill: "#FFFFFF" }).g, A = Q("Run"), B = Q("Not now"), C = Q("no files"), D = Q("no internet"); return (t) => { popQ(A, t, RN, 52, 127); popQ(B, t, NN, 78, 127); popQ(C, t, C1 + 0.15, 22, 16); popQ(D, t, C2 + 0.15, 177, 48); }; });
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
