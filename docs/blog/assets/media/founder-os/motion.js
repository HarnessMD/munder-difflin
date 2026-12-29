/* Bright coded scenes for "The Founder OS". Vanilla JS, no library.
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


  /* this page: the person is always YOU, the agent outside is always OUT, the four inside are always TEAM in this order */
  const OUT = "jim", TEAM = ["stanley", "phyllis", "dwight", "oscar"], SHC = ["#FFCA54", "#8FA9F8", "#B69CFF", "#7FD8AE"];
  const fig = (K, n, x, y, d = 0) => { giant(K, n, x, y); if (d) look(K, x, y, d, 2); };
  /* a small cast member, h rows of it, eyes turned; the two with a flat mouth get a small smile */
  const sml = (K, n, x, y, h = 32, d = 0) => { K.agent(n, x, y, h); ({ dwight: [7, 11], kevin: [6, 11], ryan: [6, 11] }[n] || []).forEach((c) => K.P(x + c, y + 13, tint(n, 9, 14))); if (d) look(K, x, y, d); };
  /* the same, half faded into the wall colour w */
  const ghost = (K, n, x, y, h, w, k = 0.5) => sml({ ...K, agent: (a, X, Y, H) => { const c = CAST[a]; for (let j = 0; j < H; j++) for (let i = 0; i < 18; i++) if (c.r[j][i] !== ".") K.P(X + i, Y + j, mix(tint(a, i, j), w, k)); }, P: (X, Y, c) => K.P(X, Y, mix(c, w, k)) }, n, x, y, h);
  /* lines of a chart: every run of dark edge first, then the colour, so corners stay clean */
  const wires = (K, L, col) => { const on = []; L.forEach(([pts, k]) => { if (k <= 0) return; let T = 0; const s = pts.slice(1).map((p, i) => { const d = Math.abs(p[0] - pts[i][0]) + Math.abs(p[1] - pts[i][1]); T += d; return d; }); let left = T * cl(k); s.forEach((d, i) => { if (left <= 0) return; const u = Math.min(1, left / (d || 1)); left -= d; const a = pts[i], b = [lerp(a[0], pts[i + 1][0], u), lerp(a[1], pts[i + 1][1], u)]; on.push([Math.round(Math.min(a[0], b[0])), Math.round(Math.min(a[1], b[1])), Math.round(Math.abs(b[0] - a[0])) + 2, Math.round(Math.abs(b[1] - a[1])) + 2]); }); }); on.forEach(([x, y, w, h]) => K.R(x - 1, y - 1, w + 2, h + 2, OUTL)); on.forEach(([x, y, w, h]) => K.R(x, y, w, h, col)); };
  /* a point on a line of points, k from 0 to 1 at an even speed */
  const along = (pts, k) => { const s = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), T = s.reduce((a, b) => a + b, 0); let l = T * cl(k); for (let i = 0; i < s.length; i++) { if (l <= s[i] || i === s.length - 1) { const u = s[i] ? Math.min(1, l / s[i]) : 0; return [lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u)]; } l -= s[i]; } };
  const slp = (K, x, y, foot) => { const { R } = K; R(x - 1, y + 9, 3, foot - y - 9, OUTL); R(x, y + 9, 1, foot - y - 10, "#C29468"); K.rbox(x - 5, foot - 3, 11, 3, "#83603F"); poly(K, [[x - 4, y], [x + 4, y], [x + 7, y + 9], [x - 7, y + 9]], "#FFE08C"); };
  const phone = (K, x, y, w = 7, h = 12) => { K.rbox(x, y, w, h, "#3A3843"); K.R(x + 1, y + 2, w - 2, h - 4, "#A9DDF7"); };
  const mug = (K, x, y, t) => { const { R, rbox } = K; rbox(x, y, 6, 6, "#FFFFFF"); R(x + 1, y + 1, 4, 1, "#83603F"); R(x + 6, y + 1, 1, 3, OUTL); if (t !== undefined) R(x + 2 + (Math.floor(t * 3) % 2), y - 3, 1, 2, "#B8BEC6"); };

  const word2 = (p, s, size) => { const q = el("g", {}, p); word(q, 0, 0, s, size); return q; };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 2.5,
    build(svg) {
      const HX = 178, BY = 53, L = 54, R0 = 256, TOP = 108;
      return pxHero16(svg, "The Founder OS", (K, t) => {
        const { R, P, box, rbox, vgrad } = K; pxRoomAt(K, AW, AH, 128); R(0, 0, AW, 123, "#EFF9F3"); for (let x = 7; x < AW; x += 14) R(x, 0, 1, 123, "#E1F1E8");
        /* a big window, morning */
        box(100, 5, 114, 92, "#C29468"); R(101, 6, 112, 1, "#E0BD92"); vgrad(103, 8, 108, 85, "#C6E4F8", "#FFF8DF", 10); [[18, "#FFF3C4"], [13, "#FFE08C"]].forEach(([r, c]) => pxDisc(K, 194, 74, r > 15 ? 15 : 11, c)); [[112, 98, 18], [150, 101, 20], [190, 99, 19]].forEach(([x, y, r]) => { for (let d = -r; d <= r; d++) { const yy = y + d; if (yy > 92) break; const w = Math.floor(Math.sqrt((r + 0.5) ** 2 - d * d)), a = Math.max(103, x - w), b = Math.min(211, x + w + 1); R(a, yy, b - a, 1, "#C4E8D0"); } }); R(170, 24, 24, 4, "#FFFFFF"); R(175, 21, 12, 3, "#FFFFFF");
        [138, 174].forEach((x) => box(x, 7, 4, 87, "#C29468")); box(96, 95, 122, 5, "#DDB98D"); R(97, 96, 120, 1, "#EED3AC");
        [[104, 136], [146, 172], [180, 210]].forEach(([a, b]) => poly(K, [[a, 129], [b, 129], [b + 46, 180], [a + 46, 180]], "rgba(255,247,214,0.5)", null)); [[14, 80], [204, 112]].forEach(([x, w]) => { R(x, 141, w, 3, "rgba(38,34,46,0.13)"); R(x + 6, 140, w - 12, 5, "rgba(38,34,46,0.13)"); });
        /* the mobile: strings first, then the bar */
        [[L, 10], [L, 98], [R0, 196], [R0, 315]].forEach(([a, b]) => seg1(K, [a, BY], [b, TOP], OUTL));
        box(L - 4, BY - 2, R0 - L + 9, 5, "#C29468"); R(L - 3, BY - 1, R0 - L + 7, 1, "#E0BD92"); [L, R0].forEach((x) => { pxDisc(K, x, BY, 5, OUTL); pxDisc(K, x, BY, 4, "#FFCA54"); P(x - 1, BY - 2, "#FFF3CF"); }); R(HX, 34, 1, BY - 34, OUTL); R(HX + 1, 34, 1, BY - 34, "#FFFFFF"); R(HX + 2, 34, 1, BY - 34, OUTL); pxDisc(K, HX + 1, BY, 4, OUTL); pxDisc(K, HX + 1, BY, 3, "#7FD8AE");
        /* left: a strip of street, one agent with a phone */
        poly(K, [[8, TOP + 9], [100, TOP + 9], [90, TOP + 17], [18, TOP + 17]], "#C9A57A"); box(6, TOP, 97, 10, "#E6D3B3"); R(7, TOP + 1, 95, 1, "#F6EAD4"); for (let x = 22; x < 100; x += 18) R(x, TOP + 2, 1, 7, "#CDB896"); pxTree(K, 78, TOP); R(24, TOP, 20, 1, "#CDB896"); sml(K, OUT, 25, TOP - 32, 32, 1); { const b = Math.floor(t * 2) % 2; phone(K, 46, TOP - 25 - b, 8, 13); arm(K, OUT, [40, TOP - 10], [48, TOP - 14 - b]); }
        /* right: a slice of office floor, four desks, a lamp, four agents at work */
        poly(K, [[198, TOP + 9], [314, TOP + 9], [304, TOP + 17], [208, TOP + 17]], "#A37853"); box(196, TOP, 120, 10, "#D9B486"); R(197, TOP + 1, 118, 1, "#EED3AC"); for (let x = 210; x < 312; x += 22) R(x, TOP + 2, 1, 7, "#C9A57A"); slp(K, 307, TOP - 42, TOP);
        TEAM.forEach((n, i) => { const c = 211 + i * 25, b = Math.floor(t * 4 + i * 0.7) % 3 === 0 ? 1 : 0; sml(K, n, c - 9, TOP - 40 + b, 27 - b); box(c - 12, TOP - 15, 24, 4, "#DDB98D"); R(c - 11, TOP - 14, 22, 1, "#EED3AC"); box(c - 10, TOP - 12, 20, 13, "#A37853"); R(c - 9, TOP - 11, 18, 1, "#C29468"); if (i % 2) { rbox(c - 6, TOP - 21, 12, 7, "#8E949E"); R(c - 5, TOP - 20, 10, 1, "#C9CFD6"); P(c, TOP - 18, "#FFCA54"); } else { box(c - 6, TOP - 18, 12, 4, "#FFFFFF"); R(c - 4, TOP - 17, 2 + (Math.floor(t * 6 + i) % 7), 1, SHC[i]); } });
        /* the ladder and the person who holds it all */
        [[132, 120], [154, 166]].forEach(([a, b]) => { const e = a < 140 ? 1 : -1; seg1(K, [a + 5 * e, 106], [b + 12 * e, 143], "#83603F", 2); }); [115, 127, 139].forEach((y, i) => box(126 - i * 3, y, 34 + i * 6, 4, "#EED3AC")); [[127, 117], [158, 168]].forEach(([a, b]) => { seg1(K, [a, 106], [b, 150], OUTL, 5); seg1(K, [a, 106], [b, 150], "#DDB98D", 3); });
        fig(K, YOU, 125, 40, 0); box(121, 103, 44, 5, "#EED3AC"); R(122, 104, 42, 1, "#FBE9CC"); garm(K, YOU, [128, 84], [123, 97]); garm2(K, YOU, [157, 84], [166, 68], [175, 36]);
      });
    },
  };

  SC.chart = {
    dur: 11.8, still: 11.2,
    build(svg, api) {
      const C = [83, 116, 149, 182], LG = (i) => 2.7 + i * 0.4, S0 = 4.5, S1 = 5.2, S2 = 6.4, TK = 7.4, UP = 8, ST = 9.6, PIN = 7.1, DY = 120;
      const doc = (t) => { if (t < S0) return null; if (t >= UP) return along([[133, 116], [133, 87], [101, 87], [101, 62], [101, 54]], io(cl((t - UP) / 1.3))); const a = io(cl((t - S1) / 0.55)), b = io(cl((t - S2) / 0.55)), c = io(cl((t - UP + 0.35) / 0.35)); return [lerp(lerp(lerp(C[0], C[1], a), C[2], b), 133, c), 116 - (Math.sin(a * Math.PI) + Math.sin(b * Math.PI)) * 2]; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox, vgrad } = K;
        /* upstairs: the person */
        R(0, 0, SW, 62, "#EFF9F3"); for (let x = 7; x < SW; x += 14) R(x, 0, 1, 62, "#E1F1E8"); R(0, 59, SW, 3, "#E2CBA3"); fig(K, YOU, 82, 13, 0); R(0, 62, SW, 10, "#D9B486"); R(0, 62, SW, 1, "#B9976F"); R(0, 67, SW, 1, "#C9A57A");
        box(14, 8, 42, 36, "#C29468"); vgrad(16, 10, 38, 32, "#C6E4F8", "#FFF8DF", 7); R(34, 9, 2, 34, "#C29468"); box(11, 43, 48, 4, "#DDB98D"); pxPlant(K, 182, 66);
        /* downstairs, left: the street */
        vgrad(0, 72, 61, 62, "#C6E4F8", "#FFF9E6", 7); [[2, 104, 13, 30], [44, 98, 16, 36]].forEach(([x, y, w, h]) => { R(x, y, w, h, "#DDE5F4"); for (let b = y + 4; b < 128; b += 7) for (let a = x + 2; a < x + w - 3; a += 5) R(a, b, 3, 3, "#F6F8FC"); }); R(0, 134, 61, 16, "#E6D3B3"); R(0, 134, 61, 1, "#B8A27E"); R(0, 135, 61, 1, "#F6EAD4"); for (let x = 12; x < 61; x += 16) R(x, 136, 1, 14, "#CDB896");
        /* downstairs, right: the office behind its wall */
        R(66, 80, 134, 54, "#FFF6DC"); for (let x = 74; x < SW; x += 12) R(x, 80, 1, 50, "#FBEBC0"); R(66, 130, 134, 4, "#E2CBA3"); R(66, 134, 134, 16, "#D9B486"); R(66, 134, 134, 1, "#B9976F"); R(66, 142, 134, 1, "#C9A57A");
        R(60, 71, 140, 10, OUTL); R(61, 72, 139, 8, "#E3B98A"); R(60, 72, 7, 78, OUTL); R(61, 72, 5, 78, "#E3B98A"); R(61, 76, 139, 1, "#F2DDBB"); for (let x = 70; x < SW; x += 12) { R(x, 72, 1, 4, "#F2DDBB"); R(x + 6, 77, 1, 3, "#F2DDBB"); } for (let y = 82; y < 150; y += 5) R(61, y, 5, 1, "#F2DDBB"); R(0, 71, 60, 1, OUTL);
        /* the desks: pale until their light goes on */
        C.forEach((c, i) => { const k = oc(cl((t - LG(i)) / 0.45)), on = k > 0; if (on) { pxDisc(K, c, 107, Math.round(16 * k), "#FFEFB0"); const b = t > LG(i) + 0.5 ? (Math.floor(t * 3 + i * 0.8) % 4 === 0 ? 1 : 0) : 0, y = Math.round(lerp(120, 95, k)) + b; sml(K, TEAM[i], c - 9, y, Math.max(0, Math.min(27, DY + 1 - y))); } R(c - 14, 136, 29, 1, "rgba(38,34,46,0.2)"); box(c - 14, DY, 29, 4, on ? "#DDB98D" : "#F1E4D0", on ? OUTL : "#A9A4B4"); box(c - 12, DY + 3, 25, 12, on ? "#A37853" : "#E6D8C4", on ? OUTL : "#A9A4B4"); if (on) { R(c - 13, DY + 1, 27, 1, "#EED3AC"); R(c - 11, DY + 4, 23, 1, "#C29468"); } });
        /* the agent on the street */
        const a = oc(cl((t - 1.7) / 0.6)); if (t > 1.7) { const x = Math.round(lerp(-22, 13, a)), b = a < 1 ? Math.floor(t * 8) % 2 : 0; R(x, 143, 18, 2, "rgba(38,34,46,0.2)"); sml(K, OUT, x, 95 + 16 - b - 0, 32, 0); phone(K, x + 21, 117 - b, 8, 13); arm(K, OUT, [x + 15, 133 - b], [x + 23, 129 - b]); }
        /* the lines */
        wires(K, [[[[100, 66], [100, 76], [21, 76], [21, 106]], cl((t - 0.9) / 0.8)], [[[100, 66], [100, 87]], cl((t - 1.9) / 0.3)], ...C.map((c) => [[[100, 87], [c, 87], [c, 91]], cl((t - 2.2) / 0.4)])], "#6C8EF5");
        /* the person at the desk */
        R(68, 66, 66, 2, "rgba(38,34,46,0.22)"); box(66, 52, 68, 5, "#DDB98D"); R(67, 53, 66, 1, "#EED3AC"); box(69, 56, 62, 11, "#A37853"); R(70, 57, 60, 1, "#C29468"); mug(K, 72, 46, t);
        /* the scorekeeper's chart, bars and no numbers */
        const pk = io(cl((t - PIN) / 0.5)); if (pk > 0) { const y = Math.round(lerp(112, 98, pk)); box(159, y, 13, 13, "#FFFFFF"); [3, 5, 8].forEach((h, i) => R(161 + i * 3, y + 11 - h, 2, h, SHC[i + 1])); if (pk >= 1) P(165, y + 1, "#FFCA54"); if (t < PIN + 0.9) arm(K, "oscar", [175, 117], [172, y + 11]); }
        /* the sheet: made, checked, brought up */
        const d = doc(t); if (d) { const x = Math.round(d[0]), y = Math.round(d[1]), g = io(cl((t - UP - 1.1) / 0.3)), w = Math.round(lerp(13, 21, g)), h = Math.round(lerp(10, 15, g)); box(x - Math.floor(w / 2), y - Math.floor(h / 2), w, h, "#FFFFFF"); const n = t < S1 ? 1 + (t > S0 + 0.35 ? 1 : 0) : 3; for (let j = 0; j < n; j++) R(x - Math.floor(w / 2) + 2, y - Math.floor(h / 2) + 2 + j * (g > 0.5 ? 4 : 2), [w - 5, w - 8, w - 6][j], 1, j ? "#B8BEC6" : "#6C8EF5"); if (t > TK) { const X = x + Math.floor(w / 2) - 2, Y = y + Math.floor(h / 2) - 2; if (g < 0.5) { pxDisc(K, X, Y, 2, OUTL); pxDisc(K, X, Y, 1, "#7FD8AE"); } } if (t > ST) okS(K, x + 6, y + 3, pop(t, ST));
          if (t > S2 + 0.5 && t < TK + 0.35) { const m = Math.round(Math.sin(t * 5) * 3), cx = C[2] - 1 + m; band(K, cx, 117, 5, 4, OUTL); pxDisc(K, cx, 117, 4, "rgba(223,242,255,0.7)"); seg1(K, [cx + 4, 119], [cx + 8, 121], OUTL, 2); arm(K, "dwight", [C[2] + 8, 116], [cx + 9, 121]); } }
        /* the stamp */
        const s = t > ST - 0.45 && t < ST + 0.6 ? Math.sin(cl((t - ST + 0.45) / 1.05) * Math.PI) : 0; if (s > 0) { const y = Math.round(lerp(38, 51, cl(s * 1.4))); box(114, y - 2, 11, 5, "#7FD8AE"); box(117, y - 7, 5, 6, "#A37853"); garm(K, YOU, [114, 50], [120, y - 8]); }
      }, (g) => {
        const put2 = (e, a, x, y) => (t) => popPut(e, t, a, x, y), F = [], pt = (s, a, x, y, o) => F.push(put2(mpl(g, s, o).g, a, x, y));
        const Y = mpl(g, "you", { size: 22, fill: "#FFE08C" }).g; F.push((t) => { const k = oc(cl((t - 0.15) / 0.45)); see(Y, 1); put(Y, 400, lerp(-30, 26, k)); });
        pt("outside", 1.6, 178, 334, { size: 19, fill: "#FFFFFF" }); pt("office of agents", 2.35, 610, 302, { size: 20, fill: "#FFFFFF" }); F.push(put2(cardN(g, ["personal agent"], 18, 160, 34, "#BFF0D8"), 2.2, 122, 574));
        ["researcher", "maker", "checker", "scorekeeper"].forEach((s, i) => F.push(put2(cardN(g, [s], 17.5, 126, 34, "#BFF0D8"), LG(i) + 0.15, C[i] * 4 + 2, 574))); pt("you approve", ST + 0.35, 594, 122, { size: 22, fill: "#BFF0D8" });
        return (t) => F.forEach((f) => f(t));
      });
    },
  };

  SC.week = {
    dur: 11.6, still: 11,
    build(svg, api) {
      const X = [1, 41, 81, 121, 161], D0 = (i) => 0.5 + i * 1.75, HR = [1, 3, 3, 1, 1], WALL = ["#FFF6DC", "#EFF9F3", "#EEF3FF", "#F6F1FF", "#FFF6DC"], FY = 53, GC = [17, 57, 97, 137], PO = [0, 1, 2, 3, 3];
      const pie = (K, cx, cy, k) => { const r = 7; pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, "#FFFFFF"); for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= (r - 0.4) * (r - 0.4)) { let a = Math.atan2(x, -y) / (Math.PI / 4); if (a < 0) a += 8; if (a < k) K.P(cx + x, cy + y, "#6C8EF5"); } for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; for (let s = 1; s < r; s++) K.P(Math.round(cx + Math.sin(a) * s), Math.round(cy - Math.cos(a) * s), i <= k + 0.01 && k > 0 ? "#FFFFFF" : "#D6DDEF"); } K.P(cx, cy, OUTL); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox, vgrad } = K; let cur = -1; X.forEach((_, i) => { if (t >= D0(i)) cur = i; });
        R(0, 0, SW, SH, "#DCEBFA"); R(0, 0, SW, 1, OUTL);
        /* five rooms */
        X.forEach((x, i) => {
          const u = t - D0(i), on = u > 0, w = WALL[i]; box(x - 1, 1, 41, 59, "#C29468"); box(x + 1, 3, 36, 55, on ? w : "#E4E7F1"); if (on) for (let a = x + 6; a < x + 36; a += 8) R(a, 4, 1, 46, mix(w, "#C9A57A", 0.16)); R(x + 2, FY, 34, 4, on ? "#D9B486" : "#D3D3DE"); R(x + 2, FY, 34, 1, on ? "#B9976F" : "#C3C3D0");
          if (!on) return; pie(K, x + 11, 12, HR[i] * io(cl((u - 0.4) / 0.9)));
          const here = cur === i, px = x + (i === 1 ? 1 : i === 2 ? 2 : 2), py = FY - 32 + 2, wk = here ? cl(u / 0.45) : 1, sx = Math.round(lerp(x - 14, px, wk)), b = wk < 1 ? Math.floor(t * 9) % 2 : 0;
          const me = (h) => { if (here && wk < 1) return; if (here) sml(K, YOU, Math.max(x + 2, sx), py - b, h, i === 0 || i === 4 ? 1 : 0); else ghost(K, YOU, px, py, h, w, 0.5); }, col = (c) => (here ? c : mix(c, w, 0.5)), A = (a, b2) => { if (here) arm(K, YOU, a, b2); else { seg1(K, a, b2, col(OUTL), 5); seg1(K, a, b2, col(tint(YOU, 4, 21)), 3); R(b2[0] - 1, b2[1] - 1, 3, 3, col(tint(YOU, 8, 10))); } };
          if (i === 0) { me(28); const g = [0, 1, 2].map((j) => io(cl((u - 0.5 - j * 0.28) / 0.35))); box(x + 3, 44, 32, 4, "#DDB98D"); [x + 5, x + 30].forEach((a) => box(a, 47, 3, 8, "#83603F")); [[4, 0], [10, 1], [16, 2], [22, 3], [28, 1]].forEach(([d, c], j) => { if (j === 1 || j === 3) return; box(x + d, 40, 7, 5, ["#FFFFFF", "#E4F0FF", "#FFF3CF", "#EDE6FF"][c]); }); if (wk >= 1) A([x + 17, 42], [x + 25, 36]); [0, 1, 2].forEach((j) => { const k = g[j], p = [lerp(x + 17 + j * 5, x + 21 + j * 4, k), lerp(36, 25 - (j === 1 ? 1 : 0), k)]; box(Math.round(p[0]), Math.round(p[1]), 7, 9, SHC[j]); R(Math.round(p[0]) + 2, Math.round(p[1]) + 3, 3, 1, OUTL); }); }
          if (i === 1) { me(28); sml(K, "kevin", x + 19, py + (here && Math.floor(t * 3) % 3 === 0 ? 1 : 0), 27, -1); box(x + 2, 45, 34, 4, "#DDB98D"); box(x + 16, 48, 6, 7, "#83603F"); mug(K, x + 10, 40, here ? t : undefined); mug(K, x + 22, 40, here ? t + 0.4 : undefined); }
          if (i === 2) { me(28); box(x + 3, 46, 16, 8, "#8FA9F8"); R(x + 4, 47, 14, 1, "#C9D7FF"); [[28, 24], [28, 33], [28, 28]].forEach(([a, c]) => seg1(K, [x + a, 38], [x + c, 54], OUTL, 1)); rbox(x + 23, 27, 13, 11, "#5E6470"); R(x + 24, 28, 11, 1, "#8E949E"); box(x + 20, 30, 4, 5, "#C9D7FF"); rbox(x + 25, 22, 5, 6, "#8E949E"); rbox(x + 30, 23, 5, 5, "#8E949E"); if (!here || Math.floor(t * 2) % 2) R(x + 32, 34, 2, 2, "#7FD8AE"); }
          if (i === 3) { me(28); box(x + 3, 44, 32, 4, "#DDB98D"); [x + 5, x + 30].forEach((a) => box(a, 47, 3, 8, "#83603F")); const n = here ? Math.min(4, Math.max(0, Math.floor((u - 0.5) / 0.28))) : 4; [0, 1, 2, 3].forEach((j) => box(x + 22 - (j % 2), 41 - j * 3, 13, 4, j < n ? "#BFF0D8" : "#FFFFFF")); const s = here && u > 0.4 && u < 1.6 ? Math.abs(Math.sin(((u - 0.4) / 0.28) * Math.PI * 0.5)) : 1, y = 22 + Math.round((1 - s) * 5); if (wk >= 1) { rbox(x + 25, y + 4, 8, 4, col("#7FD8AE"), col(OUTL)); rbox(x + 27, y, 4, 5, col("#A37853"), col(OUTL)); A([x + 17, 42], [x + 26, y + 2]); } }
          if (i === 4) { box(x + 19, 11, 18, 27, "#A37853"); R(x + 21, 13, 14, 23, "#FCFAF4"); [0, 1, 2, 3].forEach((j) => { const h = [6, 9, 5, 12][j]; if (u > 0.5 + j * 0.2) R(x + 22 + j * 3, 34 - h, 2, h, SHC[j]); }); me(32); if (wk >= 1) { const k = here ? Math.floor(t * 2) % 2 : 0; seg1(K, [x + 23, 33], [x + 27, 29 - k], OUTL); A([x + 17, 41], [x + 22, 34]); } }
        });
        /* the walk from room to room, along the open front of the house */
        if (cur >= 0 && t - D0(cur) < 0.45) { const at = (i) => (i < 0 ? -20 : X[i] + 2), k = io(cl((t - D0(cur)) / 0.45)); sml(K, YOU, Math.round(lerp(at(cur - 1), at(cur), k)), FY - 30 - (Math.floor(t * 9) % 2), 32, 1); }
        /* below: one long room, four agents who never stop */
        box(-1, 90, 202, 62, "#C29468"); R(0, 93, SW, 40, "#FFF6DC"); for (let x = 7; x < SW; x += 14) R(x, 93, 1, 38, "#FBEBC0"); R(0, 92, SW, 1, OUTL); R(0, 130, SW, 4, "#E2CBA3"); R(0, 134, SW, 16, "#D9B486"); R(0, 134, SW, 1, "#B9976F"); R(0, 142, SW, 1, "#C9A57A");
        /* the lift: a slim shaft on the right of every room, one small car */
        X.forEach((x, i) => { box(x + 32, 59, 7, 34, i === cur ? "#FFFFFF" : "#EEF3FB"); R(x + 35, 60, 1, 32, "#B8BEC6"); });
        pxBoard(K, 160, 100, 30, 22); [6, 9, 5].forEach((h, i) => R(166 + i * 7, 117 - h, 4, h, SHC[i])); pxPlant(K, 178, 146);
        GC.forEach((c, i) => { const b = Math.floor(t * 4 + i * 0.7) % 3 === 0 ? 1 : 0; R(c - 17, 146, 35, 1, "rgba(38,34,46,0.2)"); sml(K, TEAM[i], c - 9, 99 + b, 27); box(c - 17, 125, 35, 4, "#DDB98D"); R(c - 16, 126, 33, 1, "#EED3AC"); box(c - 14, 128, 29, 18, "#A37853"); R(c - 13, 129, 27, 1, "#C29468"); box(c - 7, 121, 14, 5, "#FFFFFF"); R(c - 5, 123, 2 + (Math.floor(t * 6 + i * 2) % 9), 1, SHC[i]); });
        if (cur >= 0) { const u = t - D0(cur), i = PO[cur], sh = [X[cur] + 35.5, 88], a = io(cl((u - 0.15) / 0.5)), b = io(cl((u - 0.65) / 0.55)), hold = u > 1.75; const p = b > 0 ? [sh[0], lerp(88, 49, b)] : qb([GC[i] + 13, 121], [lerp(GC[i] + 14, sh[0], 0.7), 104], [sh[0], 97], a); if (a > 0) { if (b > 0) { rbox(Math.round(p[0]) - 3, Math.round(p[1]) - 5, 7, 10, "#8FA9F8"); box(Math.round(p[0]) - 2, Math.round(p[1]) - 3, 5, 6, "#FFFFFF"); } else box(Math.round(p[0]) - 4, Math.round(p[1]) - 4, 8, 7, "#FFFFFF"); } }
      }, (g) => {
        const DAY = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((s) => cardN(g, [s], 19, 124, 32)), J = [["pick three", "jobs"], ["talk to", "customers"], ["on camera"], ["approve"], ["weekly", "review"]].map((l) => cardN(g, l, 19, 124, 58, "#FFE08C"));
        return (t) => X.forEach((x, i) => { see(DAY[i], t > D0(i) ? 1 : 0.45); put(DAY[i], (x + 16) * 4, 258); popPut(J[i], t, D0(i) + 0.45, (x + 16) * 4, 312); });
      });
    },
  };

  SC.review = {
    dur: 11.2, still: 10.6,
    build(svg, api) {
      const BT = 110, PY = 48, A = 68, B = 117, C1 = 160, C2 = 181, CO = 23, SGX = 113, SGY = 31, T = { off: 0.7, on: 1.4, wa: 2.1, li: 2.9, wb: 3.9, ch: 4.9, wt: 6.1, gr: 7.1 };
      const clay = (K, x, foot, c = "#C29468", w = 17, h = 13) => { const { R, box } = K, a = Math.floor(w / 2); poly(K, [[x - a + 1, foot - h + 3], [x + a - 1, foot - h + 3], [x + a - 3, foot - 1], [x - a + 3, foot - 1]], c); box(x - a, foot - h, w, 5, mix(c, "#FFFFFF", 0.35)); };
      const leaf2 = (K, x, y, d, l, c = "#5E9A2E") => { poly(K, [[x, y], [x + d * l * 0.5, y - l * 0.45], [x + d * l, y - l * 0.2], [x + d * l * 0.55, y + l * 0.1]], c); };
      /* one: all flowers. two: buds. three: small, with fruit */
      const showy = (K, x, y) => { const { R } = K; R(x - 1, y - 24, 3, 24, "#3F8F5E"); [[-1, 0, 13], [1, -2, 13], [-1, -10, 11], [1, -12, 11]].forEach(([d, dy, l]) => leaf2(K, x, y - 6 + dy, d, l, "#7DB548")); [[0, -33, 7], [-11, -25, 5], [11, -26, 5]].forEach(([dx, dy, r], i) => { [[0, -1], [0.95, -0.3], [0.6, 0.8], [-0.6, 0.8], [-0.95, -0.3]].forEach(([a, b]) => { const q = Math.round(r * 0.6); pxDisc(K, Math.round(x + dx + a * r * 0.75), Math.round(y + dy + b * r * 0.75), q, OUTL); }); [[0, -1], [0.95, -0.3], [0.6, 0.8], [-0.6, 0.8], [-0.95, -0.3]].forEach(([a, b]) => { const q = Math.round(r * 0.6); pxDisc(K, Math.round(x + dx + a * r * 0.75), Math.round(y + dy + b * r * 0.75), q - 1, i % 2 ? "#D6C8FF" : "#B69CFF"); }); pxDisc(K, x + dx, y + dy, Math.round(r * 0.35), "#FFE08C"); }); };
      const buds = (K, x, y, op) => { const { R } = K; R(x, y - 24, 2, 24, "#3F8F5E"); [[-1, -4, 10], [1, -7, 10], [-1, -13, 9], [1, -16, 9]].forEach(([d, dy, l]) => leaf2(K, x, y + dy, d, l)); [[0, -26], [-9, -20], [9, -22]].forEach(([dx, dy]) => { pxDisc(K, x + dx, y + dy, 3, OUTL); pxDisc(K, x + dx, y + dy, 2, op ? "#8FA9F8" : "#A9D8B4"); R(x + dx, y + dy - 1, 1, 1, "#FFFFFF"); }); };
      const fruit = (K, x, y, k) => { const { R } = K, h = Math.round(lerp(15, 40, k)), n = Math.round(lerp(1, 4, k)); R(x - (k > 0.5 ? 1 : 0), y - h, k > 0.5 ? 3 : 2, h, "#3F8F5E"); for (let i = 0; i < Math.round(lerp(3, 8, k)); i++) leaf2(K, x, y - 3 - i * 4.6, i % 2 ? 1 : -1, Math.round(lerp(8, 16, k) - i * lerp(1, 1, k)), i % 3 ? "#5E9A2E" : "#7DB548"); pxDisc(K, x, y - h, 2 + Math.round(k * 2), OUTL); pxDisc(K, x, y - h, 1 + Math.round(k * 2), "#7DB548"); [[5, -8], [-9, -17], [10, -24], [-5, -32]].slice(0, n).forEach(([dx, dy]) => { const r = k > 0.5 ? 4 : 3; pxDisc(K, x + dx, y + dy, r + 1, OUTL); pxDisc(K, x + dx, y + dy, r, "#FFCA54"); R(x + dx - 1, y + dy - 2, 2, 1, "#FFF3CF"); }); };
      const px = (t) => lerp(lerp(lerp(lerp(124, 77, io(cl((t - T.wa) / 0.6))), 52, io(cl((t - T.li) / 0.9))), 124, io(cl((t - T.wb) / 0.8))), 142, io(cl((t - T.wt + 0.6) / 0.35))), away = (t) => io(cl((t - T.li) / 0.9)), mv = (t) => io(cl((t - T.gr) / 0.9)), sg = (t, a, o) => { const k = io(cl((t - a) / 0.45)); return o ? [lerp(95, SGX, k), lerp(114, SGY, k)] : [lerp(SGX, 95, k), lerp(SGY, 114, k)]; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox, vgrad } = K;
        /* the greenhouse */
        vgrad(0, 0, SW, 112, "#DDF1FA", "#F3FBEF", 9); for (let i = 0; i < 6; i++) pxDisc(K, 10 + i * 38, 112, 15 + (i % 2) * 5, "#D3EFD9"); [0, 40, 80, 120, 160, 199].forEach((x) => R(x, 0, 1, 112, "#FFFFFF")); [22, 64].forEach((y) => R(0, y, SW, 1, "#FFFFFF")); R(0, 0, SW, 5, "#FFFFFF"); R(0, 5, SW, 1, "#B8BEC6");
        [SGX - 12, SGX + 12].forEach((x) => { R(x, 6, 1, 18, "#8E949E"); R(x - 1, 22, 3, 2, OUTL); });
        R(0, 124, SW, 26, "#E6D3B3"); R(0, 124, SW, 1, "#CDB896"); for (let x = 9; x < SW; x += 24) R(x, 125, 1, 25, "#D9C5A2");
        const x = Math.round(px(t)), wk = (t > T.wa && t < T.wa + 0.6) || (t > T.wb && t < T.wb + 0.8) || (t > T.li + 0.1 && t < T.li + 0.8) ? Math.floor(t * 8) % 2 : 0, y = PY - wk, a = away(t), m = mv(t); fig(K, YOU, x, y, t < T.wa ? -1 : t < T.wb + 0.6 ? -1 : t < T.wt - 0.1 ? 1 : -1);
        /* the bench */
        box(46, BT, 160, 5, "#DDB98D"); R(47, BT + 1, 153, 1, "#EED3AC"); box(48, BT + 4, 156, 38, "#C29468"); for (let q = 58; q < SW; q += 20) R(q, BT + 5, 1, 36, "#B08558"); R(49, BT + 5, 151, 1, "#DDB98D");
        /* the signs go by hand */
        const s1 = sg(t, T.off, 0), s2 = sg(t, T.on, 1), hand = t < T.off - 0.3 ? null : t < T.on - 0.15 ? s1 : t < T.on + 0.6 ? s2 : null; const board = (p, w) => { const X = Math.round(p[0]), Y = Math.round(p[1]); box(X - w, Y - 8, w * 2 + 1, 16, "#FFFFFF"); R(X - w + 1, Y - 7, w * 2 - 1, 2, w > 16 ? "#7FD8AE" : "#C9D7FF"); }; if (t < T.off + 0.45) board(s1, 14); if (t > T.on) board(s2, 20);
        if (hand && hand[1] < 96) garm(K, YOU, [x + 5, y + 46], [hand[0] + 12, hand[1] + 12]);
        /* the compost */
        box(3, 116, 41, 34, "#A37853"); [121, 131, 141].forEach((v) => { box(1, v, 45, 6, "#C29468"); R(2, v + 1, 43, 1, "#DDB98D"); }); for (let q = 0; q < 6; q++) pxDisc(K, 8 + q * 6, 117 - (q % 2) * 2, 4, "#83603F"); R(5, 119, 37, 3, "#83603F"); [[12, 114], [30, 113], [37, 116]].forEach(([u, v]) => R(u, v, 3, 1, "#7DB548")); box(1, 121, 45, 6, "#C29468"); R(2, 122, 43, 1, "#DDB98D");
        /* one */
        { const p = a > 0 ? qb([A, BT], [44, 92], [CO, 118], a) : [A, BT]; if (a < 1) { showy(K, Math.round(p[0]), Math.round(p[1]) - 11); clay(K, Math.round(p[0]), Math.round(p[1])); } else { const X = CO, Y = 113; showy(K, X, Y); box(1, 121, 45, 6, "#C29468"); R(2, 122, 43, 1, "#DDB98D"); } if (t > T.li - 0.35 && t < T.li + 1.1) garm(K, YOU, [x + 4, y + 46], [Math.round(p[0]) + 10, Math.min(108, Math.round(p[1]) - 6)]); }
        /* two: out of the small pot, into the wide one */
        { const k = io(cl((t - T.ch) / 0.7)), p = qb([C1, BT - 11], [(C1 + C2) / 2, 78], [C2, BT - 14], k); clay(K, C1, BT); clay(K, C2, BT, "#8FA9F8", 21, 16); if (k <= 0 || k >= 1) { buds(K, Math.round(p[0]), Math.round(p[1]), k >= 1); clay(K, k >= 1 ? C2 : C1, BT, k >= 1 ? "#8FA9F8" : "#C29468", k >= 1 ? 21 : 17, k >= 1 ? 16 : 13); } else { buds(K, Math.round(p[0]), Math.round(p[1]), 0); pxDisc(K, Math.round(p[0]), Math.round(p[1]) + 2, 4, "#83603F"); garm(K, YOU, [x + 32, y + 46], [Math.min(x + 58, Math.round(p[0]) - 4), Math.round(p[1]) + 1]); } }
        /* three: water, the free place, more of it */
        { const X = Math.round(lerp(B, 74, m)); fruit(K, X, BT - 11 - Math.round(m * 4), m); clay(K, X, BT, "#C29468", Math.round(lerp(17, 25, m)) | 1, Math.round(lerp(13, 17, m)));
          if (t > T.wt - 0.35) { const k = oc(cl((t - T.wt + 0.35) / 0.35)), pour = t > T.wt && t < T.gr + 0.5, dn = io(cl((t - T.gr - 0.6) / 0.4)), cx = Math.round(lerp(150, 130, k)), cy = Math.round(lerp(lerp(104, 77, k), 88, dn)), dr = pour ? 1 : 0; seg1(K, [cx - 5, cy + 2], [cx - 13, cy - 3 + dr * 3], OUTL, 4); seg1(K, [cx - 5, cy + 2], [cx - 13, cy - 3 + dr * 3], "#A9BEFF", 2); rbox(cx - 6, cy - 5, 14, 13, "#8FA9F8"); R(cx - 5, cy - 4, 12, 1, "#C9D7FF"); R(cx + 7, cy - 3, 4, 1, OUTL); R(cx + 10, cy - 3, 1, 8, OUTL); R(cx + 7, cy + 4, 4, 1, OUTL); if (pour) for (let q = 0; q < 5; q++) { const f = (t * 2.2 + q * 0.2) % 1; R(cx - 14 - Math.round(f * 3) + (q % 2), cy + 3 + Math.round(f * 18), 1, 2, "#6C8EF5"); } garm(K, YOU, [x + 5, y + 48], [cx + 11, cy + 4]); } }
      }, (g) => {
        const V = word2(g, "views", 23), CU = word2(g, "customers", 23), T1 = cardN(g, ["no customer,", "no conversations"], 17.5, 168, 50), T3 = cardN(g, ["a customer"], 19, 124, 34), T2 = cardN(g, ["conversations"], 19, 150, 34), L = [["stop", "#E6DEFF"], ["change", "#C9D7FF"], ["do more", "#BFF0D8"]].map(([s, f]) => mpl(g, s, { size: 23, fill: f }).g);
        return (t) => { const a = sg(t, T.off, 0), b = sg(t, T.on, 1); see(V, t < T.off + 0.4 && a[1] < 76 ? 1 : 0); put(V, a[0] * 4 + 2, a[1] * 4 + 3); see(CU, t > T.on + 0.05 && b[1] < 76 ? 1 : 0); put(CU, b[0] * 4 + 2, b[1] * 4 + 3); const k = away(t), m = mv(t); put(T1, lerp(A, CO, k) * 4 + (1 - k) * 2, lerp(488, 312, 0) + 0); put(T3, lerp(B, 74, m) * 4 + 4, 480); put(T2, 680, 480); popPut(L[0], t, T.li + 1, 94, 560); popPut(L[1], t, T.ch + 0.8, 680, 560); popPut(L[2], t, T.gr + 0.7, 300, 560); };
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
