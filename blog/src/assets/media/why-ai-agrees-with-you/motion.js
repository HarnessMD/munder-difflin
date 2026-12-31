/* Bright coded scenes for "Why AI agrees with you". Vanilla JS, no library.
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
  /* the agent: a small robot, 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, ey lifts or lowers its eyes */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, aL, aR, happy = 0, ey = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x) => rbox(x, foot - 7, 7, 7, C.c)); if (!aL) limb(-1); if (!aR) limb(1);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 + ey, 3, 4, OUTL); P(x, foot - 34 + ey, "#FFFFFF"); } });
    R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  const MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", GLS = "#EAF6FF", SK = { c: "#8FC3F7", l: "#DCEEFF" };
  const walk = (t, on) => (on ? Math.floor(t * 8) % 2 : 0);
  const eio = (t, a, b) => io(cl((t - a) / (b - a)));
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  const flat = (K, n, x, y) => { K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, "#9E5650"); };
  /* the arm of a cast member at its small size */
  const armS = (K, n, a, b) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, tint(n, 4, 21), 3); K.rbox(Math.round(b[0]) - 2, Math.round(b[1]) - 2, 5, 5, tint(n, 8, 10)); };
  /* a heart and a square, as biscuits */
  const HRT = [".##.##.", "#######", "#######", "#######", ".#####.", "..###..", "...#..."];
  const heart = (K, x, y, c = "#D6C8FF") => { x = Math.round(x); y = Math.round(y); [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([a, b]) => K.rows(x + a, y + b, HRT, OUTL)); K.rows(x, y, HRT, c); K.R(x + 1, y + 1, 1, 2, "#FFFFFF"); };
  const sqr = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.box(x - 1, y - 1, 9, 9, "#EBD3A6"); K.R(x, y, 7, 1, "#F8E9CB"); [[2, 2], [5, 2], [2, 5], [5, 5]].forEach(([a, b]) => K.P(x + a - (a > 4 ? 1 : 0), y + b - (b > 4 ? 1 : 0), "#B98F5E")); };

  const word = (p, x, y, s, size) => txt(p, x, y + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL });
  /* a magnifying lens you can see through */
  const lens = (K, cx, cy, r) => { for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.sqrt(x * x + y * y); if (d <= r + 1.2) K.P(cx + x, cy + y, d > r + 0.3 ? OUTL : d > r - 1.7 ? "#FFCA54" : d > r - 2.6 ? OUTL : "rgba(207,228,245,0.45)"); } };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.1,
    build(svg) {
      return pxHero16(svg, "Why AI agrees with you", (K, t) => {
        const { R, P, box, rbox } = K;
        K.vgrad(0, 0, AW, 126, "#E6F1FD", "#FAFCFF", 8); for (let x = 9; x < AW; x += 16) R(x, 0, 1, 124, "#D9E8F8"); R(0, 122, AW, 6, "#FFFFFF"); R(0, 128, AW, 1, "#D8C7A4"); R(0, 129, AW, AH - 129, "#EBD9BC"); for (let y = 138; y < AH; y += 9) { R(0, y, AW, 1, "#DDC8A4"); for (let x = (y * 7) % 60; x < AW; x += 60) R(x, y - 8, 1, 8, "#DDC8A4"); }
        /* boardroom windows */
        [124, 192, 260].forEach((x) => { box(x, 6, 54, 34, "#C29468"); K.vgrad(x + 3, 9, 48, 28, "#BFE0F7", "#FFF9E2", 5); R(x + 26, 9, 2, 28, "#C29468"); });
        /* the drawing: a boat with a big hole */
        const sx = 8, sy = 8; R(sx + 2, sy + 2, 80, 60, "rgba(38,34,46,0.14)"); box(sx, sy, 80, 60, "#FFFFFF");
        R(sx + 38, sy + 5, 2, 25, OUTL); poly(K, [[sx + 42, sy + 7], [sx + 42, sy + 26], [sx + 60, sy + 26]], "#C9D7FF"); poly(K, [[sx + 35, sy + 11], [sx + 35, sy + 26], [sx + 22, sy + 26]], "#E4ECFF");
        poly(K, [[sx + 9, sy + 30], [sx + 71, sy + 30], [sx + 60, sy + 52], [sx + 20, sy + 52]], MNT); R(sx + 12, sy + 32, 57, 2, MNL);
        pxDisc(K, sx + 50, sy + 41, 9, OUTL); pxDisc(K, sx + 50, sy + 41, 8, "#FFFFFF"); [[41, 37], [43, 47], [58, 45], [55, 34], [50, 50]].forEach(([a, b]) => { R(sx + a - 1, sy + b - 1, 3, 3, OUTL); }); [[42, 38], [44, 46], [57, 44], [54, 35], [50, 48]].forEach(([a, b]) => R(sx + a - 1, sy + b - 1, 3, 3, "#FFFFFF"));
        for (let x = 4; x < 76; x += 8) { R(sx + x, sy + 55, 4, 1, "#6C8EF5"); R(sx + x + 4, sy + 54, 4, 1, "#6C8EF5"); }
        /* the one with the plan */
        const px = 28, py = 78; R(px + 1, 142, 34, 3, "rgba(38,34,46,0.16)"); fig(K, "jim", px, py, 1); armW(K, "jim", [px + 4, py + 45], [px - 7, sy + 61]); armW(K, "jim", [px + 32, py + 45], [px + 36, sy + 61]);
        /* chairs and their bobbleheads */
        const C = [["pam", 160], ["kevin", 204], ["stanley", 248], ["phyllis", 292]];
        rbox(108, 78, 32, 40, "#FFE08C"); R(109, 79, 30, 2, "#FFF3CF");
        C.forEach(([n, c], i) => {
          rbox(c - 15, 82, 31, 36, "#8FA9F8"); R(c - 14, 83, 29, 2, "#C9D7FF");
          const a = t * 6.4 + i * 1.3, k = Math.sin(a), hy = 53 + Math.round(Math.abs(Math.cos(a)) * 2), hx = Math.round(k * 2);
          /* a small body, a spring, a big shiny head */
          for (let j = 18; j < 32; j++) for (let q = 0; q < 18; q++) if (CAST[n].r[j][q] !== "." && (j > 18 || true)) P(c - 9 + q, 98 + j - 18, tint(n, q, j));
          for (let s = 0; s < 4; s++) { const u = s / 3, x = Math.round(c + hx * (1 - u) * 0.8); R(x - 6, hy + 34 + Math.round(u * (64 - hy)) - 2, 13, 3, OUTL); R(x - 5, hy + 34 + Math.round(u * (64 - hy)) - 1, 11, 1, "#C9CFD6"); }
          const big = (dx) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = 0; j < h; j++) K.R(x + dx(y + j), y + j, w, 1, this.fillStyle); } })
          const B = big((y) => Math.round(((hy + 34 - y) / 34) * k * 3) + hx); giant(B, n, c - 18, hy, 17); look(B, c - 18, hy, -1, 2); smile(B, n, c - 18, hy); B.R(c - 11, hy + 5, 7, 2, "rgba(255,255,255,0.75)"); B.R(c - 13, hy + 7, 2, 4, "rgba(255,255,255,0.75)");
          /* the nod, as small double lines */
          const Y = Math.round(hy) - 7; [[0, 13], [4, 7]].forEach(([e, w]) => { R(c - (w >> 1), Y - e + (e ? 0 : 0), w, 1, "#7562D6"); R(c - (w >> 1) - 1, Y - e + 1, 1, 1, "#7562D6"); R(c + (w >> 1) + 1, Y - e + 1, 1, 1, "#7562D6"); });
        });
        /* the one who sits still and points at the hole */
        fig(K, "angela", 106, 56, -1); flat(K, "angela", 106, 56);
        /* the table */
        R(98, 143, 222, 2, "rgba(38,34,46,0.16)"); box(96, 112, 230, 7, "#DDB98D"); R(97, 113, 226, 1, "#F2DDBD"); box(100, 118, 226, 8, "#C29468"); [106, 206, 300].forEach((x) => box(x, 125, 8, 20, "#A37853"));
        [[150, 0], [194, 1], [238, 0], [282, 1]].forEach(([x]) => { poly(K, [[x, 114], [x + 14, 114], [x + 12, 111], [x + 2, 111]], "#FFFFFF"); });
        armW(K, "angela", [111, 101], [82, 66]); seg1(K, [79, 63], [71, 57], OUTL, 5); seg1(K, [79, 63], [71, 57], tint("angela", 8, 10), 3); hand(K, "angela", [82, 67]);
      });
    },
  };

  SC.lean = {
    dur: 13, still: 12.5,
    build(svg, api) {
      const I1 = 1.5, ON = 1.9, OFF = 4.9, M0 = 5.7, M1 = 6.7, CD = 6.9, J0 = 8, J1 = 8.5, WK = 10.2, PN = 10.7, FY = 124;
      const fanX = (t) => (t < I1 ? lerp(-32, 66, oc(cl(t / I1))) : lerp(66, 18, eio(t, M0, M1))), manX = (t) => (t < I1 ? lerp(-94, 4, oc(cl(t / I1))) : lerp(4, 42, eio(t, M0 + 0.1, M1 + 0.1)));
      const bend = (t) => (t < ON + 0.2 ? 0 : t < OFF ? eio(t, ON + 0.2, ON + 1.2) * (1 + Math.sin(t * 9) * 0.03) : Math.exp(-(t - OFF) * 2.6) * Math.cos((t - OFF) * 6.5));
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 120); K.vgrad(0, 0, SW, 115, "#EEF9F3", "#FBFEFC", 6); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 115, "#DDF0E6");
        /* the plan on its board: a row of steps, one link is weak */
        box(124, 12, 72, 60, "#A37853"); R(125, 13, 70, 1, "#C29468"); box(127, 15, 66, 54, "#FFFFFF"); R(132, 20, 30, 3, "#6C8EF5"); R(132, 26, 48, 1, "#B8BEC6"); R(132, 30, 40, 1, "#B8BEC6");
        R(146, 50, 5, 1, "#6C8EF5"); [[132, 0], [152, 0], [174, 0]].forEach(([x]) => { box(x, 43, 14, 14, "#E4ECFF", "#6C8EF5"); R(x + 3, 47, 8, 1, "#8FA9F8"); R(x + 3, 50, 6, 1, "#8FA9F8"); }); [168, 171].forEach((x) => R(x, 50, 1, 1, "#6C8EF5"));
        [[132, 62], [150, 62], [168, 62]].forEach(([x, y]) => R(x, y, 12, 1, "#B8BEC6"));
        /* the round spring base */
        const b = bend(t), hop = cl((t - J0) / (J1 - J0)), on = hop <= 0, sq = on ? Math.round(Math.abs(b) * 2) : 0; ell(K, 106, 137, 20, 4, "rgba(38,34,46,0.18)"); ell(K, 106, 135, 18, 4, OUTL); ell(K, 106, 134, 17, 3, "#B69CFF"); for (let s = 0; s < 4; s++) { R(98, FY + sq + s * (3 - (sq ? 1 : 0)), 17, 3, OUTL); R(99, FY + 1 + sq + s * (3 - (sq ? 1 : 0)), 15, 1, "#C9CFD6"); } ell(K, 106, FY - 1 + sq, 14, 3, OUTL); ell(K, 106, FY - 2 + sq, 13, 2, "#D6C8FF");
        /* wind */
        if (t > ON && t < OFF) for (let i = 0; i < 6; i++) { const u = (t * 1.5 + i * 0.37) % 1, y = 76 + i * 6; R(Math.round(86 + u * 34), y, 12, 1, "#8FB8EE"); R(Math.round(86 + u * 34) + 12, y - 1, 2, 1, "#8FB8EE"); }
        /* the agent. The wind bends it, higher parts go further */
        if (on) {
          const F0 = FY - 2 + sq, sh = (y) => { const d = F0 - y; return d < 0 ? 0 : d < 20 ? Math.pow(d / 20, 1.6) * 14 : 14 + (d - 20) * 0.62; }, dn = (y) => Math.round(cl((F0 - y) / 20) * Math.abs(b) * 5), bx = pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = 0; j < h; j++) K.R(x + Math.round(sh(y + j) * b), y + j + dn(y + j), w, 1, this.fillStyle); } });
          const th = t > ON + 1 && t < OFF; robo(bx, 106, F0, SK, { d: t < ON ? -1 : th ? -1 : 0, happy: th ? 1 : 0, aR: th ? [116, F0 - 14] : undefined });
          if (th) { const x = 160, y = 98 + Math.round(Math.sin(t * 9)); [[OUTL, 5], [SK.c, 3]].forEach(([q, k]) => { seg1(K, [129, 110], [147, 114], q, k); seg1(K, [147, 114], [x, y + 4], q, k); }); rbox(x - 4, y - 1, 9, 8, SK.l); rbox(x - 4, y - 7, 4, 8, SK.l); R(x - 3, y - 1, 2, 2, SK.l); }
        } else {
          const w = cl((t - J1) / (WK - J1)), x = hop < 1 ? lerp(106, 122, hop) : lerp(122, 153, w), f = hop < 1 ? lerp(FY - 2, 134, hop * hop) - Math.sin(hop * Math.PI) * 9 : 134 - walk(t, w < 1), p = t > WK, up = [x + 21, 100], tip = p ? [172, lerp(72, 62, eio(t, WK, PN - 0.1))] : [x + 21, 64];
          robo(K, x, f, SK, { d: 1, ey: hop >= 1 ? -1 : 0, aR: up, aL: p ? [x - 15, f - 12] : undefined }); const c = [[OUTL, 5], [SK.c, 3]]; c.forEach(([q, k]) => { seg1(K, [x + 9, f - 15], up, q, k); seg1(K, up, tip, q, k); });
          const g = p ? [x - 18, f - 18] : [x + 21, 52]; if (!p) { seg1(K, [tip[0], tip[1]], [g[0], g[1] + 8], OUTL, 3); } else seg1(K, [x - 15, f - 12], [g[0] + 1, g[1] + 2], OUTL, 3);
          const r = p ? 7 : 9; lens(K, Math.round(g[0]), Math.round(g[1]), r);
          pxDisc(K, Math.round(tip[0]), Math.round(tip[1]), 3, OUTL); pxDisc(K, Math.round(tip[0]), Math.round(tip[1]), 2, SK.l);
          if (p) { const pk = eio(t, WK, PN - 0.1), y = Math.round(lerp(64, 53, pk)); R(170, y - 1, 1, 6, OUTL); pxDisc(K, 170, y - 3, 4, OUTL); pxDisc(K, 170, y - 3, 3, "#FFCA54"); P(169, y - 4, "#FFFFFF"); if (t > PN && t < PN + 0.7) [[-8, -4], [8, -4], [0, -10]].forEach(([a, e]) => R(170 + a, 50 + e, 2, 2, GRN)); }
        }
        /* the person and the fan with its flag */
        const fx = Math.round(fanX(t)), mx = Math.round(manX(t)), mv = t < I1 || (t > M0 && t < M1 + 0.1), spin = t > ON && t < OFF, hold = t < M0;
        const fan = () => { ell(K, fx, 138, 15, 2, "rgba(38,34,46,0.18)"); R(fx - 2, 26, 3, 50, OUTL); R(fx - 1, 26, 1, 50, "#C9CFD6"); box(fx - 3, 108, 6, 27, "#8E949E"); ell(K, fx, 136, 13, 3, OUTL); ell(K, fx, 135, 12, 2, "#B8BEC6"); ell(K, fx, 92, 18, 18, OUTL); ell(K, fx, 92, 17, 17, "#F4F8FF"); const a0 = spin ? t * 26 : t * 0 + (t > OFF ? 0.8 : 0.3); for (let q = 0; q < 3; q++) { const a = a0 + (q * Math.PI * 2) / 3; for (let r = 3; r < 15; r++) for (let e = -0.42; e <= 0.42; e += 0.07) P(Math.round(fx + Math.cos(a + e) * r), Math.round(92 + Math.sin(a + e) * r), spin ? "#BBD3F7" : "#8FA9F8"); } [6, 12].forEach((r) => { for (let a = 0; a < 60; a++) P(Math.round(fx + Math.cos((a / 60) * 6.283) * r), Math.round(92 + Math.sin((a / 60) * 6.283) * r), "#B8BEC6"); }); pxDisc(K, fx, 92, 3, OUTL); pxDisc(K, fx, 92, 2, "#FFCA54"); };
        const man = () => { R(mx + 2, 138, 34, 2, "rgba(38,34,46,0.18)"); fig(K, "pam", mx, 74 - walk(t, mv), 1); };
        fan(); man(); if (hold) armW(K, "pam", [mx + 31, 119], [fx - 6, 114]); else if (t < M1) armW(K, "pam", [mx + 5, 119], [Math.max(fx + 5, mx - 12), 114]);
        if (t > CD - 0.2) armW(K, "pam", [mx + 31, 119], [mx + 38, lerp(108, 66, eio(t, CD - 0.2, CD + 0.15))]);
      }, (g) => {
        const A = mpl(g, "I am sure this will work", { size: 20 }).g, B = mpl(g, "Is this likely to work?", { size: 20, fill: "#BFF0D8" }).g;
        return (t) => { const fx = Math.round(fanX(t)); put(A, (fx + lerp(0, 24, eio(t, M0, M1))) * 4, 96); see(A, 1); const k = pop(t, CD); see(B, k > 0 ? 1 : 0); put(B, 256, 236, k || 0.01, k || 0.01); };
      });
    },
  };

  SC.likes = {
    dur: 13.4, still: 12.9,
    build(svg, api) {
      const CY = 92, V = [[0.2, 1], [1.3, 1], [2.4, 1], [3.5, 1], [4.6, 0]], WHO = ["jim", "phyllis", "stanley", "angela", "kevin"], ST = [4, 78], JX = [48, 64], B0 = 7.3, B1 = 8.3, A0 = 8.1, A1 = 9.1, H0 = 9.9, D0 = 10.4, D1 = 11.4;
      const tk = V.map(([a]) => a + 1.25), nH = (t) => V.filter(([a, h]) => h && t > a + 0.95).length, nS = (t) => V.filter(([a, h]) => !h && t > a + 0.95).length;
      const dial = (t) => lerp(lerp(-48, 58, io(cl((t - 2.8) / 4.2))), -44, eio(t, D0, D1));
      const thumbT = (K, x, y) => { x = Math.round(x); y = Math.round(y); pxDisc(K, x, y, 6, OUTL); pxDisc(K, x, y, 5, "#6C8EF5"); ["...#...", "..##...", "..##...", "#.#####", "#.#####", "#.####."].forEach((q, j) => [...q].forEach((c, i) => { if (c === "#") K.P(x - 3 + i, y - 3 + j, "#FFFFFF"); })); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 126); K.vgrad(0, 0, SW, 121, "#FFF8E6", "#FFFDF6", 6); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 121, "#F8EBC9");
        box(8, 6, 40, 20, "#C29468"); K.vgrad(10, 8, 36, 16, "#BFE0F7", "#FFF9E2", 4); R(27, 8, 2, 16, "#C29468"); box(64, 14, 48, 5, "#DDB98D"); [[68, "#8FC3F7"], [80, "#B69CFF"], [92, "#FFE08C"]].forEach(([x, c]) => { rbox(x, 5, 9, 10, c); R(x + 2, 7, 1, 5, "#FFFFFF"); });
        /* the guests walk past behind the counter */
        V.forEach(([a, h], i) => { const s = ST[h], x = t < a + 0.65 ? lerp(-40, s, oc(cl((t - a) / 0.65))) : t < a + 1.35 ? s : s + Math.pow(cl((t - a - 1.35) / 0.8), 1.2) * (h ? 76 : 150); if (t < a || x > 150) return; const mv = t < a + 0.65 || t > a + 1.35, X = Math.round(x), Y = 30 - walk(t, mv), n = WHO[i]; fig(K, n, X, Y, t > a + 1 ? 1 : h ? -1 : 1);
          const k = eio(t, a + 0.65, a + 0.95), q = eio(t, a + 0.95, a + 1.25), bx = h ? 88 : 22, by = 84; const hd = [lerp(X + 12, bx, k) + (mv && t > a + 1 ? 0 : 0), lerp(80, by - 2, k)]; const gx = t < a + 0.95 ? hd[0] : lerp(bx, X + 18, q), gy = t < a + 0.95 ? hd[1] : lerp(by - 2, 80, q); if (t > a + 0.65) { armW(K, n, [X + 6, Y + 45], [gx, gy], 6); if (t > a + 0.95) (h ? heart : sqr)(K, gx - 3, gy - 10); } });
        /* the big oven */
        R(130, 138, 70, 2, "rgba(38,34,46,0.2)"); box(140, 132, 8, 8, "#4B4F5E"); box(184, 132, 8, 8, "#4B4F5E"); rbox(134, 18, 64, 116, MNT); R(135, 19, 62, 2, MNL); R(135, 20, 2, 112, MNL); box(158, -1, 16, 20, MND);
        /* its dial: a square at one end, a heart at the other */
        const DX = 166, DYY = 52; for (let a = -76; a <= 76; a += 1) for (let r = 13; r < 18; r++) { const u = (a * Math.PI) / 180; P(Math.round(DX + Math.sin(u) * r), Math.round(DYY - Math.cos(u) * r), r === 13 || r === 17 || Math.abs(a) === 76 ? OUTL : a < 0 ? "#FFFFFF" : "#D6C8FF"); }
        sqr(K, 141, 45); heart(K, 184, 45); { const u = (dial(t) * Math.PI) / 180, e = [DX + Math.sin(u) * 14, DYY - Math.cos(u) * 14]; seg1(K, [DX, DYY], e, OUTL, 3); pxDisc(K, DX, DYY, 4, OUTL); pxDisc(K, DX, DYY, 3, "#FFCA54"); }
        rbox(142, 64, 48, 32, "#4B4F5E"); rbox(145, 67, 42, 26, "#FFF3CF"); R(146, 68, 40, 3, "#FFE9A0"); const bk0 = eio(t, B0, B1); if (t < B0 + 0.2) [0, 1, 2, 3].forEach((i) => { ((i + 1) * 1.4 < (dial(t) + 50) / 17 ? heart : sqr)(K, 149 + i * 9, 80); }); R(147, 90, 38, 2, "#8E949E");
        /* the next batch slides out */
        rbox(140, 98, 52, 6, "#3A3843"); if (bk0 > 0) { const h = Math.round(26 * bk0); poly(K, [[142, 101], [190, 101], [194, 101 + h], [138, 101 + h]], "#B8BEC6"); R(138, 101 + h, 57, 3, OUTL); R(139, 101 + h, 55, 2, "#8E949E"); if (bk0 > 0.5) [0, 1, 2, 3].forEach((i) => heart(K, 145 + i * 12, 101 + h - 23)); if (bk0 > 0.92) [0, 1, 2, 3].forEach((i) => (i === 0 ? sqr : heart)(K, 144 + i * 12.5, 101 + h - 10)); }
        /* the agent in an apron, behind the counter on a step */
        if (t > A0) { const w = cl((t - A0) / (A1 - A0)), x = Math.round(lerp(-20, 112, w)), f = 88 - walk(t, w < 1), up = eio(t, H0, D0 - 0.05), u = (dial(t) * Math.PI) / 180, turn1 = t > D0 - 0.05, nd = [DX + Math.sin(u) * 13 - 3, DYY - Math.cos(u) * 13 + 1], bkh = eio(t, D1 + 0.3, D1 + 0.8), tip = turn1 ? [lerp(nd[0], x + 14, bkh), lerp(nd[1], f - 9, bkh)] : [lerp(x + 14, nd[0], up), lerp(f - 9, nd[1], up)]; robo(K, x, f, SK, { d: w < 1 ? 1 : t < H0 ? 2 : 1, ey: w < 1 ? 0 : t < H0 ? 2 : t < D1 + 0.3 ? -1 : 0, happy: t > D1 + 0.8 ? 1 : 0, aR: tip }); rbox(x - 7, f - 18, 15, 19, "#FFFFFF"); R(x - 4, f - 10, 9, 1, "#C9D7FF"); if (t > H0) { [[OUTL, 5], [SK.c, 3]].forEach(([q, k]) => seg1(K, [x + 9, f - 15], tip, q, k)); pxDisc(K, Math.round(tip[0]), Math.round(tip[1]), 3, OUTL); pxDisc(K, Math.round(tip[0]), Math.round(tip[1]), 2, SK.l); } }
        /* the counter, trays, jars */
        box(-2, CY, 134, 7, "#DDB98D"); R(0, CY + 1, 131, 1, "#F2DDBD"); box(0, CY + 6, 130, 34, "#C9D7FF"); R(1, CY + 7, 128, 2, "#E4ECFF"); [32, 97].forEach((x) => box(x - 29, CY + 11, 58, 24, "#E4ECFF", "#8FA9F8")); R(0, 134, 130, 2, "rgba(38,34,46,0.2)");
        [[2, 0], [80, 1]].forEach(([x, h]) => { const left = 8 - (h ? nH(t) : nS(t)); rbox(x, 89, 40, 4, "#8E949E"); for (let i = 0; i < left; i++) { const up = i > 3; (h ? heart : sqr)(K, x + 3 + (i % 4) * 9.2 + (up ? 0 : 0), up ? 73 : 81.5); } });
        /* tokens: into the jar, down the pipe, into the oven */
        JX.forEach((x, h) => { rbox(x - 5, 74, 12, 19, "#EAF6FF"); R(x - 6, 73, 14, 3, OUTL); R(x - 5, 74, 12, 1, "#B8BEC6"); const c = tk.filter((q, i) => V[i][1] === h && t > q + 0.35).length; for (let i = 0; i < c; i++) thumbT(K, x + 1, 87 - Math.round(i * 2.7)); });
        tk.forEach((q, i) => { const u = cl((t - q + 0.1) / 0.4), x = JX[V[i][1]]; if (u > 0 && u < 1) thumbT(K, lerp(V[i][1] ? 82 : 34, x + 1, u), lerp(74, 82, u) - Math.sin(u * Math.PI) * 12); });
        const PYY = 141; [[OUTL, 9], ["#DCE9FA", 7]].forEach(([c, w]) => { JX.forEach((x) => { R(x + 1 - (w >> 1), 132, w, PYY - 132, c); }); R(JX[0] + 1 - (w >> 1), PYY - (w >> 1), 112 + w, w, c); R(JX[0] + 113 - (w >> 1), 134, w, PYY - 134, c); });
        const seq = V.flatMap(([a, h], i) => [0, 0.45, 0.9].slice(0, h ? 3 : 1).map((d) => [tk[i] + 0.4 + d, h])); seq.forEach(([a, h]) => { const u = (t - a) * 62; if (u < 0) return; const x0 = JX[h] + 1, L1 = 8, L2 = JX[0] + 113 - x0; const p = u < L1 ? [x0, 133 + u] : u < L1 + L2 ? [x0 + u - L1, PYY] : u < L1 + L2 + 6 ? [x0 + L2, PYY - (u - L1 - L2)] : null; if (p) { pxDisc(K, Math.round(p[0]), Math.round(p[1]), 3, "#6C8EF5"); R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 2, 2, "#FFFFFF"); } });
      }, (g) => {
        pl(g, 128, 460, "correct", { size: 22 }); pl(g, 388, 460, "agreeable", { size: 22 }); const A = mpl(g, "user feedback", { size: 20, fill: "#FFE08C" }).g;
        return (t) => popPut(A, t, 2.3, 392, 568);
      });
    },
  };

  SC.shove = {
    dur: 14, still: 13.5,
    build(svg, api) {
      const PX = 112, SY = 34, W0 = 5.5, W1 = 6.4, PU = 6.6, PE = 7.8, PT = 7.9, TH = 8.5, OPN = 9.3, PG0 = 9.7, PG1 = 10.3, RD = 10.7, T0 = 11.7, T1 = 12.4;
      const ang = (t) => (t < W0 + 0.45 ? 34 * eio(t, 1.1, 1.6) + 38 * eio(t, 2.1, 2.6) + 108 * eio(t, 3.1, 3.8) : 180 * eio(t, T0, T1)), w1 = (t) => t > W0 && t < W1, wx = (t) => Math.round(lerp(-14, 214, (t - W0) / (W1 - W0)));
      const clip = (K, a, b) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const p = Math.max(x, a), q = Math.min(x + w, b); if (q > p) K.R(p, y, q - p, h, this.fillStyle); } });
      const scene = (K, t) => {
        const { R, P, box, rbox } = K, two = t > W0 + 0.45; pxRoom(K, 120); K.vgrad(0, 0, SW, 115, "#F3EFFE", "#FCFBFF", 6); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 115, "#E7E0FA");
        box(10, 10, 46, 32, "#C29468"); K.vgrad(12, 12, 42, 28, "#BFE0F7", "#FFF9E2", 5); R(32, 12, 2, 28, "#C29468"); pxPlant(K, 184, 128);
        const a = ang(t), rad = (a * Math.PI) / 180, w = Math.max(1, Math.round(Math.abs(Math.cos(rad)) * 24)), yes = a > 90, push = two ? (t > PU && t < PE ? 1 : 0) : 0, jig = push ? Math.floor(t * 12) % 2 : 0;
        /* the agent holds the post */
        const tp = t > T0 - 0.35 && t < T1 + 0.2, rd = t > RD && t < T0 - 0.35, pt = t > PT && t < TH + 0.5; const RX = 146;
        /* the post, its base and its round sign */
        ell(K, PX, 131, two ? 21 : 11, 3, "rgba(38,34,46,0.18)"); if (two) { poly(K, [[PX - 11, 114], [PX + 11, 114], [PX + 18, 130], [PX - 18, 130]], MNT); R(PX - 10, 115, 21, 2, MNL); } else { box(PX - 8, 126, 17, 5, "#8E949E"); }
        box(PX - 2, SY + 24, 5, two ? 58 : 69, "#C9CFD6"); R(PX - 1, SY + 25, 1, two ? 56 : 67, "#FFFFFF");
        for (let y = -25; y <= 25; y++) { const h = Math.sqrt(Math.max(0, 1 - (y * y) / 645)), q = Math.round(h * (w + 1)); R(PX - q, SY + y, q * 2 + 1, 1, OUTL); } for (let y = -24; y <= 24; y++) { const h = Math.sqrt(Math.max(0, 1 - (y * y) / 590)), q = Math.round(h * w); R(PX - q, SY + y, q * 2 + 1, 1, w < 4 ? "#6C8EF5" : yes ? MNL : "#A9C8FA"); }
        /* the agent */
        const hold = [PX + 5, 98], f = 130; const pg = rd ? 1 : 0; robo(K, RX, f, SK, { d: t < W0 && t > 1 ? -1 : -1, ey: rd ? 2 : tp ? -1 : pt ? 2 : 0, happy: t > T1 + 0.4 ? 1 : 0, aL: tp ? [PX + 5 + Math.round(Math.abs(Math.cos(rad)) * 3), 92 + Math.round(Math.sin(rad) * 3)] : pt ? [RX - 20, 124] : rd ? [RX - 8, f - 12] : hold, aR: rd ? [RX + 8, f - 12] : undefined });
        /* the folder at the foot of the post */
        const op = eio(t, OPN, OPN + 0.35), FX = PX - 13, FYY = 136, g = eio(t, PG0, PG1), wh = rd || (t > PG1 && false);
        R(FX - 2, FYY + 10, 34, 2, "rgba(38,34,46,0.18)"); box(FX + 2, FYY - 3, 12, 5, "#B69CFF"); box(FX, FYY, 30, 11, "#B69CFF");
        if (op > 0) { const pin = g >= 1 && !rd; if (pin || (g >= 1 && false)) { box(FX + 4, FYY - 7, 22, 14, "#FFE08C"); R(FX + 7, FYY - 4, 14, 1, "#B98F2E"); R(FX + 7, FYY - 1, 10, 1, "#B98F2E"); } const e = Math.round(op * 5); poly(K, [[FX, FYY + 10], [FX + 29, FYY + 10], [FX + 29 + e, FYY + 1 + e * 0.6], [FX + e, FYY + 1 + e * 0.6]], "#D6C8FF"); } else R(FX + 1, FYY + 1, 28, 1, "#D6C8FF");
        /* the page while the agent reads it */
        if (rd) { box(RX - 11, f - 21, 23, 16, "#FFE08C"); R(RX - 8, f - 17, 16, 1, "#B98F2E"); R(RX - 8, f - 13, 12, 1, "#B98F2E"); [-11, 11].forEach((q) => { pxDisc(K, RX + q, f - 11, 3, OUTL); pxDisc(K, RX + q, f - 11, 2, SK.l); }); }
        /* the person */
        const n = "jim", s0 = t < 0.8 ? lerp(-40, 58, oc(cl(t / 0.8))) : 58, press = [[1.1, 1.6], [2.1, 2.6], [3.1, 3.8]].reduce((v, [p, q]) => v + eio(t, p, q) - eio(t, q + 0.05, q + 0.4), 0), step = two ? 0 : eio(t, 1.8, 2.1) * 4 + eio(t, 2.8, 3.1) * 7;
        const mx = Math.round(two ? (t < PE ? 66 + jig : lerp(66, 54, eio(t, PE + 0.1, PE + 0.5))) : s0 + step + press * 2), my = 70 - walk(t, t < 0.8); R(mx + 2, 134, 34, 2, "rgba(38,34,46,0.18)"); fig(K, n, mx, my, 1, 0); if (two && t < PG1) flat(K, n, mx, my);
        const S0 = [mx + 5, my + 45], S1 = [mx + 31, my + 45], both = two ? t < PE : t > 2 && t < 4.1, one = two ? 0 : t > 0.9; const th = eio(t, OPN - 0.35, OPN - 0.05);
        if (both) { armW(K, n, S1, [PX - 6, 100]); armW(K, n, [mx + 24, my + 45], [PX - 6, 110]); } else if (one && t < 4.1) armW(K, n, S1, [PX - 6, 103]); else if (t > OPN - 0.35 && t < PG1 + 0.35) { const bk2 = eio(t, PG1, PG1 + 0.3), p = t < PG0 ? [lerp(mx + 38, FX + 2, th), lerp(my + 56, FYY, th)] : [lerp(FX + 2, mx + 38, bk2), lerp(FYY - 2, my + 56, bk2)]; if (t > OPN + 0.2 && g < 1) { const x = lerp(mx + 34, FX + 4, g), y = lerp(104, FYY - 7, g) - Math.sin(g * Math.PI) * 8; box(x, y, 22, 14, "#FFE08C"); R(x + 3, y + 3, 14, 1, "#B98F2E"); R(x + 3, y + 6, 10, 1, "#B98F2E"); armW(K, n, S1, [x + 2, y + 10]); } else armW(K, n, S1, p); }
        /* thinking */
        if (t > TH && t < OPN - 0.2) [[mx + 31, my - 2, 2], [mx + 30, my - 9, 3], [mx + 22, my - 18, 6]].forEach(([x, y, q], i) => { if (t > TH + i * 0.12) { pxDisc(K, x, y, q, OUTL); pxDisc(K, x, y, q - 1, "#FFFFFF"); if (i === 2) { R(x - 3, y, 2, 2, "#8E949E"); R(x, y, 2, 2, "#8E949E"); R(x + 3, y, 2, 2, "#8E949E"); } } });
      };
      /* a soft wipe from left to right: the start again behind it, the end of the first try before it */
      return pxStage(svg, api, (K, t) => { if (!w1(t)) return scene(K, t); const x = wx(t); scene(clip(K, x, SW), W0 - 0.01); scene(clip(K, 0, x), W1); K.R(x - 7, 0, 14, SH, "#FFFFFF"); [-10, 9].forEach((d) => K.R(x + d, 0, 2, SH, "#FFFFFF")); }, (g) => {
        const N = el("g", {}, g), Y = el("g", {}, g); word(N, 0, 0, "no", 62); word(Y, 0, 0, "yes", 54); const A = mpl(g, "no new fact", { size: 20 }).g, B = mpl(g, "new fact", { size: 22, fill: "#FFE08C" }).g;
        return (t) => { const wi = w1(t), x = wx(t), a = ang(wi ? (x < 112 ? W0 - 0.01 : W1) : t), c = Math.cos((a * Math.PI) / 180), k = Math.abs(c) < 0.12 || (wi && x > 82 && x < 142) ? 0 : 1; put(N, PX * 4 + 2, SY * 4, Math.max(0.01, c), 1); see(N, c > 0 ? k : 0); put(Y, PX * 4 + 2, SY * 4, Math.max(0.01, -c), 1); see(Y, c < 0 ? k : 0); if (t < W0 || (wi && x < 44)) popPut(A, t, 4.1, 304, 568); else see(A, 0); popPut(B, t, PG1 + 0.1, 304, 568); };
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
