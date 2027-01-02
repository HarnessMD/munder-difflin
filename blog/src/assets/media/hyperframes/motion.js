/* Bright coded scenes for "HyperFrames turns web code into video". Vanilla JS, no library.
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
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, step lifts one foot */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, unsure = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28; /* a hand held high goes up behind the head, so the arm never crosses the face */ if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); if (o.apr) { R(cx - 7, foot - 18, 15, 12, "#FFFFFF"); R(cx - 7, foot - 7, 15, 1, "#D9DCE4"); R(cx - 4, foot - 12, 9, 1, "#D9DCE4"); } R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  const MI = { c: "#7FD8AE", l: "#DDF7EA" };
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, YE = { c: "#FFD978", l: "#FFF3CC" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  /* an arm with a bent elbow, so it goes round a face or a chin */
  const arm2 = (K, n, a, e, b) => { [[OUTL, 7], [tint(n, 6, 21), 5]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); hand(K, n, b); };
  /* a small office agent, 19 wide and 31 high */
  const mini = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 5, foot - 10], b = to || [cx + k * 9, foot - 6]; seg1(K, a, b, OUTL, 4); seg1(K, a, b, C.c, 2); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, OUTL); R(Math.round(b[0]) - 1, Math.round(b[1]) - 1, 3, 3, C.l); };
    [cx - 5, cx + 1].forEach((x, i) => rbox(x, foot - 5 - (step === i + 1 ? 1 : 0), 5, 5, C.c)); const hi = (q) => q && q[1] < foot - 18; if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 6, foot - 13, 13, 10, C.c); R(cx, foot - 30, 1, 4, OUTL); rbox(cx - 2, foot - 32, 5, 4, "#FFCA54"); rbox(cx - 9, foot - 26, 19, 15, C.c); R(cx - 8, foot - 25, 17, 1, C.l); R(cx - 7, foot - 24, 15, 11, "#FFFFFF");
    [cx - 4 + d, cx + 3 + d].forEach((x) => { if (happy) { P(x - 1, foot - 19, OUTL); P(x, foot - 20, OUTL); P(x + 1, foot - 20, OUTL); P(x + 2, foot - 19, OUTL); } else R(x, foot - 21 - up, 2, 3, OUTL); });
    R(cx - 1 + d, foot - 15, 3, 1, OUTL); P(cx - 2 + d, foot - 16, OUTL); P(cx + 2 + d, foot - 16, OUTL); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  /* a smooth line through some points */
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  /* the same painter, moved */
  const shft = (K, dx, dy) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { K.R(x + dx, y + dy, w, h, this.fillStyle); } });
  /* the same painter, leaning: rows above y0 slide sideways, k to the right for each row */
  const lean = (K, y0, k) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = 0; j < h; j++) K.R(x + Math.round(Math.max(0, y0 - y - j) * k), y + j, w, 1, this.fillStyle); } });
  /* puffs of steam going up: x, y where they start, n how many, h how far */
  const steam = (K, t, x, y, n, h, c = "#FFFFFF", s = 1) => { for (let i = 0; i < n; i++) { const k = (t * 0.55 + i / n) % 1; if (k < 0.93) pxDisc(K, Math.round(x + Math.sin(k * 6 + i * 2) * 3), Math.round(y - k * h), Math.max(1, Math.round((1 + Math.sin(k * Math.PI) * 2) * s)), c); } };
  /* a mug: x its middle, f its foot */
  const mug = (K, x, f, c = "#FFFFFF") => { x = Math.round(x); f = Math.round(f); K.rbox(x + 3, f - 7, 6, 5, c); K.R(x + 5, f - 5, 2, 1, "#EAF6FF"); K.rbox(x - 4, f - 9, 9, 9, c); K.R(x - 3, f - 8, 7, 2, "#A87052"); };
  /* the person of this page: a cast member in a blue jumper */
  { const p = CAST.oscar.p.slice(), at0 = (i) => { const k = CAST.oscar.r[20].charCodeAt(i); return k >= 97 ? k - 97 : k - 65 + 26; }; p[at0(4)] = "#8DB4EA"; p[at0(3)] = "#6488C4"; CAST.maker = { r: CAST.oscar.r, p }; }
  /* a round teapot: cx, cy the middle of its belly, r its size, a tips the spout down, dir 1 spout to the right, lid lifts the lid */
  const tpot = (K, cx, cy, r, o = {}) => {
    const { a = 0, dir = 1, lid = 0, c = MNT, l = "#DDF7EA", d = MND, lt = 0 } = o, co = Math.cos(a), si = Math.sin(a), ry = Math.round(r * 0.86), q = (u, v) => [cx + dir * (u * co - v * si), cy + u * si + v * co], w = Math.max(2, Math.round(r * 0.38));
    [[OUTL, w + 2], [c, w]].forEach(([z, n]) => { seg1(K, q(r * 0.6, r * 0.3), q(r * 1.2, 0), z, n); seg1(K, q(r * 1.2, 0), q(r * 1.55, -r * 0.6), z, n); });
    const h = [[-0.7, -0.45], [-1.45, -0.5], [-1.55, 0.15], [-0.8, 0.5]].map(([u, v]) => q(u * r, v * r)); [[OUTL, w + 1], [d, Math.max(1, w - 1)]].forEach(([z, n]) => { for (let i = 0; i < 3; i++) seg1(K, h[i], h[i + 1], z, n); });
    seg1(K, q(-r * 0.45, ry + 1), q(r * 0.45, ry + 1), OUTL, 2); const x = Math.round(cx), y = Math.round(cy); ell(K, x, y, r + 1, ry + 1, OUTL); ell(K, x, y, r, ry, c); if (r > 4) { const p = q(-r * 0.35, -r * 0.35); ell(K, Math.round(p[0]), Math.round(p[1]), Math.max(1, Math.round(r * 0.25)), Math.max(1, Math.round(r * 0.2)), l); }
    const L = (u, v) => { const p = q(u, v); return [p[0] + lt * (lid > 0 ? 1 : 0), p[1] - lid]; }, lw = Math.max(2, Math.round(r * 0.3)); seg1(K, L(-r * 0.55, -ry), L(r * 0.55, -ry), OUTL, lw + 2); seg1(K, L(-r * 0.5, -ry), L(r * 0.5, -ry), d, lw); const n = L(0, -ry - lw * 0.5 - 2); pxDisc(K, Math.round(n[0]), Math.round(n[1]), r > 8 ? 3 : 2, OUTL); pxDisc(K, Math.round(n[0]), Math.round(n[1]), r > 8 ? 2 : 1, "#FFCA54");
  };
  /* the same painter, paler: k 0 full colour, 1 as light as the wall */
  const pale = (K, k) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const f = this.fillStyle; if (f[0] !== "#") return; const v = [1, 3, 5].map((i, j) => Math.round(parseInt(f.slice(i, i + 2), 16) * (1 - k) + [255, 251, 240][j] * k)); K.R(x, y, w, h, `rgb(${v.join(",")})`); } });
  /* a blue trainer: q its heel side, turn 0 flat, 1 toe down, 2 toe up */
  const shoe = (K, q, turn) => { const x = Math.round(q[0]), y = Math.round(q[1]); if (turn === 1) { K.rbox(x - 3, y - 4, 7, 12, BLU); K.R(x - 2, y - 3, 2, 10, "#FFFFFF"); K.R(x + 1, y, 2, 1, "#DCE5FF"); } else if (turn === 2) { K.rbox(x - 2, y - 8, 7, 12, BLU); K.R(x + 2, y - 7, 2, 10, "#FFFFFF"); K.R(x - 1, y - 3, 2, 1, "#DCE5FF"); } else { K.rbox(x - 4, y - 4, 13, 7, BLU); K.R(x - 3, y + 1, 11, 1, "#FFFFFF"); K.R(x, y - 2, 1, 2, "#DCE5FF"); K.R(x + 2, y - 2, 1, 2, "#DCE5FF"); } };
  /* a web page on two short legs: cx its middle, by its lower edge, H its height, k how far it leans, legs [back, front] as knee, foot, turn */
  const wpage = (K0, cx, by, H, k, legs, lid) => {
    [[-8, 0], [8, 1]].forEach(([u, i]) => { const [a, b, turn] = legs[i], p = [cx + u, by - 2], kn = [cx + u + a[0], by + a[1]], f = [cx + u + b[0], by + b[1]]; [[OUTL, 6], ["#FFFFFF", 4]].forEach(([c, w]) => { seg1(K0, p, kn, c, w); seg1(K0, kn, f, c, w); }); shoe(K0, f, turn); });
    const K = lean(K0, by, k), { R, rbox } = K, x = cx - 19, y = by - H, s = H < 46 ? 1 : 0; rbox(x, y, 38, H, "#FFFFFF"); R(x + 1, y + 1, 36, 5, "#CDB8FF"); R(x + 3, y + 3, 14, 1, "#FFFFFF"); R(x + 1, y + 6, 36, 1, OUTL); R(x + 3, y + 9, 32, 20 - s * 2, "#DCEEFF"); R(x + 3, y + 31 - s * 3, 30, 2, "#A9B4C6"); R(x + 3, y + 35 - s * 4, 21, 2, "#C3CBD8"); rbox(x + 3, y + 39 - s * 5, 18, 7, MNT); R(x + 6, y + 42 - s * 5, 11, 1, "#FFFFFF");
    tpot(K, x + 18, y + 22 - s * 2, 6, { lid });
  };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "HyperFrames turns web code into video", (K, t) => {
        const { R, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, FL = 146, DT = 130;
        hall(K, AW, AH, 112, "#FFF6DE", "#FFFDF6", "#F6E8C6"); R(0, 0, AW, 4, "#FFFFFF"); R(0, 4, AW, 1, "#E9D9B4"); pane(K, 14, 12, 58, 40); R(10, 52, 66, 3, "#DDB98D"); poly(K, [[96, 118], [150, 118], [116, 152], [52, 152]], "#F3E4C8", "");
        /* the leap, step by step: middle, lower edge, height, lean, back leg, front leg, lid */
        const S = [
          [23, 135, 43, 0.12, [[-6, 4], [-1, 8], 0], [[5, 4], [2, 8], 0], 0],
          [55, 127, 48, 0.2, [[-5, 7], [-9, 11], 1], [[7, 3], [6, 11], 0], 2],
          [89, 111, 48, 0.2, [[-6, 6], [-14, 8], 1], [[8, 2], [10, 9], 0], 5],
          [123, 99, 48, 0.16, [[-7, 4], [-15, 6], 1], [[8, 1], [12, 7], 0], 8],
          [158, 92, 48, 0.12, [[-8, 3], [-16, 4], 1], [[8, 0], [15, 5], 0], 12],
          [194, 88, 48, 0.1, [[-8, 2], [-17, 3], 1], [[9, 0], [17, 4], 0], 16],
          [232, 86, 48, 0.08, [[-8, 2], [-18, 3], 1], [[9, 0], [19, 3], 0], 21],
          [282, 88, 48, 0.1, [[-9, 2], [-21, 4], 1], [[10, 0], [21, 0], 2], 27],
        ];
        S.forEach((s, i) => { R(s[0] - 1, 107, 2, 5, "#DCCBA6"); });
        /* the desk, the agent who ducks, its stopwatch and its mug */
        const desk = () => { [134, 214].forEach((x) => box(x, DT + 3, 5, 18, "#C29468")); box(141, DT + 3, 70, 10, "#EBCFA3"); rbox(172, DT + 6, 9, 3, "#FFFFFF"); box(128, DT, 98, 5, "#DDB98D"); R(129, DT + 1, 96, 1, "#F2DDBD"); }; ell(K, 177, 150, 54, 1, SHD);
        const wave = (t / 4) * 9 - 0.5; S.slice(0, 7).forEach((s, i) => { const near = cl(1 - Math.abs(wave - i)); ell(K, s[0], FL + 1, i ? 13 - i : 17, 1, "rgba(38,34,46,0.07)"); wpage(pale(K, 0.7 - i * 0.045 - near * 0.12), s[0], s[1], s[2], s[3], [s[4], s[5]], s[6]); });
        const j = Math.sin(w4 * 2) > 0 ? 1 : 0; robo(clip(K, 0, 0, AW, DT), 177, DT + 23 + j, SK, { d: 3, up: 2, aL: [168, DT + 20], aR: [186, DT + 20] }); desk();
        { const h = [158, DT - 4]; seg1(K, [167, DT + 1], h, OUTL, 5); seg1(K, [167, DT + 1], h, SK.c, 3); pxDisc(K, 150, DT - 8, 7, OUTL); pxDisc(K, 150, DT - 8, 6, "#FFCA54"); pxDisc(K, 150, DT - 8, 4, "#FFFFFF"); rbox(148, DT - 19, 5, 5, "#FFCA54"); seg1(K, [150, DT - 8], [150 + Math.sin(w4) * 3, DT - 8 - Math.cos(w4) * 3], OUTL); pxDisc(K, h[0], h[1], 3, OUTL); pxDisc(K, h[0], h[1], 2, SK.l); }
        { mug(K, 205, DT, "#CDB8FF"); const h = [199, DT - 4]; seg1(K, [188, DT + 1], h, OUTL, 5); seg1(K, [188, DT + 1], h, SK.c, 3); pxDisc(K, h[0], h[1], 3, OUTL); pxDisc(K, h[0], h[1], 2, SK.l); [[0, 0], [5, 1]].forEach(([a, i]) => R(203 + a, DT - 13 - ((Math.floor(t * 3) + i) % 2), 1, 2, "#C29468")); }
        /* the page itself, in full flight */
        const s = S[7], b = Math.round(Math.sin(w4) * 1.4); ell(K, 282, FL + 2, 15, 1, SHD); [[236, 46], [240, 60], [237, 74]].forEach(([x, y], i) => R(x + 14, y + 2, 7 + ((i * 5 + Math.floor(t * 6)) % 5), 1, "#A9B4C6")); wpage(K, s[0], s[1] + b, s[2], s[3], [s[4], s[5]], s[6] + Math.round(Math.sin(w4 * 2)));
      });
    },
  };
  /* a glass: x its middle, f its foot, w wide, h high, lv how full */
  const glas = (K, x, f, w, h, lv = 0) => { x = Math.round(x); f = Math.round(f); const l = x - Math.floor(w / 2); { const q = Math.max(4, h - 4); K.rbox(l + w - 1, f - Math.round((h + q) / 2), q > 4 ? 5 : 4, q, "#EAF6FF"); }; K.rbox(l, f - h, w, h, "#EAF6FF"); const q = Math.round((h - 3) * lv); if (q > 0) K.R(l + 1, f - 1 - q, w - 2, q, "#C29468"); K.R(l + 2, f - h + 2, 1, h - 4, "#FFFFFF"); };
  SC.statues = {
    dur: 16.2, still: 11.1,
    build(svg, api) {
      const L = { a: "storyboard", b: "your yes" };
      const Q = 86, F = 149, N = "maker", W0 = 1.2, W1 = 2.2, W2 = 3.6, W3 = 4.5, C0 = 4.6, C1 = 5.1, U0 = 5.2, U1 = 5.7, S1 = 6.6, B0 = 6.9, B1 = 7.8, B2 = 8.3, K0 = 8.4, K1 = 9.1, YS = 9.7, CL = 11.8, CX = 101;
      const bits = [[117, 22], [121, 28], [117, 33], [126, 21], [123, 34], [130, 27], [135, 21], [138, 33], [140, 26], [143, 35], [148, 21], [147, 29], [131, 19], [142, 39]], bc = [MNT, "#FFCA54", "#B69CFF", BLU];
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K, go1 = t > CL, u = Math.max(0, t - CL); hall(K, SW, 150, 122, "#F4F1FF", "#FFFDF8", "#E9E2FB");
        /* four pictures on the wall, a low stage in front of them */
        [[5, 38, "#DCEEFF"], [46, 65, "#FFF3CC"], [114, 39, "#EFE8FF"], [156, 39, "#DDF7EA"]].forEach(([x, w, c]) => { rbox(x, 16, w, 72, "#FFFFFF"); R(x + 2, 18, w - 4, 70, c); });
        box(1, Q, 198, 15, "#EBCFA3"); R(2, Q + 1, 196, 2, "#F7E6CB"); R(2, Q + 11, 196, 1, "#DDC096");
        /* 1: one in the middle of a jump */
        if (!go1) [[15, 0], [24, 2], [33, 0]].forEach(([x, d]) => R(x, 77 + d, 1, 5, "#8E9BB3")); { const h = go1 ? 13 * (1 - cl(u / 0.22) ** 2) : 13, hop = u > 0.7 && u < 1.9 ? Math.abs(Math.sin(((u - 0.7) / 0.6) * Math.PI)) * 5 : 0, up = Math.max(h, hop), f = Q - up, air = up > 2; ell(K, 24, Q + 1, air ? 7 : 11, 0, SHD); robo(K, 24, f, SK, { d: 0, happy: u > 0.3, step: h > 2 ? 1 : 0, aL: air || u > 0.7 ? [9, f - 45] : null, aR: air || u > 0.7 ? [39, f - 45] : null }); }
        /* 2: one who pours tea, the stream stands still in the air */
        { const lv = cl(u / 1.7), a = 0.75 * (1 - mov(t, CL + 1.7, CL + 2.1)), px = 91, py = 54, big = t > B1, tip = [102, 59], y0 = u > 1.7 ? tip[1] + ((u - 1.7) / 0.25) * 20 : tip[1], y1 = u > 0 ? Math.min(Q - 2, 74 + u * 60) : 74; robo(K, 62, Q, YE, { d: 2, happy: u > 2, aR: [81, 57] }); 
          if (big) glas(K, CX, Q, 12, 10, lv * 0.95); else if (t < U1) glas(K, CX, Q, 8, 7);
          if (y0 < y1) { R(CX - 2, y0, 5, y1 - y0, OUTL); R(CX - 1, y0, 3, y1 - y0, "#C99E63"); R(CX - 1, y0, 1, y1 - y0, "#EBCFA3"); if (u <= 0) { pxDisc(K, CX, 75, 3, OUTL); pxDisc(K, CX, 75, 2, "#C99E63"); R(CX - 1, 74, 1, 2, "#EBCFA3"); } }
          tpot(K, px, py, 7, { a }); { const s = 62; seg1(K, [s + 9, Q - 15], [81, 57], OUTL, 5); seg1(K, [s + 9, Q - 15], [81, 57], YE.c, 3); pxDisc(K, 81, 57, 3, OUTL); pxDisc(K, 81, 57, 2, YE.l); } if (u > 2.1) steam(K, t, CX, Q - 13, 2, 12); }
        /* 3: one with confetti over its head */
        { ell(K, 133, Q + 1, 11, 0, SHD); const fall = (i) => { const [x, y] = bits[i], v = 18 + (i * 7) % 11, yy = y + v * u + 6 * u * u, e = Q - 1 - (i % 3 === 0 ? 1 : 0); return [Math.round(x + (u > 0 && yy < e ? Math.sin(u * 5 + i) * 2 : 0)), Math.round(Math.min(yy, e))]; }; robo(K, 133, Q, LI, { happy: u > 0.2, aL: [118, Q - 44], aR: [148, Q - 44] }); bits.forEach((_, i) => { const [x, y] = fall(i), face = x > 118 && x < 147 && y > Q - 43 && y < Q - 18; if (!face) R(x, y, 3, 2, bc[i % 4]); }); }
        /* 4: one with a big sign */
        { const k = mov(t, CL + 0.1, CL + 1.1), c = Math.cos(k * Math.PI), w = Math.max(2, Math.round(Math.abs(c) * 17)), sx = 175; ell(K, sx, Q + 1, 11, 0, SHD); rbox(sx - w, 19, w * 2 + 1, 20, c > 0 ? "#FFFFFF" : MNL); if (c > 0.8) tpot(K, sx, 30, 6, {}); else if (c < -0.8) { tpot(K, sx, 31, 5, { lid: Math.floor(t * 5) % 2 }); [-3, 1, 5].forEach((d, i) => R(sx + d, 23 - ((Math.floor(t * 4) + i) % 2), 1, 2, "#8E9BB3")); } robo(K, sx, Q, MI, { happy: u > 0.2, aL: [sx - Math.max(6, w - 3), 40], aR: [sx + Math.max(6, w - 3), 40] }); }
        /* a table with props */
        const tb = 104; ell(K, tb + 27, F, 28, 1, SHD); [tb + 3, tb + 46].forEach((x) => box(x, 128, 4, F - 128, "#C29468")); box(tb, 125, 54, 4, "#DDB98D"); R(tb + 1, 126, 52, 1, "#F2DDBD");
        const cof = [tb + 7, 125], sm = [tb + 43, 125], bg = [tb + 24, 125]; if (t > C1) mug(K, cof[0], cof[1], "#CDB8FF"); if (t < B0) glas(K, bg[0], bg[1], 12, 10); if (t > S1) glas(K, sm[0], sm[1], 8, 7);
        /* the owner: walks past the pictures, swaps the cup, steps back, nods, claps */
        if (t > W0) {
          const wk = (t < W1) || (t > W2 && t < W3) || (t > K0 && t < K1), x = Math.round(t < W2 ? lerp(-44, 6, run1(t, W0, W1)) : t < K0 ? lerp(6, 64, run1(t, W2, W3)) : lerp(64, 30, run1(t, K0, K1))), y = F - 64 + (wk && Math.floor(t * 8) % 2 ? -1 : 0), nd = t > YS && t < YS + 1 ? (Math.floor((t - YS) * 4) % 2 ? 0 : 3) : 0, tilt = mov(t, K1 + 0.1, K1 + 0.4) * (1 - mov(t, YS - 0.2, YS)) * 0.12;
          const d = t < W1 ? 1 : t < W2 ? 1 : t < U1 + 0.2 ? 1 : 1, up = t > W1 && t < W2 ? 2 : t > K1 || (t > U0 && t < U1) || (t > B0 && t < B2) ? 1 : 0; ell(K, x + 18, F, 16, 1, SHD);
          fig(clip(K, 0, y + 36, SW, SH), N, x, y, 0, 0); { const Z = shft(lean(clip(K, 0, 0, SW, y + 37 + nd), y + 36, tilt), 0, nd); fig(Z, N, x, y, d, up); if (t > YS) smile(Z, N, x, y); }
          const sL = [x + 5, y + 45], sR = [x + 31, y + 45], cp = t > CL - 0.3 && t < CL + 0.5 ? Math.min(mov(t, CL - 0.3, CL), 1 - mov(t, CL + 0.2, CL + 0.5)) : 0; armW(K, N, sL, [lerp(x + 1, x + 15, cp), lerp(y + 55, y + 45, cp)]);
          const rest = [x + 35, y + 55], P = [[W3, [x + 33, y + 44]], [C1 - 0.05, [cof[0] - 6, 121]], [U0, [cof[0] - 6, 120]], [U1, [CX + 1, Q + 1]], [U1 + 0.12, [CX + 1, Q + 1]], [S1, [sm[0], 121]], [S1 + 0.08, [sm[0], 121]], [B0, [bg[0], 120]], [B1, [CX + 1, Q + 2]], [B1 + 0.12, [CX + 1, Q + 2]], [B2, rest]];
          let h; if (t < C1 - 0.6) h = [x + 33, y + 44]; else if (t > B2) h = rest; else { let i = 0; while (i < P.length - 2 && t > P[i + 1][0]) i++; const k = mov(t, P[i][0], P[i + 1][0]); h = [0, 1].map((j) => lerp(P[i][1][j], P[i + 1][1][j], k)); }
          h = [lerp(h[0], x + 23, cp), lerp(h[1], y + 45, cp)]; const high = h[1] < y + 34; if (t < C1) mug(K, h[0] + 6, h[1] + 4, "#CDB8FF"); if (t > U1 && t < S1) glas(K, h[0], h[1] - 1, 8, 7); if (t > B0 && t < B1) glas(K, h[0], h[1] - 1, 12, 10);
          if (high || (t > U0 && t < S1 - 0.3) || (t > B0 && t < B2)) { const e = [Math.max(x + 38, Math.min(x + 44, h[0] + 6)), Math.max(y + 38, Math.min(y + 46, h[1] + 30))]; arm2(K, N, sR, e, h); } else armW(K, N, sR, h);
          if (t > CL - 0.02 && t < CL + 0.4) [[-9, -6], [-13, 2], [-9, 10], [40, -6], [44, 2], [40, 10]].forEach(([a, b]) => { R(x + a + 1, y + 44 + b, 3, 1, "#FFCA54"); R(x + a + 2, y + 43 + b, 1, 3, "#FFCA54"); });
        }
      }, (g) => {
        const A = mpl(g, L.a, { size: 21, fill: PYL }).g, B = mpl(g, L.b, { size: 21, fill: MNL }).g;
        return (t) => { if (t < CL) popPut(A, t, 0.3, 400, 34); else see(A, 0); popPut(B, t, YS + 0.1, 344, 446); };
      });
    },
  };
  /* what the agent made up: two more spouts, a propeller and wheels, each with its own switch */
  const extras = (K, cx, cy, r, on) => {
    const { R, rbox } = K, sp = (p) => [[OUTL, 5], [MNT, 3]].forEach(([c, w]) => { for (let i = 0; i + 1 < p.length; i++) seg1(K, [cx + p[i][0] * r, cy + p[i][1] * r], [cx + p[i + 1][0] * r, cy + p[i + 1][1] * r], c, w); });
    if (on[1]) { sp([[0.5, -0.4], [0.95, -0.95], [0.9, -1.45]]); sp([[0.5, 0.5], [1.6, 0.85], [2.05, 0.4]]); }
    if (on[2]) [-0.6, 0.6].forEach((q) => { const x = Math.round(cx + q * r), y = Math.round(cy + r * 1.18); pxDisc(K, x, y, 5, OUTL); pxDisc(K, x, y, 4, BLU); pxDisc(K, x, y, 1, "#FFFFFF"); });
    if (on[0]) { const y = Math.round(cy - r * 0.86 - 15); R(cx - 1, y, 3, 11, OUTL); [[-1, 0], [1, 1]].forEach(([d]) => { rbox(d < 0 ? cx - 14 : cx + 1, y - 2, 14, 5, "#FFD978"); }); rbox(cx - 2, y - 3, 5, 7, "#B69CFF"); }
  };
  SC.sketch = {
    dur: 16.4, still: 11.8,
    build(svg, api) {
      const L = { a: "invented", b: "your photo" };
      const F = 146, N = "maker", EX = 126, T0 = 4, T1 = 4.9, LK = 6.8, LB = 8.1, G0 = 8.7, G1 = 9.2, WA = 9.3, WB = 9.8, PN = 10.4, BK = 10.7, RB = 12.7, R1 = 14.2, PX = 86, PY = 50;
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K; hall(K, SW, 150, 120, "#EFF9F4", "#FFFEFA", "#DCF0E5"); pane(K, 8, 9, 34, 31); R(5, 40, 40, 3, "#DDB98D"); poly(K, [[36, 125], [70, 125], [48, 149], [8, 149]], "#F3E4C8", "");
        /* the table with the real teapot, plain and round */
        ell(K, 20, F + 1, 20, 1, SHD); [4, 33].forEach((x) => box(x, 116, 4, F - 116, "#C29468")); box(1, 113, 39, 4, "#DDB98D"); R(2, 114, 37, 1, "#F2DDBD"); tpot(K, 20, 103, 9, {});
        /* the easel; its picture turns round once */
        const tr = mov(t, T0, T1), c = Math.cos(Math.PI * (1 - tr)), hw = Math.max(2, Math.round(Math.abs(c) * 33)), front = c > 0, top = 44, H = 55; ell(K, EX, F + 1, 26, 1, SHD);
        [[OUTL, 5], ["#DDB98D", 3]].forEach(([q, w]) => { seg1(K, [EX, 40], [EX, F - 12], q, w); seg1(K, [EX - 8, 98], [EX - 21, F - 1], q, w); seg1(K, [EX + 8, 98], [EX + 21, F - 1], q, w); }); rbox(EX - 4, 38, 9, 7, "#DDB98D");
        const sh = t > 0.9 && t < T0 - 0.2 && Math.floor(t * 9) % 2 ? 1 : 0; rbox(EX - hw + sh, top, hw * 2 + 1, H, front ? "#FFFFFF" : "#F2DDBD"); if (!front && hw > 8) { R(EX - hw + 3 + sh, top + 3, hw * 2 - 5, 3, "#DDB98D"); R(EX - hw + 3 + sh, top + H - 6, hw * 2 - 5, 3, "#DDB98D"); R(EX - 2 + sh, top + 3, 5, H - 6, "#DDB98D"); }
        const rb = cl((t - RB) / (R1 - RB)), on = [rb < 0.2, rb < 0.55, rb < 0.9];
        if (front) { const w = Math.abs(c), Z = w > 0.98 ? K : pxPaint({ fillStyle: "", fillRect(x, y, ww, h) { const a = Math.round(EX + (x - EX) * w), b = Math.round(EX + (x + ww - EX) * w); if (b > a) K.R(a, y, b - a, h, this.fillStyle); } }); extras(Z, EX - 1, 79, 12, on); tpot(Z, EX - 1, 79, 12, {}); if (w > 0.98) { if (!on[0] && t < R1 + 0.1) [[112, 54], [121, 51], [134, 53]].forEach(([a, b]) => { R(a, b, 2, 2, "#DCE5F2"); R(a + 4, b + 2, 1, 1, "#DCE5F2"); }); if (!on[1] && t < R1 + 0.1) [[138, 62], [146, 88]].forEach(([a, b]) => { R(a, b, 2, 2, "#DCE5F2"); R(a + 4, b + 2, 1, 1, "#DCE5F2"); }); } }
        rbox(EX - 30, 98, 61, 5, "#DDB98D"); R(EX - 29, 99, 59, 1, "#F2DDBD");
        const x = Math.round(t < BK ? lerp(44, 50, run1(t, WA, WB)) : lerp(50, 44, run1(t, BK, BK + 0.5))), wk = (t > WA && t < WB) || (t > BK && t < BK + 0.5), y = F - 64 + (wk && Math.floor(t * 8) % 2 ? -1 : 0);
        /* the photo of the real one */
        const photo = (px, py) => { px = Math.round(px); py = Math.round(py); rbox(px, py, 25, 22, "#FFFFFF"); R(px + 2, py + 2, 21, 15, "#CDE8FB"); R(px + 2, py + 14, 21, 3, "#EBCFA3"); tpot(K, px + 12, py + 11, 5, {}); };
        if (t > PN) { photo(PX - 1, PY); pxDisc(K, PX + 2, PY + 1, 2, OUTL); R(PX + 1, PY, 3, 2, "#B69CFF"); }
        /* the owner: big gestures, two looks, then the photo from the bag */
        { ell(K, x + 18, F + 1, 16, 1, SHD); const d = t < T0 + 0.3 ? 1 : t < LK ? 1 : t < LB ? -1 : 1, talk = t > 0.3 && t < T0 - 0.2, q = t * 4; fig(K, N, x, y, d, t > T1 && t < LK ? 1 : 0); if (t > R1 || talk) smile(K, N, x, y); else if (t > T1 && t < BK) { R(x + 10, y + 25, 16, 6, tint(N, 8, 10)); R(x + 13, y + 27, 8, 2, "#9E5650"); }
          seg1(K, [x + 8, y + 41], [x + 27, y + 52], "#8E75D6", 2); const bag = () => { rbox(x + 22, y + 50, 15, 13, "#B69CFF"); R(x + 23, y + 54, 13, 1, "#8E75D6"); rbox(x + 28, y + 53, 4, 4, "#FFCA54"); };
          const sL = [x + 5, y + 45], sR = [x + 31, y + 45], amp = talk ? Math.min(cl((t - 0.3) / 0.3), cl((T0 - 0.2 - t) / 0.3)) : 0, rl = [x + 1, y + 55], rr = [x + 36, y + 53];
          armW(K, N, sL, [lerp(rl[0], x - 4 - Math.sin(q) * 4, amp), lerp(rl[1], y + 40 + Math.cos(q) * 7, amp)]);
          const pin = [PX + 2, PY + 20], inb = [x + 30, y + 50]; let h; if (t < G0) h = [lerp(rr[0], x + 41 + Math.sin(q) * 4, amp), lerp(rr[1], y + 40 + Math.cos(q) * 7, amp)]; else if (t < G1) h = [lerp(rr[0], inb[0], mov(t, G0, G1)), lerp(rr[1], inb[1], mov(t, G0, G1))]; else if (t < PN + 0.1) { const k = mov(t, G1, PN - 0.1); h = [lerp(inb[0], pin[0], k), lerp(inb[1], pin[1], k)]; } else { const k = mov(t, PN + 0.1, BK + 0.2); h = [lerp(pin[0], rr[0], k), lerp(pin[1], rr[1], k)]; }
          if (t < G1 && t > G0 + 0.2) { armW(K, N, sR, h); bag(); } else { bag(); if (t > G1 && t < PN) { const ph = clip(K, 0, 0, SW, t < G1 + 0.35 ? y + 52 : SH); void ph; photo(h[0] - 3, h[1] - 20); } if (h[1] < y + 36 && !talk) arm2(K, N, sR, [Math.max(x + 40, h[0] + 1), Math.max(y + 34, h[1] + 24)], h); else armW(K, N, sR, h); }
          if (talk && t > 0.7) { rbox(x - 2, y - 30, 40, 23, "#FFFFFF"); R(x + 8, y - 8, 6, 2, "#FFFFFF"); poly(K, [[x + 8, y - 8], [x + 14, y - 8], [x + 13, y - 3]], "#FFFFFF"); R(x + 9, y - 9, 5, 2, "#FFFFFF"); [[30, 0], [24, 1], [28, 2]].forEach(([w, i]) => { const k = cl((t - 0.8 - i * 0.7) / 0.6); if (k > 0) R(x + 3, y - 25 + i * 6, Math.round(w * k), 2, i % 2 ? "#C3CBD8" : "#A9B4C6"); }); } }
        /* the agent: draws, is proud, then rubs out in one long swipe */
        { const ax = 181, dr = t > 0.8 && t < T0 - 0.1, rub = t > RB - 0.35 && t < R1 + 0.25; ell(K, ax, F + 1, 13, 1, SHD); let aL = null; const P = [[0, 158, 56], [0.12, 114, 54], [0.24, 140, 54], [0.4, 139, 66], [0.55, 148, 86], [0.72, 136, 92], [0.9, 116, 92], [1, 110, 90]];
          if (dr) aL = [161, 72 + Math.sin(t * 11) * 9]; else if (t > T0 - 0.1 && t < T1) aL = [EX + hw + 1, 80]; else if (rub) { let e; if (t < RB) e = [lerp(166, 158, mov(t, RB - 0.35, RB)), lerp(130, 60, mov(t, RB - 0.35, RB))]; else if (rb < 1) { let i = 0; while (i < P.length - 2 && rb > P[i + 1][0]) i++; const k = cl((rb - P[i][0]) / (P[i + 1][0] - P[i][0])); e = [lerp(P[i][1], P[i + 1][1], k), lerp(P[i][2], P[i + 1][2], k)]; } else e = [lerp(108, 166, mov(t, R1, R1 + 0.25)), lerp(90, 130, mov(t, R1, R1 + 0.25))]; aL = e; }
          robo(K, ax, F, YE, { d: -2, up: t > PN && t < RB ? 1 : 0, happy: (t > T1 && t < LK) || t > R1 + 0.2, aL }); if (rub) { const h = [Math.round(aL[0]), Math.round(aL[1])]; rbox(h[0] - 6, h[1] - 4, 11, 8, "#F4C6D6"); R(h[0] - 5, h[1] - 3, 4, 6, "#FFFFFF"); pxDisc(K, h[0] + 4, h[1] + 2, 3, OUTL); pxDisc(K, h[0] + 4, h[1] + 2, 2, YE.l); } }
      }, (g) => {
        const A = mpl(g, L.a, { size: 21, fill: PYL }).g, B = mpl(g, L.b, { size: 21, fill: MNL }).g;
        return (t) => { if (t < RB) popPut(A, t, T1 + 0.2, 506, 132); else see(A, 0); popPut(B, t, PN + 0.2, 260, 244); };
      });
    },
  };
  /* a note, s times the usual size */
  const note = (K, x, y, c, s = 1) => { x = Math.round(x); y = Math.round(y); const R = (a, b, w, h, q) => K.R(x + a * s, y + b * s, w * s, h * s, q); R(-3, -2, 7, 5, OUTL); R(1, -10, 3, 10, OUTL); R(3, -10, 4, 4, OUTL); R(-2, -1, 5, 3, c); R(2, -9, 1, 9, c); R(3, -9, 3, 2, c); };
  /* a tuba standing on its foot: x its middle, f its foot, s its size, bl it blows */
  const tuba = (K, x, f, s, bl = 0) => {
    const Y = "#FFD978", YL = "#FFF3CC", YD = "#D9B44A", q = (a, b) => [x + a * s, f + b * s], P = (a, w, c) => { for (let i = 0; i + 1 < a.length; i++) seg1(K, a[i], a[i + 1], c, Math.max(1, Math.round(w))); };
    const ring = []; for (let i = 0; i <= 20; i++) { const a = (i / 20) * Math.PI * 2; ring.push(q(-1 + Math.cos(a) * 11, -17 + Math.sin(a) * 13)); } P(ring, 8 * s + 2, OUTL); P(ring, 8 * s, Y); P(ring.slice(9, 16), Math.max(1, 2 * s), YL); P([q(-1, -8), q(-1, -26)], 5 * s + 2, OUTL); P([q(-1, -8), q(-1, -26)], 5 * s, YD);
    if (s > 0.5) [-22, -16, -10].forEach((b) => { const p = q(-1, b); K.rbox(Math.round(p[0]) - 3, Math.round(p[1]) - 2, 7, 5, "#FFFFFF"); });
    const w = bl ? 1.5 : 0, bell = [q(3, -28), q(12, -26), q(14, -44), q(20 + w, -62), q(-8 - w, -66), q(1, -46)]; poly(K, bell, Y); P([q(4, -32), q(4, -46), q(-2, -61)], 2 * s, YL); /* the mouth of the bell: a round opening, a little tilted */
    const el = (rx, ry) => { const o = []; for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2, u = Math.cos(a) * (rx + w), v = Math.sin(a) * ry; o.push(q(6 + u * 0.99 - v * 0.13, -65 + u * 0.13 + v * 0.99)); } return o; }; poly(K, el(18, 8), Y); if (s > 0.5) { poly(K, el(15, 5.5), YD, ""); poly(K, el(9, 3), "#A8862F", ""); } else poly(K, el(12, 4), YD, "");
  };
  /* sound going to the right: arcs round a point */
  const arcs = (K, x, y, n, t, c = BLU, r0 = 6, dr = 7) => { for (let i = 0; i < n; i++) { const r = r0 + i * dr, on = Math.floor(t * 5) % (n + 1) !== i; for (let a = -0.75; a <= 0.75; a += 1 / (r * 1.4)) { const p = [Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r)]; K.R(p[0], p[1], 2, 2, on ? c : "#A9C0F9"); } } };
  SC.earmuffs = {
    dur: 17, still: 13.5,
    build(svg, api) {
      const L = { a: "with sound", b: "muted", c: "without watching" };
      const N = "maker", M0 = 4.5, M1 = 5.2, LN = 5.7, PT = 6.3, PB = 7.2, PE = 8.2, HB = 8.7, O0 = 9.7, O1 = 10.3, K0 = 10.5, K1 = 11.1, FU = 12.6, SH0 = 13.9, SH1 = 14.6, X0 = 147, Y = 74, ax = 145;
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K; hall(K, SW, SH, 116, "#FFF6DE", "#FFFDF6", "#F6E8C6"); pane(K, 158, 7, 32, 32); R(155, 39, 38, 3, "#DDB98D");
        /* the screen and the film: an agent shows a teapot, a caption bar lies over it */
        rbox(4, 17, 101, 77, "#8E9BB3"); R(5, 18, 99, 1, "#C9CFDC"); { const G = clip(K, 7, 20, 102, 91); G.vgrad(7, 20, 95, 71, "#CDE8FB", "#F3FAFF", 5); G.R(7, 82, 95, 9, MNL); G.R(7, 82, 95, 1, OUTL);
          const push = mov(t, PB, PE), by = Math.round(lerp(55, 78, push)), tk = t > SH0 + 0.3 || t < M0, nod = Math.floor(t * 3) % 2, hold = t > PT + 0.5 && t < PE + 0.3; box(60, 72, 27, 19, "#CDB8FF"); G.R(61, 73, 25, 2, "#E6DEFF"); tpot(G, 73, 61, 11, {});
          const bar = () => { rbox(47, by, 53, 12, "#3F4660"); R(51, by + 3, 42, 2, "#FFFFFF"); R(51, by + 7, 30, 2, "#C9CFDC"); }; ell(G, 25, 88, 10, 1, SHD); mini(K, 25, 88 - (tk ? nod : 0), SK, { d: t > PT + 0.3 && t < PE + 0.2 ? 2 : 1, happy: t > PE && t < PE + 1.2, up: 0 }); bar();
          const h = hold ? [lerp(38, 50, mov(t, PT + 0.5, PB)), t < PB ? lerp(80, by - 1, mov(t, PT + 0.5, PB)) : t < PE ? by - 1 : lerp(by - 1, 80, mov(t, PE, PE + 0.3))] : [45, 74 - nod]; const f = 88 - (tk ? nod : 0); seg1(K, [30, f - 10], h, OUTL, 4); seg1(K, [30, f - 10], h, SK.c, 2); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, OUTL); R(Math.round(h[0]) - 1, Math.round(h[1]) - 1, 3, 3, SK.l);
          if (t < M0 || t > O1) arcs(K, 33, 64, 1, 0, t > SH1 ? BLU : "#A9C0F9", t > SH1 ? 7 : 4); G.R(12, 22, 1, 10, "rgba(255,255,255,0.8)"); G.R(15, 22, 1, 5, "rgba(255,255,255,0.8)"); }
        /* the tuba next to the screen */
        const s = lerp(1, 0.24, mov(t, SH0, SH1)), loud = t > O1 - 0.2 && t < SH0 + 0.1, heard = t < M0 || t > O1 - 0.2, TX = 117; ell(K, TX, 143, Math.round(18 * Math.max(0.6, s)), 1, SHD); const jig = loud ? Math.floor(t * 12) % 2 : 0; rbox(TX - 13, 134, 27, 9, "#B69CFF"); R(TX - 12, 135, 25, 1, "#E6DEFF"); tuba(K, TX + jig, 134, s, loud ? 1 : 0);
        if (t < M0) for (let i = 0; i < 3; i++) { const k = (t * 0.42 + i / 3) % 1; if (k > 0.03 && k < 0.92) note(K, 116 + i * 8 + Math.sin(k * 7 + i) * 2, 62 - k * 42, [BLU, "#B69CFF", MND][i]); }
        if (loud) { for (let i = 0; i < 2; i++) { const k = (t * 1.1 + i / 2) % 1; if (k < 0.9) note(K, 111 + i * 21 + Math.sin(k * 6), 56 - k * 26, [BLU, "#B69CFF"][i], 2 - i); } for (let i = 0; i < 4; i++) { const k = (t * 2.4 + i / 4) % 1; pxDisc(K, Math.round(141 + k * 12), 68 - i * 2 + (i % 2) * 8, k < 0.5 ? 2 : 1, "#C3D3EA"); } }
        if (t > SH1) { arcs(K, 98, 70, 3, t, BLU, 12, 9); } 
        /* the armchair */
        ell(K, ax + 20, 143, 27, 1, SHD); rbox(ax + 1, 82, 40, 46, "#CDB8FF"); R(ax + 2, 83, 38, 1, "#F0EAFF"); box(ax + 5, 137, 4, 6, "#83603F"); box(ax + 33, 137, 4, 6, "#83603F"); rbox(ax + 3, 120, 36, 18, "#E6DEFF");
        /* the owner in it */
        const ln = mov(t, LN, LN + 0.4) * (1 - mov(t, HB, HB + 0.4)), X = X0 - Math.round(ln * 4), wd = mov(t, O1, O1 + 0.3) * (1 - mov(t, SH0 + 0.1, SH0 + 0.6)), pt = "#474A5E", on = mov(t, M0, M1) * (1 - mov(t, O0, O1)), my = Math.round(lerp(Y + 47, Y + 20, on)), mk = mov(t, K0, K1);
        /* the band of the earmuffs runs behind the head */
        { const p = spline([[X - 4, my], [X + 1, my - 17], [X + 18, my - 25], [X + 35, my - 17], [X + 40, my]]); [[OUTL, 3], [MND, 2]].forEach(([c, r]) => p.forEach((q) => pxDisc(K, Math.round(q[0]), Math.round(q[1]), r, c))); }
        if (wd > 0.05) { const j = loud ? Math.floor(t * 12) % 2 : 0; for (let i = 0; i < 7; i++) { const bx = X + 6 + i * 4, l = (7 + ((i * 5) % 6)) * wd; seg1(K, [bx, Y + 6], [bx + 1, Y + 1], OUTL, 4); seg1(K, [bx + 1, Y + 1], [bx + (2 + i * 0.5) * wd + j, Y + 1 - l], OUTL, 2); } }
        fig(clip(K, 0, 0, SW, Y + 50), N, X, Y, -1, 0); if (t < M0 || (t > PE && t < O0) || t > SH1) smile(K, N, X, Y); else { R(X + 10, Y + 25, 16, 6, tint(N, 8, 10)); R(X + 12, Y + 27, 9, 2, "#9E5650"); }
        /* the sleep mask, first up on the hair, later over the eyes */
        { const y = Math.round(lerp(Y + 1, Y + 14, mk)); rbox(X + 3, y, 30, 10, "#4F6FD8"); R(X + 4, y + 1, 28, 1, "#A9C0F9"); [X + 8, X + 21].forEach((q) => { R(q, y + 5, 1, 1, "#FFFFFF"); R(q + 1, y + 6, 4, 1, "#FFFFFF"); R(q + 5, y + 5, 1, 1, "#FFFFFF"); }); }
        [X0 + 4, X0 + 19].forEach((q) => { rbox(q, 122, 12, 9, pt); rbox(q + 1, 129, 10, 10, pt); rbox(q - 1, 137, 13, 6, "#83603F"); });
        [ax - 4, ax + 36].forEach((q) => { rbox(q, 111, 10, 27, "#CDB8FF"); R(q + 1, 112, 8, 1, "#F0EAFF"); });
        /* arms, then the two cushions over the ears */
        const sL = [X + 5, Y + 45], sR = [X + 31, Y + 45], rl = [X0 + 9, 125], rr = [X0 + 27, 125], hm = Math.max(mov(t, M0 - 0.35, M0) * (1 - mov(t, M1 + 0.05, M1 + 0.4)), mov(t, O0 - 0.35, O0) * (1 - mov(t, O1, O1 + 0.3))), pnt = mov(t, PT, PT + 0.35) * (1 - mov(t, HB, HB + 0.35)), fin = mov(t, FU, FU + 0.35) * (1 - mov(t, SH1 + 0.7, SH1 + 1.1)), hk = mov(t, K0 - 0.15, K0) * (1 - mov(t, K1 + 0.05, K1 + 0.4));
        let hl = [lerp(rl[0], X - 6, hm), lerp(rl[1], my + 8, hm)], hr = [lerp(rr[0], X + 42, hm), lerp(rr[1], my + 8, hm)]; if (pnt > 0) hl = [lerp(rl[0], X - 12, pnt), lerp(rl[1], Y + 27, pnt)]; if (fin > 0) hl = [lerp(rl[0], X - 6, fin), lerp(rl[1], Y + 15, fin)]; if (hk > 0) hr = [lerp(rr[0], X + 37, hk), lerp(rr[1], lerp(Y + 8, Y + 21, mk), hk)];
        const cush = (q) => { pxDisc(K, q, my, 9, OUTL); pxDisc(K, q, my, 8, MNT); pxDisc(K, q, my, 5, MND); pxDisc(K, q, my, 4, MNL); };
        if (pnt > 0.7) rbox(Math.round(hl[0]) - 11, Math.round(hl[1]) - 2, 9, 4, tint(N, 8, 10)); if (fin > 0.7) rbox(Math.round(hl[0]) - 2, Math.round(hl[1]) - 11, 4, 10, tint(N, 8, 10));
        cush(X - 4); cush(X + 40);
        if (pnt > 0 || fin > 0) arm2(K, N, sL, [X - 7, Math.min(Y + 42, hl[1] + 20)], hl); else armW(K, N, sL, hl); if (hk > 0 || hm > 0) arm2(K, N, sR, [X + 43, Math.min(Y + 44, hr[1] + 18)], hr); else armW(K, N, sR, hr);
      }, (g) => {
        const A = mpl(g, L.a, { size: 20, fill: MNL }).g, B = mpl(g, L.b, { size: 20, fill: "#DCE5FF" }).g, C = mpl(g, L.c, { size: 20, fill: PYL }).g, X = 672, Y = 212;
        return (t) => { if (t < 4.4) popPut(A, t, 0.4, X, Y); else see(A, 0); if (t > 4.6 && t < 9.5) popPut(B, t, M1 + 0.1, X, Y); else see(B, 0); if (t > 9.7) popPut(C, t, K1, X, Y); else see(C, 0); };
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
