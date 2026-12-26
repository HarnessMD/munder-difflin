/* Bright coded scenes for "What Is Meta Muse". Vanilla JS, no library.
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

  /* Muse is always this one cast member, and nobody else on the page is. YOU is the person who owns the desk */
  const MU = "ryan", YOU = "jim";
  const word = (p, s, size) => { const q = el("g", {}, p); txt(q, 0, size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL }); return q; };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const done = (K, cx, cy, k, r0 = 8) => { if (k <= 0) return; const r = Math.round(r0 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, "#BFF0D8"); if (r >= r0 - 1) pxTick(K, cx - 6, cy - 4); };
  const calend = (K, x, y, w, h, on, lift = 0) => { const { R, box } = K, cw = Math.floor((w - 5) / 5), rh = Math.floor((h - 9) / 3); box(x, y, w, h, "#FFFFFF"); R(x + 1, y + 1, w - 2, 5, "#6C8EF5"); R(x + 1, y + 6, w - 2, 1, OUTL); for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { const n = j * 5 + i; R(x + 3 + i * cw, y + 8 + j * rh, cw - 1, rh - 1, n === on ? MINT : n < on ? "#C9D7FF" : "#E6E3EC"); } if (lift > 0) { const q = Math.round((h - 7) * (1 - lift)); if (q > 1) { box(x, y + 6, w, q, "#FCFAF4"); R(x + 1, y + 5 + q - 2, w - 2, 1, "#C9C5D2"); } } };
  const cabinet = (K, x, y, w, h, open = -1, k = 0) => { const { R, box } = K, d = (h - 2) / 3; box(x, y, w, h, "#8FA9F8"); R(x + 1, y + 1, w - 2, 1, "#C9D7FF"); for (let i = 0; i < 3; i++) { const o = i === open ? Math.round(3 * k) : 0, yy = Math.round(y + 2 + i * d); if (o) R(x + 1, yy, w - 2, 3, OUTL); box(x + 2 - (o ? 2 : 0), yy + o, w - 4 + (o ? 4 : 0), Math.round(d) - 2, "#A9BEFF"); R(Math.round(x + w / 2) - 2, yy + o + 3, 5, 2, "#4B68C4"); } };
  const lamp = (K, x, y, foot, on = 1) => { const { R } = K; R(x - 1, y + 10, 3, foot - y - 10, OUTL); R(x, y + 10, 1, foot - y - 11, "#C29468"); K.rbox(x - 6, foot - 3, 13, 3, "#83603F"); poly(K, [[x - 5, y], [x + 5, y], [x + 9, y + 11], [x - 9, y + 11]], on ? "#FFE08C" : "#C9C5D2"); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 2.5,
    build(svg) {
      const TOP = [[30, 60, 21], [60, 42, 26], [100, 33, 27], [140, 30, 26], [180, 29, 26], [220, 33, 27], [260, 42, 26], [290, 60, 21]], BOT = [[48, 67, 20], [90, 70, 22], [137, 71, 22], [183, 71, 22], [230, 70, 22], [272, 67, 20]];
      return pxHero16(svg, "What is Meta Muse?", (K, t) => {
        const { R, P, box, rbox, vgrad, agent } = K, tap = Math.floor(t * 4) % 2;
        /* a pale evening */
        vgrad(0, 0, AW, 146, "#CFDBF8", "#FFF4D6", 12); pxDisc(K, 17, 132, 17, "#FFF9E2"); pxDisc(K, 17, 132, 12, "#FFEBA6");
        [[262, 120, 18, 26], [280, 110, 16, 36], [296, 122, 24, 24]].forEach(([x, y, w, h]) => { R(x, y, w, h, "#D3D9EE"); for (let j = y + 4; j < 142; j += 6) for (let i = x + 3; i < x + w - 3; i += 5) R(i, j, 2, 3, (i + j) % 3 ? "#EEF1F7" : "#FFE9A8"); });
        R(0, 145, AW, 35, "#E6D3B3"); R(0, 145, AW, 1, "#B8A27E"); R(0, 146, AW, 1, "#F6EAD4"); for (let x = 10; x < AW; x += 24) R(x, 147, 1, 14, "#CDB896"); R(0, 161, AW, 1, "#B8A27E"); R(0, 162, AW, 18, "#CFCBDD");
        /* the cloud */
        const A = TOP.concat(BOT); A.forEach(([x, y, r]) => pxDisc(K, x, y, r + 5, "#FFFBEA")); A.forEach(([x, y, r]) => pxDisc(K, x, y, r + 1, OUTL)); R(30, 46, 260, 32, "#FFFFFF"); BOT.forEach(([x, y, r]) => pxDisc(K, x, y, r, "#D9E1F6")); TOP.forEach(([x, y, r]) => pxDisc(K, x, y, r, "#FFFFFF")); BOT.forEach(([x, y, r]) => pxDisc(K, x, y - 4, r - 1, "#FFFFFF")); R(40, 40, 240, 38, "#FFFFFF");
        /* the room inside it, cut open */
        { const dy = -3, K0 = K, K1 = Object.assign({}, K0, { R: (x, y, w, h, c) => K0.R(x, y + dy, w, h, c), P: (x, y, c) => K0.P(x, y + dy, c), box: (x, y, w, h, a, b) => K0.box(x, y + dy, w, h, a, b), rbox: (x, y, w, h, a, b) => K0.rbox(x, y + dy, w, h, a, b), rows: (x, y, r, c) => K0.rows(x, y + dy, r, c), agent: (n, x, y, r) => K0.agent(n, x, y + dy, r) });
        const { R, box, rbox, agent } = K1;
        rbox(57, 18, 206, 68, "#C29468"); R(59, 19, 202, 1, "#E0BD92"); box(60, 21, 200, 62, "#FFF1C4"); for (let x = 70; x < 258; x += 12) R(x, 22, 1, 50, "#FBE7AC"); R(61, 72, 198, 2, "#E2CBA3"); R(61, 74, 198, 8, "#D9B486"); R(61, 74, 198, 1, "#B9976F");
        pxDisc(K1, 128, 42, 19, "rgba(255,250,220,0.75)"); pxPlant(K1, 73, 80); calend(K1, 82, 27, 33, 27, 7); lamp(K1, 128, 35, 80);
        cabinet(K1, 222, 40, 28, 41); box(226, 30, 20, 5, "#B69CFF"); box(224, 35, 24, 5, "#FFCA54");
        agent(MU, 149, 37 + tap * 0, 27); box(139, 63, 74, 5, "#DDB98D"); R(140, 64, 72, 1, "#EED3AC"); box(142, 67, 68, 14, "#A37853"); R(143, 68, 66, 1, "#C29468"); box(188, 70, 18, 7, "#C29468"); R(194, 73, 6, 1, "#5E4430");
        pxMon(K1, 189, 35, 38, 23, "#DCE8FF"); [0, 1, 2, 3].forEach((i) => R(175, 41 + i * 4, Math.min(27, 6 + ((Math.floor(t * 6) + i * 7) % 22)), 2, i % 2 ? "#6C8EF5" : "#3F8F5E"));
        rbox(158, 60, 13, 4, "#C9CFD6"); arm(K1, MU, [152, 58], [160, 60 - tap]); arm(K1, MU, [164, 58], [168, 59 + tap]); }
        /* the office below: lights off, laptop shut */
        box(52, 103, 176, 43, "#DEDCEC"); for (let x = 64; x < 226; x += 12) R(x, 104, 1, 34, "#D2CFE4"); R(53, 138, 174, 7, "#C9B79E"); R(53, 138, 174, 1, "#A9977E"); rbox(46, 98, 188, 6, "#83603F"); R(48, 99, 184, 1, "#A37853");
        box(62, 109, 30, 21, "#A37853"); vgrad(64, 111, 26, 17, "#CFDBF8", "#FFF4D6", 4); R(76, 111, 2, 17, "#A37853");
        box(108, 125, 76, 5, "#DDB98D"); R(109, 126, 74, 1, "#EED3AC"); box(112, 129, 6, 16, "#83603F"); box(174, 129, 6, 16, "#83603F"); box(152, 129, 22, 10, "#A37853");
        rbox(125, 119, 40, 4, "#C9CFD6"); rbox(125, 122, 40, 4, "#8E949E"); R(143, 122, 4, 1, "#F2F4F7"); seg1(K, [165, 124], [170, 124], OUTL); rbox(170, 121, 8, 5, "#FFFFFF"); R(174, 122, 1, 2, "#8E949E");
        /* the open door and the owner in a coat, eyes on the cloud */
        R(222, 108, 7, 37, "#FFF4D6"); R(222, 108, 1, 37, OUTL); R(222, 107, 7, 1, OUTL); poly(K, [[228, 107], [238, 111], [238, 149], [228, 145]], "#A37853"); R(235, 129, 2, 3, "#FFCA54");
        const ox = 243, oy = 113; R(ox, 145, 19, 2, "rgba(38,34,46,0.3)"); agent(YOU, ox, oy, 32);
        R(ox + 5, oy + 9, 2, 1, "#FAF8F4"); R(ox + 10, oy + 9, 2, 1, "#FAF8F4"); P(ox + 5, oy + 8, "#FAF8F4"); P(ox + 11, oy + 8, "#FAF8F4"); P(ox + 6, oy + 8, "#2E262A"); P(ox + 10, oy + 8, "#2E262A");
        rbox(ox + 1, oy + 17, 16, 12, "#6C8EF5"); R(ox + 8, oy + 18, 1, 10, OUTL); R(ox + 4, oy + 17, 10, 3, "#FFCA54"); R(ox + 4, oy + 20, 3, 5, "#FFCA54"); R(ox + 10, oy + 23, 1, 1, "#FFFFFF"); R(ox + 10, oy + 26, 1, 1, "#FFFFFF"); R(ox + 3, oy + 20, 1, 8, "#4B68C4"); R(ox + 14, oy + 20, 1, 8, "#4B68C4");
        [1, 14].forEach((d) => { box(ox + d, oy + 27, 4, 4, "#FFDDBD"); });
      });
    },
  };

  SC.desk = {
    dur: 11.2, still: 8.9,
    build(svg, api) {
      const Q = [".###.", "#...#", "....#", "..##.", "..#..", ".....", "..#.."];
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K, tap = Math.floor(t * 5) % 2, blind = io(cl((t - 5) / 0.6)), quiet = t > 2.5, dark = t > 4.2 && t < 9.3;
        pxRoom(K, 108);
        /* the service window */
        box(12, 22, 58, 52, "#C29468"); R(13, 23, 56, 1, "#E0BD92"); box(16, 26, 50, 46, quiet ? "#D5D8E0" : "#DCE8FF");
        const by = quiet ? 1 : 0; R(40, 33 + by, 2, 6, OUTL); pxDisc(K, 41, 32 + by, 2, OUTL); pxDisc(K, 41, 32 + by, 1, quiet ? "#B8BEC6" : "#FFCA54"); rbox(28, 38 + by, 27, 19, quiet ? "#C9C5D2" : "#B69CFF"); R(30, 39 + by, 23, 1, quiet ? "#E3E0EA" : "#D6C8FF"); [34, 45].forEach((x) => (quiet ? R(x, 47 + by, 5, 1, OUTL) : (R(x, 44, 5, 5, OUTL), R(x + 1, 45, 2, 2, "#FFFFFF")))); R(38, 52 + by, 7, 1, OUTL); rbox(32, 57 + by, 19, 16, quiet ? "#B8B4C4" : "#9A7FE8");
        if (blind > 0) { const h = Math.round(44 * blind); R(17, 27, 48, h, "#F4F2FA"); for (let y = 27; y < 26 + h; y += 4) R(17, y + 3, 48, 1, "#C9C5D2"); R(17, 26 + h, 48, 1, OUTL); }
        box(8, 71, 66, 6, "#DDB98D"); R(9, 72, 64, 1, "#EED3AC"); box(12, 76, 58, 11, "#A37853"); R(13, 77, 56, 1, "#C29468");
        const so = io(cl((t - 1.5) / 0.5)); if (so > 0) { const h = Math.round(4 + 14 * so); box(32, 71, 18, h, "#FFFFFF"); [3, 6, 9, 12].forEach((d, i) => { if (d < h - 2) R(35, 71 + d, i % 2 ? 9 : 12, 1, i ? "#B8BEC6" : "#6C8EF5"); }); }
        const qk = io(cl((t - 0.3) / 0.8)); if (t > 0.2 && qk < 1) { const p = qb([3, 96], [2, 44], [41, 60], qk), x = Math.round(p[0]), y = Math.round(p[1]); rbox(x - 8, y - 10, 17, 19, "#FFFFFF"); Q.forEach((r, j) => { for (let i = 0; i < 5; i++) if (r[i] === "#") R(x - 5 + i * 2, y - 8 + j * 2, 2, 2, "#6C8EF5"); }); }
        /* Muse's own room */
        rbox(96, 11, 102, 94, "#C29468"); R(98, 12, 98, 1, "#E0BD92"); box(99, 14, 96, 88, "#FFF1C4"); for (let x = 107; x < 194; x += 12) R(x, 15, 1, 78, "#FBE7AC"); R(100, 93, 94, 8, "#D9B486"); R(100, 93, 94, 1, "#B9976F");
        poly(K, [[117, 26], [131, 26], [146, 78], [102, 78]], "rgba(255,251,225,0.8)", null); R(124, 15, 1, 5, OUTL); poly(K, [[121, 19], [127, 19], [132, 26], [116, 26]], "#FFCA54"); R(120, 27, 9, 1, "#FFFFFF");
        const fl = cl((t - 5.7) / 0.5); calend(K, 145, 18, 33, 27, t < 5.7 ? 6 : 7, fl > 0 && fl < 1 ? fl : 0);
        const op = io(cl((t - 6.3) / 0.25)) - io(cl((t - 7.2) / 0.25)); cabinet(K, 176, 55, 16, 46, 0, op);
        giant(K, MU, 106, 30); box(101, 78, 75, 6, "#DDB98D"); R(102, 79, 73, 1, "#EED3AC"); box(104, 83, 69, 18, "#A37853"); R(105, 84, 67, 1, "#C29468"); box(146, 87, 22, 8, "#C29468"); R(154, 90, 6, 1, "#5E4430");
        pxMon(K, 159, 49, 32, 23, "#DCE8FF"); const n = t > 7.5; if (!n) [0, 1, 2, 3].forEach((i) => R(147, 54 + i * 4, Math.min(23, 5 + ((Math.floor(t * 5) + i * 7) % 19)), 2, i % 2 ? "#6C8EF5" : "#3F8F5E")); else { R(146, 52, 26, 17, "#BFF0D8"); const k = pop(t, 7.5); if (k > 0.6) pxTick(K, 153, 56); }
        rbox(118, 75, 22, 5, "#C9CFD6"); garm(K, MU, [111, 74], [122, 77 - tap]); garm(K, MU, [138, 74], [134, 76 + tap]);
        const fk = io(cl((t - 6.4) / 0.8)); if (fk > 0 && fk < 1) { const p = qb([144, 74], [160, 42], [186, 62], fk), x = Math.round(p[0]), y = Math.round(p[1]); poly(K, [[x - 7, y - 5], [x - 2, y - 5], [x, y - 3], [x + 7, y - 3], [x + 7, y + 6], [x - 7, y + 6]], "#FFCA54"); }
        /* the phone in front */
        rbox(78, 107, 26, 42, "#3A3843"); R(80, 111, 22, 33, dark ? "#5E6470" : t < 4.2 ? "#DCE8FF" : "#BFF0D8"); R(87, 109, 8, 1, "#8E949E"); R(88, 146, 6, 1, "#8E949E");
        if (t < 4.2) [0, 1, 2].forEach((i) => R(83, 116 + i * 6, [16, 11, 14][i], 3, i % 2 ? "#B69CFF" : "#6C8EF5"));
        const ek = io(cl((t - 7.9) / 0.8)); if (ek > 0) { const p = qb([116, 88], [96, 84], [91, 128], ek), x = Math.round(p[0]) - 8, y = Math.round(p[1]) - 6; pxEnv(K, x, y); }
        if (t > 9.3) [[72, 114, 4, 1], [72, 127, 4, 1], [72, 140, 4, 1], [106, 114, 4, 1], [106, 127, 4, 1], [106, 140, 4, 1]].forEach(([x, y]) => { R(x, y, 4, 2, "#FFCA54"); });
      }, (g) => {
        pl(g, 164, 44, "chatbot", { size: 20, fill: "#E6DEFF" }); pl(g, 588, 30, "Muse", { size: 22, fill: "#FFE08C" });
        const L = [["one question at a time", 1.9, 164, 380], ["its own computer", 3, 600, 456], ["app closed", 4.4, 216, 520], ["still working", 7.6, 600, 520]].map(([s, a, x, y], i) => [mpl(g, s, { size: 20, fill: i === 3 ? MINT : "#FFFFFF" }).g, a, x, y]);
        return (t) => L.forEach(([q, a, x, y]) => popPut(q, t, a, x, y));
      });
    },
  };

  SC.gate = {
    dur: 11.4, still: 10.6,
    build(svg, api) {
      const S = ["search", "compare", "plan"], TS = [0.5, 1.3, 2.1], SY = [26, 48, 70], PV = [123, 86];
      const spos = (i, t) => { const u = t - TS[i]; if (u < 0) return null; const a = cl(u / 0.8), b = io(cl((u - 0.8) / 0.6)); return b > 0 ? qb([130, 112], [168, 112], [168, SY[i]], b) : [lerp(46, 130, a), 112]; };
      const p1 = (t) => (t < 7.4 ? lerp(-26, 86, oc(cl((t - 3.4) / 0.8))) : lerp(86, 168, io(cl((t - 7.4) / 1)))), p2 = (t) => (t < 8.9 ? lerp(-78, 36, oc(cl((t - 3.4) / 0.9))) : lerp(36, 86, io(cl((t - 8.9) / 0.8))));
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox, vgrad } = K;
        pxRoom(K, 94); R(0, 101, 200, 35, OUTL); R(0, 102, 200, 33, "#DAD7E6"); R(0, 102, 200, 1, "#EDEBF4"); for (let x = 12; x < 200; x += 26) R(x, 118, 12, 1, "#C9C5D2");
        /* the window to the outside world */
        box(138, 9, 60, 82, "#C29468"); R(139, 10, 58, 1, "#E0BD92"); box(142, 13, 52, 75); vgrad(143, 14, 50, 73, "#BFDDF2", "#F3F6EE", 8); [[143, 66, 11, 21], [156, 58, 10, 29], [168, 70, 12, 17], [182, 62, 11, 25]].forEach(([x, y, w, h]) => R(x, y, w, h, "#D3DCEB")); box(135, 88, 65, 6, "#DDB98D"); R(136, 89, 63, 1, "#EED3AC");
        /* the person at the desk beside the gate */
        giant(K, YOU, 72, 22); box(62, 68, 54, 6, "#DDB98D"); R(63, 69, 52, 1, "#EED3AC"); box(65, 73, 48, 25, "#A37853"); R(66, 74, 46, 1, "#C29468");
        const ring = t > 4.4 && t < 5.4; { const x = 109 + (ring ? (Math.floor(t * 12) % 2) * 2 - 1 : 0); R(x, 58, 1, 3, OUTL); rbox(x - 4, 60, 9, 6, "#FFCA54"); R(x - 3, 61, 3, 1, "#FFF3CF"); R(x - 5, 66, 11, 2, OUTL); if (ring) [[-9, 58], [8, 58]].forEach(([d, y]) => { R(x + d, y, 2, 1, OUTL); R(x + d, y + 4, 2, 1, OUTL); }); }
        /* Muse on the left */
        const q1 = p1(t), q2 = p2(t), mx = Math.round(lerp(3, 23, io(cl((t - 8.9) / 0.8)))), walk = (t > 3.4 && t < 4.2) || (t > 8.9 && t < 9.7) ? Math.floor(t * 8) % 2 : 0;
        R(mx + 3, 112, 32, 2, "rgba(38,34,46,0.25)"); giant(K, MU, mx, 50 - walk);
        /* the barrier: 1 is down across the lane, 0 is up */
        const dn = io(cl((t - 4.1) / 0.3)) - io(cl((t - 7) / 0.35)) + io(cl((t - 8.5) / 0.35)), a = (1 - dn) * Math.PI / 2, tip = [PV[0] - 11 * Math.cos(a), PV[1] + 40 * Math.cos(a) - 46 * Math.sin(a)];
        rbox(118, 82, 11, 22, "#6C8EF5"); R(120, 83, 7, 1, "#A9BEFF");
        const bar = () => { seg1(K, PV, tip, OUTL, 7); const n = 8; for (let i = 0; i < n; i++) { const p = (k) => [lerp(PV[0], tip[0], k), lerp(PV[1], tip[1], k)]; seg1(K, p(i / n), p((i + 1) / n), i % 2 ? "#FFFFFF" : "#FFCA54", 5); } pxDisc(K, PV[0], PV[1], 4, OUTL); pxDisc(K, PV[0], PV[1], 3, "#C9CFD6"); };
        if (dn < 0.5) bar();
        /* the three light sheets */
        S.forEach((s, i) => { const p = spos(i, t); if (!p) return; const x = Math.round(p[0]), y = Math.round(p[1] + (t - TS[i] > 1.4 ? Math.sin(t * 2 + i * 2) * 0.8 : 0)); box(x - 20, y - 9, 40, 18, "#FFFFFF"); R(x - 17, y + 6, 34, 1, "#DCE8FF"); });
        /* the two parcels */
        const par = (x, open) => { x = Math.round(x); if (x < -26) return; R(x - 22, 130, 46, 2, "rgba(38,34,46,0.25)"); if (open > 0) { const h = Math.round(7 * open); poly(K, [[x - 23, 104], [x - 28, 104 - h], [x - 12, 104 - h], [x - 8, 104]], "#EED3AC"); poly(K, [[x + 22, 104], [x + 27, 104 - h], [x + 11, 104 - h], [x + 7, 104]], "#EED3AC"); } box(x - 23, 104, 46, 27, "#DDB98D"); R(x - 22, 105, 44, 1, "#F2E0C2"); if (open <= 0) R(x - 4, 105, 8, 7, "#C9D7FF"); box(x - 21, 111, 42, 15, "#FFFFFF"); };
        const look = io(cl((t - 5.3) / 0.3)) - io(cl((t - 6.1) / 0.25)); par(q2, 0); if (t > 3.5) garm(K, MU, [mx + 29, 93], [q2 + lerp(16, -20, io(cl((t - 8.55) / 0.3))), 104.5]); else garm(K, MU, [mx + 29, 94], [42, 101]);
        par(q1, look); done(K, Math.round(q1) + 18, 103, pop(t, 6.55), 7);
        if (dn >= 0.5) bar();
        /* the look into the parcel and the stamp */
        if (look > 0) garm(K, YOU, [98, 66], [94, lerp(82, 98, look)]);
        const st = t > 6.2 && t < 6.95 ? Math.sin(cl((t - 6.2) / 0.75) * Math.PI) : 0; if (st > 0) { const y = Math.round(lerp(78, 96, st)); box(100, y, 9, 5, MINT); R(103, y - 4, 3, 4, OUTL); garm(K, YOU, [99, 66], [104, y - 5]); }
      }, (g) => {
        const W = S.map((s) => word(g, s, 20)), A = word(g, "send an email", 17.5), B = word(g, "make a purchase", 17.5), L = mpl(g, "waits for your yes", { size: 21, fill: "#FFE08C" }).g;
        return (t) => { W.forEach((q, i) => { const p = spos(i, t); see(q, p ? 1 : 0); if (p) put(q, Math.round(p[0]) * 4, Math.round(p[1]) * 4 - 3); }); const a = p1(t), b = p2(t); see(A, a > 24 ? 1 : 0); put(A, Math.round(a) * 4, 474); see(B, b > 24 ? 1 : 0); put(B, Math.round(b) * 4, 474); popPut(L, t, 4.4, 412, 44); };
      });
    },
  };

  SC.tasks = {
    dur: 11.4, still: 10.6,
    build(svg, api) {
      const C = [33, 100, 167], DT = 98, STAR = ["...#...", "...#...", "#######", ".#####.", "..###..", ".##.##.", ".#...#."], TK = [3.1, 6.6, 9.5];
      const env = (K, x, y, w, h, star) => { const { box, P } = K; box(x, y, w, h, "#FFFFFF"); const n = Math.floor(w / 2) - 1; for (let i = 0; i < n; i++) { const d = Math.floor((i / n) * h * 0.6); P(x + 1 + i, y + 1 + d, "#8E949E"); P(x + w - 2 - i, y + 1 + d, "#8E949E"); } if (star) { const sx = x + Math.floor(w / 2) - 3, sy = y + Math.floor(h / 2) - 3; STAR.forEach((r, j) => { for (let i = 0; i < 7; i++) if (r[i] === "#") K.R(sx + i - 1, sy + j - 1, 3, 3, OUTL); }); K.rows(sx, sy, STAR, "#FFCA54"); } };
      const NOTE = ["#FFE08C", "#D6C8FF", "#BFF0D8"], FROM = [[-27, 88], [-15, 91], [-22, 80], [18, 90], [8, 91], [-6, 90], [14, 82], [22, 81], [-28, 73]];
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K;
        pxRoom(K, 122);
        box(12, 7, 42, 32, "#C29468"); K.vgrad(14, 9, 38, 28, "#BFDDF2", "#EEF3EE", 6); R(32, 9, 2, 28, "#C29468"); R(14, 22, 38, 2, "#C29468"); box(9, 38, 48, 4, "#DDB98D");
        pxBoard(K, C[2] - 30, 2, 60, 42); [0, 1, 2].forEach((i) => R(C[2] - 24 + i * 17, 7, 13, 2, "#8FA9F8"));
        box(C[1] - 30, 7, 60, 5, "#C29468"); R(C[1] - 29, 8, 58, 1, "#E0BD92"); [0, 1, 2].forEach((i) => box(C[1] - 22 + i * 21, 10, 3, 6, "#C9CFD6"));
        /* Muse walks along behind the desks */
        const w1 = io(cl((t - 3.2) / 0.8)), w2 = io(cl((t - 6.7) / 0.8)), ax = Math.round(lerp(lerp(C[0] - 1, C[1] - 1, w1), C[2] - 18, w2)), wk = (w1 > 0 && w1 < 1) || (w2 > 0 && w2 < 1); [6, 18].forEach((d) => box(ax + d, 100, 10, 33, "#31313D")); giant(K, MU, ax, 46 - (wk ? Math.floor(t * 8) % 2 : 0));
        C.forEach((c, i) => { R(c - 29, 139, 60, 2, "rgba(38,34,46,0.25)"); box(c - 31, DT, 62, 6, "#DDB98D"); R(c - 30, DT + 1, 60, 1, "#EED3AC"); box(c - 28, DT + 5, 56, 36, "#A37853"); R(c - 27, DT + 6, 54, 1, "#C29468"); });
        /* desk 1: the pile sorts itself */
        const c1 = C[0], key3 = [1, 4, 7]; let inTray = 0; pxTray(K, c1 + 1, DT - 8, 29);
        for (let i = 0; i < 9; i++) { const k3 = key3.indexOf(i), px = c1 - 27 + ((i * 5) % 7), py = DT - 13 - i * 4; if (k3 >= 0) { const k = io(cl((t - 1 - k3 * 0.45) / 0.6)); env(K, Math.round(lerp(px, c1 - 29, k)), Math.round(lerp(py, DT - 45 + (2 - k3) * 15, k)), Math.round(lerp(20, 28, k)), Math.round(lerp(13, 16, k)), k > 0.5); } else { const u = cl((t - 0.8 - (8 - i) * 0.2) / 0.5), k = io(u); if (k < 1) { const p = qb([px, py], [c1 - 8, DT - 20], [c1 + 4, DT - 12], k), f = Math.round(lerp(13, 3, cl(k * 1.6))); if (f > 6) env(K, Math.round(p[0]), Math.round(p[1]) + 13 - f, 20, f, 0); else box(Math.round(p[0]), Math.round(p[1]), 21, 3, "#FFFFFF"); } else inTray++; } }
        for (let j = 0; j < inTray; j++) { box(c1 + 4 + (j % 2), DT - 10 - j * 2, 22, 3, "#FFFFFF"); }
        /* desk 2: three tags become one page */
        const c2 = C[1], tg = [0, 1, 2].map((i) => pop(t, 4 + i * 0.25)), dr = [0, 1, 2].map((i) => io(cl((t - 5 - i * 0.12) / 0.5))), pg = io(cl((t - 4.7) / 0.4)), gr = cl((t - 5.7) / 0.7), px = Math.round(lerp(c2 - 31, c2 - 19, w2)), COL = ["#FFCA54", "#B69CFF", "#8FA9F8"];
        if (pg > 0) { const h = Math.round(46 * pg); box(px, DT - h, 39, h, "#FFFFFF"); if (gr > 0) { const rn = Math.ceil(gr * 5); for (let j = 1; j <= rn; j++) if (j < 6) { const y = DT - 46 + 4 + j * 7; if (j < 6) R(px + 3, y, 34, 1, "#8E949E"); if (j > 1) [0, 1, 2].forEach((i) => R(px + 6 + i * 11, y - 4, [6, 4, 7][(i + j) % 3], 2, "#B8BEC6")); } [0, 1, 2, 3].forEach((i) => R(px + 3 + i * 11, DT - 43, 1, Math.min(36, rn * 7 + 1), "#8E949E")); R(px + 3, DT - 43, 34, 1, "#8E949E"); } }
        [0, 1, 2].forEach((i) => { if (tg[i] <= 0) return; const k = dr[i], w = Math.round(lerp(18, 10, k)), h = Math.round(lerp(25, 7, k)), x = Math.round(lerp(c2 - 30 + i * 21, px + 4 + i * 11, k)), y = Math.round(lerp(13, DT - 42, k)); if (k >= 1) { R(px + 4 + i * 11, DT - 42, 10, 6, COL[i]); return; } const s = tg[i]; const yy = y - Math.round((1 - s) * 14); poly(K, [[x + 4, yy], [x + w - 5, yy], [x + w - 1, yy + Math.min(5, h - 2)], [x + w - 1, yy + h - 1], [x, yy + h - 1], [x, yy + Math.min(5, h - 2)]], COL[i]); if (h > 14) { R(x + Math.floor(w / 2) - 1, yy + 3, 3, 3, OUTL); R(x + 4, yy + 12, w - 8, 2, "rgba(255,255,255,0.8)"); R(x + 4, yy + 17, w - 11, 2, "rgba(255,255,255,0.8)"); } });
        /* desk 3: the notes jump up on the board */
        const c3 = C[2]; FROM.forEach(([dx, y], i) => { const k = io(cl((t - 7.6 - i * 0.14) / 0.45)), to = [c3 - 24 + (i % 3) * 17, 11 + Math.floor(i / 3) * 10], p = k > 0 ? qb([c3 + dx, y], [c3 + dx, 0], to, k) : [c3 + dx, y]; box(Math.round(p[0]), Math.round(p[1]), Math.round(lerp(11, 13, k)), 9, NOTE[i % 3]); R(Math.round(p[0]) + 2, Math.round(p[1]) + 3, 6, 1, "rgba(38,34,46,0.35)"); R(Math.round(p[0]) + 2, Math.round(p[1]) + 5, 4, 1, "rgba(38,34,46,0.35)"); });
        if (t > 7.6) garm(K, MU, [ax + 32, 88], [ax + 40, 51]);
        TK.forEach((a, i) => done(K, C[i], DT + 30, pop(t, a), 8));
      }, (g) => { ["1. inbox watch", "2. price comparison", "3. client tracker"].forEach((s, i) => pl(g, C[i] * 4, 448, s, { size: 19, h: 34, pad: 9, fill: "#FFFFFF" })); return () => {}; });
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
