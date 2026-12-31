/* Bright coded scenes for "What is an agentic OS?". Vanilla JS, no library.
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
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, nL and nR leave an arm out, step lifts one foot */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, nL = 0, nR = 0, happy = 0, unsure = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28; /* a hand held high goes up behind the head, so the arm never crosses the face */ if (!nL && (!aL || hi(aL))) limb(-1, aL); if (!nR && (!aR || hi(aR))) limb(1, aR);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, MI = { c: "#7FD8AE", l: "#D3F6E5" }, YE = { c: "#FFD978", l: "#FFF3CC" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  /* a person whose head can move on its own: dx to shake it, dy to nod */
  const person = (K, n, x, y, o = {}) => { const { dx = 0, dy = 0, d = 0, up = 0, step = 0, sm = 0 } = o; x = Math.round(x); y = Math.round(y) - (step ? step - 1 : 0); const cut = y + 38; if (!dx && !dy) { fig(K, n, x, y, d, up); if (sm) smile(K, n, x, y); return [x, y]; } fig(clip(K, x - 4, cut - 1, x + 40, y + 70), n, x, y); const H = clip(K, x - 6, y - 6, x + 44, cut + dy); fig(H, n, x + dx, y + dy, d, up); if (sm) smile(H, n, x + dx, y + dy); return [x, y]; };
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  const rrect = (K, x, y, w, h, r, fill, line = OUTL) => { for (let j = 0; j < h; j++) { const q = j < r ? r - j - 0.5 : j >= h - r ? j - (h - r) + 0.5 : 0, d = q ? Math.round(r - Math.sqrt(Math.max(0, r * r - q * q))) : 0; K.R(x + d, y + j, w - d * 2, 1, line); } if (fill) { x += 1; y += 1; w -= 2; h -= 2; r -= 1; for (let j = 0; j < h; j++) { const q = j < r ? r - j - 0.5 : j >= h - r ? j - (h - r) + 0.5 : 0, d = q ? Math.round(r - Math.sqrt(Math.max(0, r * r - q * q))) : 0; K.R(x + d, y + j, w - d * 2, 1, fill); } } };
  /* a long arm of the agent with a bend: from its shoulder over an elbow to the hand */
  const arm2 = (K, a, e, b, C) => { [[OUTL, 5], [C.c, 3]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
  /* the same scatter of numbers every time */
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  const clp = (x, a, b) => Math.max(a, Math.min(b, x));
  /* a wavy line of writing, never a word */
  const wav = (K, x, y, w, c = "#8A641C") => { for (let i = 0; i < w; i++) K.R(x + i, y + [0, 0, 1, 1][i % 4], 1, 1, c); };
  /* round shapes that share one outline */
  const blob = (K, L, c, g = 1) => { L.forEach(([x, y, rx, ry]) => ell(K, x, y, rx + g, ry + g, OUTL)); L.forEach(([x, y, rx, ry]) => ell(K, x, y, rx, ry, c)); };

  /* a small office agent, 19 wide and 31 high */
  const mini = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, nL = 0, nR = 0, happy = 0, unsure = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 5, foot - 10], b = to || [cx + k * 9, foot - 6]; seg1(K, a, b, OUTL, 4); seg1(K, a, b, C.c, 2); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, OUTL); R(Math.round(b[0]) - 1, Math.round(b[1]) - 1, 3, 3, C.l); };
    [cx - 5, cx + 1].forEach((x, i) => rbox(x, foot - 5 - (step === i + 1 ? 1 : 0), 5, 5, C.c)); const hi = (q) => q && q[1] < foot - 18; if (!nL && (!aL || hi(aL))) limb(-1, aL); if (!nR && (!aR || hi(aR))) limb(1, aR);
    rbox(cx - 6, foot - 13, 13, 10, C.c); R(cx, foot - 30, 1, 4, OUTL); rbox(cx - 2, foot - 32, 5, 4, "#FFCA54"); rbox(cx - 9, foot - 26, 19, 15, C.c); R(cx - 8, foot - 25, 17, 1, C.l); R(cx - 7, foot - 24, 15, 11, "#FFFFFF");
    [cx - 4 + d, cx + 3 + d].forEach((x) => { if (happy) { P(x - 1, foot - 19, OUTL); P(x, foot - 20, OUTL); P(x + 1, foot - 20, OUTL); P(x + 2, foot - 19, OUTL); } else R(x, foot - 21 - up, 2, 3, OUTL); });
    if (unsure) { R(cx - 2 + d, foot - 15, 2, 1, OUTL); R(cx + d, foot - 16, 2, 1, OUTL); R(cx - 5 + d, foot - 23, 3, 1, OUTL); R(cx + 3 + d, foot - 23, 3, 1, OUTL); } else { R(cx - 1 + d, foot - 15, 3, 1, OUTL); P(cx - 2 + d, foot - 16, OUTL); P(cx + 2 + d, foot - 16, OUTL); } if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  /* a person's arm with a bent elbow */
  const bend = (K, n, a, e, b) => { [[OUTL, 7], [tint(n, 6, 21), 5]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); hand(K, n, b); };
  /* along a list of points, each reached at its own time */
  const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k)), trip = (t, Q) => { if (t <= Q[0][0]) return Q[0].slice(1); for (let i = 1; i < Q.length; i++) if (t < Q[i][0]) return mix(Q[i - 1].slice(1), Q[i].slice(1), mov(t, Q[i - 1][0], Q[i][0])); return Q[Q.length - 1].slice(1); };
  /* mouths of a person at twice the size: a wide open smile, and a small round oh */
  const grin = (K, n, x, y) => { x = Math.round(x); y = Math.round(y); K.R(x + 10, y + 24, 16, 8, tint(n, 8, 10)); K.R(x + 12, y + 25, 12, 5, "#7A3B40"); K.R(x + 13, y + 30, 10, 1, "#7A3B40"); K.R(x + 13, y + 25, 10, 2, "#FFFFFF"); };
  const gasp = (K, n, x, y) => { x = Math.round(x); y = Math.round(y); K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); ell(K, x + 18, y + 28, 3, 2, "#4A2E34"); };
  /* a plain parcel: x its middle, f its foot, grey lines for the address, a coloured strip of tape */
  const pack = (K, x, f, w, h, c = "#9CC4F5") => { x = Math.round(x) - (w >> 1); f = Math.round(f); K.box(x, f - h + 1, w, h, "#E8CDA2"); K.R(x + 1, f - h + 2, w - 2, 1, "#F8E9CF"); const q = Math.max(2, Math.round(w * 0.16)); K.R(x + ((w - q) >> 1), f - h + 2, q, Math.round(h * 0.4), c); if (w > 15) { K.R(x + 3, f - 3, Math.round(w * 0.42), 1, "#9AA0AB"); K.R(x + 3, f - 5, Math.round(w * 0.3), 1, "#9AA0AB"); } };
  const WHO = "jim";

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "What is an agentic OS?", (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, B = "#6C8EF5", BL = "#A9C0FF", BD = "#4F6FD8", Y = "#FFCA54", YL = "#FFE79A", YD = "#E3AE34", up = Math.round(Math.sin(w4 * 2) * 1); hall(K, AW, AH, 126, "#FFF6DE", "#FFFDF6", "#F6E8C6");
        pane(K, 8, 20, 40, 48); R(4, 68, 48, 3, "#DDB98D"); pane(K, 272, 24, 40, 46); R(268, 70, 48, 3, "#DDB98D"); pxPlant(K, 300, 134);
        /* the spotlight at the ceiling and its light on the box */
        poly(K, [[243, 8], [250, 16], [238, 150], [70, 150]], "rgba(255,232,140,0.28)", null); seg1(K, [260, 0], [254, 5], OUTL, 3); poly(K, [[246, 2], [262, 8], [256, 20], [240, 13]], "#5B6274"); poly(K, [[240, 13], [256, 20], [253, 24], [237, 17]], "#FFF3B8");
        const X0 = 104, X1 = 234, Y0 = 50, Y1 = 147; ell(K, 168, 148, 84, 4, SHD);
        /* the box: a shiny blue front with one side cut open */
        box(X0, Y0, X1 - X0, Y1 - Y0, B); R(X0 + 1, Y0 + 1, 2, Y1 - Y0 - 2, BL); R(X1 - 4, Y0 + 1, 3, Y1 - Y0 - 2, BD); [[X0 + 5, 118], [X1 - 7, 62]].forEach(([x, y]) => { R(x, y, 2, 14, "#E6EDFF"); });
        const IX = X0 + 10, IY = Y0 + 9, IW = X1 - X0 - 20, IH = Y1 - Y0 - 12; box(IX - 2, IY - 2, IW + 4, IH + 4, "#FFFFFF"); box(IX, IY, IW, IH, "#E9EEFB"); const I = clip(K, IX + 1, IY + 1, IX + IW - 1, IY + IH - 1);
        /* inside: back wall, side walls, floor, and nothing else */
        I.vgrad(IX + 15, IY, IW - 30, 60, "#D8E1F8", "#F4F7FF", 5); poly(I, [[IX, IY], [IX + 15, IY], [IX + 15, 119], [IX, 134]], "#C9D5F3", null); poly(I, [[IX + IW, IY], [IX + IW - 15, IY], [IX + IW - 15, 119], [IX + IW, 134]], "#C9D5F3", null); poly(I, [[IX + 15, 119], [IX + IW - 15, 119], [IX + IW, 134], [IX + IW, 146], [IX, 146], [IX, 134]], "#FBFCFF", null); seg1(I, [IX + 15, IY], [IX + 15, 119], "#A9B8DE"); seg1(I, [IX + IW - 15, IY], [IX + IW - 15, 119], "#A9B8DE"); seg1(I, [IX + 15, 119], [IX + IW - 15, 119], "#A9B8DE"); seg1(I, [IX, 134], [IX + 15, 119], "#A9B8DE"); seg1(I, [IX + IW, 134], [IX + IW - 15, 119], "#A9B8DE");
        /* light falls in through the lifted lid, right down to the tiny desk */
        poly(I, [[IX + 2, IY], [IX + 40, IY], [184, 142], [142, 142]], "rgba(255,236,150,0.45)", null);
        /* the tiny desk, one small agent, a bell and a list */
        const cx = 163, f = 140, wv = Math.round(Math.sin(w4 * 4) * 2); ell(I, cx + 2, 143, 24, 2, SHD); mini(I, cx, f, SK, { d: -2, up: 1, aL: [cx - 14, f - 24 + wv], nR: 1 }); box(cx - 16, 130, 38, 4, "#EBCFA3"); box(cx - 14, 134, 34, 9, "#C29468"); R(cx - 13, 135, 32, 1, "#DDB98D"); { const x = cx + 15; pxDisc(K, x, 128, 3, OUTL); pxDisc(K, x, 128, 2, Y); R(x - 4, 129, 9, 1, OUTL); R(x, 124, 1, 1, OUTL); } box(cx - 4, 130, 11, 13, "#FFFFFF"); [133, 136, 139].forEach((y) => { R(cx - 2, y, 1, 1, B); R(cx, y, 5, 1, "#7C88A8"); });
        /* the ribbon round what is left of the front */
        [[Y0 + 1, 6], [Y1 - 4, 3]].forEach(([y, h]) => { R(160, y, 20, h, Y); R(160, y, 1, h, OUTL); R(179, y, 1, h, OUTL); R(163, y, 3, h, YL); });
        /* the ladder and the founder on it */
        const FX = 60, FY = 35 + 0; [[FX + 3, 58], [FX + 33, 90]].forEach(([a], i) => { const q = i ? 1 : -1; seg1(K, [a, 100], [a + q * 5, 150], OUTL, 5); seg1(K, [a, 100], [a + q * 5, 150], "#DDB98D", 3); }); [110, 121, 132, 143].forEach((y) => { rbox(FX - 1, y, 38, 4, "#EBCFA3"); }); rbox(FX - 2, 98, 40, 5, "#EBCFA3"); R(FX, 99, 36, 1, "#FFF1D8");
        /* the lid, lifted on the founder's side, with the enormous bow */
        const lift = up, P0 = [96, 28 - lift], P1 = [241, 46], th = 14, u = [P1[0] - P0[0], P1[1] - P0[1]], L = Math.hypot(...u), at2 = (a, b) => [P0[0] + (u[0] / L) * a - (u[1] / L) * b, P0[1] + (u[1] / L) * a + (u[0] / L) * b];
        bend(K, WHO, [FX + 25, FY + 47], [FX + 33, FY + 26], at2(9, th + 3).map(Math.round));
        poly(K, [at2(0, 0), at2(L, 0), at2(L, th), at2(0, th)], B); poly(K, [at2(2, 2), at2(L - 2, 2), at2(L - 2, 3), at2(2, 3)], BL, null); poly(K, [at2(2, th - 3), at2(L - 2, th - 3), at2(L - 2, th - 2), at2(2, th - 2)], BD, null); poly(K, [at2(62, 0), at2(83, 0), at2(83, th), at2(62, th)], Y); poly(K, [at2(66, 1), at2(69, 1), at2(69, th - 1), at2(66, th - 1)], YL, null);
        { const c = at2(72, -3).map(Math.round), b = Math.round(Math.sin(w4) * 1); /* two big loops, two tails, a knot */
          [[-1, 0], [1, 0]].forEach(([k]) => { poly(K, [[c[0], c[1]], [c[0] + k * 17, c[1] - 1], [c[0] + k * 30, c[1] + 11], [c[0] + k * 20, c[1] + 13], [c[0] + k * 14, c[1] + 18]], YD); });
          [[-1, 0], [1, 0]].forEach(([k]) => { const Q = spline([[c[0], c[1]], [c[0] + k * 14, c[1] - 20 + b], [c[0] + k * 36, c[1] - 21 + b], [c[0] + k * 41, c[1] - 7 + b], [c[0] + k * 28, c[1] + 4], [c[0], c[1]]]).map((p) => p.map(Math.round)); poly(K, Q, Y); const H = spline([[c[0] + k * 9, c[1] - 4], [c[0] + k * 19, c[1] - 13 + b], [c[0] + k * 32, c[1] - 13 + b], [c[0] + k * 32, c[1] - 6 + b], [c[0] + k * 21, c[1] - 2], [c[0] + k * 9, c[1] - 4]]).map((p) => p.map(Math.round)); poly(K, H, YD); poly(K, [[c[0] + k * 15, c[1] - 17 + b], [c[0] + k * 30, c[1] - 18 + b], [c[0] + k * 30, c[1] - 17 + b], [c[0] + k * 15, c[1] - 15 + b]], YL, null); });
          rrect(K, c[0] - 8, c[1] - 9, 17, 15, 5, Y); R(c[0] - 4, c[1] - 7, 3, 9, YL); }
        fig(K, WHO, FX, FY, 1, 0); grin(K, WHO, FX, FY); R(FX + 10, FY + 13, 6, 1, "#4A3322"); R(FX + 20, FY + 13, 6, 1, "#4A3322");
        bend(K, WHO, [FX + 31, FY + 46], [FX + 41, FY + 36], at2(24, th + 3).map(Math.round));
        /* glints */
        [[112, 72, 0], [238, 34, 1.3], [226, 104, 2.6], [98, 20, 2]].forEach(([x, y, p]) => { const k = Math.sin(w4 * 2 + p); if (k > 0.2) { const s = k > 0.75 ? 3 : 2; R(x - s, y, s * 2 + 1, 1, "#FFFFFF"); R(x, y - s, 1, s * 2 + 1, "#FFFFFF"); P(x, y, YL); } });
      });
    },
  };

  /* an office chair with paper wings, and the agent on it: x its middle, f the floor. wl and wr bend a wing, lap is the parcel on its lap */
  const jet = (K, x, f, C, o = {}) => {
    x = Math.round(x); f = Math.round(f); const { R, rbox } = K, { wl = 0, wr = 0, lap = 1, roll = 0, bob = 0, c = "#9CC4F5", aL, aR } = o, g = f - bob;
    R(x - 13, f, 27, 2, SHD); R(x - 1, f - 8, 3, 5, "#6E7480"); rbox(x - 9, f - 5, 19, 3, "#6E7480"); [-8, 0, 8].forEach((q, i) => { rbox(x + q - 2, f - 3, 5, 4, "#3F4A60"); K.P(x + q - 1 + ((roll + i) % 3), f - 2, "#D9DCE4"); });
    [[-1, wl], [1, wr]].forEach(([k, b]) => { const tip = [lerp(22, 15, b), lerp(-27, -34, b)], low = [lerp(20, 17, b), lerp(-21, -29, b)]; const q = (a) => [Math.round(x + k * a[0]), Math.round(g + a[1])]; poly(K, [q([5, -24]), q([13, -24 + b]), q(tip), q(low), q([13, -17]), q([5, -14])], "#FFFFFF"); seg1(K, q([6, -18]), q([13, -20]), "#B9C4DA"); seg1(K, q([13, -20]), q([lerp(20, 16, b), lerp(-24, -31, b)]), "#B9C4DA"); });
    rbox(x - 11, g - 31, 23, 20, "#B7C7DE"); rbox(x - 9, g - 11, 19, 4, "#6C8EF5"); mini(K, x, g - 7, C, { ...o, aL: aL || [x - 6, g - 14], aR: aR || [x + 6, g - 14] }); if (lap) pack(K, x, g - 10, 13, 9, c);
  };

  SC.runway = {
    dur: 12.8, still: 12,
    build(svg, api) {
      const L = { one: "an agent", layer: "the layer" };
      const GO = 1.6, HIT = 2.7, LIT = 4, G = [5.4, 7.2, 9], D = 1.3, PA = 0.6, END = G[2] + D + PA + 0.1, DX = [82, 128, 174], DY = 105, TX = 32;
      const Q = [[[0, 22, 123], [GO, 22, 123], [HIT, 80, 123], [HIT + 0.16, 77, 123], [G[0], 77, 123]], [[0, 178, 123], [GO, 178, 123], [HIT, 122, 123], [HIT + 0.16, 125, 123], [G[1], 125, 123]], [[0, 62, 147], [GO, 62, 147], [HIT, 101, 147], [G[2], 101, 147]]];
      const W = [spline([[77, 123], [69, 131], [66, 122], [73, 112], [82, 105]]), spline([[125, 123], [142, 134], [164, 132], [180, 119], [174, 105]]), spline([[101, 147], [98, 137], [106, 126], [124, 119], [128, 105]])];
      const pos = (i, t) => { if (t < G[i]) return trip(t, Q[i]); const k = mov(t, G[i], G[i] + D), w = W[i]; return w[Math.min(w.length - 1, Math.round(k * (w.length - 1)))]; };
      let BP = [178, 123], PQ = [0, 0];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 46, "#EAF6FF", "#FFFEF8", 6); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 46, "#D8EAF6"); R(0, 46, SW, 4, "#FFFFFF"); R(0, 50, SW, 1, "#D8C7A4"); R(0, 51, SW, 99, "#F1E8D6"); for (let y = 60; y < SH; y += 10) R(0, y, SW, 1, "#E8DCC4"); [66, 112, 158].forEach((x) => { pane(K, x, 5, 32, 27); R(x - 3, 32, 38, 3, "#DDB98D"); });
        /* the floor, painted like a small airfield */
        R(0, 112, SW, 30, "#DCE6F5"); R(0, 111, SW, 1, "#B9C9E4"); R(0, 142, SW, 1, "#B9C9E4"); [0, 1, 2, 3].forEach((i) => { R(3, 115 + i * 6, 13, 3, "#FFFFFF"); }); ell(K, 101, 127, 15, 9, "#FFFFFF"); ell(K, 101, 127, 13, 7, "#DCE6F5"); ell(K, 101, 127, 4, 2, "#FFFFFF");
        W.forEach((w) => w.forEach((p) => R(Math.round(p[0]), Math.round(p[1]) - 2, 2, 1, "#F3CD6B")));
        /* three desks, one for each */
        DX.forEach((x, i) => { box(x - 19, 57, 39, 5, "#EBCFA3"); R(x - 18, 58, 37, 1, "#FFF1D8"); box(x - 17, 62, 35, 14, "#DDB98D"); R(x - 16, 63, 33, 1, "#C29468"); box(x + 5, 66, 9, 3, "#C29468"); ell(K, x, 77, 19, 1, SHD); const k = mov(t, G[i] + D, G[i] + D + PA); if (k >= 1) pack(K, x, 58, 17, 12, ["#9CC4F5", "#FFD978", "#B69CFF"][i]); });
        /* the tower on the filing cabinet */
        const lit = t > LIT, C = MI; ell(K, TX, 79, 18, 2, SHD); box(TX - 14, 46, 29, 33, "#A9B7D0"); R(TX - 13, 47, 27, 1, "#D6E0F0"); [48, 58, 68].forEach((y) => { box(TX - 11, y, 23, 9, "#C6D2E6"); R(TX - 3, y + 4, 7, 2, OUTL); });
        poly(K, [[TX - 18, 23], [TX + 18, 23], [TX + 14, 46], [TX - 14, 46]], lit ? "#FFF0B0" : "#C3CFE0"); { const h = clip(K, 0, 0, SW, 42), cur = G.findIndex((g) => t > g - 0.5 && t < g + D - 0.2), a = t * 9, wave = cur >= 0, s = wave ? Math.sin(a) : 0, up = mov(t, LIT + 0.3, LIT + 0.8), bl = [lerp(TX - 10, TX - 23, up), lerp(44, 30 - s * 4, up)], br = [lerp(TX + 10, TX + 23, up), lerp(44, 30 + s * 4, up)];
          const bat = (p, k, c) => { const q = [p[0] + k, p[1] - 15].map(Math.round); box(Math.round(p[0]) - 1, q[1] + 4, 4, 12, "#C29468"); ell(K, q[0], q[1] - 1, 8, 7, OUTL); ell(K, q[0], q[1] - 1, 7, 6, c); R(q[0] - 5, q[1] + 3, 11, 1, OUTL); R(q[0] - 4, q[1] + 4, 9, 1, "#F2DDB8"); R(q[0] - 2, q[1] + 5, 5, 1, "#F2DDB8"); };
          if (!lit) { mini(h, TX, 55, C, { nL: 1, nR: 1, d: 0 }); K.R(TX - 13, 25, 26, 18, "rgba(150,165,195,0.4)"); }
          else { mini(h, TX, 55, C, { nL: 1, nR: 1, d: t > G[0] - 0.6 && t < END ? 2 : 0, up: t < END ? -1 : 0, happy: t > END }); }
          /* headphones */ R(TX - 8, 28, 17, 1, OUTL); R(TX - 9, 27, 19, 1, OUTL); R(TX - 8, 27, 17, 1, "#6C8EF5"); [TX - 12, TX + 9].forEach((x) => rbox(x, 32, 4, 8, "#6C8EF5"));
          if (lit && up > 0) { [[-1, bl], [1, br]].forEach(([k, b]) => { const a0 = [TX + k * 9, 44], e = [TX + k * 19, 43]; [[OUTL, 4], [C.c, 2]].forEach(([c, w]) => { seg1(K, a0, e, c, w); seg1(K, e, b, c, w); }); if (up > 0.4) bat(b, k, k < 0 ? "#FFCA54" : "#6C8EF5"); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, OUTL); K.R(Math.round(b[0]) - 1, Math.round(b[1]) - 1, 3, 3, C.l); }); }
        }
        rbox(TX - 17, 42, 35, 5, "#EEF3FB"); poly(K, [[TX - 19, 23], [TX + 19, 23], [TX + 13, 18], [TX - 13, 18]], "#6C8EF5"); R(TX - 1, 11, 3, 7, OUTL); pxDisc(K, TX, 10, 3, OUTL); pxDisc(K, TX, 10, 2, lit ? (Math.floor(t * 3) % 2 ? "#FFCA54" : "#FFE79A") : "#D9DCE4");
        if (lit && t < LIT + 1) [[-12, 6], [12, 6], [-17, 12], [17, 12]].forEach(([a, b]) => R(TX + a - 1, b, 3, 2, "#FFCA54"));
        /* the three chairs, the far ones first */
        const stuck = t > HIT, S = [0, 1, 2].map((i) => ({ i, p: pos(i, t), f: t > G[i] + D })).sort((a, b) => a.p[1] - b.p[1]);
        S.forEach(({ i, p, f }) => { const mv = (t > GO && t < HIT) || (t > G[i] && t < G[i] + D), jam = stuck && t < G[0], dl = run1(t, G[i] + D, G[i] + D + PA), bo = stuck && t < HIT + 0.3 ? Math.round(Math.sin(((t - HIT) / 0.3) * Math.PI) * 2) : 0, x = p[0], y = p[1], b = stuck ? 1 - mov(t, G[Math.min(i, 1)] + (i === 1 ? -0.0 : 0.1), G[Math.min(i, 1)] + 0.5) : 0, bL = i === 1 ? (stuck ? 1 - mov(t, G[0] + 0.1, G[0] + 0.5) : 0) : i === 2 ? b * 0.6 : 0, bR = i === 0 ? b : i === 2 ? b * 0.6 : 0, k = run1(t, HIT - 0.12, HIT);
          const o = { d: t < GO ? [2, -2, 1][i] : jam || t < G[i] ? [2, -2, 0][i] : t < G[i] + D ? (W[i][Math.round(mov(t, G[i], G[i] + D) * (W[i].length - 1))][0] > x - 1 ? 1 : -1) : 0, unsure: stuck && t < LIT + 0.4, up: stuck && t > LIT + 0.4 && t < G[i] ? 2 : 0, happy: f && dl >= 1, wl: bL * k, wr: bR * k, lap: !f, roll: mv ? Math.floor(t * 12) : 0, bob: bo, c: ["#9CC4F5", "#FFD978", "#B69CFF"][i] };
          if (stuck && t > LIT + 0.4 && t < G[i]) o.d = -2;
          if (f && dl < 1) { const z = i === 1 ? -1 : 1; PQ = trip(dl, [[0, x, y - 10], [0.35, x + z * 21, y - 11], [0.75, x + z * 21, 63], [1, x, 58]]); o[z > 0 ? "aR" : "aL"] = [x + z * clp(z * (PQ[0] - x) - 5, 6, 17), clp(PQ[1] - 4, y - 36, y - 14)]; }
          jet(K, x, y, [SK, YE, LI][i], o); if (f && dl < 1) pack(K, PQ[0], PQ[1], 15, 11, o.c); if (i === 1) BP = [x, y]; });
        if (stuck && t < HIT + 0.9) [[101, 92], [92, 88], [110, 88]].forEach(([a, b], i) => R(a, b - Math.round((t - HIT) * 6), 2, 3, "#FFCA54"));
      }, (g) => {
        const A = mpl(g, L.one, { size: 20, fill: "#FFFFFF" }).g, B = mpl(g, L.layer, { size: 20, fill: "#FFE08C" }).g;
        return (t) => { const k = cl((178 - BP[0]) / 50) * (t < G[1] + 0.2 ? 1 : 0); popPut(A, t, 0.5, (BP[0] + (t < G[1] ? k * 18 : lerp(18, 0, cl((t - G[1]) / 0.6)))) * 4, (BP[1] + 9) * 4); popPut(B, t, LIT + 0.3, TX * 4 - 14, 356); };
      });
    },
  };

  SC.garage = {
    dur: 15.6, still: 15,
    build(svg, api) {
      const L = ["Who starts it?", "What may it touch?", "Where does the memory live?", "Who can stop it?", "What record is left?"];
      const IN = 1.5, A1 = 2, T1 = 3.2, A2 = 3.6, T2 = 4.9, W1 = 5, A3 = 6.2, T3 = 7.4, SIT = 7.6, SAT = 8.5, FT = 8.9, A4 = 9.1, PD = 10.7, PF = 11.4, T4 = 11.8, RL = 12, RS = 12.8, BK = 13, ST = 13.5, A5 = 13.2, T5 = 13.8, G = 142, B = "#6C8EF5", BL = "#A9C0FF", BD = "#4F6FD8", N = "phyllis";
      const Q = [A1, A2, A3, A4, A5], TK = [T1, T2, T3, T4, T5];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 122, "#F3FAFF", "#FFFEF9", "#E2EEF7", ["#EEE6D8", "#E0D5C2"]);
        /* the open garage door on the left, with the sun outside */
        box(-3, 22, 32, 101, "#C9D5E8"); K.vgrad(0, 34, 26, 66, "#BFE6FB", "#F3FBFF", 5); R(0, 100, 26, 22, "#CDEFB9"); R(0, 100, 26, 1, "#A9D89B"); poly(K, [[0, 114], [26, 109], [26, 122], [0, 122]], "#E9E2D4", null); [22, 26, 30].forEach((y) => box(-3, y, 32, 5, "#E6ECF6"));
        /* a window and a board with tools */
        pane(K, 40, 26, 34, 32); R(37, 58, 40, 3, "#DDB98D"); box(110, 25, 44, 31, "#F0DDBE"); for (let y = 29; y < 54; y += 5) for (let x = 114; x < 152; x += 5) P(x, y, "#D8BE94"); [[120, MNT], [130, "#B69CFF"], [140, "#8FC3F7"]].forEach(([x, c], i) => { R(x, 33 + i, 4, 17 - i * 2, OUTL); R(x + 1, 34 + i, 2, 15 - i * 2, c); box(x - 2, 29, 8, 7, c); R(x, 29, 4, 3, "#F0DDBE"); });
        /* the clipboard on its hook: five questions, five boxes */
        R(179, 2, 2, 4, OUTL); box(164, 5, 32, 46, "#C29468"); box(167, 10, 26, 38, "#FFFFFF"); rbox(174, 3, 12, 8, "#A7AEBB"); TK.forEach((a, i) => { const y = 12 + i * 7, k = t > a, miss = i === 3 && t > A4 + 0.3 && !k && Math.floor(t * 4) % 2; box(169, y, 7, 6, k ? MNT : miss ? "#FFCA54" : "#FFFFFF"); if (k) { P(171, y + 2, OUTL); P(172, y + 3, OUTL); P(173, y + 2, OUTL); P(174, y + 1, OUTL); } R(178, y + 1, 12, 1, "#B9C4CE"); R(178, y + 3, [9, 11, 12, 8, 10][i], 1, "#B9C4CE"); });
        /* the line on the floor */
        poly(K, [[156, 131], [164, 131], [157, 150], [149, 150]], "#FFFFFF", "#C9BFA9");
        const X = Math.round(t < IN ? lerp(-128, 20, mov(t, 0, IN)) : lerp(20, 33, mov(t, RL, RS))), roll = X * 0.11, seat = mov(t, SIT, SAT), sm = t > RS;
        /* the mechanic: in front of the car, behind it at the boot, then in the driving seat */
        const cap = (Z, x, y, d) => { Z.rbox(x + 5, y - 2, 26, 11, MNT); Z.R(x + 7, y - 1, 20, 2, MNL); Z.rbox(d > 0 ? x + 20 : x - 1, y + 7, 17, 4, MND); };
        const suit = (Z, x, y) => { Z.R(x + 11, y + 40, 3, 8, "#7C9BF0"); Z.R(x + 22, y + 40, 3, 8, "#7C9BF0"); Z.R(x + 10, y + 46, 16, 17, "#7C9BF0"); Z.R(x + 14, y + 48, 8, 5, "#A9C0FF"); Z.R(x + 17, y + 58, 2, 5, "#5B78D0"); };
        const wk = t > W1 && t < W1 + 1.1, go1 = mov(t, SIT - 0.1, SIT + 0.55), go2 = mov(t, SIT + 0.6, SAT + 0.1), mx = t < W1 ? 157 : t < SIT - 0.1 ? lerp(157, 10, mov(t, W1, W1 + 1.1)) : lerp(lerp(10, X + 82, go1), X + 46, go2), my = t < W1 ? 78 : t < SIT ? lerp(78, 60, mov(t, W1, W1 + 0.4)) : lerp(60, 55, go2) - Math.sin(go2 * Math.PI) * 4, bob = wk || (go1 > 0 && go1 < 1) ? Math.floor(t * 7) % 2 : 0, md = t < IN ? -1 : t < W1 ? -1 : t < SIT ? (wk ? -1 : 1) : 1, look0 = t > FT && t < PD ? -1 : 0;
        const mech = () => { const x = Math.round(mx), y = Math.round(my) - bob; if (t < W1) ell(K, x + 18, G, 16, 2, SHD); fig(K, N, x, y, md, look0); cap(K, x, y, md); suit(K, x, y); if (t > FT + 0.1 && t < PD) gasp(K, N, x, y); else smile(K, N, x, y); };
        const agent = () => { const hop1 = mov(t, SIT + 0.45, SIT + 0.95), ax = lerp(X + 62, X + 34, hop1), af = 124 - Math.sin(hop1 * Math.PI) * 9, dn = t > FT && t < PD; robo(K, ax, af, YE, { d: t < W1 ? (t > A1 ? 3 : 2) : t < SIT ? -3 : dn ? 3 : 2, up: dn ? -2 : 0, happy: (t > IN - 0.2 && t < A1) || t > RS, unsure: dn && t > FT + 0.2, nL: 1, nR: 1 }); return [ax, af]; };
        if (t < SIT + 0.6) { mech(); }
        /* the raised lid of the boot and the notebook that lives there */
        const lid = mov(t, A3 - 0.2, A3 + 0.15) * (1 - mov(t, SIT, SIT + 0.3)), nb = mov(t, A3 + 0.1, A3 + 0.5) * (1 - mov(t, SIT - 0.2, SIT + 0.1));
        if (lid > 0) { const a = lid * 1.95, e = [X + 27 - Math.cos(a) * 23, 107 - Math.sin(a) * 23]; seg1(K, [X + 27, 107], e, OUTL, 5); seg1(K, [X + 27, 107], e, B, 3); }
        if (nb > 0) { const x = X - 1, y = Math.round(lerp(109, 97, nb)); box(x, y, 22, 16, "#FFCA54"); R(x + 2, y + 1, 1, 14, "#E3B93E"); box(x + 6, y + 3, 12, 5, "#FFF3CC"); R(x + 8, y + 5, 8, 1, "#9AA0AB"); if (nb > 0.6) [x - 5, x + 19].forEach((q) => K.rbox(q, y + 3, 8, 7, tint(N, 8, 10))); }
        const [ax] = agent(); if (t >= SIT + 0.6) mech();
        /* the car */
        { const y0 = 108, q = (p) => p.map(([a, b]) => [X + a, b]); ell(K, X + 58, G + 1, 60, 2, SHD);
          /* the driver's leg under the floor */
          const leg = mov(t, FT - 0.15, FT + 0.15) * (1 - mov(t, PD - 0.3, PD)); if (leg > 0) { const f = Math.round(lerp(126, G - 1, leg)); box(X + 68, 116, 8, f - 118, "#5B78D0"); R(X + 69, 116, 2, f - 119, "#7C9BF0"); rbox(X + 66, f - 5, 16, 6, "#3F4A60"); R(X + 68, f - 4, 6, 1, "#7C88A8"); }
          poly(K, q([[1, 113], [5, 107], [25, 107], [27, y0], [84, y0], [90, 101], [106, 105], [114, 113], [114, 128], [1, 128]]), B);
          poly(K, q([[4, 111], [7, 109], [24, 109], [24, 110], [7, 112]]), BL, null); poly(K, q([[88, 106], [91, 103], [105, 107], [111, 113], [104, 110]]), BL, null); R(X + 2, 125, 112, 3, BD); R(X + 2, 118, 60, 1, BL);
          /* the footwell, cut open so that we see the floor */
          const FW = [X + 60, 111, 25, 17]; box(...FW, "#F4F7FF"); const Z = clip(K, FW[0] + 1, FW[1] + 1, FW[0] + FW[2] - 1, FW[1] + FW[3] - 1);
          const fixed = t > PF, hole = t > FT && !fixed; Z.R(X + 60, 125, 25, 3, "#C9D5E8"); Z.R(X + 60, 125, 25, 1, OUTL);
          const press = mov(t, RL + 0.2, RL + 0.6), pa = lerp(0, 0.35, press);
          if (fixed) { Z.R(X + 65, 125, 13, 3, MND); const b = [X + 80, 125], e = [X + 78 + pa * 9, 115 + pa * 5]; seg1(Z, b, e, OUTL, 3); poly(Z, [[e[0] - 5, e[1] - 3], [e[0] + 1, e[1] - 4], [e[0] + 4, e[1] + 6], [e[0] - 2, e[1] + 7]], MNT); }
          if (seat > 0.8) { if (leg > 0) { Z.box(X + 68, 112, 8, 20, "#5B78D0"); Z.R(X + 69, 112, 2, 20, "#7C9BF0"); [[64, 124], [78, 123], [66, 121], [80, 120]].forEach(([a, b]) => Z.R(X + a, b, 2, 2, "#8E949E")); } else { Z.box(X + 61, 112, 9, 8, "#5B78D0"); Z.box(X + 65, 116, 8, 9, "#5B78D0"); Z.rbox(X + 64, 120, 13, 6, "#3F4A60"); } }
          if (hole && leg <= 0) Z.R(X + 66, 125, 12, 3, OUTL);
          if (t > FT && t < FT + 0.6) [[62, -4], [84, -5], [60, 2], [86, 2]].forEach(([a, b], i) => { const u = (t - FT) * 14; R(X + a + (i % 2 ? u : -u) * 0.4, 132 + b - u * 0.5, 2, 2, "#FFCA54"); });
          /* lamp, bumper, shine */
          pxDisc(K, X + 108, 113, 4, OUTL); pxDisc(K, X + 108, 113, 3, "#FFF3B8"); rbox(X + 109, 121, 9, 5, "#D9DCE4"); rbox(X - 3, 121, 7, 5, "#D9DCE4"); R(X + 94, 112, 1, 9, "#FFFFFF"); R(X + 92, 114, 1, 9, "#FFFFFF"); R(X + 34, 111, 1, 5, "#FFFFFF"); R(X + 36, 111, 1, 5, "#FFFFFF");
          /* the steering wheel */ seg1(K, [X + 84, 107], [X + 80, 100], OUTL, 3); seg1(K, [X + 77, 105], [X + 83, 95], OUTL, 4); seg1(K, [X + 77, 105], [X + 83, 95], "#7C88A8", 2);
          [21, 97].forEach((a) => { const c = [X + a, 132]; pxDisc(K, c[0], c[1], 11, OUTL); pxDisc(K, c[0], c[1], 10, "#4B5672"); pxDisc(K, c[0], c[1], 6, OUTL); pxDisc(K, c[0], c[1], 5, "#F4F7FF"); for (let i = 0; i < 3; i++) { const z = roll + (i * Math.PI) / 3; seg1(K, [c[0] + Math.cos(z) * 4, c[1] + Math.sin(z) * 4], [c[0] - Math.cos(z) * 4, c[1] - Math.sin(z) * 4], "#8E9BBB"); } pxDisc(K, c[0], c[1], 1, "#FFCA54"); }); }
        /* what the hands of the agent hold */
        if (t < SIT) { const h = [X + 80, 101]; arm2(K, [ax + 9, 109], [ax + 13, 110], h, YE); }
        /* the hands of the mechanic */
        { const x = Math.round(mx), y = Math.round(my) - bob, SL = [x + 5, y + 46], SR = [x + 31, y + 46];
          if (t < W1) { const kh = mov(t, A1 - 0.1, A1 + 0.25) * (1 - mov(t, A2 - 0.2, A2)), tp = mov(t, A2, A2 + 0.5) * (1 - mov(t, T2 - 0.2, W1)), rest = [x - 1, y + 57]; let h = rest, e = [x + 1, y + 52]; if (kh > 0) { h = [lerp(rest[0], 147, kh), lerp(rest[1], 97, kh)]; e = [lerp(x + 1, 149, kh), lerp(y + 52, 116, kh)]; } if (tp > 0) { h = [lerp(rest[0], 156, tp), lerp(rest[1], 124, tp)]; }
            if (tp > 0) { const a = X + 118, b = Math.round(lerp(a + 2, h[0] - 3, Math.min(1, tp * 1.2))); box(a, 121, Math.max(3, b - a), 6, "#FFE08C"); for (let i = a + 3; i < b - 2; i += 3) R(i, 122, 1, (i - a) % 6 === 0 ? 3 : 2, OUTL); }
            if (kh > 0.2) { const kx = Math.round(h[0]), ky = Math.round(h[1]); /* the key */ pxDisc(K, kx, ky - 19, 5, OUTL); pxDisc(K, kx, ky - 19, 4, "#FFCA54"); pxDisc(K, kx, ky - 19, 1, OUTL); box(kx - 1, ky - 14, 4, 12, "#FFCA54"); box(kx + 2, ky - 8, 4, 3, "#FFCA54"); if (kh > 0.95 && Math.floor(t * 4) % 2) [[-9, -24], [9, -25], [-10, -14]].forEach(([a, b]) => { R(kx + a, ky + b, 3, 1, "#FFCA54"); R(kx + a + 1, ky + b - 1, 1, 3, "#FFCA54"); }); }
            if (tp > 0) rbox(Math.round(h[0]) - 4, Math.round(h[1]) - 7, 9, 10, MNT); bend(K, N, SL, e, h); armW(K, N, SR, [x + 36, y + 57]); }
          else if (t > SAT) { /* in the seat: the pedal is held up and goes down into the footwell, then the stamp */
            const pu = mov(t, PD - 0.5, PD - 0.1) * (1 - mov(t, PD + 0.35, PF)), so = mov(t, BK - 0.15, BK + 0.3) * (1 - mov(t, ST + 0.55, ST + 0.9)), rest = [X + 79, 101]; let h = rest; if (pu > 0) h = [lerp(rest[0], X + 97, pu), lerp(rest[1], 84, pu)]; if (so > 0) { const d = mov(t, ST - 0.15, ST) * (1 - mov(t, ST + 0.15, ST + 0.35)); h = [lerp(rest[0], X + 109, so), lerp(rest[1], 74 + d * 9, so)]; }
            const book = pop(t, BK); if (book > 0) { const h2 = Math.round(18 * Math.min(1, book)), bx = X + 101, by = 105; box(bx - 17, by - h2, 35, h2, "#C29468"); if (h2 > 14) { box(bx - 15, by - h2 + 1, 16, h2 - 3, "#FFFFFF"); box(bx, by - h2 + 1, 16, h2 - 3, "#FFFFFF"); [0, 1, 2, 3].forEach((i) => R(bx - 12, by - 14 + i * 3, [10, 8, 10, 6][i], 1, "#9AA0AB")); if (t > ST) { pxDisc(K, bx + 8, by - 9, 5, "#3FA878"); pxDisc(K, bx + 8, by - 9, 4, MNL); pxDisc(K, bx + 8, by - 9, 3, MNT); K.R(bx + 6, by - 9, 1, 1, OUTL); K.R(bx + 7, by - 8, 1, 1, OUTL); K.R(bx + 8, by - 9, 1, 1, OUTL); K.R(bx + 9, by - 10, 1, 1, OUTL); K.R(bx + 10, by - 11, 1, 1, OUTL); } } }
            bend(K, N, SR, [lerp(X + 80, X + 87, Math.max(pu, so)), lerp(106, 92, so)], h); const a = h.map(Math.round); if (pu > 0.05) { box(a[0] - 2, a[1] - 14, 4, 12, "#A7AEBB"); rbox(a[0] - 8, a[1] - 24, 17, 12, MNT); [-5, -1, 3].forEach((q) => R(a[0] + q, a[1] - 21, 2, 7, MND)); }
            if (so > 0.3) { rbox(a[0] - 2, a[1] + 2, 6, 5, "#DDB98D"); rbox(a[0] - 4, a[1] + 6, 10, 5, MNT); } }
        }
        if (t > RS && t < RS + 0.5) [[X + 122, 108], [X + 125, 114]].forEach(([a, b]) => R(a, b, 3, 2, "#FFCA54"));
      }, (g) => {
        const A = L.map((s, i) => mpl(g, s, { size: 21, fill: ["#FFE08C", "#DCE5FF", "#FFFFFF", "#FFE08C", MNL][i] }).g);
        return (t) => A.forEach((a, i) => { if (i < 4 && t > Q[i + 1] - 0.15) { see(a, 0); return; } popPut(a, t, Q[i], 368, 50); });
      });
    },
  };

  /* a flower with four petals and a light middle */
  const flo = (K, x, y, c) => { x = Math.round(x); y = Math.round(y); const { R, P } = K; R(x - 2, y - 4, 5, 9, OUTL); R(x - 4, y - 2, 9, 5, OUTL); R(x - 1, y - 3, 3, 7, c); R(x - 3, y - 1, 7, 3, c); P(x - 2, y - 2, c); P(x + 2, y - 2, c); P(x - 2, y + 2, c); P(x + 2, y + 2, c); R(x - 1, y - 1, 3, 3, "#FFF9E2"); P(x - 1, y - 3, "#FFFFFF"); };
  const FC = ["#8FA9F8", "#FFCA54", "#7FD8AE", "#C4AEFF", "#8FC3F7"];
  /* a bouquet in paper, standing on foot: n flowers are in it, rib ties the ribbon, tw 1 lets the lilac flower hang out to the left */
  const bq = (K, x, f, o = {}) => { x = Math.round(x); f = Math.round(f); const { n = 5, rib = 1, tw = 0 } = o, S = [[-5, -25, 0], [6, -25, 1], [0, -20, 2], [lerp(-8, -14, tw), lerp(-18, -14, tw), 3], [8, -18, 4]]; S.slice(0, n).forEach(([a, b]) => seg1(K, [x + a, f + b], [x, f - 8], "#5DAF6C", 2)); poly(K, [[x - 9, f - 16], [x + 9, f - 16], [x + 4, f - 6], [x + 6, f], [x - 6, f], [x - 4, f - 6]], "#FFFFFF"); seg1(K, [x - 5, f - 14], [x - 2, f - 7], "#D3DBEA"); seg1(K, [x + 5, f - 14], [x + 2, f - 7], "#D3DBEA"); S.slice(0, n).forEach(([a, b, i]) => flo(K, x + a, f + b, FC[i])); if (rib) { K.box(x - 5, f - 8, 11, 4, BLU); K.rbox(x - 9, f - 10, 7, 6, "#A9C0FF"); K.rbox(x + 3, f - 10, 7, 6, "#A9C0FF"); K.box(x - 2, f - 9, 5, 5, BLU); } };

  SC.bouquet = {
    dur: 13.6, still: 13,
    build(svg, api) {
      const L = { dir: "one folder", todo: "a list of jobs", per: "one agent per job", yes: "your yes" };
      const FL = [2.6, 3.2, 3.8, 4.4, 5], TI = 5.6, SL = 6.3, SE = 7.2, SM = 7.4, TW = 8.4, ND = 9.1, OP = 9.9, TH = 10.4, TK = 11, WK = 11.5, WE = 12.2, OW = "pam", CU = "kevin", CY = 118;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K;
        /* the shop on the left, the sunny street on the right */
        K.vgrad(0, 0, 138, 122, "#FFF4D6", "#FFFDF6", 6); for (let x = 10; x < 138; x += 14) R(x, 0, 1, 122, "#F6E8C6"); K.vgrad(144, 0, 56, 92, "#BFE6FB", "#F6FCFF", 6); pxDisc(K, 186, 15, 9, "#FFE79A"); pxDisc(K, 186, 15, 7, "#FFD35C"); R(144, 92, 56, 58, "#CDEFB9"); R(144, 92, 56, 1, "#A9D89B"); poly(K, [[144, 124], [200, 116], [200, 150], [144, 150]], "#EFE6D2", null); [[190, 100], [196, 106], [150, 98]].forEach(([x, y], i) => { R(x, y, 2, 2, ["#FFFFFF", "#FFCA54", "#C4AEFF"][i]); });
        box(138, -2, 7, 154, "#8FD9B6"); R(139, 0, 2, 150, MNL);
        /* a shelf with pots behind the owner */
        R(88, 40, 44, 3, "#C29468"); R(88, 43, 44, 1, "#A97B4F"); [[95, 0], [110, 1], [125, 3]].forEach(([x, c]) => { seg1(K, [x, 32], [x, 24], "#5DAF6C", 2); poly(K, [[x - 5, 31], [x + 5, 31], [x + 3, 39], [x - 3, 39]], "#A9C0FF"); flo(K, x, 22, FC[c]); });
        /* the string with paper slips on pegs: one mint tick for each job done */
        const ST = spline([[0, 8], [40, 13], [84, 8]]); ST.forEach((p) => R(Math.round(p[0]), Math.round(p[1]), 1, 1, "#8E6B3E")); const DN = [FL[4], TI + 0.4, TW + 0.5, OP + 0.3]; [10, 31, 52, 73].forEach((x, i) => { const y = [10, 12, 12, 10][i] + Math.round(Math.sin(t * 1.5 + i) * 0.6), k = t > DN[i]; box(x - 8, y + 2, 17, 17, k ? MNL : "#FFFFFF"); if (k) pxTick(K, x - 6, y + 6); else { R(x - 5, y + 7, 11, 1, "#9AA0AB"); R(x - 5, y + 10, 8, 1, "#9AA0AB"); R(x - 5, y + 13, 10, 1, "#9AA0AB"); } box(x - 1, y - 1, 4, 6, "#E8C48A"); });
        /* the two agents behind the counter */
        const cut = FL.some((a) => t > a - 0.35 && t < a), tie = t > TI - 0.3 && t < TI + 0.5, wig = Math.round(Math.sin(t * 14));
        robo(K, 20, 126, SK, { d: 0, up: -1, happy: t > TI + 0.6, nL: 1, nR: 1 }); robo(K, 53, 126, LI, { d: t < SL + 0.3 ? 2 : 0, up: t < SL ? -1 : 0, happy: t > SL + 0.4, nL: 1, nR: 1 });
        /* the owner */
        const lean = mov(t, SE - 0.2, SM + 0.1) * (1 - mov(t, TW - 0.5, TW - 0.2)), nod = t > ND && t < ND + 0.7 ? Math.max(0, Math.sin(((t - ND) / 0.7) * Math.PI * 2)) * 3 : 0, OX = 76, OY = 50; person(K, OW, OX, OY, { dx: Math.round(lean * 6), dy: Math.round(lean * 5 + nod), d: t > SL && t < WE ? 1 : t < SL ? -1 : 1, up: t < SL ? -1 : 0, sm: t > SM });
        if (lean > 0.8) [11, 21].forEach((a) => { const x = OX + 6 + a - 1, y = OY + 5 + 17; R(x, y, 6, 3, tint(OW, 8, 10)); R(x, y + 2, 5, 1, OUTL); });
        /* the counter, its top seen from slightly above */
        const op = mov(t, OP, OP + 0.45); box(-2, 106, 156, 26, "#F3DDB6"); R(-1, 107, 154, 1, "#FFF4DE"); box(-2, 131, 154, 21, "#DDB98D"); R(-1, 132, 152, 2, "#C29468"); for (let x = 18; x < 150; x += 26) R(x, 134, 1, 16, "#C9A273");
        /* the open folder with photos of flowers */
        poly(K, [[4, 118], [24, 117], [44, 118], [46, 129], [24, 128], [2, 129]], BLU); poly(K, [[6, 119], [23, 118], [23, 127], [4, 128]], "#FFFFFF"); poly(K, [[25, 118], [42, 119], [44, 128], [25, 127]], "#FFFFFF"); [[10, 0], [18, 1], [31, 3], [39, 2]].forEach(([x, c]) => { R(x - 3, 120, 7, 7, "#E8F4FF"); R(x, 123, 1, 4, "#5DAF6C"); R(x - 1, 120, 3, 3, FC[c]); P(x, 121, "#FFF9E2"); });
        /* the first agent cuts a stem: flower on the counter, scissors, the cut end drops */
        const nx = FL.findIndex((a) => t < a); if (nx >= 0) { seg1(K, [9, 112], [29, 112], "#5DAF6C", 2); flo(K, 31, 111, FC[nx]); }
        FL.forEach((a) => { const u = t - a + 0.1; if (u > 0 && u < 0.4) R(6 - Math.round(u * 4), 112 + Math.round(u * 6), 4, 2, "#5DAF6C"); });
        { const o = nx >= 0 ? (cut ? wig : 2) : 0, x = 11, y = 107; seg1(K, [x, y - 1], [x - 1 - o, y + 7], OUTL, 3); seg1(K, [x, y - 1], [x + 2 + o, y + 7], OUTL, 3); seg1(K, [x, y - 1], [x - 1 - o, y + 7], "#D9DCE4", 1); seg1(K, [x, y - 1], [x + 2 + o, y + 7], "#D9DCE4", 1); pxDisc(K, x, y - 2, 2, MNT); }
        [[-1, [11, 105]], [1, [27, nx >= 0 ? 110 : 107]]].forEach(([k, b]) => { arm2(K, [20 + k * 8, 104], [20 + k * 11, 107], b, SK); });
        /* flowers slide along the counter to the second agent and go into the paper */
        const n = FL.filter((a) => t > a + 0.45).length, OUT = t > TK, bx = trip(t, [[SL, 82], [SE, 122], [TH, 122], [TK, 147]])[0], tw = 1 - mov(t, TW, TW + 0.45);
        FL.forEach((a, i) => { const u = (t - a) / 0.45; if (u > 0 && u < 1) { const p = trip(u, [[0, 31, 111], [0.7, 68, 111], [1, 76, 102]]); seg1(K, [p[0] - 14, p[1] + 1], p, "#5DAF6C", 2); flo(K, p[0], p[1], FC[i]); } });
        /* the owner's far hand on the gate, behind the flowers */
        const gh = mov(t, OP - 0.35, OP) * (1 - mov(t, OP + 0.5, OP + 0.9)); if (gh > 0) bend(K, OW, [OX + 31, OY + 46], [lerp(OX + 34, OX + 42, gh), 103], [lerp(OX + 34, 137, gh), lerp(106, 100, gh)]);
        /* the little gate on the counter */
        const gate = () => { const w = Math.round(lerp(17, 5, op)), x = 133; for (let i = 0; i < 4; i++) { const q = x + Math.round((i * w) / 4); box(q, 92, 4, 25, "#FFFFFF"); } box(x, 97, w + 1, 4, MNT); box(x, 108, w + 1, 4, MNT); if (op < 0.5) { box(x + w - 5, 101, 5, 5, "#FFCA54"); } };
        if (!OUT) { if (op > 0.5) { gate(); } bq(K, bx, 121, { n, rib: t > TI, tw }); if (op <= 0.5) gate(); } else gate();
        if (t > SM && t < TW - 0.5) [0, 1, 2].forEach((i) => { const u = (t * 1.2 + i / 3) % 1; R(Math.round(lerp(121, 111, u) + Math.sin(u * 9 + i) * 2), Math.round(lerp(90, 80, u)), 2, 1, "#C4AEFF"); });
        /* hands: the second agent ties the ribbon, the owner turns one flower */
        { const l = tie ? [70 + wig, 111] : t > SL ? [45, 107] : [66, 110], r = [43, 108]; arm2(K, [45, 104], [42, 107], r, LI); arm2(K, [61, 104], [64, 107], t > SL ? [62, 108] : l, LI); if (t < TI + 0.2) { pxDisc(K, 45, 114, 4, OUTL); pxDisc(K, 45, 114, 3, "#A9C0FF"); pxDisc(K, 45, 114, 1, OUTL); } if (tie) seg1(K, [48, 113], [74, 115], BLU, 2); }
        const th = mov(t, TW - 0.35, TW) * (1 - mov(t, TW + 0.55, TW + 0.85)); if (th > 0) bend(K, OW, [OX + 30, OY + 47], [OX + 27, 108], [lerp(OX + 26, lerp(104, 110, 1 - tw), th), lerp(112, lerp(110, 106, 1 - tw), th)]);
        /* the customer outside */
        const wk = t > WK && t < WE, cx = trip(t, [[WK, 157], [WE, 161]])[0], ta = mov(t, TK - 0.4, TK), y = 74; ell(K, cx + 18, 140, 17, 2, SHD); person(K, CU, cx, y, { d: t < WK ? -1 : 1, step: ft(t, wk), sm: t > OP + 0.2 });
        if (!OUT) { const h = [lerp(cx + 3, 154, ta), lerp(133, 115, ta)]; bend(K, CU, [cx + 5, y + 46], [lerp(cx - 1, cx, ta), lerp(126, 125, ta)], h); armW(K, CU, [cx + 31, y + 46], [cx + 33, y + 58]); }
        else { const u = mov(t, TK + 0.25, TK + 0.5), p = [lerp(147, cx + 18, u), lerp(121, 145, mov(t, TK, TK + 0.3))]; bq(K, p[0], p[1], { tw: 0 }); bend(K, CU, [cx + 5, y + 46], [cx, y + 58], [p[0] - 7, p[1] - 9]); bend(K, CU, [cx + 31, y + 46], [cx + 34, y + 58], [lerp(cx + 33, p[0] + 8, u), lerp(y + 60, p[1] - 9, u)]); }
        if (t > WE) [[158, 66], [196, 62], [199, 70]].forEach(([a, b], i) => { if (i < 2) { R(a, b, 1, 3, "#FFCA54"); R(a - 1, b + 1, 3, 1, "#FFCA54"); } });
      }, (g) => {
        const A = mpl(g, L.dir, { size: 20, fill: "#DCE5FF" }).g, B = mpl(g, L.todo, { size: 20, fill: "#FFFFFF" }).g, C = mpl(g, L.per, { size: 20, fill: "#E6DEFF" }).g, D = mpl(g, L.yes, { size: 22, fill: PYL }).g;
        return (t) => { popPut(A, t, 0.5, 96, 566); popPut(B, t, 1.3, 168, 156); popPut(C, t, 2.2, 146, 268); popPut(D, t, OP + 0.3, 652, 236); };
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
