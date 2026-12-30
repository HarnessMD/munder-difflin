/* Bright coded scenes for "No code AI agents". Vanilla JS, no library.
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
  const parW = (K, x, f, c, o = {}) => { const { step = 0, d = 0, up = 0, happy = 0, wide = 0, tilt = 0, dy = 0, flat = 0 } = o; x = Math.round(x); f = Math.round(f); const go = (Q) => { if (!flat) [[-4, 1], [4, 2]].forEach(([a, k]) => { const l = step === k ? 2 : 0; Q.R(x + a, f - 7, 2, 6 - l, OUTL); Q.rbox(x + a - 2, f - 3 - l, 6, 3, YLW); }); const y = f - 21 + Math.round(dy); Q.rbox(x - 10, y, 21, 15, c); Q.R(x - 9, y + 1, 19, 1, "#FFFFFF"); Q.R(x - 1, y + 1, 3, 3, "#FFFFFF"); Q.R(x - 9, y + 3, 19, 1, "#FFFFFF"); [-4, 4].forEach((a) => { const q = x + a + d; if (happy) { Q.R(q - 1, y + 7, 3, 1, OUTL); Q.P(q - 2, y + 8, OUTL); Q.P(q + 2, y + 8, OUTL); } else { if (wide) Q.rbox(q - 2, y + 5, 5, 6, "#FFFFFF"); Q.R(q - (wide ? 0 : 1), y + 6 - up, 2, 3, OUTL); } }); Q.R(x - 1 + d, y + 11, 3, 1, OUTL); }; if (tilt) spinB(K, x, f, tilt, go); else go(K); };
  const bodyR = (K, n, a, s, C, o = {}) => { const x = Math.round(n[0]), y = Math.round(n[1]); spinB(K, x, y, a, (Q) => botS(clip(Q, x - 30, y, x + 30, y + 60), x, y + Math.round(21 * s), s, C, { na: 1, ...o })); };
  const headR = (K, n, a, s, C, o = {}) => { const x = Math.round(n[0]), y = Math.round(n[1]); spinB(K, x, y, a, (Q) => botS(clip(Q, x - 40, y - 60, x + 40, y + Math.round(2 * s)), x, y + Math.round(20 * s), s, C, { na: 1, ...o })); };
  const limR = (K, q, e, h, s, C) => { [[OUTL, 5], [C.c, 3]].forEach(([c, z]) => { seg1(K, q, e, c, z); seg1(K, e, h, c, z); }); paw1(K, h, s, C); };
  const flutt = (K, x, y, w) => { x = Math.round(x); y = Math.round(y); const r = Math.max(1, Math.round(3.4 * w)); [-1, 1].forEach((k) => { ell(K, x + k * (r + 1), y - 2, r + 1, 4, OUTL); ell(K, x + k * r, y + 3, r, 3, OUTL); }); [-1, 1].forEach((k) => { ell(K, x + k * (r + 1), y - 2, r, 3, "#FFDF45"); ell(K, x + k * r, y + 3, Math.max(0, r - 1), 2, "#CDB8FF"); if (r > 2) K.R(x + k * (r + 1) - 1, y - 3, 2, 2, "#FFFFFF"); }); K.R(x, y - 4, 1, 9, OUTL); K.P(x - 1, y - 6, OUTL); K.P(x + 1, y - 6, OUTL); K.P(x - 2, y - 7, OUTL); K.P(x + 2, y - 7, OUTL); };
  /* the plastic duck, 19 wide and 15 high; y is the line it swims on, k the way it looks */
  const duckP = (K, x, y, k = 1, o = {}) => { x = Math.round(x); y = Math.round(y); const up = Math.round(o.up || 0); poly(K, [[x - k * 6, y - 5], [x - k * 11, y - 9], [x - k * 4, y - 7]], YLW); lump(K, [[x - k, y - 4, 8, 4]], YLW); K.R(x - 6, y - 1, 11, 1, YLD); ell(K, x - k * 2, y - 5, 4, 1, "#FFF6BF"); K.rbox(k > 0 ? x + 9 : x - 14, y - 11 - up, 6, 3, "#FFFFFF"); lump(K, [[x + k * 5, y - 11 - up, 4, 4]], YLW); K.R(x + k * 6 - (k < 0 ? 1 : 0), y - 13 - up, 2, 2, OUTL); K.P(x + k * 6 - (k < 0 ? 1 : 0), y - 13 - up, "#FFFFFF"); };
  /* a tall glass with its foot at f; lv how full it is from 0 to 1, ln how much of the blue line is drawn */
  const glasJ = (K, x, f, lv, o = {}) => { x = Math.round(x); f = Math.round(f); const { ln = 0, h = 26, w = 9, foam = 0 } = o, y = f - h; K.R(x - w, y, w * 2 + 1, h, OUTL); K.R(x - w + 1, y, w * 2 - 1, h - 1, "#EAF6FF"); K.R(x - w + 1, f - 3, w * 2 - 1, 2, "#C9DCEB"); const a = Math.round((h - 4) * lv); if (a > 0) { K.R(x - w + 1, f - 3 - a, w * 2 - 1, a, "#FFE88A"); K.R(x - w + 1, f - 3 - a, w * 2 - 1, 1, "#FFF6BF"); K.R(x + w - 3, f - 2 - a, 2, a - 1, "#F6D867"); } K.R(x - w + 2, y + 2, 2, h - 7, "#FFFFFF"); if (ln > 0) K.R(x - w + 1, f - 17, Math.round((w * 2 - 1) * ln), 2, "#3F63E0"); void foam; };
  const LNV = 14 / 22;
  /* the carton of juice, as big as the agent: c its middle, a its turn, lid its little cap */
  const cartJ = (K, c, a, o = {}) => { const q = turn2(c, a), P = (...l) => l.map(([x, y]) => q(x, y)); poly(K, P([-11, -10], [11, -10], [11, 20], [-11, 20]), "#FFFFFF"); poly(K, P([-10, 6], [10, 6], [10, 14], [-10, 14]), "#A6E6C8", null); poly(K, P([5, -9], [10, -9], [10, 19], [5, 19]), "rgba(170,190,220,0.35)", null); poly(K, P([-11, -10], [11, -10], [8, -18], [-8, -18]), "#A6E6C8"); poly(K, P([-8, -18], [8, -18], [8, -22], [-8, -22]), "#FFFFFF"); { const m = q(-2, -1); pxDisc(K, Math.round(m[0]), Math.round(m[1]), 5, OUTL); pxDisc(K, Math.round(m[0]), Math.round(m[1]), 4, "#FFE27A"); const z = q(-1, -7); pxDisc(K, Math.round(z[0]), Math.round(z[1]), 1, "#5FC296"); } if (o.lid) { const y = -22 - (1 - o.lid) * 12; poly(K, P([-6, y - 4], [6, y - 4], [6, y + 1], [-6, y + 1]), "#6C8EF5"); } };
  /* an open newspaper; (x, y) its middle */
  const newsP = (K, x, y, w = 44, h = 26) => { x = Math.round(x); y = Math.round(y); const a = w / 2, b = h / 2; poly(K, [[x - a, y - b], [x, y - b + 3], [x + a, y - b], [x + a, y + b], [x, y + b + 3], [x - a, y + b]], "#FFFFFF"); K.R(x, y - b + 4, 1, h - 2, "#C9CFDC"); [[-a + 3, 0], [4, 1]].forEach(([p, r]) => { K.R(Math.round(x + p), y - b + 5, Math.round(a - 7), 2, "#8E9BB3"); if (r) K.R(Math.round(x + p), y - b + 10, 8, 7, "#CFEBFF"); for (let i = 0; i < 4; i++) { const s = r && i < 2 ? 10 : 0; K.R(Math.round(x + p + s), y - b + 10 + i * 4, Math.round(a - 7 - s), 1, "#B4BCCB"); } }); };
  /* a dog from the front, sitting. P: bw bh body, hw hh head, c l e colours, ear 0 hangs 1 stands 2 curls */
  const pup = (K, x, f, P, o = {}) => { x = Math.round(x); f = Math.round(f); const { bw, bh, hw, hh, c, l, e, ear } = P, { d = 0, up = 0, tl = 0, happy = 0, dy = 0 } = o, w = Math.sin(tl) * 2, r = Math.max(1, Math.round(bw / 6)), S = spline([[x + bw - 2, f - 3], [x + bw + r + 2, f - 4], [x + bw + r + 3 + w, f - 4 - bh * 0.45]]); S.forEach((p) => pxDisc(K, Math.round(p[0]), Math.round(p[1]), r + 1, OUTL)); S.forEach((p) => pxDisc(K, Math.round(p[0]), Math.round(p[1]), r, P.fl ? l : c));
    const hb = Math.round(bh * 0.55); lump(K, P.fl ? [[x, f - hb, bw, hb], [x - bw + 5, f - 9, 9, 9], [x + bw - 5, f - 9, 9, 9], [x - bw + 6, f - hb - 3, 8, 11], [x + bw - 6, f - hb - 3, 8, 11]] : [[x, f - hb, bw, hb]], c); K.R(x - bw + 1, f - 3, bw * 2 - 1, 3, c); K.R(x - bw, f, bw * 2 + 1, 1, OUTL); ell(K, x, f - hb, Math.round(bw * 0.55), Math.round(hb * 0.8), l); if (P.fl) [[-14, -26], [12, -22], [-18, -14], [15, -11], [-6, -18], [5, -30]].forEach(([a, b]) => { K.R(x + a, f + b, 4, 1, "#8292AC"); K.R(x + a + 1, f + b + 1, 1, 2, "#8292AC"); });
    const pw = Math.max(4, Math.round(bw * 0.7)), ph = Math.max(3, Math.round(bh * 0.2)); [-1, 1].forEach((k) => { const a = k < 0 ? x - pw : x; K.rbox(a, f - ph, pw + 1, ph + 1, l); if (pw > 6) [0.35, 0.65].forEach((z) => K.R(a + Math.round(pw * z), f - Math.ceil(ph / 2), 1, Math.ceil(ph / 2), OUTL)); });
    const H = Math.round(f - bh - hh / 2 + 2 + dy), rh = Math.round(hh / 2); K.rbox(x - Math.round(hw * 0.75), H + rh - 1, Math.round(hw * 0.75) * 2 + 1, Math.max(3, Math.round(hw / 4)), P.col || "#6C8EF5");
    if (ear === 1) [-1, 1].forEach((k) => poly(K, [[x + k * hw, H - 1], [x + k * (hw - 1), H - rh - 5], [x + k * 2, H - rh + 1]], e)); if (ear === 2) lump(K, [[x - hw, H + 1, 3, 5], [x + hw, H + 1, 3, 5]], e);
    lump(K, P.fl ? [[x, H, hw, rh], [x - hw + 4, H + 5, 6, 7], [x + hw - 4, H + 5, 6, 7], [x, H - rh + 2, 9, 5]] : ear === 2 ? [[x, H, hw, rh], [x, H - rh, Math.round(hw * 0.7), 3]] : [[x, H, hw, rh]], P.hc || c); if (ear === 0) [-1, 1].forEach((k) => { const a = Math.max(3, Math.round(hw * 0.42)); K.rbox(k < 0 ? x - hw - Math.round(a * 0.6) : x + hw - a + Math.round(a * 0.6) + 1, H - rh + 1, a, Math.round(hh * 0.8), e); });
    if (ear === 3) [-1, 1].forEach((k) => lump(K, [[x + k * (hw + 1), H - 5, 4, 6], [x + k * (hw + 2), H + 3, 4, 10]], e));
    if (P.sp) ell(clip(K, x - hw, 0, x, 400), x - Math.round(hw * 0.4), H - 1, Math.round(hw * 0.45), Math.round(rh * 0.7), P.sp); const mz = Math.round(hw * 0.5), my = H + Math.round(rh * 0.45); ell(K, x + Math.sign(d), my + 1, mz, Math.max(1, Math.round(rh * 0.4)), P.mz || "#FFFFFF");
    const ew = Math.max(2, Math.round(hw / 5)), eh = Math.max(2, Math.round(hw / 4)), ex = Math.round(hw * 0.5), ey = H - Math.round(rh * 0.35) - up; [-1, 1].forEach((k) => { const a = x + k * ex + d - Math.floor(ew / 2); if (happy) { K.R(a, ey, ew, 1, OUTL); K.P(a - 1, ey + 1, OUTL); K.P(a + ew, ey + 1, OUTL); } else { K.R(a, ey, ew, eh, OUTL); if (ew > 2) K.R(a, ey, 1, 1, "#FFFFFF"); } });
    const nw = Math.max(2, Math.round(hw / 3.2)); K.R(x + Math.sign(d) - Math.floor(nw / 2), my - 1, nw + (nw % 2 ? 0 : 1), Math.max(2, Math.round(hw / 6)), OUTL); if (hw > 7) { const m = hw > 14 ? 4 : 2, q = my + Math.round(rh * 0.3) + 1; K.R(x + Math.sign(d) - m, q, m * 2 + 1, 1, OUTL); if (m > 2) { K.P(x + Math.sign(d) - m - 1, q - 1, OUTL); K.P(x + Math.sign(d) + m + 1, q - 1, OUTL); K.R(x + Math.sign(d), my + 2, 1, q - my - 2, OUTL); } } return [x, H + rh]; };
  /* the tiny terrier from the side, 20 wide and 17 high; k the way it looks, u its step */
  const terrT = (K, x, f, k, o = {}) => { x = Math.round(x); f = Math.round(f); const { u = -1, tl = 0, up = 0, happy = 0 } = o, W = "#FFFFFF", G = "#C99B66"; { const a = [x - k * 6, f - 9], b = [x - k * (9 - Math.round(Math.sin(tl))), f - 15]; seg1(K, a, b, OUTL, 3); seg1(K, a, b, W, 1); } [[-5, 0], [-2, 1], [3, 1], [6, 0]].forEach(([a, i]) => { const h = u >= 0 && Math.floor(u) % 2 === i ? 1 : 0; K.rbox(x + k * a - 1, f - 5, 3, 5 - h, W); }); lump(K, [[x, f - 8, 7, 3]], W); ell(K, x - k * 2, f - 9, 3, 2, G); const X = x + k * 8, Y = f - 13 - up; K.R(X - 3, Y + 4, 6, 2, "#5FC296"); [-1, 3].forEach((a) => poly(K, [[X - k * a - 2, Y - 3], [X - k * a, Y - 7], [X - k * a + 2, Y - 3]], G)); lump(K, [[X, Y, 4, 3], [X + k * 4, Y + 1, 2, 2]], W); K.R(X + k * 6 - (k < 0 ? 1 : 0), Y - 1, 2, 2, OUTL); if (happy) K.R(X + (k > 0 ? 0 : -2), Y - 1, 3, 1, OUTL); else K.R(X + (k > 0 ? 1 : -2), Y - 2, 2, 2, OUTL); return [X, Y + 5]; };
  /* the dog as big as a garden shed, from the side; z its size, k the way it goes, u its step */
  const bigS = (K, x, f, z, k, o = {}) => { x = Math.round(x); f = Math.round(f); const q = (v) => Math.round(v * z), { u = 0, hat = 0, happy = 0 } = o, C = "#B8C6DE", W = "#FFFFFF", bob = Math.round(Math.abs(Math.sin(u)) * 2 * z), y = f - q(36) - bob, w = Math.max(3, q(9)); [[-20, 0, "#A3B4D0"], [15, Math.PI, "#E3EAF5"], [-14, Math.PI, C], [21, 0, W]].forEach(([a, p, c]) => { const s = Math.sin(u + p), h = [x + k * q(a + s * 8), f - Math.max(0, Math.round(Math.cos(u + p) * 4 * z)) - Math.floor(w / 2)], g = [x + k * q(a), y + q(8)]; seg1(K, g, h, OUTL, w + 2); seg1(K, g, h, c, w); });
    lump(K, [[x - k * q(29), y - q(12), q(6), q(6)], [x - k * q(18), y, q(14), q(15)], [x, y - q(1), q(18), q(15)], [x + k * q(16), y - q(2), q(14), q(15)]], C); ell(K, x + k * q(20), y + q(2), q(9), q(12), W); if (z > 0.7) [[-16, -4], [-4, 4], [4, -8], [-22, 4], [-8, -8]].forEach(([a, b]) => { K.R(x + k * q(a), y + q(b), 4, 1, "#8292AC"); K.R(x + k * q(a) + 1, y + q(b) + 1, 1, 2, "#8292AC"); });
    const X = x + k * q(32), Y = y - q(18); K.rbox(X - q(11) - (k < 0 ? -q(4) : q(4)), Y + q(9), q(20), Math.max(3, q(6)), "#CDB8FF"); lump(K, [[X, Y, q(14), q(12)], [X + k * q(10), Y + q(5), q(9), q(7)], [X - k * q(3), Y - q(9), q(9), q(5)]], W); lump(K, [[X - k * q(10), Y + q(3), q(5), q(10)]], C); K.rbox(X + k * q(18) - Math.floor(q(6) / 2), Y - q(1), Math.max(3, q(6)), Math.max(3, q(5)), OUTL); K.R(X + (k > 0 ? q(7) : -q(16)), Y + q(9), q(10), 1, OUTL); const e = X + k * q(4) - 1; if (happy) K.R(e - 1, Y - q(3), Math.max(3, q(5)), 1, OUTL); else { K.R(e, Y - q(5), Math.max(2, q(3)), Math.max(2, q(4)), OUTL); if (z > 0.7) K.P(e, Y - q(5), "#FFFFFF"); } if (hat) hatA(K, X - k * q(2), Y - q(13), z * 1.1, -k * 0.12); return [X - k * q(3), Y + q(12)]; };
  /* a small straw hat with a blue band; (x, y) the middle of its brim */
  const hatA = (K, x, y, z = 1, a = 0) => { const q = (v) => Math.max(1, Math.round(v * z)), D = (E) => { ell(E, Math.round(x), Math.round(y), q(12) + 1, q(1) + 1, OUTL); ell(E, Math.round(x), Math.round(y), q(12), q(1), "#FFE9A8"); E.rbox(Math.round(x) - q(7), Math.round(y) - q(8), q(7) * 2 + 1, q(8), "#FFE9A8"); E.R(Math.round(x) - q(7) + 1, Math.round(y) - q(3) - 1, q(7) * 2 - 1, q(3), "#6C8EF5"); }; if (a) spinB(K, Math.round(x), Math.round(y), a, D); else D(K); };
  /* a leash that hangs a little between hand and collar */
  const leash = (K, a, b, sag, c) => { const p = spline([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag], b]); p.forEach((q) => K.R(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 3, 3, OUTL)); p.forEach((q) => K.R(Math.round(q[0]), Math.round(q[1]), 1, 1, c)); };
  /* a small sheep that looks at you: 22 wide, 21 high */
  const sheepS = (K, x, f, o = {}) => { x = Math.round(x); f = Math.round(f); const { d = 0, chew = 0, hy = 0 } = o; [-6, 3].forEach((a) => K.rbox(x + a, f - 5, 4, 5, "#5B5468")); lump(K, [[x, f - 10, 9, 6], [x - 7, f - 11, 4, 4], [x + 7, f - 11, 4, 4], [x - 3, f - 15, 4, 3], [x + 4, f - 15, 4, 3]], "#FFFFFF"); [[-7, -10], [6, -9], [-2, -7], [4, -14]].forEach(([a, b]) => K.R(x + a, f + b, 2, 1, "#C9CFDC")); const Y = f - 15 + Math.round(hy); [-1, 1].forEach((k) => lump(K, [[x + k * 7, Y - 1, 2, 1]], "#F1DEC4")); lump(K, [[x, Y, 5, 6]], "#F1DEC4"); lump(K, [[x, Y - 6, 4, 2]], "#FFFFFF"); [-3, 2].forEach((a) => K.R(x + a + d, Y - 1, 2, 3, OUTL)); K.R(x - 1 + d, Y + 4 + chew, 3, 1, "#A37853"); };
  const caseB = (K, x, f) => { x = Math.round(x); f = Math.round(f); K.rbox(x - 3, f - 14, 7, 4, "#8FAAF8"); K.R(x - 1, f - 12, 3, 2, "#FFFFFF"); K.rbox(x - 9, f - 11, 19, 11, "#8FAAF8"); K.R(x - 8, f - 10, 17, 1, "#C9D6FF"); [-6, 5].forEach((a) => K.R(x + a, f - 10, 2, 9, "#CDB8FF")); };
  const beam = (K, n, x, y) => { K.R(x + 10, y + 24, 16, 8, tint(n, 8, 10)); K.R(x + 11, y + 25, 14, 1, "#9E5650"); K.R(x + 12, y + 26, 12, 2, "#FFFFFF"); K.R(x + 12, y + 28, 12, 1, "#9E5650"); K.R(x + 14, y + 29, 8, 1, "#9E5650"); K.R(x + 9, y + 24, 2, 1, "#9E5650"); K.R(x + 25, y + 24, 2, 1, "#9E5650"); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1,
    build(svg) {
      return pxHero16(svg, "No code AI agents", (K, t) => {
        const { R, rbox } = K, w = (2 * Math.PI * t) / 4, sw = Math.sin(w), H0 = 74;
        /* sky, lawn and the office behind it */
        K.vgrad(0, 0, 320, H0, "#BFE6FF", "#F6FCFF", 6); sunC(K, 206, 20, 10); cloudS(K, 236 + Math.round(sw * 1.5), 22); cloudS(K, 178, 40); [[210, 78, 40, 13], [300, 78, 40, 17]].forEach((q) => ell(K, ...q, "#D5F2DF")); R(0, H0, 320, 110, "#C6EED2"); R(0, H0, 320, 1, "#A9DDBB"); for (let i = 0; i < 46; i++) { const x = (i * 67 + 13) % 320, y = H0 + 6 + ((i * 37) % 64); R(x, y, 1, 2, "#A3DAB6"); R(x + 2, y - 1, 1, 3, "#A3DAB6"); }
        rbox(-4, 22, 164, 53, "#FFFFFF"); R(-3, 68, 162, 6, "#EAE6F5"); poly(K, [[-6, 23], [4, 11], [154, 11], [166, 23]], "#7FD8AE"); R(5, 13, 148, 1, "#DDF7EA"); [[8, 0], [44, 1], [118, 2]].forEach(([x]) => { rbox(x, 32, 28, 26, "#FFFFFF"); K.vgrad(x + 2, 34, 24, 22, "#BFE3FA", "#F4FBFF", 4); R(x + 13, 33, 2, 24, "#FFFFFF"); R(x + 4, 36, 2, 8, "#FFFFFF"); rbox(x - 2, 57, 32, 4, "#EBCFA3"); }); rbox(82, 34, 26, 41, "#CDB8FF"); rbox(86, 38, 18, 18, "#CFEBFF"); R(94, 38, 1, 18, "#FFFFFF"); R(103, 60, 2, 4, YLW);
        /* the cord with its plug: off duty */
        { const p = spline([[42, 83], [26, 79], [10, 84], [12, 96], [22, 101], [14, 110]]); p.forEach((q) => R(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 3, 3, OUTL)); p.forEach((q) => R(Math.round(q[0]), Math.round(q[1]), 1, 1, "#8FAAF8")); rbox(9, 109, 9, 8, "#8FAAF8"); R(11, 117, 1, 4, OUTL); R(15, 117, 1, 4, OUTL); }
        /* the keyboard, as big as a picnic blanket */
        const y0 = 83, y1 = 134, P = (u, v) => [lerp(lerp(38, 22, v), lerp(202, 220, v), u), lerp(y0, y1, v)], quad4 = (u0, v0, u1, v1, c, l, d = 0) => { const q = [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)].map(([a, b]) => [a, b - d]); poly(K, q, c, l); return q; };
        ell(K, 121, 140, 104, 2, "#A9DDBB"); poly(K, [P(-0.015, 0.96), P(1.015, 0.96), [222, 141], [20, 141]], "#C9D3E4"); poly(K, [P(-0.015, -0.03), P(1.015, -0.03), P(1.015, 1.03), P(-0.015, 1.03)], "#E3E9F4");
        const rows = [[13, 0], [13, 0.02], [12, 0.03], [11, 0.05]], V = [0.02, 0.21, 0.4, 0.59, 0.79, 0.99], CL = { "0,0": "#DDF7EA", "2,11": "#A6E6C8", "0,12": "#E6DEFF", "3,0": "#E6DEFF", "3,10": "#E6DEFF" };
        const key = (u0, u1, r, c = "#FFFFFF") => { const a = V[r] + 0.012, b = V[r + 1] - 0.035; quad4(u0, a, u1, b, c, OUTL); const p = P(u0, b), q = P(u1, b); R(Math.round(p[0]) + 1, Math.round(p[1]) - 1, Math.round(q[0] - p[0]) - 1, 1, "#C3CCDA"); };
        rows.forEach(([n], r) => { for (let i = 0; i < n; i++) { const g = 0.004, a = 0.01 + (0.98 * i) / n + g, b = 0.01 + (0.98 * (i + 1)) / n - g; key(a, b, r, CL[r + "," + i]); } });
        [[0.014, 0.09], [0.1, 0.175], [0.185, 0.255], [0.265, 0.7], [0.71, 0.785], [0.795, 0.875], [0.885, 0.986]].forEach(([a, b], i) => key(a, b, 4, i === 3 ? "#FFFFFF" : "#E6DEFF"));
        /* the cat on the number keys */
        catNap(K, 66, 95, { br: Math.sin(w) > 0 ? 1 : 0 });
        /* the plate of sandwiches */
        { const x = 65, y = 118; ell(K, x, y + 3, 24, 5, OUTL); ell(K, x, y + 2, 23, 4, "#FFFFFF"); ell(K, x, y + 2, 18, 3, "#CDB8FF"); [[-8, 0], [7, 0], [0, 2]].forEach(([a, b]) => { const X = x + a, Y = y + b; poly(K, [[X - 8, Y], [X + 8, Y], [X, Y - 11]], "#FBE3B5"); poly(K, [[X - 5, Y - 1], [X + 5, Y - 1], [X, Y - 8]], "#FFF6E2", null); R(X - 7, Y - 1, 15, 1, "#7FD8AE"); R(X - 7, Y, 15, 1, "#FFE27A"); R(X - 8, Y + 1, 17, 2, "#EBCFA3"); R(X - 8, Y + 3, 17, 1, OUTL); R(X - 9, Y + 1, 1, 2, OUTL); R(X + 9, Y + 1, 1, 2, OUTL); }); }
        /* the teacup on Enter */
        { const x = 203, y = 111; ell(K, x, y + 1, 10, 2, OUTL); ell(K, x, y, 9, 1, "#FFFFFF"); rbox(x + 5, y - 9, 6, 6, "#FFFFFF"); poly(K, [[x - 7, y - 11], [x + 7, y - 11], [x + 4, y - 1], [x - 4, y - 1]], "#CDB8FF"); R(x - 6, y - 10, 13, 2, "#F6DFB8"); [-3, 2].forEach((a, i) => { for (let j = 0; j < 6; j++) R(Math.round(x + a + Math.sin(w * 2 + j * 0.9 + i) * 1.2), y - 14 - j * 1, 1, 1, "#A9B4C8"); }); }
        /* the person on the space bar, talking and pointing */
        { const n = "phyllis", X = 100, Y = 65, s = 121, f = 141; sitP(K, n, X, Y, s, f, { smile: 1 }); if (Math.floor(t * 4) % 3 !== 2) beam(K, n, X, Y);
          const q = [[X + 1, s - 4], [X + 35, s - 4], [X + 38, s + 10], [X - 2, s + 10]]; poly(K, q, "#FFFFFF"); for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) if ((i + j) % 2) R(X + 1 + i * 4 - (j > 1 ? 1 : 0), s - 3 + j * 4, 4, 4, "#8FC3F7"); poly(K, q, "rgba(0,0,0,0)");
          arm2(K, n, [X + 5, Y + 46], [X - 1, Y + 53], [X + 9, Y + 56]); const h = [X + 58, Y + 36 + Math.round(sw * 0.8)]; arm2(K, n, [X + 31, Y + 46], [X + 44, Y + 46], h); rbox(h[0] + 3, h[1] - 3, 8, 4, tint(n, 8, 10)); }
        /* the apple tree */
        { const x = 288; rbox(x - 4, 66, 9, 72, "#C9A777"); R(x - 3, 67, 2, 70, "#E3C79A"); lump(K, [[x - 20, 46, 16, 13], [x + 20, 48, 16, 13], [x - 12, 28, 15, 13], [x + 12, 28, 16, 13], [x, 42, 20, 17], [x, 58, 18, 9]], "#7FD8AE"); [[-18, 28], [6, 20], [-26, 44], [18, 40], [-4, 36], [8, 58]].forEach(([a, b]) => R(x + a, b, 6, 1, "#BFF0D8")); [[-8, 50, 0], [10, 32, 1], [22, 52, 0], [-14, 24, 1], [4, 64, 1], [26, 34, 0]].forEach(([a, b, k]) => { pxDisc(K, x + a, b, 4, OUTL); pxDisc(K, x + a, b, 3, k ? "#FFE27A" : "#DDF7EA"); R(x + a, b - 5, 1, 2, OUTL); R(x + a - 1, b - 1, 1, 1, "#FFFFFF"); }); ell(K, x, 138, 16, 1, "#A3DAB6"); }
        /* the agent on its stepladder with an apple in each hand */
        { const x = 246, f = 98, s = 0.92, b = Math.round(Math.sin(w * 2) * 1.2); seg1(K, [x + 7, f + 2], [x + 15, 137], OUTL, 4); seg1(K, [x + 7, f + 2], [x + 15, 137], "#C9A777", 2); ladder(K, [x - 7, 139], [x - 2, f + 2], 8); rbox(x - 13, f, 27, 5, "#EBCFA3"); R(x - 12, f + 1, 25, 1, "#FBE9C6");
          botS(K, x, f, s, SK, { d: -2, up: 0, happy: 0, na: 1 }); const L = [x - 21, 62 + b], Q = [x + 20, 60 - b]; armB(K, x, f, s, -1, [x - 20, 78], [L[0], L[1] + 7], SK); armB(K, x, f, s, 1, [x + 19, 78], [Q[0], Q[1] + 7], SK); [[L, "#A6E6C8"], [Q, "#FFE27A"]].forEach(([p, c]) => { lump(K, [[p[0] - 2, p[1], 4, 5], [p[0] + 2, p[1], 4, 5]], c); R(p[0], p[1] - 8, 1, 4, OUTL); R(p[0] + 1, p[1] - 8, 3, 2, "#5FC296"); R(p[0] - 4, p[1] - 2, 2, 2, "#FFFFFF"); }); }
      }, () => () => {});
    },
  };
  SC.juice = {
    dur: 24.4, still: 19.4,
    build(svg, api) {
      const N = "stanG", X = 12, SQ = 112, FL = 138, TT = 100, GX = 101, AX = 145, CO = MA;
      const LF = 2.7, LF1 = 3.7, PO = 3.9, FU = 5.5, ED = 6.5, FD = 6.9, NU = 7.2, FE = 8.4, DU = 8.6, CT = 12.4;
      const PEN = 13.4, PEN1 = 14.7, SET = 16.2, SET1 = 17, L2 = 16.1, L21 = 17.2, P2 = 17.3, P21 = 19.2, DN = 19.9, DN1 = 20.7, LID = 20.9, TK = 21.5, TK1 = 22.2, DR = 22.5, DR1 = 23.3;
      const C0 = [177, 80, 0], C1 = [117, 45, -2], CM = [150, 40, -0.7];
      const cPos = (t, a, b, back) => { const u = back ? 1 - mov(t, a, b) : mov(t, a, b), m = (i) => (1 - u) * (1 - u) * C0[i] + 2 * u * (1 - u) * CM[i] + u * u * C1[i]; return [m(0), m(1), m(2)]; };
      const flood = (t) => 150 - 24 * run1(t, FD, 11.4);
      /* the bright kitchen */
      const room = (K) => { const { R, rbox } = K; hall(K, 200, 150, 116, "#FFFFFF", "#FFFBEA", "#EEF4FA", ["#F1E6CD", "#E4D5B4"]); R(0, 111, 200, 5, "#EAE6F5"); winS(K, 54, 12, 50, 50); R(50, 62, 58, 1, OUTL); rbox(51, 62, 56, 4, "#EBCFA3"); poly(K, [[54, 112], [104, 112], [124, 149], [66, 149]], "#FFF6D6", null); rbox(140, 16, 52, 5, "#EBCFA3"); [[148, "#CDB8FF"], [159, "#FFE27A"], [170, "#A6E6C8"], [182, "#8FC3F7"]].forEach(([x, c], i) => { rbox(x - 4, 16 - 9 - (i % 2) * 2, 9, 10 + (i % 2) * 2, c); R(x - 3, 8 - (i % 2) * 2, 7, 1, "#FFFFFF"); }); };
      const table = (K, wet = 0) => { const { R, rbox } = K; [72, 178].forEach((x) => rbox(x, TT + 4, 6, FL - TT - 4, "#C9A777")); rbox(66, TT, 125, 6, "#EBCFA3"); R(67, TT + 1, 123, 1, "#FBE9C6"); void wet; };
      const chair = (K) => { const { rbox } = K; rbox(X - 5, 78, 5, 60, "#8FAAF8"); rbox(X + 36, 78, 5, 60, "#8FAAF8"); rbox(X - 5, 82, 46, 8, "#A9BDFA"); };
      const seat = (K) => { K.rbox(X - 5, SQ + 3, 46, 5, "#8FAAF8"); K.R(X - 4, SQ + 4, 44, 1, "#C9D6FF"); };
      const person = (K, t, o, lift, hands) => { chair(K); seat(K); sitP(K, N, X, SQ - 56, SQ, FL - Math.round(16 * lift), o); hands(K); };
      const agent = (K, t, c, o = {}) => { ell(K, AX, TT, 12, 1, "#D8BC8E"); const q = turn2([c[0], c[1]], c[2]), a = c[2] < -0.02 || o.hold, s = 1; cartJ(K, [c[0], c[1]], c[2], { lid: o.lid || 0 });
        botS(K, AX, TT, s, CO, { na: 1, d: o.d === undefined ? -2 : o.d, dy: o.nod || 0, happy: o.happy, tongue: o.tongue, up: o.up || 0 }); if (o.one) { const y = TT - 34; K.R(AX + 1, y - 1, 6, 6, "#FFFFFF"); K.R(AX + 1, y + 2, 5, 1, OUTL); }
        if (a) { const u = cl(-c[2] / 2), v = cl((u - 0.6) / 0.35), z1 = q(-11, 9), h1 = [lerp(AX - 15, z1[0], v), lerp(TT - 10, z1[1], v)], h2 = q(lerp(-11, -9, u), 19); armB(K, AX, TT, s, -1, [lerp(AX - 13, AX - 21, v), lerp(TT - 13, TT - 29, v)], h1, CO); armB(K, AX, TT, s, 1, [lerp(AX + 18, AX + 20, u), lerp(TT - 14, TT - 32, u)], h2, CO); } else { const e = o.proud ? 1 : 0; armB(K, AX, TT, s, -1, [AX - 13, TT - 13], [AX - 13, TT - 8], CO); armB(K, AX, TT, s, 1, [AX + 13, TT - 13], [AX + 13, TT - 8], CO); void e; } };
      const stream = (K, t, y, w) => { K.R(GX - Math.floor(w / 2), 61, w, y - 61, "#FFE88A"); K.R(GX - Math.floor(w / 2), 61 + (Math.floor(t * 14) % 5), 1, y - 66, "#FFF6BF"); };
      const partA = (K, t) => { const { R } = K, c = t < LF ? C0 : cPos(t, LF, LF1), fu = mov(t, PO + 0.15, FU), up = mov(t, NU, NU + 0.6), fe = mov(t, FE, FE + 0.5), y = flood(t), nod = t > 1.7 && t < 2.6 ? Math.round(Math.abs(Math.sin((t - 1.7) * 7)) * 3) : 0;
        room(K); person(K, t, { d: 1, up: t > PO && t < FD ? 1 : 0, wide: t > NU - 0.4 && t < FE + 1.4 ? 1 : 0, smile: 0 }, fe, () => {}); if (t > 0.6 && t < 1.6 && Math.floor(t * 7) % 2) { K.R(X + 10, SQ - 31, 16, 7, tint(N, 8, 10)); K.rbox(X + 14, SQ - 31, 8, 5, "#9E5650"); }
        { const cy = lerp(107, 40, up), sx = lerp(0, 3, up), L = [X - 3 + sx, cy + lerp(0, 9, up)], Q = [X + 39 - sx, cy + lerp(0, 9, up)]; if (up < 0.5) newsP(K, X + 18, cy); arm2(K, N, [X + 5, 102], [X - lerp(6, 8, up), lerp(110, 78, up)], L); arm2(K, N, [X + 31, 102], [X + lerp(42, 44, up), lerp(110, 78, up)], Q); if (up >= 0.5) newsP(K, X + 18, cy); if (up >= 0.5) [L, Q].forEach((h) => hand(K, N, h)); }
        table(K); if (t > PO) stream(K, t, lerp(TT - 3, TT - 26, fu), 4);
        /* what runs over */
        if (t > FU) { const w = mov(t, FU, ED), a = lerp(GX - 9, 66, w), b = lerp(GX + 9, 191, w); R(Math.round(a), TT - 3, Math.round(b - a), 4, OUTL); R(Math.round(a) + 1, TT - 2, Math.round(b - a) - 2, 3, "#FFE88A"); R(Math.round(a) + 3, TT - 2, Math.round((b - a) * 0.4), 1, "#FFF6BF"); if (t > ED) { const d = lerp(TT + 2, Math.min(y + 2, 148), run1(t, ED, ED + 0.4)); [[62, 1], [191, -1]].forEach(([x]) => { R(x - 1, TT - 2, 7, d - TT + 2, OUTL); R(x, TT - 1, 5, d - TT + 1, "#FFE88A"); R(x + 1, TT + (Math.floor(t * 14) % 6), 1, Math.max(0, d - TT - 8), "#FFF6BF"); }); } }
        if (t > FU) { R(GX - 13, TT - 26, 27, 26, OUTL); R(GX - 12, TT - 27, 25, 27, OUTL); R(GX - 12, TT - 26, 25, 26, "#FFE88A"); [[-11, 0], [11, 7]].forEach(([a, p]) => R(GX + a, TT - 24 + ((Math.floor(t * 12) + p) % 16), 1, 6, "#FFF6BF")); } glasJ(K, GX, TT, fu * 1.05); if (t > FU) { R(GX - 9, TT - 29, 19, 1, OUTL); R(GX - 11, TT - 28, 23, 1, OUTL); R(GX - 9, TT - 28, 19, 1, "#FFF6BF"); R(GX - 11, TT - 27, 23, 3, "#FFE88A"); stream(K, t, TT - 27, 4); }
        agent(K, t, c, { nod, happy: t > PO + 0.4 ? 1 : 0, hold: t > LF - 0.3 });
        /* the floor is full now */
        if (y < 149.5) { const Y = Math.round(y), W = Math.sin(t * 3); R(0, Y, 200, 151 - Y, "rgba(255,230,130,0.82)"); for (let x = 0; x < 200; x++) { const q = Math.round(Math.sin(x * 0.16 + t * 3) * 1.1); R(x, Y + q - 1, 1, 1, OUTL); R(x, Y + q, 1, 2, "#FFF6BF"); } [[20, 9], [88, 13], [140, 7], [176, 15]].forEach(([x, a]) => { if (Y + a < 148) R(Math.round(x + W * 3), Y + a, 12, 1, "#FFF6BF"); }); }
        if (t > DU) { const u = (t - DU) / (12.6 - DU); duckP(K, lerp(-14, 196, u), y + 11 + Math.sin(t * 4) * 1.2, 1); } };
      const gPos = (t) => { const a = [73, 64], b = [GX, TT], c = [45, 98], d = [66, 96]; if (t < SET) return [a[0], a[1] + Math.sin(t * 2) * 0.4]; if (t < TK) { const u = mov(t, SET, SET1); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 4]; } if (t < DR1) { const u = mov(t, TK, TK1); return [lerp(b[0], c[0], u), lerp(b[1], c[1], u) - Math.sin(u * Math.PI) * 6]; } const u = mov(t, DR1, DR1 + 0.4); return [lerp(c[0], d[0], u), lerp(c[1], d[1], u)]; };
      const partB = (K, t) => { const c = t < DN ? cPos(t, L2, L21) : cPos(t, DN, DN1, 1), lv = LNV * mov(t, P2 + 0.1, P21) - (t > DR ? 0.3 * mov(t, DR, DR1) : 0), ln = mov(t, PEN + 0.3, PEN1), g = gPos(t), held = t < SET1 || t > TK - 0.25, drink = t > TK1 - 0.2 && t < DR1 + 0.1;
        room(K); person(K, t, { d: t < SET ? 1 : drink ? 0 : 1, up: t < SET ? 1 : 0, shut: drink ? 1 : 0, smile: t > PEN1 && !drink ? 1 : 0 }, 0, () => {}); table(K); if (t > P2 && t < P21) stream(K, t, TT - 3 - 22 * lv, t > P21 - 0.7 ? 1 : 2);
        const sip = drink ? 1 : 0; const ta = t > TK1 - 0.3 ? Math.min(mov(t, TK1 - 0.3, TK1 + 0.1), 1 - mov(t, DR1, DR1 + 0.3)) : 0; if (ta > 0.05) spinB(K, Math.round(g[0]), Math.round(g[1]) - 13, -0.75 * ta, (Q) => glasJ(Q, g[0], g[1], lv, { ln })); else glasJ(K, g[0], g[1], lv, { ln }); void sip;
        agent(K, t, c, { one: t > L21 - 0.2 && t < P21 + 0.5 ? 1 : 0, tongue: t > L21 - 0.2 && t < P21 + 0.5 ? 1 : 0, hold: t > L2 - 0.3 && t < DN1, lid: t > LID ? cl((t - LID) / 0.35) : 0, d: t > TK - 0.2 ? 0 : -2, happy: t > TK ? 1 : 0 });
        duckP(K, 125, TT - 1, -1, { up: Math.sin(t * 1.3) > 0.7 ? 1 : 0 });
        if (t > LID - 0.5 && t < LID + 0.25) { /* the hand that brings the cap */ }
        if (held) { const u = t < SET1 ? 1 - mov(t, SET1 - 0.05, SET1 + 0.25) : 1; void u; const h = [g[0] - 6, g[1] - 7], e = g[0] > 80 ? [X + 48, 104] : [X + 42, 108]; arm2(K, N, [X + 31, 102], e, h); } else { const u = t < SET1 + 0.5 ? mov(t, SET1, SET1 + 0.5) : 1 - mov(t, TK - 0.6, TK - 0.25), h = [lerp(GX - 6, X + 36, u), lerp(TT - 7, 112, u)]; arm2(K, N, [X + 31, 102], [lerp(X + 48, X + 40, u), 106], h); }
        if (t > PEN - 0.6 && t < PEN1 + 0.7) { const u = Math.min(mov(t, PEN - 0.6, PEN), 1 - mov(t, PEN1 + 0.1, PEN1 + 0.7)), tip = [g[0] - 8 + 17 * ln, g[1] - 16], h = [lerp(X, tip[0] - 8, u), lerp(112, tip[1] + 10, u)]; arm2(K, N, [X + 5, 102], [lerp(X - 5, X + 22, u), lerp(108, 112, u)], h); seg1(K, [h[0] - 2, h[1] + 1], [h[0] + 7, h[1] - 9], OUTL, 4); seg1(K, [h[0] - 2, h[1] + 1], [h[0] + 6, h[1] - 8], "#6C8EF5", 2); hand(K, N, h); } else arm2(K, N, [X + 5, 102], [X - 5, 108], [X + 3, 114]); };
      return pxStage(svg, api, (K, t) => { if (t < CT + 0.35) partA(K, t); if (t > CT) { const x = Math.round(lerp(0, 200, mov(t, CT, CT + 0.35))); if (x < 200) { partB(clip(K, 0, 0, x, 150), t); K.R(x - 1, 0, 3, 150, "#FFFFFF"); } else partB(K, t); }
        if (t > 0.8 && t < 6.2) poly(K, [[26, 44], [33, 44], [30, 52]], "#FFFFFF");
      }, (g) => { const Q = (s, z = 18) => mpl(g, s, { size: z, fill: "#FFFFFF" }).g, A = Q("some juice", 19), B = Q("up to here", 19); return (t) => { popQ(A, t, 0.7, 30, 41, 6.2); const p = gPos(t); if (t < 16.6) popQ(B, t, PEN1, 104, 48, SET - 0.3); else if (t < TK1) popQ(B, t, SET1 + 0.3, 72, 84, TK - 0.4); else popQ(B, t, DR1 + 0.4, 95, p[1] - 16); }; });
    },
  };
  SC.facade = {
    dur: 24.6, still: 21.4,
    build(svg, api) {
      const N = "pamB", CX = 92, GY = 122, CO = LI, HW = 45, WH = 58;
      const UN = 1.2, UN1 = 2.5, CL = 3.6, CL1 = 5, KY = 5.1, WK = 6, WK1 = 7.2, OP = 7.7, OP1 = 8.3, CAM = 10.2, CAM1 = 13.6, PUT = 14.1, GO = 14.9, GO1 = 20.6, RN = 19, RN1 = 21;
      const ang = (t) => mov(t, CAM, CAM1) * 1.06;
      /* the way round the wall, seen from above: x along the wall, z behind it */
      const way = [[-20, -14], [10, -19], [44, -20], [62, -6], [62, 14], [40, 25], [6, 27], [-30, 26], [-60, 18], [-64, -4], [-50, -20], [-34, -26]], loop = spline(way);
      const pers = (t) => { if (t < WK) return [lerp(-108, -62, mov(t, 2.2, 3.4)), -12]; if (t < GO) return [lerp(-62, -20, mov(t, WK, WK1)), lerp(-12, -14, mov(t, WK, WK1))]; const u = mov(t, GO, GO1), i = u * (loop.length - 1), a = loop[Math.floor(i)], b = loop[Math.min(loop.length - 1, Math.floor(i) + 1)], f = i % 1; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]; };
      const proj = (t) => { const a = ang(t), C = Math.cos(a), Z = Math.sin(a); return (x, z, h = 0) => [CX + x * C + z * Z, GY + (x * Z - z * C) * 0.2 - h]; };
      const pScr = (t) => { const p = pers(t); return proj(t)(p[0], p[1]); };
      const meadow = (K, t) => { const { R } = K, m = mov(t, CAM, CAM1) * 46; K.vgrad(0, 0, 200, 92, "#BFE6FF", "#F6FCFF", 7); sunC(K, 24 + Math.round(m * 0.3), 20, 10); cloudS(K, 60 + Math.round(m * 0.5), 26); cloudS(K, 168 + Math.round(m * 0.5), 34); [[-30, 60, 16], [46, 40, 12], [120, 52, 18], [196, 44, 12]].forEach(([x, a, b]) => ell(K, Math.round(x + m), 94, a, b, "#D5F2DF")); R(0, 92, 200, 58, "#C6EED2"); R(0, 92, 200, 1, "#A9DDBB"); [[-26, 100], [26, 98], [176, 99]].forEach(([x, f], i) => treeV(K, Math.round(x + m * 1.1), f, 26 + i * 3, 0.8)); for (let i = 0; i < 40; i++) { const x = (((i * 67 + 13 + m * (1 + (i % 3) * 0.3)) % 210) + 210) % 210 - 4, y = 98 + ((i * 37) % 50); R(Math.round(x), y, 1, 2, "#A3DAB6"); R(Math.round(x) + 2, y - 1, 1, 3, "#A3DAB6"); } [[14, 142, "#FFE27A"], [70, 145, "#CDB8FF"], [132, 141, "#FFFFFF"], [188, 146, "#FFE27A"], [160, 112, "#CDB8FF"], [28, 112, "#FFFFFF"]].forEach(([x, y, c]) => { const X = Math.round(x + m * 0.4) % 200; R(X, y, 1, 4, "#5FC296"); [[-1, -1], [1, -1], [0, -2], [0, 0]].forEach(([a, b]) => R(X + a, y + b, 1, 1, c)); K.P(X, y - 1, YLD); }); };
      /* the painted wall. Every piece is a flat shape on the wall, so it turns with it */
      const wall = (K, t, op) => { const P = proj(t), q = (u0, v0, u1, v1, c, l = OUTL, z = 0) => poly(K, [P(u0, z, v0), P(u1, z, v0), P(u1, z, v1), P(u0, z, v1)], c, l), a = ang(t);
        /* the door, open to the back */
        if (op > 0.02) { const w = 18 * Math.cos(op * 2.75), d = 18 * Math.sin(op * 2.75); poly(K, [P(-9, 0, 0), P(-9 + w, d, 0), P(-9 + w, d, 41), P(-9, 0, 41)], "#FFE27A"); }
        /* the thin edge of the wall */
        if (a > 0.05) { poly(K, [P(HW, 0, 0), P(HW, 5, 0), P(HW, 5, WH), P(HW, 0, WH)], "#EBCFA3"); poly(K, [P(HW + 6, 0, WH - 3), P(HW + 6, 5, WH - 3), P(0, 5, WH + 30), P(0, 0, WH + 30)], "#EBCFA3"); }
        q(-HW, 0, -9, WH, "#A6E6C8", null); q(9, 0, HW, WH, "#A6E6C8", null); q(-9, 41, 9, WH, "#A6E6C8", null); for (let v = 8; v < WH; v += 8) { q(-HW, v, -10, v + 0.5, "#8FDBB8", null); q(10, v, HW, v + 0.5, "#8FDBB8", null); } q(-HW, 0, -9, 5, "#EAE6F5", null); q(9, 0, HW, 5, "#EAE6F5", null);
        { const L = (u0, v0, u1, v1) => seg1(K, P(u0, 0, v0), P(u1, 0, v1), OUTL); L(-HW, 0, -HW, WH); L(HW, 0, HW, WH); L(-HW, 0, -9, 0); L(9, 0, HW, 0); }
        poly(K, [P(-HW - 6, 0, WH - 3), P(HW + 6, 0, WH - 3), P(0, 0, WH + 30)], "#CDB8FF"); poly(K, [P(-HW + 6, 0, WH), P(HW - 6, 0, WH), P(0, 0, WH + 23)], "#DDF7EA");
        /* door frame, door, bell */
        [[-11, -9], [9, 11]].forEach(([u0, u1]) => q(u0, 0, u1, 43, "#FFFFFF")); q(-11, 41, 11, 44, "#FFFFFF"); if (op <= 0.02) { q(-9, 0, 9, 41, "#FFE27A"); q(-6, 22, 6, 37, "#FFF6DC"); q(-6, 5, 6, 18, "#FFEFA8"); const k = P(6, 0, 20); K.R(Math.round(k[0]), Math.round(k[1]) - 1, 2, 2, OUTL); }
        { const b = P(15, 0, 34), w = Math.max(1, Math.round(3 * Math.cos(a))); poly(K, [[b[0] - w, b[1] + 4], [b[0] + w, b[1] + 4], [b[0] + w * 0.6, b[1] - 2], [b[0] - w * 0.6, b[1] - 2]], YLW); K.R(Math.round(b[0]), Math.round(b[1]) + 5, 1, 2, OUTL); }
        /* two windows with shutters and flowers */
        [-28, 28].forEach((u) => { q(u - 8, 20, u + 8, 42, "#FFFFFF"); q(u - 6, 22, u + 6, 40, "#CFEBFF", null); q(u - 0.7, 21, u + 0.7, 41, "#FFFFFF", null); q(u - 6, 30.4, u + 6, 31.6, "#FFFFFF", null); [-1, 1].forEach((k) => { q(u + k * 8, 20, u + k * 13, 42, "#8FAAF8"); [26, 31, 36].forEach((v) => q(u + k * 9.4, v, u + k * 11.6, v + 0.6, "#C9D6FF", null)); }); q(u - 10, 14, u + 10, 19, "#EBCFA3"); [-7, -2.5, 2.5, 7].forEach((o, i) => { const p = P(u + o, 0, 20); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 2, "#5FC296"); K.R(Math.round(p[0]) - 1, Math.round(p[1]) - 2, 2, 2, ["#FFE27A", "#F7C6DD", "#FFFFFF", "#CDB8FF"][(i + (u > 0 ? 1 : 0)) % 4]); }); });
        /* the round window with its curtain */
        { const C = (r, c, l) => { const p = []; for (let i = 0; i < 18; i++) { const w = (i / 18) * Math.PI * 2; p.push(P(Math.cos(w) * r, 0, WH + 9 + Math.sin(w) * r)); } poly(K, p, c, l); }; C(7, "#FFFFFF", OUTL); C(5, "#CFEBFF", null); poly(K, [P(-5, 0, WH + 11), P(0, 0, WH + 14), P(5, 0, WH + 11), P(2, 0, WH + 7), P(0, 0, WH + 12), P(-2, 0, WH + 7)], "#F7C6DD", null); } };
      const stick = (K, t) => { if (ang(t) < 0.03) return; const P = proj(t), a = P(30, 5, 54), b = P(30, 58, 0); seg1(K, a, b, OUTL, 6); seg1(K, a, b, "#EBCFA3", 4); seg1(K, [a[0] - 1, a[1]], [b[0] - 1, b[1]], "#FBE9C6", 1); ell(K, Math.round(b[0]), Math.round(b[1]) + 2, 6, 1, "#A3DAB6"); };
      const cover = [[-52, 0], [-53, -30], [-52, -58], [-28, -76], [0, -90], [28, -76], [52, -58], [53, -30], [52, 0], [34, -3], [16, 1], [-4, -2], [-22, 1], [-38, -3]], heap = [[50, 6], [48, 1], [52, -4], [58, -7], [64, -9], [69, -8], [74, -7], [79, -4], [80, 5], [76, 7], [70, 6], [64, 8], [58, 6], [54, 8]];
      const agX = (t) => (t < UN ? 58 : t < 6.6 ? lerp(58, 78, mov(t, UN, UN1)) : lerp(78, 132, mov(t, 6.6, 8.4)));
      return pxStage(svg, api, (K, t) => { const { R } = K, P = proj(t), p = pers(t), s = P(p[0], p[1]), op = mov(t, OP, OP1), a = ang(t);
        meadow(K, t);
        /* the shade of the wall */
        poly(K, [P(-HW, 0, 0), P(HW, 0, 0), P(HW + 4, 12, 0), P(-HW + 4, 12, 0)], "#A3DAB6", null);
        const shp = () => { const z = lerp(30, 46, mov(t, CAM, CAM1)), q = P(lerp(0, -4, mov(t, CAM, CAM1)), z); if (t < OP - 0.1) return; ell(K, Math.round(q[0]), Math.round(q[1]), 11, 1, "#A3DAB6"); sheepS(K, q[0], q[1], { d: t > GO ? (s[0] > q[0] ? 1 : -1) : 0, chew: Math.floor(t * 3) % 2, hy: t > GO + 3.4 && Math.floor(t) % 2 ? 1 : 0 }); };
        const man = () => { const mv = goesK(t, [[2.2, 0, 0], [3.4, 60, 0], [WK, 60, 0], [WK1, 110, 0], [GO, 110, 0], [GO1, 210, 0], [99, 210, 0]]), X = s[0], F = s[1] - (mv && Math.floor(t * 7) % 2 ? 1 : 0), y = F - 36, clap = t > CL && t < CL1, cq = clap ? Math.abs(Math.sin((t - CL) * 9)) * 4 : 0, key = t > KY && t < OP + 0.2, o = { step: ft(t, mv), d: t < CAM ? 1 : t < GO ? 1 : t < GO1 ? (t < GO + 1.9 ? 1 : t < GO + 4.5 ? -1 : 1) : 1, up: clap ? 1 : 0 };
          ell(K, Math.round(X), Math.round(s[1]), 9, 1, "#A3DAB6"); const has = t < CL - 0.2 || (t > WK - 0.2 && t < PUT); if (clap) { o.aL = [X - 1 - cq, y + 22]; o.aR = [X + 2 + cq, y + 22]; } else { if (has) o.aL = [X - 10, y + 27]; if (key) o.aR = [X + 12, y + 19]; if (t > OP + 0.3 && t < CAM) { o.aR = [X + 8, y + 26]; } if (t > GO1 + 0.2) o.aR = [X + 5, y + 20]; }
          if (has) caseB(K, X - 12, s[1] - (mv ? 2 : 0)); smP(K, N, X, F, o); if (key) { const j = Math.round(Math.sin(t * 16)); ring(K, Math.round(X + 14), Math.round(y + 22), 3, 1, OUTL); K.R(Math.round(X + 13 + j), Math.round(y + 25), 2, 5, YLD); K.R(Math.round(X + 16), Math.round(y + 25), 2, 4, "#8E9BB3"); }
          if (t > PUT + 0.3) { const e = [X + 9, y + 8]; seg1(K, e, [e[0] + 4, e[1] - 7], OUTL, 3); seg1(K, e, [e[0] + 4, e[1] - 7], YLW, 1); } };
        const bag = () => { if (t >= CL - 0.2 && t <= WK - 0.2) { const q = P(-72, -12); caseB(K, q[0] - 2, q[1]); } if (t >= PUT) { const q = P(-33, -15); caseB(K, q[0], q[1]); } };
        const hid = p[1] > 0;
        shp(); stick(K, t); if (hid) man(); if (t > UN - 0.01 || t < 0) wall(K, t, op); else wall(K, t, op); bag(); if (!hid) man();
        /* the white sheet */
        { const u = mov(t, UN, UN1), g = (i, v) => [CX + lerp(cover[i][0], heap[i][0], v) + (agX(t) - 78) * (u >= 1 ? 1 : 0), GY + 3 + lerp(cover[i][1], heap[i][1], v)]; if (t < 8.5) { const pts = cover.map((_, i) => g(i, cl(u * 1.5 - (1 - (cover[i][0] + 53) / 106) * 0.5))); poly(K, pts, "#FFFFFF"); if (u < 0.6) [[3, 12], [4, 11], [5, 10], [6, 9]].forEach(([i, j]) => { const A = pts[i], B = pts[j]; seg1(K, [lerp(A[0], B[0], 0.25), lerp(A[1], B[1], 0.25)], [lerp(A[0], B[0], 0.85), lerp(A[1], B[1], 0.85)], "#D3DCEA", 2); }); else [[2, 12], [5, 10]].forEach(([i, j]) => seg1(K, [lerp(pts[i][0], pts[j][0], 0.3), lerp(pts[i][1], pts[j][1], 0.3)], [lerp(pts[i][0], pts[j][0], 0.8), lerp(pts[i][1], pts[j][1], 0.8)], "#D3DCEA")); } }
        /* the agent that unveils it */
        if (t < 8.5) { const mv = (t > UN && t < UN1) || t > 6.6, x = CX + agX(t), f = GY + 6 - (mv && Math.floor(t * 8) % 2 ? 1 : 0), z = 0.72; ell(K, Math.round(x), GY + 6, 10, 1, "#A3DAB6"); botS(K, x, f, z, CO, { na: 1, step: ft(t, mv, 8), d: t > 6.6 ? 2 : -2, happy: t > UN1 && t < 6.6 ? 1 : 0 }); const h = [x - 13, f - (t < UN ? 16 : 12)]; armB(K, x, f, z, -1, [x - 10, f - 9], h, CO); if (t > UN1 + 0.1 && t < 6.6) armB(K, x, f, z, 1, [x + 14, f - 14], [x + 13, f - 24 + Math.round(Math.sin(t * 8) * 1.5)], CO); else armB(K, x, f, z, 1, t < UN1 ? [x + 2, f - 7] : [x + 11, f - 9], t < UN1 ? [x - 8, f - 9] : [x + 11, f - 6], CO); }
        if (t > UN1 && t < UN1 + 1.2) [[-50, -70], [-30, -88], [32, -86], [54, -66]].forEach(([x, y], i) => { if (Math.floor(t * 6 + i) % 2) plus(K, CX + x, GY + y, i % 2 ? "#FFFFFF" : "#6C8EF5"); });
        /* and here it comes again, with three more walls */
        if (t > RN) { const u = mov(t, RN, RN1), x = lerp(228, 172, u), mv = t < RN1, f = 143 - (mv && Math.floor(t * 8) % 2 ? 1 : 0), z = 0.78, card = (cx, cy, c, r) => { K.rbox(cx - 10, cy - 12, 21, 24, c); poly(K, [[cx - 13, cy - 11], [cx + 13, cy - 11], [cx, cy - 23]], r); K.rbox(cx - 3, cy, 7, 12, "#FFFFFF"); [-7, 5].forEach((q) => K.R(cx + q, cy - 6, 3, 4, "#CFEBFF")); K.R(cx - 9, cy - 11, 19, 1, "#FFFFFF"); }; const X = Math.round(x); ell(K, X, 143, 26, 1, "#A3DAB6"); card(X - 24, f - 17, "#FFE9A8", "#8FAAF8"); card(X - 14, f - 11, "#CDB8FF", "#7FD8AE"); card(X + 16, f - 12, "#BFE3FA", "#FFE27A"); botS(K, x, f, z, CO, { na: 1, step: ft(t, mv, 8), d: -2, happy: mv ? 0 : 1 }); armB(K, x, f, z, -1, [x - 13, f - 15], [x - 13, f - 4], CO); armB(K, x, f, z, 1, [x + 14, f - 15], [x + 14, f - 4], CO); }
        void R; void a;
      }, (g) => { const Q = (s, z = 19) => mpl(g, s, { size: z, fill: "#FFFFFF" }).g, A = Q("looks finished"), B = Q("check the facts"); return (t) => { popQ(A, t, UN1 + 0.3, CX, 17); const s = pScr(t), y = s[1] - 46; if (t < GO + 3.4) popQ(B, t, GO + 0.5, cl((s[0] - 26) / 148) * 148 + 26, y, GO + 2.9); else popQ(B, t, GO + 4.6, cl((s[0] - 27) / 148) * 148 + 27, y); }; });
    },
  };
  SC.terrier = {
    dur: 24.6, still: 22.6,
    build(svg, api) {
      const N = "jimL", X = 0, SQ = 114, F = 132, FA = 147, CO = SK, AZ = 0.8;
      const AI = 1.5, AI1 = 3.1, GR = 3.3, GR1 = 3.5, UPD = 5.1, TR = 5.4, TR1 = 7.5, FR = 7.7, FR1 = 10, BK1 = 12.2, LD = 12.7, WL = 12.9, WL1 = 13.9, GV = 14.1, GV1 = 14.35, TT0 = 14.8, TT1 = 15.3, EZ = 15.5, WK = 16.3, WK1 = 20.7;
      const DG5 = [
        null,
        { bw: 6, bh: 10, hw: 6, hh: 11, c: "#FFF6E2", l: "#FFFFFF", e: "#C99B66", ear: 0, sp: "#E9C99B", col: YLD },
        { bw: 8, bh: 14, hw: 8, hh: 13, c: "#CBC6D8", l: "#EEEAF6", e: "#B5AEC8", ear: 2, col: "#6C8EF5" },
        { bw: 11, bh: 20, hw: 10, hh: 17, c: "#F0CF94", l: "#FBE9C6", e: "#A37853", ear: 0, col: "#5FC296" },
        { bw: 27, bh: 44, hw: 19, hh: 29, c: "#B8C6DE", l: "#FFFFFF", hc: "#FFFFFF", e: "#B8C6DE", ear: 3, fl: 1, mz: "#F3F6FB", col: "#CDB8FF" },
      ], DX = [58, 80, 99, 121, 163], LC = ["#A6E6C8", "#FFE27A", "#A9BDFA", "#7FD8AE", "#CDB8FF"];
      const HP = [49, 99], HO = [50, 95], LAP = [18, 113];
      /* the big dog on its way round the pond: x, ground, size, side */
      const bigP = (t) => { if (t < TR1) { const u = cl((t - TR) / (TR1 - TR)); return [146 + 170 * u * u * (1.6 - 0.6 * u), F, 1, 1]; } if (t < FR1) { return [lerp(222, 72, run1(t, FR, FR1)), 91, 0.42, -1]; } const u = mov(t, FR1, BK1), p = [(1 - u) * (1 - u) * 72 + 2 * u * (1 - u) * 70 + u * u * DX[4], lerp(91, F, u), lerp(0.42, 1, u)]; return [p[0], p[1], p[2], 1]; };
      const loop = spline([[90, FA], [50, 148], [8, 148], [-22, 143], [-30, 130], [-14, 122], [16, 121], [40, 122], [50, 128], [47, 139], [58, FA], [82, FA]]), at = (i) => { i = Math.max(0, Math.min(loop.length - 1.001, i)); const a = loop[Math.floor(i)], b = loop[Math.floor(i) + 1], f = i % 1; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]; };
      const pair = (t) => { const LD0 = 30, u = run1(t, WK, WK1), n = loop.length - 1, i = u * (n - LD0); const g = at(i), d = at(i + LD0), g2 = at(i + 1), d2 = at(i + LD0 + 1); return { g, d, kd: d2[0] >= d[0] - 0.01 ? 1 : -1, k: g2[0] >= g[0] ? 1 : -1, back: g[1] < 131 && g[0] < 54, dback: d[1] < 131 && d[0] < 54 }; };
      const agent = (t) => (t < AI1 ? [lerp(-22, 138, mov(t, AI, AI1)), FA] : t < TR ? [138, FA] : t < WL ? [130, FA] : t < WK ? [lerp(130, 91, mov(t, WL, WL1)), FA] : null);
      const park = (K, t) => { const { R, rbox } = K; K.vgrad(0, 0, 200, 82, "#BFE6FF", "#F6FCFF", 7); sunC(K, 24, 18, 10); cloudS(K, 60 + Math.round(t * 0.4), 24); cloudS(K, 150 + Math.round(t * 0.4), 18); [[20, 60, 12], [120, 70, 9], [190, 50, 14]].forEach(([x, a, b]) => ell(K, x, 84, a, b, "#D5F2DF")); R(0, 82, 200, 70, "#C6EED2"); R(0, 82, 200, 1, "#A9DDBB"); [[126, 86, 30], [190, 87, 34]].forEach(([x, f, h]) => treeV(K, x, f, h, 0.8));
        [6, 18, 30, 42, 54, 112, 124, 136, 148].forEach((x) => ell(K, x, 80, 8, 6, OUTL)); [6, 18, 30, 42, 54, 112, 124, 136, 148].forEach((x) => { ell(K, x, 80, 7, 5, "#7FD8AE"); R(x - 3, 77, 4, 1, "#BFF0D8"); }); R(0, 83, 62, 4, "#C6EED2"); R(104, 83, 96, 6, "#C6EED2");
        poly(K, [[70, 84], [97, 84], [120, 120], [200, 128], [200, 150], [0, 150], [0, 128], [60, 122]], "#F6EBD3", null); { const p = spline([[66, 54], [74, 45], [83, 42], [92, 45], [100, 54]]); p.forEach((q) => R(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 4, 4, OUTL)); p.forEach((q) => R(Math.round(q[0]), Math.round(q[1]), 2, 2, "#8FDBB8")); } [62, 98].forEach((x) => { rbox(x, 52, 7, 34, "#FFFFFF"); R(x + 1, 53, 1, 32, "#E3E9F4"); rbox(x - 1, 50, 9, 4, "#FFFFFF"); pxDisc(K, x + 3, 47, 3, OUTL); pxDisc(K, x + 3, 47, 2, YLW); });
        ell(K, 146, 100, 47, 8, OUTL); ell(K, 146, 100, 46, 7, "#A9D8F7"); [[122, 98, 12], [150, 103, 16], [168, 97, 9]].forEach(([x, y, w]) => R(Math.round(x + Math.sin(t * 1.4 + x) * 2), y, w, 1, "#FFFFFF")); [[108, 106], [187, 105]].forEach(([x, y]) => [[0, 7], [3, 9], [6, 6]].forEach(([a, h]) => R(x + a, y - h, 1, h, "#5FC296"))); };
      const bench = (K, front) => { const { R, rbox } = K; if (!front) { [94, 102].forEach((y) => { rbox(-6, y, 52, 6, "#EBCFA3"); R(-5, y + 1, 50, 1, "#FBE9C6"); }); [-3, 37].forEach((x) => rbox(x, 90, 4, 28, "#C9A777")); return; } rbox(-6, SQ + 3, 54, 6, "#EBCFA3"); R(-5, SQ + 4, 52, 1, "#FBE9C6"); [-4, 39].forEach((x) => rbox(x, SQ + 8, 5, F - SQ - 6, "#C9A777")); };
      /* an agent that flies behind the leash like a flag; (hx, hy) its hands */
      const flagA = (K, hx, hy, z, k, t) => { const wv = Math.sin(t * 10), cx = hx - k * 31 * z, cy = hy + 2 * z + wv * 2 * z, a = k * (Math.PI / 2 + wv * 0.07), w1 = Math.max(1, Math.round(3 * z)); spinB(K, cx, cy, a, (Q) => botS(Q, Math.round(cx), Math.round(cy + 20 * z), z, CO, { na: 1, happy: 1, step: Math.floor(t * 8) % 2 ? 1 : 2 })); [-1, 1].forEach((s) => { const q = [cx - k * 5 * z, cy + s * 8 * z], e = [cx + k * 14 * z, cy + s * 16 * z], h = [hx, hy + s]; [[OUTL, w1 + 2], [CO.c, w1]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); }); paw1(K, [hx, hy], z, CO); if (z > 0.7) [[-34, -8], [-38, 2], [-34, 11]].forEach(([p, q], i) => K.R(Math.round(cx + k * p - (Math.floor(t * 9 + i) % 3) * 2 * k), Math.round(cy + q), 7, 1, "#FFFFFF")); };
      const HEADT = (P, f) => f - P.bh - P.hh + 2;
      return pxStage(svg, api, (K, t) => { const { R } = K; park(K, t);
        const run = t > UPD && t < BK1 + 0.1, g = t > WK ? pair(t) : null, end = mov(t, WK1 + 0.2, WK1 + 0.9), nod = t > WK1 + 0.6 && t < WK1 + 2 ? Math.round(Math.abs(Math.sin((t - WK1 - 0.6) * 5)) * 2) : t > GV - 0.3 && t < GV + 0.5 ? 1 : 0, hand0 = [lerp(HP[0], HO[0], end) + (t > GV - 0.4 && t < TT1 + 0.2 ? Math.min(mov(t, GV - 0.4, GV), 1 - mov(t, TT1, TT1 + 0.3)) * 9 : 0), lerp(HP[1], HO[1], end)], oth = [lerp(HP[0], LAP[0], end), lerp(HP[1], LAP[1], end)], hd = t > WK1 + 0.2 ? oth : hand0;
        /* behind the bench */
        let WH = null, WC = null;
        const walkers = (bk) => { if (!g) return; const u = Math.floor(t * 7) % 2, mv = t < WK1, drawA = () => { ell(K, Math.round(g.g[0]), Math.round(g.g[1]), 11, 1, "#DDCBA2"); const x = g.g[0], f = g.g[1] - (mv && u ? 1 : 0), k = mv ? g.k : 1, z = AZ, h = [x + k * 15, f - 17]; botS(K, x, f, z, CO, { na: 1, step: mv ? 1 + u : 0, d: k * 2, happy: 1 }); armB(K, x, f, z, -k, [x - k * 13, f - 12], [x - k * (mv && u ? 14 : 11), f - 8], CO); armB(K, x, f, z, k, [x + k * 13, f - 10], h, CO); return h; }, drawD = () => { ell(K, Math.round(g.d[0]), Math.round(g.d[1]), 9, 1, "#DDCBA2"); return terrT(K, g.d[0], g.d[1] - (mv && u ? 1 : 0), mv ? g.kd : 1, { u: mv ? t * 7 : -1, tl: t * 14, up: 1, happy: 1 }); }; if (g.back === bk) WH = drawA(); if (g.dback === bk) WC = drawD(); if (WH && WC && (bk ? g.back && g.dback : !(g.back && g.dback))) leash(K, WH, WC, 3, LC[0]); };
        walkers(true);
        /* the big dog on its round, behind the row */
        const drawRun = () => { const [x, f, z, k] = bigP(t), u = t < TR ? 0 : t * 10, c = bigS(clip(K, -20, 0, 220, 150), x, f, z, k, { u, hat: t > TR1 ? 1 : 0, happy: t > UPD && t < TR ? 0 : 0 }), fl = mov(t, TR - 0.05, TR + 0.45), hx = x - k * 34 * z, hy = f - 40 * z; return { c, x, f, z, k, fl, hx, hy }; };
        let r = null; const early = t < TR1; if (run && !early) { r = drawRun(); if (t < BK1) { leash(K, [r.hx, r.hy], r.c, 0, LC[4]); flagA(K, r.hx, r.hy, r.z * AZ, r.k, t); } }
        /* the bench with the person */
        bench(K, 0); bench(K, 1); { const fly = t > TR && t < TR1, away = t > TR1 && t < BK1; sitP(K, N, X, SQ - 56, SQ, F, { d: t < AI + 0.4 ? 1 : t > 17.3 && t < 18.6 ? -1 : 1, up: away ? 1 : 0, wide: fly ? 1 : 0, smile: t > TT1 || t < AI ? 1 : 0, dy: nod }); void fly; }
        /* the leashes */
        const A = agent(t), aH = A ? [A[0] + (t < WL ? 14 : -14), FA - 19] : null, cl0 = [[lerp(DX[0], 63, mov(t, EZ, WK - 0.1)) + 8, lerp(F, FA, mov(t, EZ, WK - 0.1)) - 8]].concat([1, 2, 3, 4].map((i) => [DX[i] - DG5[i].bw * 0.3, F - DG5[i].bh + 2]));
        [3, 2].forEach((i) => leash(K, hd, cl0[i], 6 + i, LC[i])); leash(K, hand0, cl0[1], lerp(5, -5, end), LC[1]);
        if (!g) { const u = mov(t, TT0, TT1); leash(K, u > 0 && aH ? [lerp(hand0[0], aH[0], u), lerp(hand0[1], aH[1], u)] : hand0, cl0[0], 4, LC[0]); }
        const big5 = (fr) => { const u = t < UPD ? mov(t, GR, GR1) : 1 - mov(t, GV, GV1), e = A && t < WK ? [A[0] + 14, FA - 19] : hd; if (!run && fr === (u > 0.5)) leash(K, [lerp(hd[0], e[0], u), lerp(hd[1], e[1], u)], cl0[4], lerp(10, 4, u), LC[4]); }; big5(false);
        let re = null; if (run && early) re = drawRun();
        /* the row */
        for (let i = 3; i > 0; i--) { ell(K, DX[i], F, DG5[i].bw + 3, 1, "#DDCBA2"); pup(K, DX[i], F, DG5[i], { tl: t * (6 + i), d: t < 5 ? (t > AI && t < AI1 ? 1 : 0) : t < TR1 ? 1 : 0, up: t > FR && t < BK1 ? 1 : 0, happy: i === 1 && t > WK1 + 0.4 ? 1 : 0 }); }
        if (!run) { ell(K, DX[4], F, 32, 2, "#DDCBA2"); pup(K, DX[4], F, DG5[4], { tl: t * 5, d: t > 4.2 && t < UPD ? 1 : t > BK1 ? -1 : 0, up: t > 4.2 && t < UPD ? 1 : 0, happy: t > EZ ? 1 : 0 }); if (t > BK1) hatA(K, DX[4], HEADT(DG5[4], F) - 2, 1.15, 0.1); }
        if (!g) { ell(K, DX[0], F, 9, 1, "#DDCBA2"); const u = mov(t, EZ, WK - 0.1); terrT(K, lerp(DX[0], 63, u), lerp(F, FA, u), 1, { tl: t * 12, u: u > 0 && u < 1 ? t * 7 : -1, happy: t > TT1 ? 1 : 0 }); }
        big5(true);
        if (run && early) { r = re; const S0 = [138 + 14, FA - 19], hx = lerp(S0[0], r.hx, r.fl), hy = lerp(S0[1], r.hy, r.fl); leash(K, [hx, hy], r.c, 0, LC[4]); if (r.fl > 0.35) flagA(K, hx, hy, AZ, 1, t); else { botS(K, 138, FA, AZ, CO, { na: 1, d: 2, wide: 1 }); hatA(K, 138, FA - 33, 0.95); armB(K, 138, FA, AZ, 1, [150, FA - 10], [hx, hy], CO); armB(K, 138, FA, AZ, -1, [128, FA - 12], [127, FA - 6], CO); } if (r.fl > 0.35) { const u = r.fl; hatA(K, lerp(138, r.x - 26, u), lerp(FA - 33, r.f - 86, u), 0.95, u * 0.6); } }
        /* the arm that holds them all */
        arm2(K, N, [X + 31, SQ - 10], [lerp(X + 42, X + 44, end), lerp(SQ - 4, SQ + 1, end)], hand0); if (end > 0.02) arm2(K, N, [X + 5, SQ - 10], [X - 3, SQ - 3], [lerp(X + 1, LAP[0], end), lerp(SQ, LAP[1], end)]); else rest(K, N, X, SQ - 56, -1); if (end > 0.5) { ring(K, Math.round(hand0[0] + 5), Math.round(hand0[1] + 2), 4, 1, OUTL); ring(K, Math.round(hand0[0] + 5), Math.round(hand0[1] + 2), 3, 1, LC[1]); }
        /* the agent on its feet */
        if (A && t > AI && (t < UPD || t > BK1)) { const mv = (t < AI1) || (t > WL && t < WL1), x = A[0], land = t > BK1 && t < LD ? (1 - mov(t, BK1, LD)) * 14 : 0, f = FA - land - (mv && Math.floor(t * 8) % 2 ? 1 : 0), k = t < WL ? 1 : -1, z = AZ; ell(K, Math.round(x), FA, 11, 1, "#DDCBA2"); botS(K, x, f, z, CO, { na: 1, step: ft(t, mv, 8), d: k * 2, happy: t > GR1 && t < UPD ? 1 : t > TT1 ? 1 : 0 }); if (t < UPD) hatA(K, x, f - 33, 0.95); const bh = t > WL && t < GV1, h = t < GR ? [x + 13, f - 8] : bh ? [x - 11, f - 6] : t > GV1 && t < TT0 ? [x - 13, f - 9] : aH; if (bh) armB(K, x, f, z, 1, [x + 13, f - 11], [x + 14, FA - 19], CO); else armB(K, x, f, z, -k, [x - k * 12, f - 12], [x - k * 11, f - 6], CO); armB(K, x, f, z, k, [x + k * 13, f - 11], [h[0], h[1] - land], CO); }
        walkers(false);
        /* the butterfly */
        { const w = Math.abs(Math.sin(t * 12)); if (t > 3.5 && t < 7) { const p = kfE(t, [[3.5, 110, 14], [4.3, 186, 50], [5.1, 192, 60], [5.6, 193, 46], [6.4, 220, 40]]); flutt(K, p[0], p[1] + Math.sin(t * 6) * 3, 0.4 + w * 0.8); } if (t > 18.8) { const p = kfE(t, [[18.8, 210, 30], [20.4, 178, 40], [21.2, 166, HEADT(DG5[4], F) - 19]]), sit = t > 21.2; flutt(K, p[0], p[1] + (sit ? 0 : Math.sin(t * 6) * 3), sit ? 0.5 + Math.abs(Math.sin(t * 2)) * 0.6 : 0.4 + w * 0.8); } }
        void R;
      }, (g) => { const Q = (s, z = 19) => mpl(g, s, { size: z, fill: "#FFFFFF" }).g, A = Q("first job?"), B = Q("easy to check"); return (t) => { popQ(A, t, 0.7, 118, 32); if (t < WK + 1.4) popQ(B, t, EZ, 75, 104, WK + 0.2); else popQ(B, t, WK1 + 0.5, 90, 97); }; });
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
