/* Bright coded scenes for "Karpathy LLM wiki". Vanilla JS, no library.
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
  const giant = (K, n, x, y, rows = 32) => {
    const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); };
    for (let j = 0; j < rows; j++) for (let i = 0; i < 18; i++) {
      const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1);
      const q = [c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p, d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p];
      q.forEach((v, k) => { if (v) K.P(x + i * 2 + (k % 2), y + j * 2 + (k > 1 ? 1 : 0), v); });
    }
  };
  const look = (K, x, y, d, s = 1, up = 0) => [5, 10].forEach((c) => { K.R(x + c * s, y + 9 * s, 2 * s, s, "#FAF8F4"); K.R(x + (d > 0 ? c + 1 : c) * s, y + 9 * s - up, s, s, OUTL); });
  const hand = (K, n, b) => K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10));
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); hand(K, n, b); };
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", GLS = "#EAF6FF";
  const clip = (K, x0, y0, x1, y1) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.max(x, x0), b = Math.max(y, y0), c = Math.min(x + w, x1), d = Math.min(y + h, y1); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, YE = { c: "#FFD978", l: "#FFF3CC" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  const star = (K, x, y, c = "#FFCA54") => { K.R(x, y - 1, 1, 3, c); K.R(x - 1, y, 3, 1, c); };
  /* the people of this page: three cast members in other clothes */
  const dress = (base, key, m) => { const p = CAST[base].p.slice(); Object.keys(m).forEach((i) => (p[+i] = m[i])); CAST[key] = { r: CAST[base].r, p }; };
  dress("angela", "ana", { 12: "#6C8EF5", 13: "#4F6FD8", 14: "#FFFFFF" });
  dress("stanley", "sam", { 12: "#B69CFF", 13: "#8F78E0", 14: "#FFFFFF" });
  dress("kelly", "kim", { 14: "#7FD8AE", 15: "#BFF0D8", 16: "#5FC296" });
  const MI = { c: "#7FD8AE", l: "#DDF7EA" }, YLW = "#FFDF45", LLC = "#B69CFF", GRY = "#B8C0CE", TWG = "#3F9E76";
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, step lifts one foot, hd lowers the head for a nod */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, step = 0, hd = 0 } = o; cx = Math.round(cx); foot = Math.round(foot); const H = foot + hd;
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28; if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); R(cx, H - 45, 1, 5, OUTL); pxDisc(K, cx, H - 46, 2, OUTL); R(cx - 1, H - 47, 3, 3, YLW);
    [cx - 15, cx + 13].forEach((x) => rbox(x, H - 34, 3, 8, YLW)); rbox(cx - 13, H - 41, 27, 22, C.c); R(cx - 12, H - 40, 25, 1, C.l); rbox(cx - 11, H - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, H - 32, OUTL); R(x + 1, H - 33, 1, 1, OUTL); P(x + 2, H - 32, OUTL); } else { R(x, H - 34 - up, 3, 4, OUTL); P(x, H - 34 - up, "#FFFFFF"); } });
    if (o.think) R(cx - 2 + d, H - 26, 5, 1, OUTL); else { R(cx - 2 + d, H - 26, 5, 1, OUTL); P(cx - 3 + d, H - 27, OUTL); P(cx + 3 + d, H - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, H - 28, 2, 1, C.l)); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  const knob = (K, x, y, C) => { pxDisc(K, Math.round(x), Math.round(y), 3, OUTL); pxDisc(K, Math.round(x), Math.round(y), 2, C.l); };
  /* a sheet of paper with grey bars: x, y its left top corner, n how many bars */
  const sheet = (K, x, y, w, h, o = {}) => { x = Math.round(x); y = Math.round(y); const { c = "#FFFFFF", b = GRY, n = Math.floor((h - 4) / 3) } = o; K.box(x, y, w, h, c); for (let j = 0; j < n; j++) K.R(x + 2, y + 3 + j * 3, w - 4 - (j % 3 === 2 ? 3 : j % 3 === 1 ? 1 : 0), 1, b); };
  const pencil = (K, x, y) => { x = Math.round(x); y = Math.round(y); seg1(K, [x, y], [x + 7, y - 9], OUTL, 4); seg1(K, [x + 1, y - 2], [x + 7, y - 9], YLW, 2); K.R(x - 1, y, 2, 2, OUTL); };
  const ladder = (K, x, y0, f, w = 15, st = 11) => { const { R } = K; [-1, 1].forEach((k) => { seg1(K, [x + k * (w - 3), y0], [x + k * w, f], OUTL, 5); seg1(K, [x + k * (w - 3), y0 + 1], [x + k * w, f - 1], "#DDB98D", 3); }); for (let y = f - st; y > y0 + 4; y -= st) { const h = Math.round(w - 3 * ((f - y) / (f - y0))); R(x - h, y - 1, h * 2 + 1, 5, OUTL); R(x - h, y, h * 2 + 1, 3, "#EBCFA3"); } };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      /* the pages of the crown, and the twigs that make them one web */
      const N = [[139, 19], [165, 14], [191, 20], [113, 36], [139, 41], [165, 36], [191, 42], [216, 37], [101, 58], [126, 62], [152, 60], [178, 62], [203, 61], [116, 80], [142, 82], [180, 83], [205, 80]];
      const E = [[0, 1], [1, 2], [0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6], [2, 7], [3, 4], [4, 5], [5, 6], [6, 7], [3, 8], [3, 9], [4, 9], [4, 10], [5, 10], [5, 11], [6, 11], [6, 12], [7, 12], [8, 9], [9, 10], [10, 11], [11, 12], [8, 13], [9, 13], [9, 14], [10, 14], [11, 15], [12, 15], [12, 16], [13, 14], [15, 16]];
      const D = [[160, 44, 39], [128, 40, 28], [192, 40, 28], [108, 54, 21], [212, 54, 21], [122, 72, 20], [198, 72, 20], [146, 78, 16], [176, 78, 16]];
      return pxHero16(svg, "Karpathy LLM wiki", (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, s1 = Math.round(Math.sin(w4)), FL = 106;
        hall(K, AW, AH, FL, "#EAF5FF", "#FFFDF6", "#D9EAF8"); R(0, 0, AW, 3, "#FFFFFF");
        [[8, 12], [272, 12]].forEach(([x, y]) => { pane(K, x, y, 40, 40); R(x - 3, y + 40, 46, 4, OUTL); R(x - 2, y + 41, 44, 2, "#DDB98D"); });
        ell(K, 160, 139, 52, 3, SHD); ell(K, 83, 133, 20, 2, SHD); ell(K, 262, 134, 20, 2, SHD);
        /* the open box: its back, and the papers in it */
        poly(K, [[116, 118], [124, 108], [196, 108], [204, 118]], "#B98B62");
        [[120, 104, 13, 20], [134, 101, 13, 20], [172, 101, 13, 20], [187, 104, 13, 20], [147, 106, 12, 18], [160, 106, 12, 18]].forEach(([x, y, w, h], i) => sheet(K, x, y, w, h, { c: i % 2 ? "#FFFFFF" : "#F4F8FF" }));
        /* the crown, light mint */
        D.forEach(([x, y, r]) => pxDisc(K, x, y, r + 1, OUTL)); D.forEach(([x, y, r]) => pxDisc(K, x, y, r, "#A5E8CB")); [[152, 36, 32], [124, 36, 21], [188, 36, 21], [106, 50, 15], [208, 50, 15]].forEach(([x, y, r]) => pxDisc(K, x, y, r, "#C9F4E0"));
        /* roots, trunk and the big branches */
        const RT = [[[155, 98], [143, 106], [133, 120]], [[158, 99], [153, 109], [150, 121]], [[163, 99], [168, 109], [170, 121]], [[166, 98], [178, 106], [187, 120]]], BR = [[[157, 88], [150, 78], [142, 68]], [[163, 88], [171, 78], [178, 66]], [[160, 86], [160, 62], [164, 46]], [[156, 86], [138, 82], [122, 74]], [[164, 86], [184, 84], [199, 74]]];
        [[OUTL, 7], [MNT, 5]].forEach(([c, w]) => { RT.forEach(([a, b, d]) => { seg1(K, a, b, c, w); seg1(K, b, d, c, w); }); }); [[OUTL, 5], [MNT, 3]].forEach(([c, w]) => { BR.forEach(([a, b, d]) => { seg1(K, a, b, c, w); seg1(K, b, d, c, w); }); });
        poly(K, [[153, 84], [167, 84], [168, 101], [152, 101]], MNT); R(153, 84, 14, 18, MNT); R(163, 86, 3, 15, MND); R(155, 86, 2, 13, "#BFF0D8"); R(154, 82, 12, 4, MNT); R(150, 100, 20, 3, MNT);
        /* the web of twigs, then the pages on it */
        E.forEach(([a, b]) => seg1(K, N[a], N[b], TWG, 2)); seg1(K, N[7], [237, 36], TWG, 2);
        N.forEach(([x, y], i) => { const b = i % 4 === 1 && s1 > 0 ? 1 : 0; sheet(K, x - 6, y - 7 + b, 13, 15, { n: 4 }); });
        /* the front of the box with its flaps folded out */
        [[134, 116, 15], [160, 114, 14], [176, 117, 13]].forEach(([x, y, w]) => sheet(K, x, y, w, 12, { n: 2 }));
        poly(K, [[116, 118], [106, 125], [104, 120], [114, 112]], "#EBCB9C"); poly(K, [[204, 118], [214, 125], [216, 120], [206, 112]], "#EBCB9C");
        rbox(115, 118, 90, 23, "#DDB98D"); R(116, 119, 88, 2, "#F2DDBD"); R(116, 137, 88, 3, "#C9A57A"); rbox(150, 126, 20, 5, "#C29468", "#A37853");
        /* the person leans on the box with the next paper and looks up */
        { const n = "ana", x = 65, y = 68; giant(K, n, x, y); [10, 20].forEach((a) => { R(x + a, y + 16, 5, 5, "#FAF8F4"); R(x + a + 3, y + 16, 2, 3, OUTL); }); K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); const m = "#9E5650"; [10, 24].forEach((a) => R(x + a, y + 24, 2, 2, m)); R(x + 12, y + 25, 12, 1, m); R(x + 12, y + 26, 12, 2, "#FFFFFF"); R(x + 13, y + 28, 10, 2, "#7A4A5C"); R(x + 15, y + 30, 6, 1, "#7A4A5C"); [8, 25].forEach((a) => R(x + a, y + 21, 3, 2, "#F7B9C4"));
          armW(K, n, [x + 31, y + 45], [117, 116]); const h = [x - 6, y + 34 + s1]; sheet(K, h[0] - 9, h[1] - 19, 14, 18); armW(K, n, [x + 5, y + 45], h); }
        /* the small agent on the ladder clips one more page to a twig */
        ladder(K, 262, 24, 134); { const cx = 262, f = 91, b = s1 > 0 ? 1 : 0; sheet(K, 230, 37 + b, 13, 15, { n: 4 }); robo(K, cx, f, SK, { d: -2, aL: [245, 53 + b], aR: [cx + 14, f - 13] }); knob(K, 245, 53 + b, SK); rbox(233, 28 + b, 7, 14, YLW); R(236, 36 + b, 1, 5, OUTL); R(233, 33 + b, 7, 2, "#8E949E"); R(234, 29 + b, 1, 4, "#FFF3B0"); }
      });
    },
  };
  /* the same painter, hung on a nail: every row moves sideways by its distance from the nail */
  const hung = (K, oy, k) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = 0; j < h; j++) K.R(x + Math.round((y + j - oy) * k), y + j, w, 1, this.fillStyle); } });
  const lens = (K, x, y, r, h, ink) => { x = Math.round(x); y = Math.round(y); const a = Math.atan2(h[1] - y, h[0] - x), e = [x + Math.cos(a) * r, y + Math.sin(a) * r]; seg1(K, e, h, OUTL, 5); seg1(K, e, h, LLC, 3); pxDisc(K, x, y, r + 1, OUTL); pxDisc(K, x, y, r, LLC); pxDisc(K, x, y, r - 1, OUTL); pxDisc(K, x, y, r - 2, ink ? "#FFF3CF" : "#EAF6FF"); if (ink) { const Z = r - 4; [-3, 1].forEach((q, i) => K.R(x - Z, y + q, Z * 2 - i * 2, 2, "#9A8F78")); } K.R(x - 3, y - r + 3, 3, 1, "#FFFFFF"); };
  SC.museum = {
    dur: 16, still: 15,
    build(svg, api) {
      const L = { a: "raw/ your sources", b: "the rules", c: "wiki/ its pages" }, F = 139;
      const W0 = 0.2, W1 = 1.5, RA = 2, RB = 2.8, RC = 3.1, SG = 2.85, LU = 3.5, ND = 4.5, BK = 5.3, BE = 5.7, LN = 6, LE = 8.2, GO = 8.4, UP = 9.3, WR = 9.9, WE = 12, TH = 12.4, TE = 13.4;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K;
        hall(K, SW, SH, 122, "#F1ECFF", "#FCFAFF", "#E4DCF8", ["#EFE6D6", "#DCCFB8"]);
        [[18, 10], [148, 6]].forEach(([x, y]) => { pane(K, x, y, 40, 28); R(x - 2, y + 28, 44, 3, OUTL); R(x - 1, y + 29, 42, 1, "#DDB98D"); });
        /* the glass case: nothing in here ever depends on the time */
        ell(K, 42, 141, 40, 2, SHD); rbox(4, 110, 76, 30, "#DDB98D"); R(5, 111, 74, 2, "#F2DDBD"); R(5, 137, 74, 2, "#C29468"); rbox(8, 70, 68, 41, "#F4FAFF"); R(9, 106, 66, 4, "#CDB8FF"); R(9, 106, 66, 1, "#E6DEFF");
        [[13, 80], [34, 79], [55, 80]].forEach(([x, y], i) => { sheet(K, x, y, 16, 26, { c: "#FFF1C9", b: "#B9AE95", n: 7 }); for (let j = 0; j < 4; j++) { R(x + 12 + j, y + j, 4 - j, 1, "#F4FAFF"); R(x + 12, y + j, j, 1, "#EBD9A4"); P(x + 12 + j, y + j, OUTL); } R(x + 11, y + 1, 1, 4, "#EBD9A4"); if (i === 1) rbox(x + 3, y + 12, 8, 6, "#BFE3FA", "#B9AE95"); });
        seg1(K, [68, 74], [73, 79], "#FFFFFF", 1); seg1(K, [11, 79], [16, 74], "#FFFFFF", 1); rbox(6, 66, 72, 5, "#CDE6FA"); R(7, 67, 70, 1, "#FFFFFF");
        /* the framed sign on its nail: it swings as one piece */
        { const q = t > SG && t < SG + 2 ? Math.round(Math.sin((t - SG) * 9) * 3 * (1 - (t - SG) / 2)) : 0, up = Math.abs(q) > 1 ? -1 : 0; seg1(K, [106, 5], [94 + q, 13 + up], OUTL, 1); seg1(K, [106, 5], [118 + q, 13 + up], OUTL, 1); rbox(86 + q, 12 + up, 41, 25, "#C29468"); box(88 + q, 14 + up, 37, 21, "#FFFFFF"); [17, 22, 27].forEach((y, i) => { rbox(91 + q, y + up, 4, 4, [MNT, YLW, BLU][i]); R(98 + q, y + 1 + up, 22 - i * 4, 2, "#8E9BB3"); }); pxDisc(K, 106, 5, 1, OUTL); }
        /* the easel with the open scrapbook */
        ell(K, 168, 136, 28, 1, SHD); [[[155, 92], [147, 134]], [[180, 92], [188, 134]]].forEach(([a, b]) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, "#DDB98D", 3); }); rbox(143, 92, 50, 5, "#DDB98D");
        rbox(136, 42, 62, 51, LLC); R(138, 44, 58, 47, "#FFFDF4"); R(166, 43, 2, 49, "#CFC6E6"); R(168, 44, 1, 47, "#EFEAF8"); R(165, 44, 1, 47, "#EFEAF8");
        const old = (x, y, c) => { sheet(K, x, y, 20, 16, { n: 0 }); R(x + 1, y + 1, 18, 3, c); [6, 9, 12].forEach((q, i) => R(x + 3, y + q, 14 - i * 3, 1, GRY)); };
        old(173, 48, "#BFE3FA"); old(173, 71, "#E6DEFF"); seg1(K, [191, 63], [191, 72], MND, 2); [[191, 62], [191, 72]].forEach(([x, y]) => pxDisc(K, x, y, 1, TWG));
        /* the new page, written line by line */
        const wr = run1(t, WR, WE); if (t > WR - 0.25) { const k = cl((t - WR + 0.25) / 0.25); box(141, 53, 21, Math.max(2, Math.round(28 * k)), "#FFFFFF"); if (k >= 1) { R(142, 54, 19, 3, "#BFF0D8"); for (let i = 0; i < 6; i++) { const q = cl(wr * 6 - i); if (q > 0) R(144, 60 + i * 3, Math.max(1, Math.round((15 - (i % 3) * 3) * q)), 1, "#6C8EF5"); } } }
        const th = run1(t, TH, TE); if (th > 0) { const a = [158, 55], b = [175, 73], n = 30; for (let i = 0; i <= n * th; i++) { const u = i / n, x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * 7; R(Math.round(x), Math.round(y), 2, 2, i % 2 ? MNT : MND); } pxDisc(K, a[0], a[1], 1, TWG); if (th >= 1) pxDisc(K, b[0], b[1], 1, TWG); }
        /* the stool */
        ell(K, 119, 140, 16, 1, SHD); rbox(107, 127, 26, 5, "#CDB8FF"); [109, 126].forEach((x) => rbox(x, 131, 5, 9, LLC));
        /* the agent */
        const go = mov(t, GO, UP - 0.2), hop = run1(t, UP - 0.2, UP + 0.15), cx = t < GO ? lerp(222, 113, mov(t, W0, W1)) : lerp(113, 119, go), ft0 = hop > 0 ? lerp(F, 127, hop) - Math.sin(hop * Math.PI) * 7 : F, walk = t > W0 && t < W1;
        const nod = t > ND && t < ND + 0.8 && Math.floor((t - ND) * 5) % 2 === 0 ? 2 : 0, rest = [cx - 13, ft0 - 8], restR = [cx + 13, ft0 - 8];
        let aL = rest, aR = restR, d = 0, up = 0;
        /* the left hand goes for a paper, meets the glass, goes back */
        const bump = [80, 96]; if (t > RA && t < BE) { const a = mov(t, RA, RB), b = mov(t, BK, BE), sh = t > RB && t < RC ? Math.sin((t - RB) / (RC - RB) * Math.PI) * 4 : 0; aL = t < BK ? [lerp(rest[0], bump[0], a) + sh, lerp(rest[1], bump[1], a)] : [lerp(bump[0], rest[0], b), lerp(bump[1], rest[1], b)]; if (t > RC && t < BK) aL = [bump[0] + 4, bump[1] + 1]; }
        /* the magnifying glass: in the right hand first, in the left one to look */
        const look1 = mov(t, BE, LN), back = mov(t, LE, LE + 0.3), lh = [97, 111]; let lz = null;
        if (t < BE) { aR = [cx + 17, ft0 - 12]; lz = [aR[0] + 8, aR[1] - 12, aR]; }
        else if (t < GO) { const u = Math.min(look1, 1 - back); aL = [lerp(rest[0], lh[0], u), lerp(rest[1], lh[1], u)]; lz = [lerp(aL[0] - 9, 88, u), lerp(aL[1] - 10, 98 + Math.sin(t * 3), u), aL]; }
        else { aL = [cx - 16, ft0 - 8]; lz = [aL[0] - 9, aL[1] - 10, aL]; }
        if (walk || t < W1) d = -2; else if (t < SG) d = -2; else if (t < LU) d = -1; else if (t < ND + 0.8) { d = 0; up = 2; } else if (t < GO) d = -2; else d = 2;
        const pen = t > UP + 0.2 && t < TE + 0.2; if (pen) { const w = t < WR ? 0 : t < WE ? wr * 6 : 0, i = Math.min(5, Math.floor(w)), q = w - i; aR = t < WR ? [lerp(restR[0], 147, mov(t, UP + 0.2, WR)), lerp(restR[1], 64, mov(t, UP + 0.2, WR))] : t < WE ? [146 + q * (15 - (i % 3) * 3), 65 + i * 3] : t < TH ? [lerp(155, 158, mov(t, WE, TH)), lerp(80, 60, mov(t, WE, TH))] : [lerp(158, 175, th), lerp(60, 78, th) + Math.sin(th * Math.PI) * 7]; }
        else if (t >= TE + 0.2) { const u = mov(t, TE + 0.2, TE + 0.6); aR = [lerp(175, restR[0], u), lerp(78, restR[1], u)]; }
        ell(K, Math.round(cx), t > UP ? 128 : 141, 13, 1, SHD); robo(K, cx, ft0, SK, { d, up, hd: nod, step: walk || (go > 0 && go < 1) ? ft(t, 1) : 0, aL, aR, happy: t > TE + 0.4 });
        if (lz) { lens(K, lz[0], lz[1], 8, lz[2], t > LN - 0.1 && t < LE + 0.1); knob(K, lz[2][0], lz[2][1], SK); }
        if (pen && t < TH) { pencil(K, aR[0] - 2, aR[1] - 3); knob(K, aR[0], aR[1], SK); } else if (pen) knob(K, aR[0], aR[1], SK);
        if (t > RB && t < RB + 0.7) { const u = (t - RB) / 0.7; [[1, -11], [7, -9], [10, -3]].forEach(([a, b]) => star(K, Math.round(80 + a * (0.7 + u)), Math.round(96 + b * (0.7 + u)), BLU)); }
      }, (g) => {
        const A = mpl(g, L.a, { size: 18, fill: "#FFFFFF" }).g, B = mpl(g, L.b, { size: 18, fill: PYL }).g, C = mpl(g, L.c, { size: 18, fill: MNL }).g;
        return (t) => { popPut(A, t, 0.5, 42 * 4, 125 * 4); popPut(B, t, LU - 0.1, 106 * 4, 44 * 4); popPut(C, t, WR + 0.3, 167 * 4, 144 * 4); };
      });
    },
  };
  /* the agent once more, small enough for a tiny boat: only what shows over the rim. b is the rim */
  const mini = (K, cx, b, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0 } = o; cx = Math.round(cx); b = Math.round(b);
    const limb = (k, to) => { if (!to) return; const a = [cx + k * 5, b - 4]; seg1(K, a, to, OUTL, 4); seg1(K, a, to, C.c, 2); pxDisc(K, Math.round(to[0]), Math.round(to[1]), 2, OUTL); pxDisc(K, Math.round(to[0]), Math.round(to[1]), 1, C.l); };
    rbox(cx - 6, b - 7, 13, 10, C.c); R(cx, b - 24, 1, 4, OUTL); pxDisc(K, cx, b - 25, 1, OUTL); P(cx, b - 25, YLW); [cx - 12, cx + 10].forEach((x) => rbox(x, b - 16, 3, 6, YLW)); rbox(cx - 10, b - 21, 21, 15, C.c); R(cx - 9, b - 20, 19, 1, C.l); rbox(cx - 8, b - 18, 17, 10, "#FFFFFF", "#FFFFFF");
    [cx - 4 + d, cx + 3 + d].forEach((x) => { if (happy) { P(x - 1, b - 13, OUTL); R(x, b - 14, 1, 1, OUTL); P(x + 1, b - 13, OUTL); } else R(x, b - 16 - up, 2, 4, OUTL); }); R(cx - 1 + d, b - 10, 3, 1, OUTL); P(cx - 2 + d, b - 11, OUTL); P(cx + 2 + d, b - 11, OUTL); limb(-1, aL); limb(1, aR);
  };
  SC.pond = {
    dur: 17, still: 8.4,
    build(svg, api) {
      const L = { a: "one new source", b: "pages it touches", c: "your yes first" }, PX = 122, PY = 96, RX = 73, RY = 48;
      const DR = 1.2, SP = 2.3, GL = [3.4, 3.7, 4, 4.3], QU = 5.3, TH = 6.5, EN = 8.9, V0 = 9.2, VS = 1.4;
      const BACK = [[80, 66], [108, 58], [137, 58], [165, 66]], FRONT = [[77, 110], [105, 119], [138, 119], [166, 110]], S = [96, 83], HOME = [148, 100], ORD = [3, 2, 1, 0], WAIT = "#B9D08F", BANK = "#DDF1CC";
      const wet = (x, y) => ((x - PX) / RX) ** 2 + ((y - PY) / RY) ** 2 < 0.97;
      const ring = (K, cx, cy, rx, c) => { const n = Math.ceil(rx * 7); for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, x = Math.round(cx + Math.cos(a) * rx), y = Math.round(cy + Math.sin(a) * rx * 0.55); if (wet(x, y)) K.R(x, y, 1, 1, c); } };
      const pad = (K, [x, y], c, l, bob, line) => { y += bob; ell(K, x, y + 2, 13, 8, "rgba(60,110,160,0.25)"); ell(K, x, y, 13, 8, OUTL); ell(K, x, y, 12, 7, c); [[-10, -3], [-9, 3], [10, -3], [10, 3], [-2, -6], [-4, 6]].forEach(([a, d]) => seg1(K, [x, y], [x + a, y + d], l, 1)); poly(K, [[x + 2, y + 2], [x + 8, y + 8], [x + 1, y + 9]], "#A9DAF8", null); seg1(K, [x + 2, y + 2], [x + 8, y + 6], OUTL, 1); seg1(K, [x + 2, y + 2], [x + 1, y + 8], OUTL, 1); poly(K, [[x - 8, y + 2], [x - 5, y - 6], [x + 8, y - 6], [x + 5, y + 2]], "#FFFFFF"); K.R(x - 3, y - 4, 8, 1, GRY); K.R(x - 4, y - 2, 8, 1, GRY); if (line > 0) K.R(x - 5, y, Math.max(1, Math.round(9 * line)), 2, BLU); };
      const thumbUp = (K, x, y) => { x = Math.round(x); y = Math.round(y); const s = tint("sam", 8, 10); K.rbox(x - 4, y - 10, 5, 8, s); K.rbox(x - 5, y - 4, 11, 9, s); K.R(x - 3, y - 5, 3, 3, s); [-1, 1, 3].forEach((q) => K.R(x + 1, y + q - 1, 4, 1, OUTL)); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K;
        /* the courtyard: a bright wall with round windows, a hedge, a lawn */
        K.vgrad(0, 0, SW, 34, "#FFF9E8", "#FFFDF6", 4); for (let x = 60; x < 196; x += 34) { pxDisc(K, x + 8, 12, 8, "#C29468"); R(x, 12, 17, 13, "#C29468"); pxDisc(K, x + 8, 12, 6, "#CDE9FC"); R(x + 2, 12, 13, 11, "#CDE9FC"); R(x + 8, 5, 1, 18, "#C29468"); R(x - 1, 25, 19, 2, "#DDB98D"); }
        for (let i = 0; i < 17; i++) pxDisc(K, i * 13 - 2, 35, 7, i % 2 ? "#A5E8CB" : "#BFF0D8"); R(0, 37, SW, SH - 37, BANK); for (let i = 0; i < 34; i++) { const x = (i * 53) % 198, y = 46 + ((i * 37) % 100); R(x, y, 1, 2, "#B9DFA6"); R(x + 2, y + 1, 1, 1, "#B9DFA6"); }
        /* the pond with its stone rim */
        for (let y = -RY - 4; y <= RY + 4; y++) { const q = (r, h) => Math.round(r * Math.sqrt(Math.max(0, 1 - (y * y) / (h * h)))), a = q(RX + 4, RY + 4.4), c = Math.abs(y) > RY + 3 ? 0 : Math.max(0, q(RX + 3, RY + 3.4)); R(PX - a, PY + y, a * 2 + 1, 1, OUTL); if (c) R(PX - c, PY + y, c * 2 + 1, 1, "#E9EDF5"); } ell(K, PX, PY + 1, RX + 1, RY + 1, "#B9C4D8"); ell(K, PX, PY, RX, RY, "#A9DAF8"); ell(K, PX - 6, PY - 6, RX - 16, RY - 12, "#B9E3FB");
        for (let i = 0; i < 12; i++) { const x = 58 + ((i * 41) % 126), y = 62 + ((i * 29) % 74), w = 5 + Math.round(Math.sin(t * 1.4 + i)); if (wet(x, y) && wet(x + 8, y)) R(x, y, w, 1, "#DDF2FF"); }
        /* the rings from the paper */
        if (t > SP && t < SP + 4.2) for (let i = 0; i < 4; i++) { const u = (t - SP - i * 0.45) / 2.6; if (u > 0 && u < 1) { ring(K, S[0], S[1], 8 + u * 74, "#FFFFFF"); ring(K, S[0], S[1], 7 + u * 74, "#E4F5FF"); } }
        /* the four pads that never change */
        BACK.forEach((p) => pad(K, p, WAIT, "#CBDEA6", 0, 0));
        /* where the boat is: at home, then behind each of the four pads in turn */
        const v = (t - V0) / VS, iv = Math.floor(v), stops = ORD.map((i) => [FRONT[i][0] + [4, 0, 0, -4][i], FRONT[i][1] - 8]); let bx = HOME[0], by = HOME[1], at = -1, wr = 0, mv = 0;
        if (t >= V0) { if (iv >= 4) { [bx, by] = stops[3]; } else { const a = iv ? stops[iv - 1] : HOME, b = stops[iv], f = v - iv, m = io(cl(f / 0.42)); bx = lerp(a[0], b[0], m); by = lerp(a[1], b[1], m); mv = f < 0.42; if (f > 0.42) { at = ORD[iv]; wr = cl((f - 0.5) / 0.36); } } } by += Math.round(Math.sin(t * 2) * 0.6);
        /* the paper: from the hand to the water, and it floats there until the boat sets off */
        const fall = run1(t, DR, SP), sink = run1(t, EN, EN + 0.5);
        if (t >= SP && sink < 1) { const y = S[1] + Math.round(Math.sin(t * 2.4)) + Math.round(sink * 4), Z = clip(K, 0, 0, SW, S[1] + 5); poly(Z, [[S[0] - 10, y + 4], [S[0] - 6, y - 4], [S[0] + 10, y - 4], [S[0] + 6, y + 4]], "#FFFFFF"); Z.R(S[0] - 5, y - 2, 11, 1, "#6C8EF5"); Z.R(S[0] - 6, y, 10, 1, "#6C8EF5"); Z.R(S[0] - 7, y + 2, 7, 1, "#6C8EF5"); }
        if (t > SP && t < SP + 0.6) { const u = (t - SP) / 0.6; [[-9, -9], [-3, -14], [4, -13], [10, -8]].forEach(([a, b]) => { const y = S[1] + b * Math.sin(u * Math.PI) - 2; pxDisc(K, Math.round(S[0] + a * (0.6 + u * 0.7)), Math.round(y), 2, OUTL); pxDisc(K, Math.round(S[0] + a * (0.6 + u * 0.7)), Math.round(y), 1, "#DDF2FF"); }); }
        /* the boat and its agent */
        const qu = t > QU ? Math.min(mov(t, QU, QU + 0.4), 1 - mov(t, EN - 0.1, EN + 0.2)) : 0, b = Math.round(by) - 6, X = Math.round(bx), done = t > V0 + 4 * VS;
        ell(K, X, b + 9, 20, 3, "rgba(60,110,160,0.25)"); poly(K, [[X - 19, b - 2], [X + 19, b - 2], [X + 14, b + 3], [X - 14, b + 3]], "#8F78E0");
        const oar = (k) => { const w = mv ? Math.sin(t * 9) : Math.sin(t * 1.5) * 0.3, a = [X + k * 5, b - 3 + Math.round(w * 0.6)], e = [X + k * (24 + w * 2), b + 7 - w * 2]; seg1(K, a, e, OUTL, 3); seg1(K, a, e, "#C29468", 1); seg1(K, [X + k * 8, b - 5], a, OUTL, 3); seg1(K, [X + k * 8, b - 5], a, SK.c, 1); pxDisc(K, a[0], a[1], 2, OUTL); pxDisc(K, a[0], a[1], 1, SK.l); const x = Math.round(e[0]), y = Math.round(e[1]); poly(K, [[x - k * 3, y - 3], [x + k * 5, y - 1], [x + k * 6, y + 3], [x - k * 1, y + 2]], "#FFFFFF"); };
        const cardP = [X - 21, b - 14]; mini(K, X, b, SK, { d: qu > 0.2 || t < V0 ? -1 : 0, up: 0, happy: done && t > V0 + 4 * VS + 0.2, aL: qu > 0 ? [lerp(X - 6, X - 15, qu), lerp(b - 5, b - 11, qu)] : undefined });
        poly(K, [[X - 21, b - 3], [X - 15, b], [X + 15, b], [X + 21, b - 3], [X + 15, b + 9], [X - 15, b + 9]], LLC); R(X - 15, b + 6, 31, 2, "#8F78E0"); seg1(K, [X - 21, b - 3], [X - 15, b], OUTL, 3); seg1(K, [X - 15, b], [X + 15, b], OUTL, 3); seg1(K, [X + 15, b], [X + 21, b - 3], OUTL, 3); seg1(K, [X - 20, b - 3], [X - 15, b], "#F2DDBD", 1); seg1(K, [X - 15, b], [X + 15, b], "#F2DDBD", 1); seg1(K, [X + 15, b], [X + 20, b - 3], "#F2DDBD", 1);
        if (qu <= 0) oar(-1); if (at < 0) oar(1);
        if (qu > 0) { const y = Math.round(lerp(b + 2, cardP[1], qu)), x = cardP[0]; const Z = clip(K, 0, 0, SW, b + 1); Z.rbox(x - 7, y - 9, 15, 18, "#FFFFFF"); Z.rows(x - 2, y - 5, [".###.", "#...#", "....#", "...#.", "..#..", ".....", "..#.."], BLU); Z.R(x, y + 1, 1, 1, BLU); if (qu > 0.8) { pxDisc(K, x + 7, y + 4, 2, OUTL); pxDisc(K, x + 7, y + 4, 1, SK.l); } }
        /* the four pads the paper touches: they bob and glow, and turn mint once a line is written */
        FRONT.forEach((p, i) => { const k = t - GL[i], bob = k > 0 && k < 1.4 ? Math.round(Math.sin(k * 9) * 2 * (1 - k / 1.4)) : 0, q = ORD.indexOf(i), w = cl((t - V0 - q * VS - 0.5 * VS) / (0.36 * VS)), glow = k > 0; if (glow && w < 1) { const g = 1 + Math.round(Math.sin(t * 4 + i) * 0.5 + 0.5); ell(K, p[0], p[1] + bob, 14 + g, 8 + g, "rgba(255,240,140,0.75)"); } pad(K, p, w >= 1 ? "#6FDDB0" : glow ? YLW : WAIT, w >= 1 ? "#A5F0D0" : glow ? "#FFF0A0" : "#CBDEA6", bob, w); if (w >= 1 && t < V0 + (q + 1) * VS + 0.2) [[-13, -8], [13, -9]].forEach(([a, c]) => star(K, p[0] + a, p[1] + c, "#FFFFFF")); });
        /* the pencil over the rim, on the page */
        if (at >= 0) { const p = FRONT[at], h = [p[0] - 5 + wr * 9, p[1] - 2]; const a = [X + 5, b - 4], q = [h[0] + 6, h[1] - 9]; seg1(K, a, q, OUTL, 4); seg1(K, a, q, SK.c, 2); seg1(K, h, [h[0] + 7, h[1] - 10], OUTL, 3); seg1(K, [h[0] + 1, h[1] - 1], [h[0] + 7, h[1] - 10], YLW, 1); pxDisc(K, Math.round(q[0]), Math.round(q[1]), 2, OUTL); pxDisc(K, Math.round(q[0]), Math.round(q[1]), 1, SK.l); }
        /* the person on the bank */
        { const n = "sam", x = 5, y = 24, s = [x + 31, y + 45], r = [x + 38, y + 57]; ell(K, 23, 88, 20, 2, SHD); giant(K, n, x, y); look(K, x, y, 1, 2); if (t > TH) { R(x + 12, y + 28, 12, 2, "#9E5650"); R(x + 10, y + 26, 2, 2, "#9E5650"); R(x + 24, y + 26, 2, 2, "#9E5650"); }
          armW(K, n, [x + 5, y + 45], [x + 1, y + 58]); const hold = [50, 63]; let h; if (t < DR) h = hold; else if (t < TH - 0.4) h = [lerp(hold[0], r[0], mov(t, DR + 0.5, DR + 1)), lerp(hold[1], r[1], mov(t, DR + 0.5, DR + 1))]; else h = [lerp(r[0], 49, mov(t, TH - 0.4, TH)), lerp(r[1], 52, mov(t, TH - 0.4, TH))];
          if (fall < 1) { const u = fall, px = t < DR ? hold[0] + 3 : lerp(hold[0] + 3, S[0], u), py = t < DR ? hold[1] - 7 : lerp(hold[1] - 7, S[1], u * u) - Math.sin(u * Math.PI) * 8, sw = Math.round(Math.sin(u * 12) * 3 * (u > 0 ? 1 : 0)); if (u > 0) { poly(K, [[px - 9, py + 4 + sw * 0.5], [px - 5, py - 5 + sw * 0.5], [px + 9, py - 5 - sw * 0.5], [px + 5, py + 4 - sw * 0.5]], "#FFFFFF"); R(Math.round(px) - 4, Math.round(py) - 3, 9, 1, BLU); R(Math.round(px) - 5, Math.round(py) - 1, 9, 1, BLU); R(Math.round(px) - 6, Math.round(py) + 1, 6, 1, BLU); } else sheet(K, px - 5, py - 9, 14, 17, { b: BLU }); }
          if (t > TH - 0.15) { seg1(K, s, [h[0], h[1] + 5], OUTL, 7); seg1(K, s, [h[0], h[1] + 5], tint(n, 6, 21), 5); thumbUp(K, h[0], h[1]); } else armW(K, n, s, h); }
      }, (g) => {
        const A = mpl(g, L.a, { size: 18, fill: "#FFFFFF" }).g, B = mpl(g, L.b, { size: 18, fill: "#FFF0A0" }).g, C = mpl(g, L.c, { size: 18, fill: MNL }).g;
        return (t) => { if (t < EN) popPut(A, t, SP + 0.4, 96 * 4, 94.5 * 4); else { const k = 1 - cl((t - EN) / 0.25); see(A, k > 0 ? 1 : 0); put(A, 96 * 4, 94.5 * 4, k || 0.01, k || 0.01); } popPut(B, t, GL[3] + 0.3, 121 * 4, 134.5 * 4); popPut(C, t, TH + 0.1, 26 * 4, 15 * 4); };
      });
    },
  };
  SC.cuckoos = {
    dur: 17.4, still: 12.9,
    build(svg, api) {
      const L = { a: "source A: yes", b: "source B: no", c: "keep both claims" }, F = 140, AX = 100, CX = [38, 162];
      const O1 = 0.6, O2 = 1.8, CA = [[3.2, 0], [3.7, 1], [4.1, 0], [4.45, 1], [4.75, 0], [5.05, 1]], S0 = 5.6, S1 = 6.3, S2 = 7.4, DO = 7.1, S3 = 8, DC = 8.4, N0 = 8.7, WA = 9.1, WB = 9.9, WE = 10.7, UP = 11, U1 = 11.6, LEAN = 11.9, OFF = 13.6, SH0 = 13.8, SH1 = 14.4, PI = 13.4, PS1 = 14.9, SIT = 15.3;
      const COL = [["#6C8EF5", "#4F6FD8", "#CFE0FF"], ["#FFDF45", "#D9B93A", "#FFF3B0"]];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 122, "#FFF9E8", "#FFFDF6", "#F6ECD2");
        /* sun on the wall */
        poly(K, [[84, 0], [118, 0], [134, 117], [66, 117]], "rgba(255,240,160,0.28)", null);
        const birdOut = (i) => Math.min(mov(t, i ? O2 : O1, (i ? O2 : O1) + 0.35), 1 - mov(t, SH0, SH1 - 0.2)), door = (i) => Math.min(run1(t, (i ? O2 : O1) - 0.25, i ? O2 : O1), 1 - run1(t, SH1 - 0.2, SH1 + 0.05));
        const lean = mov(t, LEAN, LEAN + 0.5) * (1 - mov(t, OFF, OFF + 0.2)), nodB = t > 12.6 && t < 13.5 ? Math.round(Math.abs(Math.sin((t - 12.6) * 7)) * 3) : 0;
        /* the clocks */
        [0, 1].forEach((i) => { const cx = CX[i], s = i ? -1 : 1, [c, dk, l] = COL[i], dr = door(i), sw = Math.round(Math.sin(t * 4 + i * 1.6) * 2);
          [-9, 9].forEach((a, q) => { const y = (q === i ? 70 : 74); R(cx + a, 66, 1, y - 66, OUTL); rbox(cx + a - 2, y, 5, 9, LLC); }); seg1(K, [cx, 66], [cx + sw, 72], OUTL, 1); pxDisc(K, cx + sw, 74, 4, OUTL); pxDisc(K, cx + sw, 74, 3, "#FFFFFF");
          rbox(cx - 21, 24, 43, 44, c); R(cx - 20, 64, 41, 3, dk); poly(K, [[cx - 28, 29], [cx, 5], [cx + 28, 29], [cx + 23, 33], [cx, 13], [cx - 23, 33]], dk); R(cx - 1, 7, 3, 2, l);
          pxDisc(K, cx, 51, 12, OUTL); pxDisc(K, cx, 51, 11, "#FFFFFF"); [[0, -9], [9, 0], [0, 9], [-9, 0]].forEach(([a, b]) => P(cx + a, 51 + b, "#8E9BB3")); { const a = t * 0.5 - 1; seg1(K, [cx, 51], [cx + Math.cos(a) * 7, 51 + Math.sin(a) * 7], OUTL, 1); seg1(K, [cx, 51], [cx + (i ? 3 : -3), 47], OUTL, 2); } P(cx, 51, OUTL);
          rbox(cx - 6, 22, 13, 14, dr > 0 ? "#5A4F86" : l); if (dr <= 0) P(cx + 4 * s, 29, OUTL); else { const w = Math.max(2, Math.round(7 * dr)); rbox(s > 0 ? cx - 6 - w : cx + 6, 21, w + 1, 16, l); } });
        /* the cabinet with its drawer and the plant */
        ell(K, 142, 141, 18, 1, SHD); const dO = Math.min(run1(t, DO, DO + 0.3), 1 - run1(t, DC - 0.3, DC)), dy = Math.round(dO * 6); rbox(126, 112, 32, 28, "#DDB98D"); R(127, 113, 30, 1, "#F2DDBD"); rbox(129, 127, 26, 10, "#FFF6E6"); R(139, 131, 6, 2, "#A37853");
        ell(K, 183, 141, 11, 1, SHD); [[-7, -26], [0, -31], [7, -27], [-10, -18], [10, -19]].forEach(([a, b], i) => { poly(K, [[183, 128], [183 + a - 4, 140 + b + 6], [183 + a, 140 + b - 4], [183 + a + 4, 140 + b + 6]], i % 2 ? MNT : "#A5E8CB"); }); rbox(174, 126, 19, 15, LLC); R(175, 127, 17, 2, "#E6DEFF");
        /* the rubber stamp: x its middle, f its foot */
        const stamp = (Z, x, f) => { x = Math.round(x); f = Math.round(f); Z.rbox(x - 8, f - 6, 17, 6, BLU); Z.R(x - 7, f - 2, 15, 1, "#4F6FD8"); Z.rbox(x - 2, f - 12, 5, 7, "#DDB98D"); pxDisc(Z, x, f - 14, 4, OUTL); pxDisc(Z, x, f - 14, 3, "#EBCB97"); Z.R(x - 2, f - 16, 2, 1, "#FFFFFF"); };
        const sR = [AX + 13, F - 8], sL = [AX - 13, F - 8]; let aL = sL, aR = sR, st = [142, 112], d = 0, up = 0, inD = 0;
        if (t > S0) { const a = mov(t, S0, S0 + 0.35), b = mov(t, S0 + 0.35, S1), c = mov(t, S2, S3), e = mov(t, S3, S3 + 0.4); if (t < S0 + 0.35) aR = [lerp(sR[0], 142, a), lerp(sR[1], 98, a)]; else if (t < S2) st = [lerp(142, 128, b), lerp(112, 104, b) + Math.round(Math.sin(t * 3))]; else if (t < S3) { st = [lerp(128, 142, c), lerp(104, 124, c) - Math.sin(c * Math.PI) * 16]; } else inD = 1; if (t >= S0 + 0.35 && t < S3) aR = [st[0], st[1] - 14]; if (t >= S3 && t < S3 + 0.4) aR = [lerp(142, sR[0], e), lerp(106, sR[1], e)]; }
        /* the drawer: open it shows its dark inside, the stamp goes in behind the front */
        rbox(129, 115, 26, 10, dO > 0 ? "#8A6A50" : "#FFF6E6"); if (dO <= 0) R(139, 119, 6, 2, "#A37853");
        const head2 = t > S0 && t < S3 ? 2 : 0;
        /* who looks where */
        if (t < O2 - 0.1) d = -2; else if (t < CA[0][0]) d = 2; else if (t < CA[5][0] + 0.45) { let j = 0; CA.forEach(([q], k) => { if (t >= q) j = k; }); d = CA[j][1] ? 2 : -2; } else if (t < S1) d = 2; else if (t < S2) { d = 0; up = 2; } else if (t < DC) d = 2; else d = 0;
        /* the notebook: written on the lap, then lifted over the head and turned to the viewer */
        const u = mov(t, UP, U1), nb = t > N0 - 0.3, ny = lerp(118, 60, u), flip = u > 0 && u < 1 ? Math.abs(Math.cos(u * Math.PI)) : 1, nk = cl((t - N0 + 0.3) / 0.3);
        const wa = run1(t, WA, WB - 0.2), wb = run1(t, WB, WE - 0.2), W = 40, H = 24;
        if (nb && u > 0.02) { aL = [AX - W / 2 + 1, ny + H - 1]; aR = [AX + W / 2 - 1, ny + H - 1]; } else if (nb) { aL = [AX - W / 2 + 1, 134]; const w = t < WA ? [AX - 14, 128] : t < WB ? [AX - 14 + wa * 11, 130] : [AX + 5 + wb * 11, 130]; aR = [lerp(sR[0], w[0] + 5, nk), lerp(sR[1], w[1] + 3, nk)]; }
        const note = () => { const w = Math.max(4, Math.round(W * flip * nk)), x = AX - Math.round(w / 2), y = Math.round(ny); rbox(x, y, w, H, LLC); if (w > 12) { R(x + 2, y + 2, w - 4, H - 4, "#FFFFFF"); R(AX - 1, y + 1, 2, H - 2, "#CFC6E6"); if (flip > 0.9) { [0, 1].forEach((i) => { const k = i ? wb : wa, x0 = i ? AX + 3 : AX - 17; const ln = Math.round(14 * k); if (ln > 1) rbox(x0, y + 9, ln, 6, COL[i][0]); }); } } };
        ell(K, AX, 141, 14, 1, SHD); const up2 = u > 0.02, shut = t < N0 - 0.3; if (up2) note();
        robo(K, AX, F, MI, { d, up, hd: t > 12.7 && t < 13.2 ? (Math.floor(t * 6) % 2 ? 1 : 0) : 0, aL, aR, think: t > S1 && t < S2, happy: t > LEAN + 0.4 && t < 13.6 || t > SIT + 0.6 });
        if (shut) { rbox(AX - 22, F - 21, 12, 15, LLC); R(AX - 20, F - 20, 1, 13, "#8F78E0"); R(AX - 17, F - 17, 4, 3, "#FFFFFF"); knob(K, AX - 13, F - 8, MI); }
        if (up2) { knob(K, aL[0], aL[1], MI); knob(K, aR[0], aR[1], MI); }
        if (nb && !up2) { note(); knob(K, aL[0], aL[1], MI); if (t < WE) pencil(K, aR[0] - 5, aR[1] - 3); knob(K, aR[0], aR[1], MI); }
        /* the stamp, its arm in front of nothing, then away */
        if (!inD) { if (t < S2 + 0.3) stamp(K, st[0], st[1]); else stamp(clip(K, 0, 0, SW, 121), st[0], st[1]); if (t > S0 + 0.35) knob(K, st[0], st[1] - 14, MI); }
        if (dO > 0) { rbox(127, 119 + Math.round(dy / 3), 30, 9 + Math.round(dy / 6), "#FFF6E6"); R(139, 123 + Math.round(dy / 3), 6, 2, "#A37853"); }
        /* the birds on their springs, over everything on the wall */
        [0, 1].forEach((i) => { const o = birdOut(i), s = i ? -1 : 1, cx = CX[i], [c, dk, l] = COL[i]; if (o <= 0) return; let j = 0; CA.forEach(([q, w]) => { if (w === i && t >= q && t < q + 0.4) j = Math.sin(((t - q) / 0.4) * Math.PI) * 6; }); { const q = t - (i ? O2 : O1); if (q > 0.35 && q < 1.2) j += Math.sin((q - 0.35) * 16) * 3 * (1 - (q - 0.35) / 0.85); }
          const a = [cx + s * 2, 30], x = Math.round(cx + s * (lerp(2, lerp(36, 29, lean), o) + j)), y = Math.round(lerp(30, lerp(36, 66, lean) + nodB, o)); const e = [x - s * 7, y], n = 8; { const dx = e[0] - a[0], dy2 = e[1] - a[1], m = Math.hypot(dx, dy2) || 1, Q = [a]; for (let k = 1; k <= n; k++) { const v = k / n, z = k < n ? (k % 2 ? 4 : -4) : 0; Q.push([a[0] + dx * v - (dy2 / m) * z, a[1] + dy2 * v + (dx / m) * z]); } [[OUTL, 3], ["#D5DCE8", 1]].forEach(([c0, w0]) => { for (let k = 1; k <= n; k++) seg1(K, Q[k - 1], Q[k], c0, w0); }); }
          const call = j > 1.5 || (t > (i ? O2 : O1) + 0.3 && t < (i ? O2 : O1) + 0.9), wob = Math.round(Math.sin(t * 3 + i));
          poly(K, [[x - s * 5, y - 2], [x - s * 12, y - 5], [x - s * 11, y + 1], [x - s * 6, y + 3]], dk); pxDisc(K, x, y, 7, OUTL); pxDisc(K, x, y, 6, c); ell(K, x + s, y + 3, 3, 2, l); seg1(K, [x - s, y - 7], [x - s * 3, y - 11], OUTL, 3); seg1(K, [x - s, y - 7], [x - s * 3, y - 10], c, 1); poly(K, [[x - s * 5, y - 1], [x + s, y], [x - s * 2, y + 4]], dk); R(x + s * 3 - 1, y - 4, 3, 3, "#FFFFFF"); P(x + s * 3 + (s > 0 ? 1 : -1), y - 3 + (lean > 0.5 ? 1 : 0), OUTL);
          if (call) { poly(K, [[x + s * 6, y - 3], [x + s * 12, y - 4], [x + s * 7, y]], LLC); poly(K, [[x + s * 6, y + 1], [x + s * 11, y + 3], [x + s * 6, y + 3]], LLC); } else poly(K, [[x + s * 6, y - 2], [x + s * 12, y], [x + s * 6, y + 2]], LLC); void wob; });
        /* the tails of the two speech bubbles */
        [0, 1].forEach((i) => { const on = t > (i ? O2 : O1) + 0.65 && t < OFF; if (on) { const s = i ? -1 : 1, x = 100 - s * 22, tx = CX[i] + s * lerp(37, 30, lean), ty = lerp(23, 53, lean); poly(K, [[x - 4, 15], [x + 4, 15], [tx, ty]], COL[i][2]); } });
        /* the person comes in with the two original papers and sits down to read */
        { const n = "kim", w = mov(t, PI, PS1), sit = mov(t, PS1, SIT), x = Math.round(lerp(-46, 15, w)), y = Math.round(lerp(70, 80, sit)) + (w > 0 && w < 1 ? Math.floor(t * 6) % 2 : 0); ell(K, 34, 142, 34, 1, SHD); [18, 45].forEach((q) => rbox(q, 98, 4, 30, LLC)); [101, 110].forEach((q) => rbox(21, q, 25, 5, "#E6DEFF")); if (t > PI) { giant(K, n, x, y, 29); if (t < SIT) look(K, x, y, 1, 2); else look(K, x, y, Math.floor((t - SIT) / 0.8) % 2 ? 1 : -1, 2); smile(K, n, x, y); const h1 = [x - 3, y + 37], h2 = [x + 39, y + 37]; [[h1, 0], [h2, 1]].forEach(([h, i]) => { const b = [x + (i ? 31 : 5), y + 45]; rbox(Math.round(h[0]) - 7, Math.round(h[1]) - 19, 14, 20, "#FFFFFF"); R(Math.round(h[0]) - 6, Math.round(h[1]) - 18, 12, 4, COL[i][0]); [0, 1, 2, 3].forEach((q) => R(Math.round(h[0]) - 4, Math.round(h[1]) - 12 + q * 3, 8 - (q % 2) * 2, 1, GRY)); armW(K, n, b, h); }); }
          rbox(1, 122, 66, 6, "#DDB98D"); R(2, 123, 64, 1, "#F2DDBD"); rbox(4, 127, 60, 14, "#FFF6E6"); R(5, 128, 58, 2, "#EBD9BC"); R(29, 133, 10, 2, "#A37853"); }
      }, (g) => {
        const A = mpl(g, L.a, { size: 18, fill: "#CFE0FF" }).g, B = mpl(g, L.b, { size: 18, fill: "#FFF3B0" }).g, C = mpl(g, L.c, { size: 18, fill: MNL }).g;
        const bub = (q, t, a, x, i) => { if (t < OFF) { let k = pop(t, a); CA.forEach(([c, w]) => { if (w === i && t >= c && t < c + 0.3) k = 1 + 0.12 * Math.sin(((t - c) / 0.3) * Math.PI); }); see(q, k > 0 ? 1 : 0); put(q, x * 4, 12 * 4, k || 0.01, k || 0.01); } else { const k = 1 - cl((t - OFF) / 0.2); see(q, k > 0 ? 1 : 0); put(q, x * 4, 12 * 4, k || 0.01, k || 0.01); } };
        return (t) => { bub(A, t, O1 + 0.5, 79, 0); bub(B, t, O2 + 0.5, 121, 1); popPut(C, t, U1 + 0.1, AX * 4, 52 * 4); };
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
