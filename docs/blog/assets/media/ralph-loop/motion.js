/* Bright coded scenes for "Ralph loop". Vanilla JS, no library.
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
  /* the same painter, cut to a rectangle */
  const clip = (K, x0, y0, x1, y1) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.max(x, x0), b = Math.max(y, y0), c = Math.min(x + w, x1), d = Math.min(y + h, y1); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, step lifts one foot, coat dresses it in white, sit puts it on the floor, strain screws up its eyes */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, unsure = 0, step = 0, coat = 0, sit = 0, strain = 0 } = o; cx = Math.round(cx); foot = Math.round(foot); const B = coat ? "#FFFFFF" : C.c;
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, B, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, coat ? C.c : C.l); };
    if (!sit) [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28; if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 10, foot - 21, 21, 16, B); R(cx - 9, foot - 20, 19, 1, coat ? "#FFFFFF" : C.l);
    if (coat) { R(cx, foot - 19, 1, 14, "#C3CCDA"); [[-4, 3], [3, 4]].forEach(([a, h]) => R(cx + a - 1, foot - 20, 3, h, C.c)); R(cx + 3, foot - 13, 5, 4, "#C3CCDA"); R(cx + 4, foot - 12, 3, 2, "#EEF2F8"); }
    if (sit) [cx - 6, cx + 6].forEach((x) => { pxDisc(K, x, foot - 4, 5, OUTL); pxDisc(K, x, foot - 4, 4, C.c); pxDisc(K, x, foot - 4, 2, C.l); });
    R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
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
  /* a small picture made of rows, cx its middle, foot its last row, sx and sy its size */
  /* a painter that bends what it paints: k the lean to the side, f the ground, so a figure can bow from the hips */
  const bowP = (K, f, k) => (Math.abs(k) < 0.02 ? K : pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = 0; j < h; j++) { const u = Math.max(0, f - 12 - (y + j)); K.R(x + Math.round(u * k), y + j + Math.round(u * Math.abs(k) * 0.35), w, 1, this.fillStyle); } } }));
  const spr = (K, rs, pal, cx, foot, sx = 1, sy = 1) => { const n = rs[0].length, w = Math.max(1, Math.round(n * Math.abs(sx))), h = Math.max(1, Math.round(rs.length * sy)), x0 = Math.round(cx - w / 2), y0 = Math.round(foot) - h + 1; for (let j = 0; j < h; j++) { const r = rs[Math.min(rs.length - 1, Math.floor((j + 0.5) / sy))]; for (let i = 0; i < w; i++) { let q = Math.min(n - 1, Math.floor((i + 0.5) / Math.abs(sx))); if (sx < 0) q = n - 1 - q; const c = pal[r[q]]; if (c) K.P(x0 + i, y0 + j, c); } } };
  const arm2 = (K, n, a, e, b) => { [[OUTL, 7], [tint(n, 6, 21), 5]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); hand(K, n, b); };
  /* round shapes that belong together, with one line round all of them: [x, y, rx, ry] */
  const lump = (K, E, c) => { E.forEach(([x, y, a, b]) => ell(K, Math.round(x), Math.round(y), a + 1, b + 1, OUTL)); E.forEach(([x, y, a, b]) => ell(K, Math.round(x), Math.round(y), a, b, c)); };
  const puff = (K, x, y, r, c = "#FFFFFF") => { if (r > 0) { pxDisc(K, Math.round(x), Math.round(y), Math.round(r) + 1, "#C9CFDC"); pxDisc(K, Math.round(x), Math.round(y), Math.round(r), c); } };
  const plus = (K, x, y, c = "#6C8EF5") => { x = Math.round(x); y = Math.round(y); K.R(x, y - 2, 1, 5, c); K.R(x - 2, y, 5, 1, c); K.P(x, y, "#FFFFFF"); };
  /* the paper mask: the agent's own face, always the same size, with the string at both sides */
  const mask = (K, x, y) => {
    const { R, P, rbox } = K; x = Math.round(x); y = Math.round(y); [x - 16, x + 13].forEach((q) => rbox(q, y - 4, 4, 9, "#FFCA54")); rbox(x - 14, y - 11, 29, 22, "#FFFFFF"); rbox(x - 13, y - 10, 27, 20, SK.c, "#FFFFFF"); R(x - 12, y - 9, 25, 18, SK.c); R(x - 12, y - 9, 25, 1, SK.l); rbox(x - 10, y - 7, 21, 14, "#FFFFFF", "#FFFFFF");
    [x - 6, x + 4].forEach((q) => { R(q, y - 5, 3, 5, OUTL); P(q, y - 5, "#FFFFFF"); }); R(x - 2, y + 4, 5, 1, OUTL); P(x - 3, y + 3, OUTL); P(x + 3, y + 3, OUTL); [x - 9, x + 8].forEach((q) => R(q, y + 2, 2, 1, SK.l)); [x - 12, x + 12].forEach((q) => P(q, y - 7, OUTL));
  };
  const cord = (K, pts) => { for (let i = 0; i + 1 < pts.length; i++) seg1(K, pts[i], pts[i + 1], "#4A6FE0"); };
  /* the same painter, moved to the side */
  const slide = (K, dx, dy = 0) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { K.R(x + dx, y + dy, w, h, this.fillStyle); } });
  /* the hand of an agent, on top of what it holds */
  const limb1 = (K, h) => { pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, SK.l); };
  /* three grown up people of this page, smooth hair, their own clothes */
  const wear = (key, from, m) => { const p = CAST[from].p.slice(); Object.keys(m).forEach((i) => (p[+i] = m[i])); CAST[key] = { r: CAST[from].r, p }; };
  wear("kelC", "kelly", { 14: "#B69CFF", 15: "#E6DEFF", 16: "#8F78E0" });
  wear("oscR", "oscar", { 11: "#6FA3DC", 12: "#4F7FB8" });
  /* a figure on a seat: x its left edge, s the seat, f the floor, legs a little apart */
  const sitP = (K, n, x, s, f, d = 0, up = 0) => {
    const c = n === "jim" ? CAST.jim.p[13] : n === "oscR" ? CAST.oscR.p[13] : "#363846"; x = Math.round(x); giant(K, n, x, s - 51, 26); if (d) look(K, x, s - 51, d, 2, up);
    [[7, 0], [19, 1]].forEach(([a]) => { K.rbox(x + a, s + 2, 10, f - s - 4, c); K.R(x + a + 6, s + 7, 3, f - s - 10, "#252630"); K.rbox(x + a - 1, s - 3, 12, 9, c); K.R(x + a + 1, s - 1, 8, 1, "#55586B"); K.rbox(x + a - 1, f - 4, 12, 5, "#FFFFFF"); });
  };
  const brick = (K, x, y, w = 14, h = 8) => { x = Math.round(x); y = Math.round(y); K.rbox(x, y, w, h, MNT); K.R(x + 2, y + 1, w - 4, 1, MNL); K.R(x + 1, y + h - 2, w - 2, 1, MND); };
  /* an agent that holds one brick in front of it */
  const mason = (K, cx, f, o = {}) => { robo(K, cx, f, SK, Object.assign({ aL: [cx - 8, f - 10], aR: [cx + 8, f - 10] }, o)); brick(K, cx - 8, f - 17, 17, 9); [-8, 8].forEach((a) => { pxDisc(K, cx + a, f - 11, 3, OUTL); pxDisc(K, cx + a, f - 11, 2, SK.l); }); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Ralph loop", (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, b = Math.round(Math.sin(w4)), st = 1 + (Math.floor(t * 4) % 2), FL = 104;
        hall(K, AW, AH, FL, "#EAF5FF", "#FFFDF6", "#D9EAF8");
        /* two windows, a plant */
        pane(K, 8, 12, 44, 38); R(5, 50, 50, 3, "#DDB98D"); pane(K, 226, 12, 72, 38); R(222, 50, 80, 3, "#DDB98D"); R(261, 13, 2, 36, "#C29468");
        /* the revolving door: a round glass drum with four wings */
        const cx = 122, r = 46, top = 25, base = 131, a0 = Math.PI / 4 + 0.12 * Math.sin(w4), end = (i) => { const a = a0 + (i * Math.PI) / 2; return [cx + Math.cos(a) * (r - 5), Math.sin(a)]; };
        ell(K, cx, base, r + 7, 9, SHD); ell(K, cx, base, r + 4, 8, OUTL); ell(K, cx, base, r + 3, 7, "#C9D6E8"); ell(K, cx, base - 1, r - 1, 6, "#EEF4FB");
        R(cx - r, top, r * 2 + 1, base - top - 4, "#D9EEFF"); ell(K, cx, base - 5, r, 5, "#D9EEFF"); R(cx - r + 26, top, r * 2 - 52, base - top - 2, "#EAF6FF");
        const wing = (i) => { const [x, z] = end(i), dy = Math.round(z * 5), q = [[cx, top], [x, top], [x, base + dy - 2], [cx, base - 2]]; poly(K, q, "rgba(168,214,250,0.55)", null); seg1(K, q[2], q[3], OUTL, 4); seg1(K, q[2], q[3], "#A9BFE0", 2); R(x - 2, top, 4, q[2][1] - top + 1, OUTL); R(x - 1, top, 2, q[2][1] - top, "#A9BFE0"); const m = Math.round((x + cx) / 2); seg1(K, [m - 4, 62], [m + 4, 50], "rgba(255,255,255,0.85)", 2); seg1(K, [m - 4, 72], [m + 6, 57], "rgba(255,255,255,0.85)", 1); };
        [0, 1, 2, 3].filter((i) => end(i)[1] < 0).forEach(wing); R(cx - 3, top, 7, base - top - 1, OUTL); R(cx - 2, top, 5, base - top - 2, "#A9BFE0"); R(cx - 1, top, 1, base - top - 2, "#EAF1FA"); [0, 1, 2, 3].filter((i) => end(i)[1] >= 0).forEach(wing);
        /* the curved glass at both sides, open in front */
        [[cx - r, 1], [cx + r, -1]].forEach(([x, k]) => { const x1 = x + k * 13; poly(K, [[x, top], [x1, top], [x1, base + 5], [x, base]], "rgba(190,226,252,0.55)", null); seg1(K, [x, base - 1], [x1, base + 4], OUTL, 4); seg1(K, [x, base - 1], [x1, base + 4], "#A9BFE0", 2); [[x, base + 1], [x1, base + 6]].forEach(([q, y]) => { R(q - 2, top, 5, y - top, OUTL); R(q - 1, top, 3, y - top - 1, "#A9BFE0"); R(q - 1, top, 1, y - top - 1, "#EAF1FA"); }); seg1(K, [x + k * 6 - 2, 80], [x + k * 6 + 2, 66], "#FFFFFF", 2); });
        /* the drum on top */
        ell(K, cx, 25, r + 5, 7, OUTL); ell(K, cx, 24, r + 4, 7, "#4F6FD8"); R(cx - r - 5, 11, r * 2 + 11, 14, OUTL); R(cx - r - 4, 11, r * 2 + 9, 14, BLU); ell(K, cx, 24, r + 4, 6, BLU); ell(K, cx, 11, r + 5, 6, OUTL); ell(K, cx, 11, r + 4, 5, "#A9BFFF"); R(cx - r - 3, 14, 3, 10, "#A9BFFF"); for (let i = -4; i <= 4; i++) { const x = cx + i * 11; R(x - 2, 21 + Math.round(5 * Math.sqrt(1 - (i / 4.6) ** 2)), 4, 2, "#EAF1FF"); }
        /* on its way back in: empty hands, the way it came */
        ell(K, 204, 114, 14, 1, SHD); robo(K, 204, 114, SK, { d: -3, step: 3 - st, aL: [189, 91 - b], aR: [219, 91 + b] });
        /* the wall, half done */
        ell(K, 281, 140, 34, 2, SHD); for (let j = 0; j < 4; j++) { const n = [4, 4, 2, 1][j]; for (let i = 0; i < n; i++) brick(K, 249 + i * 14 + (j % 2) * 7, 133 - j * 8, 15, 9); }
        /* the new ones, one brick each */
        ell(K, 122, 137, 14, 1, SHD); mason(K, 122, 137, { step: st }); ell(K, 176, 141, 14, 1, SHD); mason(K, 176, 141, { d: 2, step: 3 - st }); ell(K, 232, 141, 14, 1, SHD); mason(K, 232, 141, { d: 2, step: st, happy: 0 });
        /* the person on a folding chair, a mug and a small counter */
        { const n = "jim", x = 19, s = 119, f = 141; ell(K, x + 18, f, 24, 2, SHD); rbox(x - 3, s - 24, 42, 15, BLU); R(x - 2, s - 23, 40, 1, "#A9BFFF");
          [[x - 2, 1], [x + 38, -1]].forEach(([q]) => { R(q - 1, s - 26, 3, 28, OUTL); R(q, s - 25, 1, 26, "#EBCFA3"); }); [[[x - 2, f], [x + 38, s + 2]], [[x + 38, f], [x - 2, s + 2]]].forEach(([p, q]) => { seg1(K, p, q, OUTL, 4); seg1(K, p, q, "#DDB98D", 2); }); rbox(x - 4, s, 45, 4, BLU);
          sitP(K, n, x, s, f, 1); const h1 = [x + 1, s - 11 + (b > 0 ? 1 : 0)], h2 = [x + 40, s - 13]; armW(K, n, [x + 5, s - 7], h1); armW(K, n, [x + 31, s - 7], h2);
          rbox(h1[0] - 11, h1[1] - 8, 9, 10, "#FFFFFF"); R(h1[0] - 10, h1[1] - 4, 7, 2, "#8FC3F7"); [0, 1].forEach((i) => { const k = (t / 2 + i / 2) % 1; pxDisc(K, h1[0] - 7 + Math.round(Math.sin(k * 6)), Math.round(h1[1] - 11 - k * 9), k > 0.6 ? 1 : 2, "#DCE5F2"); }); hand(K, n, h1);
          pxDisc(K, h2[0] + 1, h2[1] - 7, 6, OUTL); pxDisc(K, h2[0] + 1, h2[1] - 7, 5, "#DCE5F2"); rbox(h2[0] - 3, h2[1] - 10, 9, 5, "#FFFFFF"); [0, 2, 4].forEach((a) => R(h2[0] - 2 + a, h2[1] - 9, 1, 3, BLU)); R(h2[0], h2[1] - 15, 3, 3, OUTL); hand(K, n, h2); }
      });
    },
  };
  const plate = (K, x, y) => { K.rbox(x - 12, y, 25, 5, "#FFFFFF"); K.R(x - 11, y + 2, 23, 1, "#A9C8F2"); K.R(x - 9, y + 3, 19, 1, "#DCE8F8"); };
  /* a plate seen from the front, and one that stands in the rack */
  const plateF = (K, x, y, r = 8) => { x = Math.round(x); y = Math.round(y); pxDisc(K, x, y, r, OUTL); pxDisc(K, x, y, r - 1, "#CFE0FF"); pxDisc(K, x, y, r - 4, "#8FB4F0"); pxDisc(K, x, y, r - 5, "#FFFFFF"); };
  const plateR = (K, x, y) => { x = Math.round(x); y = Math.round(y); ell(K, x, y, 4, 9, OUTL); ell(K, x, y, 3, 8, "#CFE0FF"); ell(K, x, y, 1, 5, "#8FB4F0"); };
  const tickS = (K, x, y, k = 1, c = "#2E9E6B") => { const p = [[0, 2], [1, 3], [2, 4], [3, 3], [4, 2], [5, 1], [6, 0]], n = Math.ceil(p.length * k); for (let i = 0; i < n; i++) { K.R(x + p[i][0], y + p[i][1] - 1, 2, 2, c); } };
  SC.dishes = {
    dur: 17.2, still: 15,
    build(svg, api) {
      const L = { p: "progress.txt", f: "fresh start", o: "one item" };
      const F = 122, CT = 110, AF = 76, AS = 127, N = 9, PX = 102, RK = (i) => 160 + i * 11, ROW = (i) => 31 + i * 7;
      /* the three passes: in, puzzled, to the paper, reads, to the sink, takes a plate, washes, into the rack, back, tick, out */
      const Q = [[0.2, 0.9, 2.3, 2.8, 3.5, 4, 4.4, 5.3, 5.8, 6.3, 6.8, 7.8], [7.4, 7.9, 8.7, 9.1, 9.5, 9.8, 10.1, 10.6, 10.9, 11.25, 11.6, 12.4], [11.9, 12.3, 12.75, 13, 13.2, 13.4, 13.6, 13.85, 14.05, 14.3, 14.55, 99]];
      Q[2][10] = 14.6; Q[2][11] = 16; const HOLD = 15.3;
      const px = (q, t, i) => { const out = i === 2 ? HOLD : q[10]; return t < q[1] ? lerp(-18, 21, run1(t, q[0], q[1])) : t < q[2] ? 21 : t < q[3] ? lerp(21, AF, mov(t, q[2], q[3])) : t < q[4] ? AF : t < q[5] ? lerp(AF, AS, mov(t, q[4], q[5])) : t < q[8] ? AS : t < q[9] ? lerp(AS, AF, mov(t, q[8], q[9])) : t < out ? AF : lerp(AF, 222, run1(t, out, q[11])); };
      const walks = (q, t, i) => (t < q[1] || (t > q[2] && t < q[3]) || (t > q[4] && t < q[5]) || (t > q[8] && t < q[9]) || t > (i === 2 ? HOLD : q[10]));
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 118, "#EAF8F1", "#FFFFFF", "#D8EFE4");
        /* the window over the sink, a shelf with cups */
        pane(K, 100, 12, 46, 40); R(96, 52, 54, 3, "#DDB98D"); rbox(158, 34, 38, 4, "#DDB98D"); [162, 174, 186].forEach((x, i) => { rbox(x, 26, 7, 8, ["#BFF0D8", "#CFE0FF", "#E6DEFF"][i]); });
        /* the fridge with the paper on it */
        ell(K, 65, 120, 26, 2, SHD); rbox(42, 5, 46, 115, "#CFE3FA"); R(43, 6, 44, 2, "#EAF4FF"); R(43, 8, 2, 110, "#EAF4FF"); R(42, 78, 46, 1, OUTL); R(45, 120, 5, 2, OUTL); R(80, 120, 5, 2, OUTL); rbox(83, 44, 3, 22, "#FFFFFF"); rbox(83, 84, 3, 14, "#FFFFFF");
        R(48, 14, 33, 48, SHD); rbox(46, 12, 34, 49, "#FFFFFF"); [[62, 9]].forEach(([x, y]) => { rbox(x - 3, y, 7, 5, BLU); });
        for (let i = 0; i < 4; i++) { const y = ROW(i); rbox(49, y - 1, 6, 6, "#FFFFFF", "#8E9BB3"); R(58, y + 1, [17, 14, 18, 15][i], 2, "#C3CCDA"); const q = Q[i]; if (q && t > q[9]) tickS(K, 50, y - 1, run1(t, q[9], q[9] + 0.25)); }
        /* which plates have left the pile */
        const gone = Q.filter((q) => t >= q[5] + 0.1).length;
        /* the agents, behind the counter */
        const act = (q, i) => {
          if (t < q[0] || t > q[11]) return; const x = px(q, t, i), w = walks(q, t, i), pz = t > q[1] && t < q[2], sp = pz ? Math.floor((t - q[1]) * 3) % 2 : 0, o = { step: ft(t, w, 8), d: pz ? (sp ? 2 : -2) : t < q[2] ? 2 : 0 };
          if (pz) { o.unsure = 1; const b = Math.floor(t * 8) % 2; o.aR = [x + 15 + b, F - 40 - b]; }
          if (t > q[3] && t < q[4]) { o.d = -1 - (Math.floor(t * 5) % 2); o.up = 1; }
          if (t > q[4] && t < q[5]) o.d = 2; if (t > q[8] && t < q[9]) o.d = -2;
          /* a plate from the pile, the wash, into the rack */
          const a = q[5], b0 = q[6], c = q[7], e = q[8], pile = [PX, CT + 1 - (N - i) * 4], W = [AS + 1, CT + 1]; let pl8 = null;
          if (t >= a && t < b0) { const u = mov(t, a + 0.1, b0); o.d = -2; o.aL = [lerp(PX + 9, W[0] - 9, u), lerp(pile[1] + 1, W[1] + 1, u)]; pl8 = t > a + 0.1 ? [lerp(PX, W[0], u), lerp(pile[1], W[1], u), 0] : null; }
          if (t >= b0 && t < c) { const r = Math.sin(t * 16) * 2; o.happy = 1; o.aL = [W[0] - 9, W[1] + 1]; o.aR = [W[0] + 7 + r, W[1] - 1 + Math.round(Math.cos(t * 16) * 2)]; pl8 = [W[0], W[1], 1]; }
          if (t >= c && t < e) { const u = mov(t, c, e - 0.08), y = lerp(W[1], CT - 8, u) - Math.sin(u * Math.PI) * 6; o.d = 2; o.aR = [Math.min(lerp(W[0] + 8, RK(i) - 5, u), RK(i) - 5), y]; pl8 = [lerp(W[0], RK(i), u), y, u > 0.5 ? 2 : 1]; }
          const ok = q[9], tk = i === 2 ? 14.55 : q[10]; if (t > ok - 0.1 && t < tk) { const y = ROW(i) + 4; o.d = -2; o.up = 1; o.aL = [lerp(x - 13, 54 + run1(t, ok, ok + 0.25) * 4, cl((t - ok + 0.1) / 0.15)), y + 2]; }
          if (t > tk) { o.happy = 1; if (i === 2 && t < HOLD) o.d = 0; }
          ell(K, Math.round(x), F, 13, 1, SHD); robo(K, x, F, SK, o); if (o.aL && t > ok - 0.1 && t < tk) { seg1(K, [o.aL[0], o.aL[1] - 1], [o.aL[0] - 3, o.aL[1] - 5], OUTL, 3); seg1(K, [o.aL[0], o.aL[1] - 1], [o.aL[0] - 2, o.aL[1] - 4], BLU, 1); }
          return { x, o, pl8 };
        };
        const A = Q.map((q, i) => act(q, i));
        /* the tap, the pile in the sink, the counter */
        [[OUTL, 5], ["#C3CCDA", 3]].forEach(([c, w]) => { seg1(K, [149, CT + 2], [149, 97], c, w); seg1(K, [149, 97], [141, 97], c, w); seg1(K, [141, 97], [141, 100], c, w); });
        for (let i = 0; i < N - gone; i++) plate(K, PX + (i % 3 === 1 ? 1 : i % 3 === 2 ? -1 : 0), CT + 1 - (i + 1) * 4);
        const wet = Q.some((q) => t > q[6] && t < q[7]); if (wet) { R(140, 102, 3, 8, "#BFE3FA"); R(141, 102, 1, 8, "#FFFFFF"); }
        rbox(87, CT, 113, 5, "#DDB98D"); R(88, CT + 1, 112, 1, "#F2DDBD"); rbox(87, CT + 4, 113, 32, "#FFFBF2"); [[152, 0], [175, 1]].forEach(([x]) => { rbox(x, CT + 9, 20, 23, "#FFF3DC"); R(x + 8, CT + 12, 4, 2, "#A37853"); }); R(92, CT + 38, 108, 1, SHD);
        rbox(88, CT - 1, 60, 22, "#FFFFFF"); R(90, CT, 56, 1, "#FFFFFF"); R(89, CT + 17, 58, 3, "#DCE5F2"); R(92, CT + 4, 3, 9, "#EAF1FA");
        /* the rack */
        Q.forEach((q, i) => { if (t >= q[8] - 0.08) plateR(K, RK(i), CT - 8); }); R(152, CT - 2, 38, 3, OUTL); R(153, CT - 1, 36, 1, "#8FC3F7"); for (let i = 0; i < 4; i++) { R(154 + i * 11 - 1, CT - 8, 3, 7, OUTL); R(154 + i * 11, CT - 7, 1, 6, "#8FC3F7"); }
        /* the hands and the plate in front of the sink */
        A.forEach((a) => { if (!a || !a.pl8) return; const [x, y, m] = a.pl8, o = a.o; if (m === 0) plate(K, Math.round(x), Math.round(y)); else if (m === 1) plateF(K, x, y - 2); else plateR(K, x, y); [o.aL, o.aR].forEach((h) => { if (h) limb1(K, h); }); if (m === 1 && wet) { rbox(Math.round(o.aR[0]) - 3, Math.round(o.aR[1]) - 5, 7, 4, "#FFF1A8"); [[-11, 3], [-4, 7], [9, 6], [12, 1], [3, 9]].forEach(([dx, dy], j) => { const k = (t * 2 + j * 0.37) % 1; pxDisc(K, Math.round(x + dx), Math.round(y + dy - k * 3), k > 0.5 ? 2 : 1, "#EAF6FF"); }); } });
      }, (g) => {
        txt(g, 63 * 4, 23 * 4 + 5, L.p, { "text-anchor": "middle", "font-size": 18, "font-weight": 700, fill: OUTL });
        const A = Q.map(() => [mpl(g, L.f, { size: 18, fill: "#CFE0FF" }).g, mpl(g, L.o, { size: 18, fill: "#BFF0D8" }).g]);
        return (t) => { const up = Q.reduce((m, q, i) => { const o = i === 2 ? HOLD : q[10]; return Math.max(m, mov(t, o, o + 0.25) * (1 - mov(t, q[11] - 0.05, q[11] + 0.2))); }, 0); Q.forEach((q, i) => { const out = i === 2 ? HOLD : q[9] - 0.05, x = px(q, t, i), [a, b] = A[i]; if (t < out) popPut(a, t, q[1] + 0.1, Math.max(21, Math.round(x)) * 4, 69.5 * 4); else see(a, 0); const nx = Q[i + 1]; if (!nx || t < nx[7]) popPut(b, t, q[8] - 0.1, RK(i) * 4 + 4, (86 - Math.round(up * 17)) * 4); else see(b, 0); }); };
      });
    },
  };
  /* a tall white cook's hat; droop lets it hang to the side. x its middle, y the top of the head */
  const cook = (K, x, y, k = 0) => { const E = k < 0.5 ? [[0, -13 + k * 6, 7, 5], [-7, -9 + k * 3, 5, 5], [7, -9 + k * 3, 5, 5], [0, -7, 9, 4]] : [[0, -6, 9, 4], [8, -8 + k * 2, 6, 4], [15, -3 + k * 3, 6, 5]]; lump(K, E.map(([a, b, c, d]) => [x + a, y + b, c, d]), "#FFFFFF"); K.rbox(x - 10, y - 5, 21, 6, "#FFFFFF"); K.R(x - 9, y - 1, 19, 1, "#C9DBF0"); };
  SC.cake = {
    dur: 17, still: 16.2,
    build(svg, api) {
      const L = { s: "STATUS: COMPLETE", n: "npm test" }, F = 138, TB = 118, CX = 106, OX = 30, OY = 124, JX = 134;
      const O1 = 0.5, C1 = 0.8, C2 = 1.7, G0 = 2, G1 = 2.6, P0 = 3, P1 = 3.8, U0 = 4, U1 = 4.4, I1 = 4.9, I2 = 5.3, V1 = 5.8, SH1 = 6.7, J1 = 7.1, FG = 7.35, FO = 7.6, FJ = 8.25, PT = 8.45, PE = 9.7, B0 = 8.8, B1 = 9.6, S0 = 9.7, S1 = 11, D0 = 11, D1 = 11.8, X0 = 11.8, X1 = 12.25, X2 = 12.6, X3 = 12.9, X4 = 13.2, X5 = 14, X6 = 14.3, Z1 = 14.5, Z2 = 15.05;
      /* the cake: 0 in the oven, 1 on the table */
      const cpos = (t) => (t < B0 ? mov(t, C1, C2) : t < D0 ? 1 - mov(t, B0, B1) : mov(t, D0 + 0.15, D1)), at = (k) => (k < 0.5 ? [lerp(OX, 72, cl((k - 0.12) / 0.38)), lerp(OY, F + 1, cl(k / 0.2))] : [lerp(72, CX, cl((k - 0.5) / 0.3)), lerp(F + 1, TB, cl((k - 0.76) / 0.22))]);
      const second = (t) => t >= S0 + 0.6, dip = (t) => (second(t) ? 0 : mov(t, V1 - 0.2, V1 + 0.5));
      const HC = 20, capY = (t) => TB - HC - (second(t) ? 2 : 0);
      const cake = (K, x, f, d, done) => { x = Math.round(x); f = Math.round(f); const h = HC + (done ? 2 : 0), body = done ? "#EFCF97" : "#F8EBC6", crust = done ? "#D9AE72" : "#EBD6A0", ty = (i) => f - h + (done ? 0 : Math.round(d * 6 * Math.max(0, Math.cos((i / 15) * 1.57)))) + (Math.abs(i) > 17 ? 1 : 0);
        for (let i = -19; i <= 19; i++) { const y = ty(Math.max(-18, Math.min(18, i))), e = Math.abs(i) === 19; K.R(x + i, y - (e ? 0 : 1), 1, f - y + 1 + (e ? -1 : 0), OUTL); if (e) continue; K.R(x + i, y, 1, f - y, body); K.R(x + i, f - 8, 1, 3, "#CDB8FF"); K.R(x + i, f - 2, 1, 2, crust); const dr = [4, 5, 7, 7, 5, 4, 4, 6, 8, 8, 6, 4][((i + 24) % 12)]; K.R(x + i, y, 1, dr, "#FFFFFF"); K.R(x + i, y + dr, 1, 1, "#D8E2F0"); }
        [-13, 13].concat(done ? [-6, 6] : []).forEach((i) => { const y = ty(i) - 2; pxDisc(K, x + i, y, 2, OUTL); pxDisc(K, x + i, y, 1, BLU); }); };
      /* the wooden tester: x, the top of its handle, k how much batter */
      const tester = (K, x, y, k) => { x = Math.round(x); y = Math.round(y); K.R(x - 2, y + 4, 5, 40, OUTL); K.R(x - 1, y + 4, 3, 39, "#EBCFA3"); K.R(x + 1, y + 4, 1, 39, "#CDA173"); pxDisc(K, x, y + 3, 4, OUTL); pxDisc(K, x, y + 3, 3, "#DDB98D"); K.R(x - 1, y + 1, 1, 2, "#FFF1D8");
        if (k) { const E = [[0, 27, 4, 4], [-1, 34, 5, 5], [1, 41, 5, 4], [3, 30, 3, 3]].map(([a, b, c, d]) => [x + a, y + b, c, d]); lump(K, E, "#FBE9B0"); K.R(x - 3, y + 31, 2, 4, "#FFFFFF"); K.R(x + 2, y + 44, 3, 5, OUTL); K.R(x + 3, y + 44, 1, 4, "#FBE9B0"); } };
      /* where the tester's top is, and who has it: the person's hand is 10 below it */
      const HOLDS = [CX + 12, 44], IN = [CX + 12, 63], JR = [JX + 3, 74], WALK = (t) => lerp(224, 148, mov(t, P0, P1));
      const tst = (t) => { const pxx = WALK(t); if (t < U0) return [pxx - 9, 74, 0]; if (t < U1) { const u = mov(t, U0, U1); return [lerp(139, HOLDS[0], u), lerp(74, HOLDS[1], u), 0]; } if (t < I1) return [HOLDS[0], lerp(HOLDS[1], IN[1], mov(t, U1 + 0.05, I1)), 0]; if (t < I2) return [IN[0], IN[1] + (Math.floor(t * 8) % 2), 0]; if (t < SH1) return [HOLDS[0], lerp(IN[1], 40, mov(t, I2, V1)), 1]; if (t < J1) { const u = mov(t, SH1, J1); return [lerp(HOLDS[0], JR[0], u), lerp(40, JR[1], u), u > 0.8 ? 0 : 1]; } if (t < X0 + 0.2) return [JR[0], JR[1], 0];
        if (t < X1) { const u = mov(t, X0 + 0.2, X1); return [lerp(JR[0], HOLDS[0], u), lerp(JR[1], HOLDS[1], u), 0]; } if (t < X2) return [HOLDS[0], lerp(HOLDS[1], IN[1], mov(t, X1, X2)), 0]; if (t < X3) return [IN[0], IN[1] + (Math.floor(t * 8) % 2), 0]; if (t < X5) return [HOLDS[0], lerp(IN[1], 40, mov(t, X3, X4)), 0]; const u = mov(t, X5, X6); return [lerp(HOLDS[0], JR[0], u), lerp(40, JR[1], u), 0]; };
      /* the flag: foot of its pole, which side the cloth flies to, how much of it is there */
      const FP = 60, flag = (t) => { const c = capY(t) + 3, ON = [CX - 6, c]; if (t < G0) return null; if (t < G1) { const u = mov(t, G0 + 0.2, G1); return [lerp(88, ON[0], u), lerp(112, c, u), -1, pop(t, G0)]; } if (t < FG) return [ON[0], c + dip(t) * 5, -1, 1]; const JF = [JX - 2, 112]; if (t < FJ) { const u = mov(t, FO, FJ - 0.1); return [lerp(ON[0], JF[0], u), lerp(c + 5, JF[1], u) - Math.sin(u * Math.PI) * 16 - (u < 0.02 ? 0 : 0), -Math.cos(u * Math.PI), 1]; } if (t < Z1) return [...JF, 1, 1]; const u = mov(t, Z1, Z2); return [lerp(JF[0], ON[0], u), lerp(JF[1], c, u) - Math.sin(u * Math.PI) * 14, Math.cos(u * Math.PI), 1]; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 124, "#FFF9E8", "#FFFDF6", "#F6ECD2", ["#E4EEF6", "#CFDDEA"]);
        pane(K, 150, 12, 40, 34); R(146, 46, 48, 3, "#DDB98D");
        /* the clock over the oven: no numbers */
        { const cx = 31, cy = 24, a = t < S0 ? 0.2 : t < S1 ? 0.2 + Math.PI * 6 * mov(t, S0, S1) : 0.2 + Math.PI * 6; pxDisc(K, cx, cy, 15, OUTL); pxDisc(K, cx, cy, 14, BLU); pxDisc(K, cx, cy, 12, "#FFFFFF"); for (let i = 0; i < 12; i++) { const q = (i * Math.PI) / 6; P(cx + Math.round(Math.sin(q) * 10), cy - Math.round(Math.cos(q) * 10), "#8E9BB3"); } seg1(K, [cx, cy], [cx + Math.sin(a / 12 + 1.9) * 6, cy - Math.cos(a / 12 + 1.9) * 6], OUTL, 2); seg1(K, [cx, cy], [cx + Math.sin(a) * 9, cy - Math.cos(a) * 9], "#4F6FD8", 1); pxDisc(K, cx, cy, 1, OUTL); }
        /* the oven */
        const open = Math.max(Math.min(mov(t, 0.35, C1), 1 - mov(t, C2 - 0.4, C2)), Math.min(mov(t, PT, B0 + 0.1), 1 - mov(t, B1 - 0.1, B1 + 0.25)), Math.min(mov(t, D0 - 0.2, D0 + 0.15), 1 - mov(t, D1 - 0.4, D1))), hot = t < 0.4 || (t > B1 && t < D0), inO = cpos(t) < 0.12;
        ell(K, 31, F + 1, 32, 2, SHD); rbox(2, 74, 58, 64, "#A9C6F0"); R(3, 75, 56, 2, "#DCEAFC"); rbox(0, 70, 62, 6, "#FFFFFF"); [12, 24, 38, 50].forEach((x) => { pxDisc(K, x, 82, 3, OUTL); pxDisc(K, x, 82, 2, "#FFFFFF"); P(x, 81, OUTL); });
        rbox(7, 89, 48, 42, "#8FB4EA"); rbox(10, 95, 42, 32, open > 0.3 || hot ? "#FFF3B8" : "#EAF4FF"); if (hot) R(11, 122, 40, 3, "#FFE36B"); R(11, OY + 1, 40, 1, "#8E9BB3");
        const [cxx, cyy] = at(cpos(t)); if (cpos(t) < 0.35) { cake(clip(K, 11, 80, 200, 150), cxx, cyy, dip(t) * (t > B0 ? 1 : 0), second(t)); }
        if (open < 0.1) { R(14, 98, 2, 8, "#FFFFFF"); R(17, 98, 1, 5, "#FFFFFF"); rbox(16, 90, 30, 3, "#FFFFFF"); } else { const h = Math.round(open * 7); poly(K, [[7, 130], [54, 130], [58, 130 + h], [3, 130 + h]], "#C9DDF8"); }
        /* the table with the glass of water */
        ell(K, 113, F + 2, 32, 2, SHD); [86, 135].forEach((x) => rbox(x, TB + 3, 5, F - TB - 1, "#DDB98D")); rbox(81, TB, 64, 5, "#EBCFA3"); R(82, TB + 1, 62, 1, "#FFF1D8");
        /* the person, from the right */
        const X = Math.round(WALK(t)), wk = t > P0 && t < P1, Y = 74 - (wk && Math.floor(t * 7) % 2 ? 1 : 0), n = "kelC", tp = tst(t), T0 = [X + 5, Y + 45], fg = flag(t), rest = [X - 2, 124];
        const good = t > X4, look0 = t > PT && t < PE ? -1 : -1; ell(K, X + 18, F, 17, 2, SHD); fig(K, n, X, Y, look0, t > X4 && t < X5 ? 1 : 0); if (!(t > V1 && t < B1)) smile(K, n, X, Y); else { R(X + 10, Y + 25, 16, 7, tint(n, 8, 10)); R(X + 14, Y + 28, 8, 2, "#9E5650"); }
        /* the flag's pole goes behind the cake's top */
        const pole = (Q) => { if (!fg) return; const [x, y, , k] = fg, h = Math.round(FP * k); Q.R(Math.round(x) - 1, Math.round(y) - h, 3, h, OUTL); Q.R(Math.round(x), Math.round(y) - h + 1, 1, h - 1, "#EBCFA3"); };
        const cloth = () => { if (!fg) return; const [x, y, s, k] = fg, w = Math.max(3, Math.round(50 * Math.abs(s) * k)), y0 = Math.round(y - FP * k), x0 = Math.round(x) + (s < 0 ? -w - 1 : 2); if (k < 0.3) return; R(x0, y0, w, 13, OUTL); R(x0 + 1, y0 + 1, w - 2, 11, "#FFFFFF"); R(x0 + 1, y0 + 10, w - 2, 2, "#CFE0FF"); };
        const cakeOn = cpos(t) >= 0.35, inJar = fg && t >= FJ - 0.12 && t < Z1 + 0.1;
        if (!inJar) pole(K); const tj = (t >= J1 - 0.12 && t < X0 + 0.2) || t > X6 - 0.1;
        if (!tj) tester(K, tp[0], tp[1], tp[2]);
        /* the glass, with what stands in it */
        if (inJar) pole(K); if (tj) tester(K, tp[0], tp[1], 0); rbox(JX - 7, 101, 15, 18, "rgba(207,232,252,0.75)"); R(JX - 6, 107, 13, 11, "rgba(143,195,247,0.55)"); R(JX - 6, 107, 13, 1, "#FFFFFF"); R(JX - 5, 103, 1, 13, "#FFFFFF");
        /* the agent */
        const kc = cpos(t), moving = (t > C1 && t < C2) || (t > B0 && t < B1) || (t > D0 && t < D1), ax = kc < 0.5 ? lerp(66, 72, kc * 2) : lerp(72, 72, kc), sad = t > V1 + 0.1 && t < X4, dr = t < X4 ? mov(t, V1, V1 + 0.5) : 1 - mov(t, X4, X4 + 0.3), o = { d: kc > 0.5 ? 2 : -2, unsure: sad && !moving && t < D1, happy: (t > G1 && t < P1) || t > X4 + 0.1 };
        if (moving) { o.aL = [Math.min(cxx - 14, ax - 6), Math.min(cyy - 7, F - 11)]; o.aR = [Math.min(cxx + 14, ax + 34), Math.min(cyy - 7, F - 11)]; if (kc < 0.45) { o.aR = [Math.max(ax + 2, cxx + 16), F - 12]; } if (kc > 0.55) { o.aL = [Math.min(cxx - 15, ax + 2), F - 12]; o.aR = [Math.min(cxx + 14, ax + 26), cyy - 6]; } }
        if (t > G0 && t < G1 + 0.1) o.aR = [fg[0] - 1, fg[1] - 7]; if (t > S0 && t < S1) { o.d = -2; o.unsure = 0; }
        ell(K, Math.round(ax), F, 13, 1, SHD); robo(K, ax, F, SK, o); R(Math.round(ax) - 3, F - 49, 7, 8, "#FFFFFF"); cook(K, Math.round(ax), F - 41, dr);
        if (cakeOn) cake(K, cxx, cyy, dip(t) * (second(t) ? 0 : 1), second(t)); if (moving && kc >= 0.35) { [o.aL, o.aR].forEach((h) => limb1(K, h)); }
        cloth();
        /* the person's arm: tester, flag, the way back to the oven */
        let h = rest; const g = [tp[0], tp[1] + 11]; if (t < SH1 || (t >= SH1 && t < J1) || (t > X0 + 0.2 && t < X6)) h = g; else if (t < FG) { const u = mov(t, J1, FG); h = [lerp(JR[0], CX - 4, u), lerp(JR[1] + 11, 82, u)]; } else if (t < FJ) h = [fg[0] + 2, fg[1] - 18]; else if (t < PT + 0.2) { const u = mov(t, FJ, PT + 0.2); h = [lerp(JX, X - 14, u), lerp(94, 106, u)]; } else if (t < PE) h = [X - 14 - (Math.floor(t * 5) % 2) * 2, 106]; else if (t < PE + 0.3) { const u = mov(t, PE, PE + 0.3); h = [lerp(X - 14, rest[0], u), lerp(106, rest[1], u)]; } else if (t > X0 - 0.2 && t <= X0 + 0.2) { const u = mov(t, X0 - 0.2, X0 + 0.2); h = [lerp(rest[0], JR[0], u), lerp(rest[1], JR[1] + 11, u)]; } else if (t >= X6 && t < Z1) { const u = mov(t, X6, Z1); h = [lerp(JR[0], JX, u), lerp(JR[1] + 11, 94, u)]; } else if (t >= Z1 && t < Z2 + 0.15) h = [fg[0] + 2, fg[1] - 18]; else if (t >= Z2 + 0.15) { const u = mov(t, Z2 + 0.15, Z2 + 0.45); h = [lerp(CX - 4, rest[0], u), lerp(capY(t) - 15, rest[1], u)]; }
        armW(K, n, T0, h); if (t > FJ && t < PE) R(Math.round(h[0]) - 8, Math.round(h[1]) - 2, 5, 3, OUTL), R(Math.round(h[0]) - 7, Math.round(h[1]) - 1, 5, 1, tint(n, 8, 10));
        /* the first cake's steam, the clean tester's sparkle */
        if ((t > C2 && t < U1) || (t > D1 && t < X1)) [-8, 4].forEach((a, i) => { const k = (t * 0.7 + i * 0.5) % 1; puff(K, CX + a + Math.sin(k * 6) * 2 + 14, TB - HC - 6 - k * 12, k > 0.6 ? 1 : 2); });
        if (t > X4 && (t < X5 || t > Z2 + 0.4)) { const a = Math.floor(t * 4) % 2; (t < X5 ? [[-8, 40], [-7, 24], [-10, 8]] : [[-9, 12], [9, 8], [-8, 22]]).forEach(([dx, dy], i) => { if ((i + a) % 2 || i === 0) plus(K, tp[0] + dx, tp[1] + dy, "#3FB487"); }); }
      }, (g) => {
        const T = txt(g, 0, 0, L.s, { "text-anchor": "middle", "font-size": 18, "font-weight": 700, fill: OUTL }), W = el("g", {}, g); W.appendChild(T); const N = mpl(g, L.n, { size: 18, fill: "#BFF0D8" }).g;
        return (t) => { const f = flag(t); if (!f || f[3] < 0.5 || Math.abs(f[2]) < 0.6) see(W, 0); else { see(W, 1); const [x, y, s, k] = f, w = 50 * Math.abs(s) * k, cx = Math.round(x) + (s < 0 ? -w / 2 - 1 : w / 2 + 2); put(W, cx * 4 + 2, (Math.round(y - FP * k) + 6) * 4 + 6, Math.abs(s) * k, k); } const p = tst(t); if ((t > FO && t < X1) || (t > X5 && t < Z1 + 0.35)) see(N, 0); else popPut(N, t, t < FO ? P1 + 0.1 : t < X5 + 0.01 ? X1 : Z1 + 0.35, Math.round(p[0]) * 4 + 2 + (t < U0 ? 0 : 0), (Math.round(p[1]) - 6) * 4); };
      });
    },
  };
  /* the list: twelve lines in two rows, n of them ticked, seen from the front */
  const OPEN = [3, 8], done = (i, n) => !OPEN.includes(i) && i - OPEN.filter((o) => o < i).length < n;
  const list12 = (K, x, y, big, n) => {
    const { R, rbox } = K; x = Math.round(x); y = Math.round(y);
    if (!big) { rbox(x - 8, y - 10, 17, 20, "#FFFFFF"); for (let i = 0; i < 12; i++) { const a = x - 6 + (i > 5 ? 8 : 0), b = y - 8 + (i % 6) * 3; R(a, b, 2, 2, done(i, n) ? "#2E9E6B" : "#C3CCDA"); R(a + 3, b, 3, 1, "#C3CCDA"); } return; }
    R(x - 13, y - 17, 29, 38, SHD); rbox(x - 15, y - 19, 30, 38, "#FFFFFF"); for (let i = 0; i < 12; i++) { const a = x - 13 + (i > 5 ? 14 : 0), b = y - 16 + (i % 6) * 6; if (!done(i, n)) R(a - 1, b - 1, 14, 7, "#FFF1A8"); rbox(a, b, 5, 5, "#FFFFFF", done(i, n) ? "#8E9BB3" : OUTL); R(a + 7, b + 2, 5, 1, "#A9B4C6"); if (done(i, n)) { R(a + 1, b + 1, 3, 3, "#BFF0D8"); [[0, 2], [1, 3], [2, 2], [3, 1], [4, 0]].forEach(([p, q]) => R(a + p, b + q, 2, 1, "#2E9E6B")); } }
  };
  SC.carousel = {
    dur: 15, still: 14.2,
    build(svg, api) {
      const L = { a: "10 passes", b: "read the diff" }, CX = 72, F = 138, RX = 42, PY = 121, T0 = 0.2, DUR = [1.45, 1.25, 1.05, 0.9, 0.75, 0.65, 0.55, 0.5, 0.5, 0.5];
      const PT = DUR.reduce((a, d) => a.concat((a.length ? a[a.length - 1] : T0) + d), []), T10 = PT[9], LV = T10 + 0.04, STOP = LV + 0.2, W0 = STOP + 0.6, W1 = W0 + 1, G1 = W1 + 0.45, B1 = G1 + 0.8, S1 = B1 + 0.35, PH = -0.223;
      /* rounds done, exact at every punch */
      const rounds = (t) => { t = Math.min(t, STOP); if (t <= T0) return 0; let a = T0; for (let i = 0; i < 10; i++) { if (t <= PT[i]) return i + (t - a) / DUR[i]; a = PT[i]; } if (t < LV) return 10 + (t - T10) / DUR[9]; const u = (t - LV) / (STOP - LV); return 10.08 + 0.2 * (1 - (1 - u) * (1 - u)); };
      const SQ = (i) => 128 + i * 7, SY = 72, holes = (t) => PT.filter((p) => t >= p).length;
      /* the conductor walks along under the strip, square by square, then to the lever */
      const stand = (i) => 158 + i * 1.1, along = (f) => (t) => { let x = f(0); for (let i = 0; i < 9; i++) { const a = PT[i] + 0.08, b = Math.min(PT[i + 1] - 0.12, a + 0.3); if (t >= a) x = lerp(f(i), f(i + 1), mov(t, a, b)); } return x; }, cond = along(stand), hnd = along(SQ);
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 116, "#EAF1FF", "#FFFFFF", "#D9E3F8"); pane(K, 142, 8, 42, 32); R(138, 40, 50, 3, "#DDB98D");
        const n = rounds(t), a = (n + PH) * Math.PI * 2, hx = CX + Math.sin(a) * 27, hz = Math.cos(a), s0 = Math.cos(a), sx = Math.abs(s0) < 0.32 ? (s0 < 0 ? -0.5 : 0.5) : Math.max(-1, Math.min(1, s0 * 1.6)), stop = t >= STOP, run = t > T0 && !stop, jolt = stop ? Math.exp(-(t - STOP) * 4) * Math.sin((t - STOP) * 16) : 0;
        /* the platform */
        ell(K, CX, PY + 17, RX + 8, 5, SHD); ell(K, CX, PY + 12, RX + 4, 7, OUTL); ell(K, CX, PY + 11, RX + 3, 7, MND); R(CX - RX - 4, PY + 1, RX * 2 + 9, 11, OUTL); R(CX - RX - 3, PY + 1, RX * 2 + 7, 11, MNT); ell(K, CX, PY + 11, RX + 3, 6, MNT);
        for (let i = 0; i < 12; i++) { const q = a + (i * Math.PI) / 6; if (Math.cos(q) > 0.1) { const x = Math.round(CX + Math.sin(q) * (RX + 2)), y = Math.round(PY + 5 + Math.cos(q) * 6); R(x - 1, y, 3, 6, "#FFFFFF"); } }
        ell(K, CX, PY, RX + 4, 7, OUTL); ell(K, CX, PY, RX + 3, 6, MNL); ell(K, CX, PY, RX - 4, 4, "#E3F9EE");
        /* the horse and its rider */
        const bob = run ? Math.round(Math.sin(a * 2) * 1.5) : 0, foot = PY + 1 + Math.round(hz * 3), HY = foot - 19 + bob, q = (x) => hx + x * sx, ticks = holes(t), took = t >= G1 - 0.1;
        const rider = () => {
          const ps = Math.round(q(17)); R(ps - 1, 46, 3, foot - 46, OUTL); R(ps, 46, 1, foot - 47, "#CDB8FF"); R(ps - 2, foot - 1, 5, 2, OUTL);
          const rx = Math.round(q(-5) + jolt * 3), rf = HY + 7, tick = PT.some((p) => t > p - 0.12 && t < p + 0.12), wr = Math.floor(t * 8) % 2, o = { d: stop ? 0 : sx > 0 ? 1 : -1 };
          const li = [rx - 11, rf - 13]; o.aL = took ? [rx - 14, rf - 9] : [li[0] - 5, li[1] + 8]; o.aR = stop ? [rx + 17, rf - 36] : [rx + 2 + wr, rf - 11 + (tick ? 1 : 0)]; if (stop && t < STOP + 1.2) o.up = 1;
          robo(K, rx, rf, SK, o);
          if (!took) { list12(K, li[0], li[1], 0, ticks); limb1(K, [li[0] - 7, li[1] + 9]); }
          const h = o.aR; if (stop) { seg1(K, [h[0], h[1] - 2], [h[0], h[1] - 12], OUTL, 4); seg1(K, [h[0], h[1] - 2], [h[0], h[1] - 11], "#FFDF45", 2); limb1(K, h); } else { seg1(K, [h[0], h[1]], [h[0] - 4, h[1] - 4], OUTL, 3); seg1(K, [h[0], h[1]], [h[0] - 3, h[1] - 3], "#FFDF45", 1); limb1(K, h); }
          /* the wooden horse */
          const W = "#EBCFA3", W2 = "#D9B27C", leg = (x, y, lift) => { poly(K, [[q(x), HY + 8], [q(x + 5), HY + 8], [q(x + 5 + lift), y], [q(x + 1 + lift), y]], W); poly(K, [[q(x + 1 + lift), y - 2], [q(x + 5 + lift), y - 2], [q(x + 5 + lift), y], [q(x + 1 + lift), y]], "#8F6A48"); };
          leg(-17, foot - 1, -2); leg(12, foot - 4, 6); leg(-10, foot - 2, 1); leg(6, foot - 3, 3);
          poly(K, [[q(-19), HY + 1], [q(-24), HY + 3], [q(-26), HY + 11], [q(-22), HY + 13], [q(-19), HY + 7]], "#B69CFF");
          poly(K, [[q(-20), HY], [q(-15), HY - 3], [q(10), HY - 2], [q(16), HY - 14], [q(21), HY - 18], [q(31), HY - 13], [q(31), HY - 8], [q(23), HY - 8], [q(19), HY + 3], [q(17), HY + 9], [q(-16), HY + 9], [q(-20), HY + 6]], W); poly(K, [[q(-17), HY + 6], [q(16), HY + 6], [q(15), HY + 8], [q(-15), HY + 8]], W2, null);
          poly(K, [[q(10), HY - 2], [q(14), HY - 14], [q(19), HY - 19], [q(20), HY - 14], [q(16), HY - 6], [q(13), HY - 1]], "#B69CFF"); P(q(25), HY - 13, OUTL); P(q(25), HY - 12, OUTL); poly(K, [[q(19), HY - 18], [q(21), HY - 22], [q(23), HY - 17]], W);
          poly(K, [[q(-13), HY - 3], [q(4), HY - 3], [q(2), HY + 3], [q(-11), HY + 3]], BLU); seg1(K, [q(-5), HY], [q(-3), HY + 8], OUTL, 5); seg1(K, [q(-5), HY], [q(-3), HY + 8], SK.c, 3); pxDisc(K, q(-2), HY + 9, 3, OUTL); pxDisc(K, q(-2), HY + 9, 2, SK.l);
        };
        const pole = () => { rbox(CX - 7, 44, 15, PY - 42, "#FFFFFF"); R(CX - 5, 45, 3, PY - 45, MNL); R(CX + 2, 45, 3, PY - 45, "#E6DEFF"); [58, 80, 102].forEach((y) => { rbox(CX - 8, y, 17, 4, BLU); }); };
        if (hz < 0) { rider(); pole(); } else { pole(); rider(); }
        /* the round roof with its scallops */
        poly(K, [[CX, 14], [CX + 20, 21], [CX + 38, 31], [CX + 49, 43], [CX - 49, 43], [CX - 38, 31], [CX - 20, 21]], "#FFFFFF"); for (let i = 0; i < 12; i++) { const u = a + (i * Math.PI) / 6, v = u + Math.PI / 12; if (Math.cos(u) > 0 || Math.cos(v) > 0) { const x0 = CX + Math.sin(u) * 48, x1 = CX + Math.sin(v) * 48; if (Math.cos(u) > -0.1 && Math.cos(v) > -0.1) poly(K, [[CX, 15], [CX + (x0 - CX) * 0.8, 31], [x0, 42], [x1, 42], [CX + (x1 - CX) * 0.8, 31]], MNT, null); } }
        [[0, 14, 20, 21], [20, 21, 38, 31], [38, 31, 49, 43]].forEach(([p, y, r2, y2]) => { [1, -1].forEach((k) => seg1(K, [CX + k * p, y], [CX + k * r2, y2], OUTL, 1)); }); R(CX - 50, 42, 101, 6, OUTL); R(CX - 49, 43, 99, 4, BLU); for (let i = 0; i < 11; i++) { const x = CX - 45 + i * 9; pxDisc(K, x, 48, 5, OUTL); pxDisc(K, x, 48, 4, i % 2 ? "#FFFFFF" : MNL); } R(CX - 49, 43, 99, 4, BLU); for (let i = 0; i < 9; i++) R(CX - 42 + i * 10, 44, 4, 2, (i + (run ? Math.floor(t * 6) : 0)) % 2 ? "#FFF3B8" : "#A9BFFF"); pxDisc(K, CX, 11, 4, OUTL); pxDisc(K, CX, 11, 3, "#FFDF45");
        /* the lever, joined to the carousel */
        const pull = mov(t, LV, STOP), lx = 138, lt = [lerp(131, 150, pull), lerp(109, 109, pull)]; 
        /* the strip on its two posts */
        [124, 198].forEach((x) => { R(x - 1, 68, 3, F - 66, OUTL); R(x, 69, 1, F - 68, "#C3CCDA"); }); rbox(124, SY - 2, 75, 12, "#FFFFFF"); for (let i = 0; i < 10; i++) { const x = SQ(i) - 2; if (i < holes(t)) { box(x, SY + 1, 6, 6, "#3E55B4"); } else box(x, SY + 1, 6, 6, "#FFFFFF", "#8E9BB3"); }
        const cx = cond(t), wk = PT.slice(0, 9).some((p, i) => t > p + 0.08 && t < Math.min(PT[i + 1] - 0.12, p + 0.38)), i = Math.min(9, holes(t)), hit = PT.some((p) => t > p - 0.08 && t < p + 0.08), atL = mov(t, PT[8] + 0.1, PT[8] + 0.35), hd = hnd(t) + 1, lft = hd <= cx, down = mov(t, STOP + 0.1, STOP + 0.45);
        const base = () => { rbox(lx - 7, F - 5, 15, 7, BLU); R(lx - 6, F - 4, 13, 1, "#A9BFFF"); seg1(K, [lx, F - 6], lt, OUTL, 5); seg1(K, [lx, F - 6], lt, "#C3CCDA", 3); pxDisc(K, Math.round(lt[0]), Math.round(lt[1]), 5, OUTL); pxDisc(K, Math.round(lt[0]), Math.round(lt[1]), 4, "#FFDF45"); P(Math.round(lt[0]) - 1, Math.round(lt[1]) - 2, "#FFFFFF"); };
        base();
        { const hs = [hd, SY + 14 - (hit ? 3 : 0)], o = { step: ft(t, wk || (t < 1.4 && t < T0), 8), d: t < T10 ? 2 : -2, up: t < T10 ? 1 : 0, happy: t > STOP + 0.3 }; if (lft) o.aL = hs; else { o.aR = [lerp(hs[0], cx + 14, down), lerp(hs[1], F - 9, down)]; if (atL > 0) o.aL = [lerp(cx - 13, lt[0] + 1, atL), lerp(F - 8, lt[1], atL)]; }
          ell(K, Math.round(cx), F, 13, 1, SHD); robo(K, cx, F, LI, o); R(Math.round(cx) - 3, F - 49, 7, 8, "#FFFFFF"); const c = Math.round(cx); [[0, 0]].forEach(() => { K.vgrad(c - 3, F - 49, 7, 8, "#F4F8FF", "#F4F8FF", 2); }); rbox(c - 9, F - 47, 19, 7, BLU); R(c - 8, F - 46, 17, 1, "#A9BFFF"); rbox(c - 12, F - 42, 25, 3, "#3E55B4"); pxDisc(K, c, F - 44, 1, "#FFDF45");
          { const [u, v] = (lft ? o.aL : o.aR).map(Math.round); rbox(u - 3, v - 5, 7, 5, "#C3CCDA"); R(u, v - 7, 1, 3, OUTL); pxDisc(K, u, v + 1, 3, OUTL); pxDisc(K, u, v + 1, 2, LI.l); } if (atL >= 1) { pxDisc(K, Math.round(lt[0]) + 1, Math.round(lt[1]) + 1, 3, OUTL); pxDisc(K, Math.round(lt[0]) + 1, Math.round(lt[1]) + 1, 2, LI.l); } if (hit) { plus(K, SQ(i > 0 ? i - 1 : 0) + 5, SY - 6, BLU); } }
        /* the person: takes the list, sits down on the edge, reads */
        if (t > W0) { const nn = "oscR", wkp = t < W1, up = Math.floor(t * 7) % 2, x = t < W1 ? lerp(-40, 20, run1(t, W0, W1)) : t < G1 ? 20 : lerp(20, 28, mov(t, G1, B1)), sit = mov(t, B1 - 0.35, B1), X = Math.round(x), riderL = [Math.round(q(-5)) - 11, HY + 7 - 13], big = [16, 98];
          if (sit < 0.5) { const Y = F - 64 - (wkp && up ? 1 : 0) + Math.round(sit * 6); ell(K, X + 18, F + 1, 17, 2, SHD); fig(K, nn, X, Y, t < G1 ? 1 : -1); const u = mov(t, W1, G1 - 0.1), v = mov(t, G1, B1 - 0.35), rest = [X + 37, Y + 53]; if (t < G1 - 0.1) armW(K, nn, [X + 31, Y + 45], [lerp(rest[0], riderL[0] - 6, u), lerp(rest[1], riderL[1] + 6, u)]); else { const c = [lerp(riderL[0], big[0] + 3, v), lerp(riderL[1], big[1] + 8, v) + Math.sin(v * Math.PI) * 26], r = v < 0.5, p = [c[0] + (r ? -6 : 7), c[1] + 6]; list12(K, c[0], c[1], 0, 10); armW(K, nn, [X + (r ? 31 : 5), Y + 45], p); } }
          else { const st = 123, Y = st - 51; ell(K, X + 18, F + 4, 17, 2, SHD); sitP(K, nn, X, st, F + 4, -1, 0); const p = [big[0] + 9, big[1] + 21]; list12(K, big[0], big[1], 1, 10); armW(K, nn, [X + 5, Y + 45], p); armW(K, nn, [X + 31, Y + 45], [X + 34, st + 3]); } }
      }, (g) => {
        const A = mpl(g, L.a, { size: 20, fill: "#E6DEFF" }).g, B = mpl(g, L.b, { size: 19, fill: "#BFF0D8" }).g;
        return (t) => { popPut(A, t, 0.5, 161 * 4, 63 * 4); popPut(B, t, S1, 45 * 4, 63 * 4); };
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
