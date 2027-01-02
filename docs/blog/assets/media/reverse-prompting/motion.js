/* Bright coded scenes for "Reverse prompting". Vanilla JS, no library.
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
  /* a smooth line through some points */
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  /* the same painter, moved */
  const shft = (K, dx, dy) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { K.R(x + dx, y + dy, w, h, this.fillStyle); } });
  /* a cast member at its own size, 18 wide and 32 high, with arms that reach a point */
  const small = (K, n, x, y, d = 0) => { x = Math.round(x); y = Math.round(y); K.agent(n, x, y, 32); if (d) look(K, x, y, d, 1); };
  const arm1 = (K, n, a, b) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, tint(n, 6, 21), 3); K.rbox(Math.round(b[0]) - 2, Math.round(b[1]) - 2, 5, 5, tint(n, 8, 10)); };
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, unsure = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28; /* a hand held high goes up behind the head, so the arm never crosses the face */ if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); if (o.apr) { R(cx - 7, foot - 18, 15, 12, "#FFFFFF"); R(cx - 7, foot - 7, 15, 1, "#D9DCE4"); R(cx - 4, foot - 12, 9, 1, "#D9DCE4"); } R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };

  /* the founder of this page: dark hair, a blue suit, a white shirt and a mint tie */
  { const o = CAST.oscar, p = o.p.slice(); p.push("#6C8EF5", "#4F6FD8", "#FFFFFF", "#7FD8AE", "#55679A", "#43527E", "#8A5F45"); const r = o.r.slice(0, 18).concat(["...aqqsggggsqqa...", "..aqqqqsttsqqqqa..", "..arqqqsttsqqqra..", "..arqqqsttsqqrra..", "..arqqqsttsqqrra..", "..arqqqqttqqqrra..", "..arqqqqqrqqqrra..", "...aauuvaauuvaa...", "....auuvaauuva....", "....auuvaauuva....", "....auuvaauuva....", "....auuvaauuva....", "....auuvaauuva....", "....awwwaawwwa...."]); p[16] = "#6C8EF5"; p[17] = "#4F6FD8"; p[18] = "#FFFFFF"; p[19] = "#7FD8AE"; p[20] = "#55679A"; p[21] = "#43527E"; p[22] = "#8A5F45"; CAST.fnd = { r, p }; }
  const FN = "fnd", SKN = "#D6A274", YLW = "#FFDF45", YLD = "#D9B93A";
  /* the founder at twice the size. mouth: 0 as it is, 2 a small round o, 3 a wavy one */
  const man = (K, x, y, o = {}) => {
    const { d = 0, up = 0, m = 0, rows = 32, brow = 0 } = o; x = Math.round(x); y = Math.round(y); giant(K, FN, x, y, rows); if (d) look(K, x, y, d, 2, up);
    if (brow) { K.R(x + 10, y + 14, 6, 2, SKN); K.R(x + 10, y + 14 - brow, 6, 2, "#8A5C3C"); }
    if (m > 1) { K.R(x + 9, y + 25, 16, 6, SKN); if (m === 2) K.rbox(x + 15, y + 26, 6, 5, "#7A4A5C"); else { K.R(x + 12, y + 28, 4, 2, "#9E5650"); K.R(x + 16, y + 27, 4, 2, "#9E5650"); K.R(x + 20, y + 28, 4, 2, "#9E5650"); } }
  };
  /* legs of somebody who sits: from the seat y down to the shoes f */
  const legs = (K, x, y, f) => { [x + 8, x + 19].forEach((a) => { K.rbox(a, y, 10, f - y - 3, "#55679A"); K.R(a + 7, y + 1, 2, f - y - 5, "#43527E"); K.rbox(a - 1, f - 5, 12, 5, "#8A5F45"); }); };
  /* the same with the knees in front, for a high chair: y the lap, f the soles */
  const lap = (K, x, y, f) => { [x + 5, x + 19].forEach((a) => { K.rbox(a + 1, y + 6, 10, f - y - 9, "#43527E"); K.R(a + 3, y + 8, 4, f - y - 13, "#55679A"); K.rbox(a - 1, f - 5, 13, 5, "#8A5F45"); K.rbox(a - 1, y, 13, 11, "#55679A"); K.R(a + 1, y + 1, 9, 2, "#7C8FC4"); K.P(a, y + 1, OUTL); K.P(a + 10, y + 1, OUTL); }); };
  const star = (K, x, y, c = YLW) => { K.R(x, y - 1, 1, 3, c); K.R(x - 1, y, 3, 1, c); };
  const QM = [".###.", "#...#", "....#", "..##.", "..#..", ".....", "..#.."];
  /* a speech bubble with a question mark or a crossed out bar in it: x, y its middle */
  const bub = (K, x, y, w, h, c, kind, side = 1) => {
    x = Math.round(x - w / 2); y = Math.round(y - h / 2); const { R, P, rbox } = K, tx = side > 0 ? x + 4 : x + w - 8;
    [[0, 4], [1, 3], [2, 2]].forEach(([j, n]) => { const a = side > 0 ? tx - 1 : tx + 5 - n - 1; R(a, y + h - 1 + j, n + 2, 1, OUTL); R(a + 1, y + h - 1 + j, n, 1, c); }); R(side > 0 ? tx : tx + 1, y + h + 2, 2, 1, OUTL);
    rbox(x, y, w, h, c); P(x + 1, y + 1, OUTL); P(x + w - 2, y + 1, OUTL); P(x + 1, y + h - 2, OUTL); P(x + w - 2, y + h - 2, OUTL); R(side > 0 ? tx : tx + 1, y + h - 1, 3, 1, c);
    const cx = x + Math.floor(w / 2), cy = y + Math.floor(h / 2);
    if (kind === "q") K.rows(cx - 2, cy - 3, QM, OUTL);
    else if (kind === "s") K.rows(cx - 1, cy - 2, ["##.", "..#", ".#.", "...", ".#."], OUTL);
    else if (kind === "y") { R(cx - 3, cy - 1, 7, 3, "#A9B4C6"); seg1(K, [cx - 3, cy + 2], [cx + 3, cy - 2], OUTL, 1); }
    else if (kind === "x") { rbox(cx - 5, cy - 2, 11, 5, "#A9B4C6", "#A9B4C6"); seg1(K, [cx - 4, cy + 4], [cx + 4, cy - 4], OUTL, 2); }
  };
  /* a big question mark, bent like a tube of light: cx its middle, y its top */
  const bigQ = (K, cx, y) => {
    const pts = []; for (let a = 195; a <= 400; a += 6) { const q = (a * Math.PI) / 180; pts.push([cx + Math.cos(q) * 11, y + 16 + Math.sin(q) * 11]); } pts.push([cx + 5, y + 26], [cx + 1, y + 30], [cx, y + 35]);
    const on = (r, c, dx = 0, dy = 0) => { for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])); for (let k = 0; k <= n; k++) pxDisc(K, Math.round(lerp(a[0], b[0], k / n)) + dx, Math.round(lerp(a[1], b[1], k / n)) + dy, r, c); } };
    on(5, OUTL); pxDisc(K, cx, y + 47, 5, OUTL); on(4, YLW); pxDisc(K, cx, y + 47, 4, YLW); on(1, "#FFF3A8", -1, -2); pxDisc(K, cx - 1, y + 45, 1, "#FFF3A8");
  };
  /* a potted plant seen from behind its seat: kind 0 a bush, 1 a cactus, 2 long leaves, 3 round leaves. x its middle, y where the seat hides it */
  const leafy = (K, x, y, kind, s) => {
    x = Math.round(x); const G = ["#7DB548", "#9CCB6A", MND, MNT];
    if (kind === 0) { [[-7, -6, 7], [7, -6, 7], [0, -13, 9]].forEach(([a, b, r]) => pxDisc(K, x + a + Math.round(s * -b / 13), y + b, r + 1, OUTL)); [[-7, -6, 7], [7, -6, 7], [0, -13, 9]].forEach(([a, b, r]) => pxDisc(K, x + a + Math.round(s * -b / 13), y + b, r, G[0])); pxDisc(K, x - 3 + Math.round(s), y - 16, 3, G[1]); pxDisc(K, x + 6, y - 8, 2, G[1]); }
    if (kind === 1) { K.rbox(x - 5, y - 26, 11, 28, G[2]); K.rbox(x - 12, y - 18, 5, 10, G[2]); K.R(x - 9, y - 12, 5, 4, OUTL); K.R(x - 9, y - 11, 5, 2, G[2]); K.rbox(x + 8, y - 22, 5, 10, G[2]); K.R(x + 5, y - 16, 5, 4, OUTL); K.R(x + 5, y - 15, 5, 2, G[2]); K.R(x - 2, y - 24, 1, 24, G[3]); K.R(x + 2, y - 24, 1, 24, G[3]); pxDisc(K, x, y - 27, 2, OUTL); pxDisc(K, x, y - 27, 1, "#F2A9C6"); }
    if (kind === 2) [[-13, -20], [13, -20], [-6, -27], [7, -27]].forEach(([a, b], i) => { const tx = x + a + Math.round(s * 1.5); poly(K, [[x - 2, y], [x + a * 0.45 - 3, y + b * 0.6], [tx, y + b], [x + a * 0.45 + 3, y + b * 0.55], [x + 3, y]], G[i % 2 ? 1 : 0]); });
    if (kind === 3) { [[-9, -14], [9, -13], [0, -21]].forEach(([a, b]) => seg1(K, [x, y], [x + a + s, y + b], OUTL, 2)); [[-9, -14, 5], [9, -13, 5], [0, -21, 6]].forEach(([a, b, r]) => { pxDisc(K, Math.round(x + a + s), y + b, r + 1, OUTL); pxDisc(K, Math.round(x + a + s), y + b, r, G[2]); pxDisc(K, Math.round(x + a + s) - 1, y + b - 1, 2, G[3]); }); }
  };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Reverse prompting", (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, ST = 118, SF = 134;
        /* the sunny room, two windows, the stage */
        K.vgrad(0, 0, AW, ST, "#FFF6D8", "#FFFDF4", 6); for (let x = 8; x < AW; x += 14) R(x, 0, 1, ST, "#F7EBC6");
        [[30, 0], [240, 1]].forEach(([x, i]) => { rbox(x, 18, 50, 46, "#C29468"); K.vgrad(x + 3, 21, 44, 40, "#A9D9FA", "#EAF7FF", 6); const Z = clip(K, x + 3, 21, x + 47, 61); if (!i) { pxDisc(Z, x + 14, 33, 9, "#FFF6C9"); pxDisc(Z, x + 14, 33, 6, "#FFE97A"); } else { ell(Z, x + 30, 32, 9, 3, "#FFFFFF"); ell(Z, x + 26, 29, 5, 3, "#FFFFFF"); } for (let k = 0; k < 5; k++) ell(Z, x + 4 + k * 11, 62, 8, 5 + (k % 2) * 3, k % 2 ? "#A5E8CB" : "#BFF0D8"); R(x + 24, 19, 2, 44, "#C29468"); rbox(x - 4, 63, 58, 4, "#DDB98D"); });
        /* the light of the lamp */
        poly(K, [[150, 58], [176, 58], [214, ST], [112, ST]], "rgba(255,236,140,0.28)", null);
        R(0, ST - 3, AW, 3, "#FFFFFF"); R(0, ST, AW, SF - ST, "#EBD3A8"); R(0, ST, AW, 1, "#C9A878"); for (let x = 12; x < AW; x += 34) R(x, ST + 1, 1, SF - ST - 1, "#D9BC8A"); R(0, ST + 8, AW, 1, "#D9BC8A");
        R(0, SF, AW, 1, OUTL); R(0, SF + 1, AW, 9, "#B69CFF"); R(0, SF + 1, AW, 2, "#D6C8FF"); for (let x = 9; x < AW; x += 18) { pxDisc(K, x, SF + 6, 2, "#FFF3A8"); } R(0, SF + 10, AW, 1, OUTL); K.vgrad(0, SF + 11, AW, AH - SF - 11, "#E6DEFF", "#F3EEFF", 4);
        /* the curtains */
        [[0, 1], [AW - 21, -1]].forEach(([x, k]) => { R(x, 0, 21, ST + 5, "#8FC3F7"); for (let i = 0; i < 4; i++) R(x + 2 + i * 5, 0, 2, ST + 5, i % 2 ? "#6FA9EA" : "#BFE0FF"); R(k > 0 ? x + 21 : x - 1, 0, 1, ST + 5, OUTL); R(x, ST + 5, 21, 1, OUTL); rbox(k > 0 ? -1 : AW - 21, 74, 22, 5, YLW); });
        R(0, 0, AW, 6, "#8FC3F7"); for (let x = 8; x < AW; x += 16) { pxDisc(K, x, 5, 9, OUTL); } for (let x = 8; x < AW; x += 16) { pxDisc(K, x, 5, 8, "#8FC3F7"); ell(K, x - 2, 5, 3, 5, "#BFE0FF"); } R(0, 0, AW, 4, "#6FA9EA");
        /* the lamp: a big yellow question mark on two wires */
        { const s = Math.round(Math.sin(w4)); pxDisc(K, 163 + s, 40, 27, "rgba(255,240,150,0.35)"); R(157 + s, 0, 1, 20, "#5B6478"); R(169 + s, 0, 1, 20, "#5B6478"); bigQ(K, 163 + s, 15); }
        /* the guest sofa and the founder, caught by a good question */
        { const x = 194, f = 128; ell(K, x + 42, f, 46, 2, SHD); [x + 5, x + 76].forEach((a) => rbox(a, f - 5, 5, 5, "#83603F")); rbox(x + 2, 78, 82, 36, "#B69CFF"); R(x + 4, 79, 78, 2, "#D6C8FF"); R(x + 42, 82, 1, 20, "#8F78E0"); rbox(x + 6, 102, 74, 21, "#CDB8FF"); R(x + 8, 103, 70, 2, "#EFE9FF"); R(x + 7, 112, 72, 1, "#8F78E0");
          const px = 219, py = 52; man(K, px, py, { d: -1, up: 1, m: 3, rows: 26, brow: 2 }); legs(K, px, py + 50, f);
          rbox(x - 4, 92, 13, 31, "#B69CFF"); R(x - 2, 93, 9, 2, "#D6C8FF"); rbox(x + 77, 92, 13, 31, "#B69CFF"); R(x + 79, 93, 9, 2, "#D6C8FF");
          armW(K, FN, [px + 31, py + 44], [x + 82, 92]);
          /* one finger on the chin */
          const h = [px + 12, py + 41 + Math.round(Math.sin(w4) * 0.6)]; arm2(K, FN, [px + 5, py + 44], [px - 1, py + 55], h); rbox(h[0] - 1, h[1] - 9, 4, 8, SKN); R(h[0], h[1] - 4, 2, 3, SKN); }
        /* the host: a small agent behind a desk that is far too big, on three cushions */
        { const cx = 92, top = 84, ft0 = 91, f = 128, b = 0; ell(K, cx, f, 62, 2, SHD);
          [cx - 9, cx + 7].forEach((a) => rbox(a, 116, 3, 12, "#83603F")); rbox(cx - 17, 113, 35, 4, "#DDB98D");
          [["#7FD8AE", "#BFF0D8"], ["#FFDF45", "#FFF3A8"], ["#B69CFF", "#E6DEFF"]].forEach(([c, l], i) => { const w = 37 - i * 2, y = 107 - i * 7; rbox(cx - Math.floor(w / 2), y, w, 7, c); R(cx - Math.floor(w / 2) + 2, y + 1, w - 4, 1, l); });
          const Z = clip(K, 0, 0, AW, top + 1); robo(Z, cx, ft0, SK, { d: 1, up: 0, aL: [cx - 18, top - 1], aR: [cx + 18, top - 1] });
          [cx - 8, cx + 2].forEach((x, i) => { const s = Math.round(Math.sin(w4 * 2 + i * 3) * 1); rbox(x, 90, 6, 6 + s, SK.c); rbox(x - 1, 95 + s, 8, 4, SK.l); });
          /* the desk: a thick top on two broad legs */
          [cx - 56, cx + 42].forEach((x) => { rbox(x, top + 5, 15, f - top - 5, "#DDB98D"); R(x + 2, top + 8, 2, f - top - 10, "#F2DDBD"); R(x + 9, top + 8, 1, f - top - 10, "#B98F63"); }); rbox(cx - 62, top, 125, 7, "#EBCB97"); R(cx - 60, top + 1, 121, 1, "#FFF1D2"); R(cx - 60, top + 5, 121, 1, "#C29468");
          /* both elbows on the desk, the cards between the hands */
          [-1, 1].forEach((k) => { seg1(K, [cx + k * 19, top - 2], [cx + k * 8, top - 6], OUTL, 5); }); [-1, 1].forEach((k) => { seg1(K, [cx + k * 19, top - 2], [cx + k * 8, top - 6], SK.c, 3); });
          rbox(cx - 5, top - 11, 14, 9, "#DCE5F2"); rbox(cx - 7, top - 10, 14, 10, "#FFFFFF"); [0, 1, 2].forEach((i) => R(cx - 5, top - 8 + i * 2, i === 2 ? 6 : 10, 1, "#A9B4C6")); [-1, 1].forEach((k) => { pxDisc(K, cx + k * 8, top - 5, 3, OUTL); pxDisc(K, cx + k * 8, top - 5, 2, SK.l); });
          /* a microphone and a mug */
          rbox(cx - 47, top - 3, 13, 4, "#5B6478"); R(cx - 42, top - 12, 3, 10, OUTL); R(cx - 41, top - 12, 1, 9, "#A9B4C6"); rbox(cx - 47, top - 25, 13, 15, "#8E9BB3"); R(cx - 45, top - 23, 9, 2, "#DCE5F2"); [0, 1, 2].forEach((i) => R(cx - 45, top - 20 + i * 3, 9, 1, "#5B6478")); 
          rbox(cx + 50, top - 7, 5, 5, "#FFFFFF"); rbox(cx + 41, top - 9, 11, 10, "#FFFFFF"); R(cx + 42, top - 5, 9, 2, MNT); }
        /* the audience: only office plants, seen from behind */
        [[14, 164, 0], [45, 165, 2], [82, 156, 3], [112, 156, 1], [146, 155, 0], [184, 156, 2], [214, 158, 3], [246, 160, 1], [278, 165, 0], [307, 164, 3]].forEach(([x, y, k], i) => { const s = Math.sin(w4 + i * 1.7) * 1.2; leafy(K, x, y, k, s); const lo = y > 162; rbox(x - 11, y - 1, 23, 9, "#EBCB97"); R(x - 10, y, 21, 2, "#FFF1D2"); if (lo) { rbox(x - 15, y + 5, 31, 20, BLU); R(x - 13, y + 6, 27, 2, "#A9BFFF"); } else rbox(x - 15, y + 5, 31, 8, BLU); });
      });
    },
  };

  SC.optician = {
    dur: 16.4, still: 15.4,
    build(svg, api) {
      const L = { a: "rough idea", t: ["who reads it", "the one action", "the limit"], y: "your yes" };
      const C1 = [2, 4.1, 6.2], YES = 9.9, OFF = 10.9, TY = 12.2, TE = 13.6, RX = 104, RY = 58, AX = 65, AF = 116, PX = 7, PY = 9, PW = 62, PH = 46;
      /* the picture: an envelope with a small yellow star. Worked out once, sharp and with three strengths of blur */
      /* is a point inside a five pointed star of that size round 0 0 */
      const inStar = (x, y, r) => { const v = []; for (let i = 0; i < 10; i++) { const a = (i * 36 - 90) * Math.PI / 180, q = i % 2 ? r * 0.5 : r; v.push([Math.cos(a) * q, Math.sin(a) * q]); } let c = false; v.forEach((p, i) => { const q = v[(i + 1) % 10]; if (p[1] > y !== q[1] > y && x < ((q[0] - p[0]) * (y - p[1])) / (q[1] - p[1]) + p[0]) c = !c; }); return c; };
      const px0 = (() => { const c = []; for (let y = 0; y < PH; y++) { c.push([]); for (let x = 0; x < PW; x++) { let q = y < 31 ? [143, 183, 255] : [111, 214, 168]; if (x > 9 && x < 52 && y > 8 && y < 38) { const e = x === 10 || x === 51 || y === 9 || y === 37, u = x < 31 ? x - 10 : 51 - x, fl = Math.abs(y - (10 + u * 0.72)) < 0.8 && u < 21, lo = y > 24 && Math.abs(y - (37 - u * 0.62)) < 0.6 && u < 15; q = e ? [38, 34, 46] : fl ? [120, 128, 146] : lo ? [205, 213, 228] : [255, 255, 255]; } const so = inStar(x - 30.5, y - 23.5, 11.5), st = inStar(x - 30.5, y - 23.5, 9); if (so) q = [38, 34, 46]; if (st) q = [255, 223, 69]; c[y].push(q); } } return c; })();
      const blur = (c, r, b) => { const pass = (s, h) => s.map((row, y) => row.map((_, x) => { const q = [0, 0, 0]; let n = 0; for (let i = -r; i <= r; i++) { const yy = h ? y : Math.max(0, Math.min(PH - 1, y + i)), xx = h ? Math.max(0, Math.min(PW - 1, x + i)) : x; const v = s[yy][xx]; q[0] += v[0]; q[1] += v[1]; q[2] += v[2]; n++; } return q.map((v) => v / n); })); let o = c; for (let i = 0; i < 2; i++) o = pass(pass(o, 1), 0); return o.map((row, y) => row.map((_, x) => o[Math.min(PH - 1, Math.floor(y / b) * b + (b >> 1))][Math.min(PW - 1, Math.floor(x / b) * b + (b >> 1))])); };
      const runs = (c) => { const o = []; c.forEach((row, y) => { let x0 = 0, k = ""; for (let x = 0; x <= PW; x++) { const s = x < PW ? `rgb(${row[x].map(Math.round).join(",")})` : "end"; if (s !== k) { if (k) o.push([x0, y, x - x0, k]); x0 = x; k = s; } } }); return o; };
      const PIC = [runs(blur(px0, 10, 6)), runs(blur(px0, 5, 4)), runs(blur(px0, 2, 2)), runs(px0)];
      const COL = [["#8FC3F7", "#DCEEFF"], ["#B69CFF", "#E6DEFF"], ["#FFDF45", "#FFF3A8"]];
      const lens = (K, x, y, i, r = 9) => { pxDisc(K, x, y, r, OUTL); pxDisc(K, x, y, r - 1, COL[i][0]); pxDisc(K, x, y, r - 3, COL[i][1]); K.R(x - 3, y - 3, 2, 3, "#FFFFFF"); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K, FY = 126, n = C1.filter((c) => t >= c).length;
        hall(K, SW, SH, FY, "#EFE9FF", "#FBF9FF", "#E1D7FB", ["#EBD9BC", "#DDC8A4"]);
        /* the picture on the wall */
        rbox(PX - 4, PY - 4, PW + 8, PH + 8, "#EBCB97"); R(PX - 3, PY - 3, PW + 6, 1, "#FFF1D2"); box(PX - 1, PY - 1, PW + 2, PH + 2, "#FFFFFF"); PIC[n].forEach(([x, y, w, c]) => R(PX + x, PY + y, w, 1, c));
        { const c = C1.find((q) => t >= q && t < q + 0.5); if (n === 3 && t < C1[2] + 0.9) [[4, 5], [PW - 5, 7], [PW - 7, PH - 6]].forEach(([a, b]) => star(K, PX + a, PY + b, "#FFFFFF")); }
        /* a small table with the typewriter */
        const TX = 25, TF = 114; ell(K, TX, 139, 24, 1, SHD); [6, 41].forEach((x) => rbox(x, TF + 3, 4, 22, "#C29468")); 
        /* what the founder sees: a soft beam from the glass to the picture */
        poly(K, [[RX - 6, RY - 9], [RX - 6, RY + 9], [PX + PW + 4, PY + PH - 2], [PX + PW + 4, PY + 2]], n === 3 ? "rgba(255,240,150,0.30)" : "rgba(143,195,247,0.18)", null);
        /* the chair: big, blue, on one foot, with an arm over the head that holds the round frame */
        const X = 134, Y = 39; ell(K, X + 18, 142, 27, 2, SHD); rbox(X + 13, 112, 10, 26, "#A9B4C6"); R(X + 15, 113, 2, 24, "#DCE5F2"); [X + 1, X + 31].forEach((a) => rbox(a, 112, 4, 14, "#8E9BB3")); rbox(X - 4, 136, 44, 6, "#5B6478"); R(X - 2, 137, 40, 1, "#8E9BB3");
        const arm = [[X + 42, 74], [X + 42, 27], [RX, 27], [RX, RY - 14]]; arm.slice(1).forEach((q, i) => seg1(K, arm[i], q, OUTL, 5)); arm.slice(1).forEach((q, i) => seg1(K, arm[i], q, "#A9B4C6", 3)); [arm[1], arm[2]].forEach(([a, b]) => { pxDisc(K, a, b, 4, OUTL); pxDisc(K, a, b, 3, "#DCE5F2"); });
        rbox(X - 7, 62, 50, 46, BLU); R(X - 5, 63, 46, 2, "#A9BFFF"); rbox(X - 4, 46, 44, 24, BLU); R(X - 2, 47, 40, 2, "#A9BFFF"); rbox(X - 9, 100, 54, 13, BLU); R(X - 7, 101, 50, 2, "#A9BFFF"); R(X - 8, 110, 52, 2, "#4F6FD8");
        const yes = t > YES - 0.35, nod = (t > C1[0] - 1.1 && t < C1[0] - 0.6) || (t > C1[1] - 1.1 && t < C1[1] - 0.6) || (t > C1[2] - 1 && t < C1[2] - 0.5) || (t > 8.7 && t < 9.2) ? 1 : 0;
        man(K, X, Y + nod, { d: t > YES - 0.1 && t < 12 ? -1 : -1, up: t < YES ? 0 : 0, m: t < C1[0] ? 3 : 0, rows: 26 }); rbox(X - 9, 101, 54, 12, BLU); R(X - 7, 102, 50, 2, "#A9BFFF"); R(X - 8, 110, 52, 2, "#4F6FD8"); lap(K, X, Y + 54, 125); rbox(X - 1, 124, 38, 5, "#8E9BB3"); R(X + 1, 125, 34, 1, "#DCE5F2");
        [[X - 10, 98], [X + 38, 98]].forEach(([a, b]) => { rbox(a, b, 11, 6, "#4F6FD8"); R(a + 2, b + 1, 7, 1, "#A9BFFF"); });
        armW(K, FN, [X + 5, Y + 45], [X - 4, 97]);
        if (yes) { const k = mov(t, YES - 0.35, YES), h = [lerp(X + 43, X + 44, k), lerp(97, 82, k)]; arm2(K, FN, [X + 31, Y + 45], [X + 41, Y + 57], h); if (k > 0.6) { rbox(Math.round(h[0]) - 3, Math.round(h[1]) - 9, 5, 8, SKN); R(Math.round(h[0]) - 2, Math.round(h[1]) - 4, 3, 3, SKN); } } else armW(K, FN, [X + 31, Y + 45], [X + 43, 97]);
        /* the round frame and what is in it */
        pxDisc(K, RX, RY, 15, OUTL); pxDisc(K, RX, RY, 14, "#DCE5F2"); pxDisc(K, RX, RY, 11, OUTL); pxDisc(K, RX, RY, 10, "#FBF9FF"); R(RX - 7, RY - 5, 3, 5, "#FFFFFF"); [0, 1, 2].forEach((i) => { if (n > i) { const r = 10 - i * 3; pxDisc(K, RX, RY, r, OUTL); pxDisc(K, RX, RY, r - 1, COL[i][0]); } }); if (n) { const r = 10 - (n - 1) * 3 - 3; pxDisc(K, RX, RY, Math.max(1, r), COL[n - 1][1]); if (n < 3) R(RX - 3, RY - 3, 2, 3, "#FFFFFF"); }
        [0, 1, 2].forEach((i) => { const a = ((-150 + i * 60) * Math.PI) / 180; pxDisc(K, Math.round(RX + Math.cos(a) * 15), Math.round(RY + Math.sin(a) * 15), 2, OUTL); pxDisc(K, Math.round(RX + Math.cos(a) * 15), Math.round(RY + Math.sin(a) * 15), 1, n > i ? COL[i][0] : "#FFFFFF"); });
        if (n) R(RX, RY + 15, 1, 6 + (n - 1) * 10, OUTL);
        /* the stool, the box with the lenses and the agent */
        ell(K, AX + 4, 141, 22, 1, SHD); [AX - 10, AX + 16].forEach((x) => rbox(x, AF + 3, 4, 141 - AF - 3, "#C29468")); R(AX - 7, 130, 24, 3, OUTL); R(AX - 7, 131, 24, 1, "#DDB98D"); rbox(AX - 14, AF, 37, 5, "#DDB98D"); R(AX - 12, AF + 1, 33, 1, "#F2DDBD");
        const held = C1.findIndex((c) => t >= c - 0.75 && t < c), BXX = AX + 17; [0, 1, 2].forEach((i) => { if (n <= i && held !== i) { pxDisc(K, BXX - 4 + i * 4, AF - 7, 3, OUTL); pxDisc(K, BXX - 4 + i * 4, AF - 7, 2, COL[i][0]); } }); rbox(BXX - 7, AF - 6, 15, 6, "#FFFFFF"); R(BXX - 5, AF - 4, 11, 1, "#C9DBF0");
        let aR = [AX + 13, AF - 9]; C1.forEach((c) => { const a = c - 1.1, b = c - 0.75, d = c + 0.3, e = c + 0.65, box0 = [BXX - 1, AF - 9], ring = [RX - 15, RY + 5]; if (t >= a && t < b) aR = [lerp(AX + 13, box0[0], mov(t, a, b)), lerp(AF - 9, box0[1], mov(t, a, b))]; else if (t >= b && t < c) aR = [lerp(box0[0], ring[0], mov(t, b, c - 0.1)), lerp(box0[1], ring[1], mov(t, b, c - 0.1))]; else if (t >= c && t < d) aR = ring; else if (t >= d && t < e) aR = [lerp(ring[0], AX + 13, mov(t, d, e)), lerp(ring[1], AF - 9, mov(t, d, e))]; });
        /* the cloth: over the typewriter until the thumb is up, then in a heap on the floor */
        const H0 = 7.4, H1 = 7.9, HC = [TX + 15, TF - 25], tw = t >= TY && t < TE ? Math.floor(t * 8) % 2 : 0; let aL = [AX - 13, AF - 9];
        if (t > H0 && t < OFF) aL = [lerp(AX - 13, HC[0], mov(t, H0, H1)), lerp(AF - 9, HC[1], mov(t, H0, H1))]; else if (t >= OFF && t < OFF + 0.5) { const k = mov(t, OFF, OFF + 0.5); aL = [lerp(HC[0], TX + 25, k), lerp(HC[1], TF - 32, k)]; } else if (t >= OFF + 0.5 && t < OFF + 1) { const k = mov(t, OFF + 0.5, OFF + 1); aL = [lerp(TX + 25, TX + 18, k), lerp(TF - 32, TF - 7, k)]; } else if (t >= OFF + 1) aL = [TX + 18, TF - 7 - tw * 3];
        /* typewriter, on its table */
        const typ = cl((t - TY) / (TE - TY)); { const f = TF; rbox(TX - 10, f - 32, 21, 18, "#FFFFFF"); if (t > TY) { [[16, 0], [12, 1], [14, 2]].forEach(([w, i]) => R(TX - 8, f - 29 + i * 3, Math.round(w * cl(typ * 3 - i)), 1, "#5B6478")); } rbox(TX - 15, f - 19, 31, 5, "#5B6478"); pxDisc(K, TX - 17, f - 17, 2, OUTL); pxDisc(K, TX + 17, f - 17, 2, OUTL); poly(K, [[TX - 14, f - 14], [TX + 14, f - 14], [TX + 17, f - 1], [TX - 17, f - 1]], MNT); R(TX - 12, f - 13, 25, 1, "#DDF7EA"); [0, 1].forEach((j) => { for (let i = 0; i < 6; i++) { const dn = tw && (i * 3 + j * 5 + Math.floor(t * 12)) % 5 === 0 ? 1 : 0; R(TX - 12 + i * 4 + j, f - 10 + j * 4 + dn, 3, 3, OUTL); P(TX - 11 + i * 4 + j, f - 9 + j * 4 + dn, "#FFFFFF"); } }); }
        rbox(TX - 23, TF, 47, 4, "#DDB98D"); R(TX - 21, TF + 1, 43, 1, "#F2DDBD");
        { const D = [[-13, -34], [13, -34], [19, -16], [21, 5], [10, 2], [0, 6], [-11, 2], [-21, 5], [-19, -16]], HP = [[-6, -8], [4, -9], [11, -5], [16, 0], [8, 0], [2, 0], [-6, 0], [-14, 0], [-11, -5]]; const u = mov(t, OFF, OFF + 0.5), v = mov(t, OFF + 0.45, OFF + 0.95); const hang = [[-3, 0], [3, 0], [8, 12], [9, 26], [5, 24], [0, 28], [-5, 24], [-9, 26], [-8, 12]], hx = lerp(HC[0], TX + 25, u), hy = lerp(HC[1], TF - 32, u);
          const pts = D.map((d, i) => { const a = [TX + d[0], TF + d[1]], b = [hx + hang[i][0], hy + hang[i][1]], c = [TX + 11 + HP[i][0], 142 + HP[i][1]], q = [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; return [Math.round(lerp(q[0], c[0], v)), Math.round(lerp(q[1], c[1], v))]; }); poly(K, pts, "#FFF3A8"); if (u < 0.05) { [[-12, -24, 1, 24], [0, -26, 1, 28], [12, -24, 1, 24]].forEach(([a, b, w, h]) => R(TX + a, TF + b, w, h, "#E9D98A")); R(TX - 11, TF - 33, 22, 1, "#FFFFFF"); } else if (v >= 1) { R(TX + 4, 137, 8, 1, "#E9D98A"); R(TX + 14, 139, 7, 1, "#E9D98A"); } }
        const wait = t > H1 && t < YES;
        robo(K, AX, AF, SK, { d: t < H0 ? (held >= 0 ? 2 : 2) : t < H1 ? -2 : t < OFF - 0.3 ? 2 : -2, up: wait ? 1 : 0, happy: t > YES + 0.1 && t < OFF - 0.2 ? 1 : 0, aL, aR });
        /* the lens on its way */
        if (held >= 0) { const c = C1[held], k = mov(t, c - 0.65, c - 0.1); lens(K, Math.round(lerp(BXX, RX, k)), Math.round(lerp(AF - 12, RY, k)), held); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 3, OUTL); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 2, SK.l); }
        C1.forEach((c) => { if (t >= c && t < c + 0.35) [[-19, -8], [19, -10], [17, 13]].forEach(([a, b]) => star(K, RX + a, RY + b, "#8F78E0")); });
        if (t >= OFF + 1) { pxDisc(K, Math.round(aL[0]), Math.round(aL[1]), 3, OUTL); pxDisc(K, Math.round(aL[0]), Math.round(aL[1]), 2, SK.l); }
      }, (g) => {
        const A = mpl(g, L.a, { size: 18, fill: "#FFFFFF" }).g, T = L.t.map((s, i) => mpl(g, s, { size: 17, fill: COL[i][1] }).g), Y = mpl(g, L.y, { size: 18, fill: MNL }).g;
        return (t) => { if (t < C1[2]) popPut(A, t, 0.4, 33 * 4, 66.5 * 4); else see(A, 1 - cl((t - C1[2]) / 0.2)); T.forEach((q, i) => popPut(q, t, C1[i] + 0.15, RX * 4 - (i === 1 ? 4 : 0), (80.5 + i * 10) * 4)); popPut(Y, t, YES + 0.05, 182 * 4, 66 * 4); };
      });
    },
  };

  /* a fat blue fish at any angle: x, y its middle, a the way its mouth points, k its size */
  const fish = (K, x, y, a, k = 1) => {
    x = Math.round(x); y = Math.round(y); const c = Math.cos(a), s = Math.sin(a), fl = c < -0.1 ? -1 : 1, n = Math.ceil(18 * k);
    const at1 = (u, v) => { const e = (u * u) / 100 + (v * v) / 50; if (e <= 1) return (u - 5) ** 2 + (v + 2) ** 2 < 1.6 ? OUTL : (u - 5) ** 2 + (v + 2) ** 2 < 5 ? "#FFFFFF" : u > 8 && Math.abs(v - 1) < 1 ? "#A9BFFF" : v > 2 ? "#A9BFFF" : Math.abs(u + 1) < 3 && Math.abs(v - 1) < 1.6 ? "#4F6FD8" : BLU; if (u < -7 && u > -15 && Math.abs(v) < (-u - 7) * 0.85 + 1.5) return "#4F6FD8"; if (u > -5 && u < 3 && v < -5 && v > -9 - u * 0.4) return "#4F6FD8"; return ""; };
    const hit = (i, j) => { const u = (i * c + j * s) / k, v = ((-i * s + j * c) * fl) / k; return at1(u, v); };
    for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) { const q = hit(i, j); if (q) K.P(x + i, y + j, q); else if (hit(i - 1, j) || hit(i + 1, j) || hit(i, j - 1) || hit(i, j + 1)) K.P(x + i, y + j, OUTL); }
  };
  /* an old green rubber boot: x the middle of its shaft, f its sole */
  const boot = (K, x, f) => {
    x = Math.round(x); f = Math.round(f); const { R, P, rbox } = K, G = "#5FC296", D = "#48A67E", H = "#A5E8CB";
    rbox(x - 7, f - 24, 14, 22, G); rbox(x - 7, f - 13, 26, 11, G); R(x - 6, f - 13, 12, 10, G); P(x + 18, f - 13, OUTL); R(x - 5, f - 20, 2, 16, H); R(x + 3, f - 20, 2, 9, D); R(x + 7, f - 11, 8, 2, H); R(x - 6, f - 5, 24, 2, D);
    rbox(x - 8, f - 26, 16, 5, H); R(x - 6, f - 25, 12, 1, "#3E8F6B"); rbox(x - 8, f - 3, 28, 4, "#5B6478"); [0, 1, 2, 3].forEach((i) => R(x - 5 + i * 7, f - 1, 3, 1, "#8E9BB3")); rbox(x + 1, f - 10, 6, 6, "#FFF3A8");
  };
  /* the float: a small yellow question mark */
  const floatQ = (K, x, y) => { x = Math.round(x); y = Math.round(y); for (let j = 0; j < 7; j++) for (let i = 0; i < 5; i++) if (QM[j][i] === "#") K.R(x - 3 + i, y - 4 + j, 3, 3, OUTL); K.rows(x - 2, y - 3, QM, YLW); };

  SC.bathtub = {
    dur: 16.8, still: 15.8,
    build(svg, api) {
      const L = { a: "free until March", b: "price after March?", c: "not known" };
      const CX = 50, RY = 90, AX = 110, F = 112, H = [95, 98], FX = 70, TB = 104, BWX = 177, BTX = 134, RAD = 62;
      const D1 = 1.3, U1 = 1.6, U1e = 2.4, W0 = 4, W1 = 4.7, W2 = 5.1, B0 = 5.2, B1 = 5.9, D2 = 6.9, U2 = 7.9, U2e = 8.6, Q0 = 9.7, S0 = 11.3, S1 = 12.3, S2 = 12.7, R0 = 12.9, R1 = 13.4, CD = 13.8;
      const rad = (a) => (a * Math.PI) / 180, tipA = (a) => [H[0] + Math.cos(rad(a)) * RAD, H[1] + Math.sin(rad(a)) * RAD];
      /* the angle of the rod: it leans over the tub, then goes behind the head to the table */
      const ang = (t) => { const w = -121, u = -112; if (t < U1) return w; if (t < W0) return lerp(w, u, mov(t, U1, U1e)); if (t < W1) return lerp(u, -44, mov(t, W0, W1)); if (t < B0) return -44; if (t < B1) return lerp(-44, w, mov(t, B0, B1)); if (t < U2) return w + (t > D2 ? Math.sin(t * 22) * 1.2 - 3 : 0); if (t < S0) return lerp(w, u, mov(t, U2, U2e)); if (t < S1) return lerp(u, -51, mov(t, S0, S1)); if (t < R0) return -51; return lerp(-51, -104, mov(t, R0, R1)); };
      /* the fish: out of the water, over the head of the agent, into the bowl. x, y, the way its mouth points, its size */
      const fishAt = (t) => { if (t < U1 || t < D1) return null; const p = tipA(ang(t)); if (t < W0) { const k = mov(t, U1, U1e), m = [lerp(FX, p[0], k), lerp(104, p[1] + 13, k)]; return [m[0] + (t > U1e ? Math.sin(t * 6) * 1 : 0), m[1] + 10, -Math.PI / 2 + (t > U1e ? Math.sin(t * 9) * 0.12 : 0), 1]; } if (t < W1) { const k = mov(t, W0, W1), o = rad(lerp(90, 372, k)); return [p[0] + Math.cos(o) * 22, p[1] + Math.sin(o) * 20 + (k < 1 ? 0 : 0), o + Math.PI, 1]; } const o = [H[0] + Math.cos(rad(-44)) * RAD + 21, H[1] + Math.sin(rad(-44)) * RAD + 4]; if (t < W2) { const k = run1(t, W1, W2); return [lerp(o[0], BWX, k), lerp(o[1], TB - 11, k * k) - Math.sin(k * Math.PI) * 5, Math.PI * (1.07 - 0.07 * k), lerp(1, 0.66, k)]; } return [BWX - 1 + Math.sin((t - W2) * 1.4) * 1.2, TB - 11 + Math.sin((t - W2) * 2.1) * 1, Math.PI, 0.66]; };
      /* the boot: the middle of its shaft and its sole */
      const bootAt = (t) => { if (t < U2) return null; const p = tipA(ang(t)); if (t < S0) { const k = mov(t, U2, U2e); return [lerp(FX, p[0], k), lerp(124, p[1] + 38, k)]; } if (t < S1) { const k = mov(t, S0, S1), q = run1(t, S0, S1); return [p[0], p[1] + 27 + 11 * (1 - cl(q / 0.3))]; } if (t < S2) return [p[0], lerp(p[1] + 27, TB, mov(t, S1, S2))]; return [tipA(-51)[0], TB]; };
      const rimF = (x) => 7 * Math.sqrt(Math.max(0, 1 - ((x - CX) / 46) ** 2));
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K, FY = 116; hall(K, SW, SH, FY, "#DDF0FF", "#F6FBFF", "#CDE6FA");
        /* two windows full of sun */
        [[138, 8, 52, 38, 1], [5, 6, 36, 28, 0]].forEach(([x, y, w, h, sun]) => { rbox(x, y, w, h, "#C29468"); K.vgrad(x + 3, y + 3, w - 6, h - 6, "#A9D9FA", "#FFF6DC", 5); const Z = clip(K, x + 3, y + 3, x + w - 3, y + h - 3); if (sun) { pxDisc(Z, x + 13, y + 13, 8, "#FFF6C9"); pxDisc(Z, x + 13, y + 13, 5, "#FFE97A"); } for (let i = 0; i < 6; i++) ell(Z, x + 4 + i * 10, y + h - 2, 8, 4 + (i % 2) * 3, i % 2 ? "#A5E8CB" : "#BFF0D8"); R(x + (w >> 1) - 1, y + 1, 2, h - 2, "#C29468"); rbox(x - 3, y + h - 1, w + 6, 4, "#DDB98D"); });
        /* the side table with the glass bowl */
        ell(K, 163, 141, 40, 1, SHD); [130, 191].forEach((x) => rbox(x, TB + 5, 5, 141 - TB - 5, "#C29468")); rbox(126, TB, 74, 6, "#DDB98D"); R(128, TB + 1, 70, 1, "#F2DDBD"); rbox(134, TB + 6, 58, 8, "#EBCB97"); [148, 172].forEach((x) => R(x, TB + 9, 7, 2, "#A37853"));
        const fs = fishAt(t); const bowl = (front) => { const y = TB - 13; if (!front) { pxDisc(K, BWX, y, 13, OUTL); pxDisc(K, BWX, y, 12, "#EAF6FF"); const Z = clip(K, 0, y - 5, SW, TB); pxDisc(Z, BWX, y, 12, "#BFE3FA"); R(BWX - 10, y - 5, 21, 1, "#FFFFFF"); R(BWX - 8, TB - 3, 17, 1, "#EBCB97"); } else { R(BWX - 9, y - 7, 2, 9, "#FFFFFF"); P(BWX - 8, y + 3, "#FFFFFF"); rbox(BWX - 11, y - 13, 23, 4, "#EAF6FF"); R(BWX - 9, y - 12, 19, 1, "#FFFFFF"); } };
        bowl(0); if (fs && t >= W2) fish(K, ...fs); bowl(1);
        /* the tub: its far rim, the water, the founder in it, then the near rim and the white side */
        ell(K, CX, 138, 42, 2, SHD); const far = (x, a, b, y) => y - Math.round(b * Math.sqrt(Math.max(0, 1 - ((x - CX) / a) ** 2))); for (let x = CX - 47; x <= CX + 47; x++) { const y = far(x, 47, 8, RY), o = far(x + Math.sign(x - CX), 47, 8, RY); R(x, y, 1, RY + 5 - y, "#FFFFFF"); R(x, y, 1, Math.max(1, o - y), OUTL); if (Math.abs(x - CX) <= 41) { const q = far(x, 42, 5, RY + 1), z = far(x + Math.sign(x - CX), 42, 5, RY + 1); R(x, q, 1, RY + 7 - q, "#8FD3F5"); R(x, q - 1, 1, Math.max(1, z - q), "#9FB6CE"); } } ell(K, CX, RY, 38, 2, "#BFE8FB");
        const bt = bootAt(t), nod = t > U1e + 0.4 && t < W0 && Math.floor(t * 3.4) % 2 ? 1 : 0, seeB = t > U2e && t < Q0, shr = t > Q0 && t < S0 - 0.1, fx = 15, fy = 40 + nod;
        { const Z = clip(K, 0, 0, SW, 92); const su = shr ? Math.round(mov(t, Q0, Q0 + 0.25) * 2) : 0; man(Z, fx, fy - 0, { d: t < D1 ? 0 : t < W0 + 0.4 ? 1 : t < B1 ? 1 : 1, up: seeB || (t > U1e && t < W0) ? 1 : 0, m: seeB ? 2 : t > Q0 && t < CD + 0.3 ? 3 : 0, rows: 27, brow: t > U2e && t < S1 ? 2 : 0 });
          /* the arm on the rim, or a palm turned up: no idea */
          if (shr) { const k = mov(t, Q0, Q0 + 0.25), h = [lerp(56, 60, k), lerp(93, 79, k)]; arm2(K, FN, [fx + 31, fy + 45 - su], [fx + 40, fy + 46], h); } }
        /* the coffee in the other hand */
        { const sip = 0, h = [fx - 4, fy + 34 - (shr ? 1 : 0)]; arm2(K, FN, [fx + 5, fy + 45], [fx - 5, fy + 50], h); rbox(h[0] - 9, h[1] - 7, 6, 6, "#FFFFFF"); rbox(h[0] - 5, h[1] - 10, 11, 11, "#FFFFFF"); R(h[0] - 4, h[1] - 9, 9, 2, "#8A5F45"); hand(K, FN, [h[0] + 3, h[1] + 1]); if (t < U2) [0, 0.5].forEach((q) => { const k = (t * 0.5 + q) % 1; pxDisc(K, h[0] + Math.round(Math.sin(k * 6 + q) * 1), Math.round(h[1] - 13 - k * 9), k > 0.7 ? 1 : 2, "#FFFFFF"); }); }
        { const Z = clip(K, 0, RY - 1, SW, 100); for (let x = CX - 40; x <= CX + 40; x++) { const d = 5 * Math.sqrt(Math.max(0, 1 - ((x - CX) / 41) ** 2)); if (x > fx - 2 && x < fx + 38) Z.R(x, RY + 1, 1, Math.max(1, Math.round(d)), "#8FD3F5"); } ell(Z, fx + 18, RY, 21, 1, "#D6F2FF"); }
        /* rings on the water where the line goes in */
        const inW = t < U1 + 0.1 || (t > B1 - 0.05 && t < U2 + 0.1); if (inW) { const hard = t > D2 ? 1 : 0, dip = (t > D1 && t < U1) || hard; ell(K, FX, RY + 2, 7 + (dip ? Math.floor(t * 8) % 3 : Math.floor(t * 1.5) % 2), 2, "#D6F2FF"); ell(K, FX, RY + 2, 4, 1, "#8FD3F5"); }
        /* the rod, behind the agent */
        const tp = tipA(ang(t)), pull = t > D2 && t < U2 ? 6 : t >= U2 && t < S2 ? 3 : t > D1 && t < W0 ? 2 : 0, mid = [lerp(H[0], tp[0], 0.55) + (tp[0] < H[0] ? pull * 0.5 : -pull * 0.5), lerp(H[1], tp[1], 0.55) - pull * 0.6], butt = [H[0] - Math.cos(rad(ang(t))) * 12, H[1] - Math.sin(rad(ang(t))) * 12]; const tip = pull > 5 ? [tp[0] - 1, tp[1] + 6] : tp;
        const curve = spline([butt, H, mid, tip]); for (let i = 0; i + 1 < curve.length; i++) seg1(K, curve[i], curve[i + 1], OUTL, 3); for (let i = 0; i + 1 < curve.length; i++) seg1(K, curve[i], curve[i + 1], "#DDB98D", 1);
        /* the stool and the agent */
        ell(K, AX, 141, 18, 1, SHD); [AX - 13, AX + 10].forEach((x) => rbox(x, F + 4, 4, 141 - F - 4, "#C29468")); R(AX - 10, 129, 21, 3, OUTL); R(AX - 10, 130, 21, 1, "#DDB98D"); rbox(AX - 16, F, 33, 5, "#DDB98D"); R(AX - 14, F + 1, 29, 1, "#F2DDBD");
        const put1 = t > S1 && t < R1, cardK = t > CD - 0.45 && t < CD + 0.5, sh = t > D2 && t < U2 ? Math.round(Math.sin(t * 20)) : 0; let aR = [AX + 13, F - 9]; if (cardK) { const k = t < CD ? mov(t, CD - 0.45, CD - 0.05) : 1 - mov(t, CD + 0.15, CD + 0.5); aR = [lerp(AX + 13, BTX - 9, k), lerp(F - 9, TB + 6, k)]; }
        robo(K, AX + sh, F, MI, { d: t > W0 + 0.35 && t < B0 + 0.2 ? 2 : t > S0 + 0.5 ? (t > R1 && t < CD - 0.4 ? 2 : 2) : -2, up: t > U1e && t < W0 ? 1 : 0, happy: (t > U1e && t < W0) || (t > W2 && t < B0 + 0.2) ? 1 : 0, unsure: t > U2e && t < S0 ? 1 : 0, aL: H, aR });
        /* line, float, and what hangs on it */
        const line = (a, b) => seg1(K, a, b, "#5B6478", 1); if (inW && t < U1) { const d = t > D1 ? 4 : Math.round(Math.sin(t * 3)); line(tip, [FX, RY - 3 + d]); floatQ(K, FX, RY - 3 + d); } else if (inW && t >= B1 - 0.05 && t < U2) { const d = t > D2 ? 5 : Math.round(Math.sin(t * 3)); line(tip, [FX, RY - 3 + d]); if (t < D2) floatQ(K, FX, RY - 3 + d); else { const Z = clip(K, 0, 0, SW, RY + 3); floatQ(Z, FX, RY + d - 2); } }
        else if (t >= B0 && t < B1) { const k = mov(t, B0, B1); line(tip, [lerp(tip[0], FX, k), lerp(tip[1] + 8, RY - 3, k)]); floatQ(K, lerp(tip[0], FX, k), lerp(tip[1] + 8, RY - 3, k)); }
        if (fs && t < W2) { const c = Math.cos(fs[2]), s1 = Math.sin(fs[2]), mo = [fs[0] + c * 10 * fs[3], fs[1] + s1 * 10 * fs[3]]; if (t < W1) line(tip, mo); const Z = t < U1 + 0.35 ? clip(K, 0, 0, SW, RY + 3) : K; fish(Z, ...fs); if (t < W1) { Z.rbox(Math.round(mo[0]) + 1, Math.round(mo[1]) - 2, 9, 6, "#FFFFFF"); floatQ(K, tip[0], tip[1] + 2); } }
        if (bt) { const top = bt[1] - 26; if (t < S2 + 0.1) line(tip, [bt[0], top]); const Z = t < U2 + 0.45 ? clip(K, 0, 0, SW, RY + 3) : K; boot(Z, bt[0], bt[1]); if (t < S2 + 0.1) floatQ(K, tip[0], Math.min(tip[1], top - 3)); else floatQ(K, tip[0], tip[1] + 1);
          /* water runs out of it */
          if (t > U2 + 0.3 && t < Q0 + 0.6) [0, 1, 2, 3].forEach((i) => { const k = (t * 1.6 + i / 4) % 1, x = bt[0] - 10 + (i % 2) * 31, y0 = top + 4 + (i % 2) * 14, y = y0 + k * k * (RY - y0); pxDisc(K, Math.round(x), Math.round(y), 1, "#6CC3EE"); }); }
        /* splashes, small round drops */
        [[U1 + 0.1, FX, RY], [U2 + 0.1, FX, RY], [W2, BWX, TB - 26]].forEach(([a, x, y]) => { const k = run1(t, a, a + 0.55); if (k > 0 && k < 1) [-9, -5, 5, 9].forEach((d) => pxDisc(K, Math.round(x + d * (0.6 + k)), Math.round(y - Math.sin(k * Math.PI) * (13 - Math.abs(d))), 1, "#6CC3EE")); });
        /* the near rim and the side of the tub */
        for (let x = CX - 46; x <= CX + 46; x++) { const y = RY + Math.round(rimF(x)); R(x, y - 3, 1, 1, "#9FB6CE"); R(x, y - 2, 1, 4, "#FFFFFF"); R(x, y + 2, 1, 1, OUTL); const u = Math.abs(x - CX) / 46, b = 128 - Math.round(Math.pow(u, 5) * 26); if (Math.abs(x - CX) < 43 && b > y + 3) { R(x, y + 3, 1, b - y - 3, x < CX - 24 ? "#FFFFFF" : x > CX + 26 ? "#DCE8F5" : "#F4F9FF"); R(x, b, 1, 1, OUTL); } } [-1, 1].forEach((k) => { for (let y = RY + 6; y < 128; y++) { let x = 42; while (x > 0 && 128 - Math.round(Math.pow(x / 46, 5) * 26) < y) x--; R(CX + k * (x + 1), y, 1, 1, OUTL); } }); R(CX - 46, RY, 1, 1, OUTL); R(CX - 32, 101, 3, 14, "#FFFFFF"); R(CX - 28, 104, 26, 1, "#DCE8F5");
        [CX - 27, CX + 27].forEach((x, i) => { const k = i ? 1 : -1; pxDisc(K, x, 129, 4, OUTL); pxDisc(K, x, 129, 3, YLW); rbox(x - 4 + k * 2, 132, 9, 6, YLW); R(x - 1 + k * 2, 135, 1, 2, OUTL); R(x + 2 + k * 2, 135, 1, 2, OUTL); P(x - 1, 128, "#FFFFFF"); });
        /* the hand of the arm that rests on the rim */
        if (!shr) { armW(K, FN, [fx + 31, fy + 46], [55, 95]); }
        /* the card on the boot hangs on a string */
        if (t > CD) R(BTX - 2, TB - 3, 1, 10, OUTL);
      }, (g) => {
        const A = mpl(g, L.a, { size: 17, fill: "#CFE0FF" }).g, B = mpl(g, L.b, { size: 17, fill: MNL }).g, C = mpl(g, L.c, { size: 16, fill: "#FFFFFF" }).g;
        return (t) => { const f = fishAt(t); if (f && t > U1e) { const k = mov(t, W2, W2 + 0.4), x = t < W2 ? Math.max(24, Math.min(174, f[0] + 3)) : lerp(174, 175.5, k), y = t < W0 ? 27.5 : t < W1 ? lerp(27.5, 24, mov(t, W0, W1)) : t < W2 ? lerp(24, 60, run1(t, W1, W2)) : lerp(60, 73.6, k); popPut(A, t, U1e, Math.round(x) * 4, y * 4); } else see(A, 0);
          const b = bootAt(t); if (b && t > U2e) { const p = tipA(ang(Math.min(t, S2))), k = mov(t, S2 + 0.1, R1), x = lerp(p[0] + 4, 140, k), y = lerp(p[1] - 12.5, 64, k); popPut(B, t, U2e, Math.round(x) * 4, y * 4); } else see(B, 0); popPut(C, t, CD, (BTX + 4) * 4, (TB + 10.5) * 4); };
      });
    },
  };

  /* a lint roller as long as a broom: c the middle of its white roll, h the hands. sp turns the paper */
  const lint = (K, c, h, sp = 0) => {
    const l = Math.hypot(h[0] - c[0], h[1] - c[1]) || 1, u = [(h[0] - c[0]) / l, (h[1] - c[1]) / l], n = [-u[1], u[0]], q = (a, b) => [c[0] + u[0] * a + n[0] * b, c[1] + u[1] * a + n[1] * b], pg = (v, f) => poly(K, v.map((e) => e.map(Math.round)), f);
    let e = Math.min(64, l + 9 + Math.max(0, l - 34)); while (e > 30 && c[1] + u[1] * e > 139) e--;
    seg1(K, q(17, 0), q(e, 0), OUTL, 6); seg1(K, q(17, 0), q(e - 1, 0), BLU, 4); seg1(K, q(e - 16, 0), q(e - 1, 0), "#4F6FD8", 4);
    pg([q(-20, -5), q(-16, -5), q(-16, 5), q(-20, 5)], BLU); pg([q(16, -6), q(22, -4), q(22, 4), q(16, 6)], BLU);
    pg([q(-17, -8), q(17, -8), q(17, 8), q(-17, 8)], "#FFFFFF"); seg1(K, q(-15, 6), q(15, 6), "#DCE5F2", 2); for (let i = 0; i < 3; i++) { const a = -12 + ((i * 10 + sp) % 30); if (a < 15) seg1(K, q(a, -6), q(a, 5), "#DCE5F2", 1); }
    return q;
  };
  /* the founder on foot: st lifts one shoe */
  const walk = (K, x, y, st, o = {}) => { x = Math.round(x); y = Math.round(y); [[x + 8, 1], [x + 19, 2]].forEach(([a, i]) => { const u = st === i ? 2 : 0; K.rbox(a, y + 48, 10, 13 - u, "#55679A"); K.R(a + 7, y + 49, 2, 10 - u, "#43527E"); K.rbox(a - 1, y + 59 - u, 12, 5, "#8A5F45"); }); man(K, x, y, Object.assign({ rows: 25 }, o)); K.R(x + 7, y + 49, 22, 1, OUTL); };
  const brief = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.rbox(x - 7, y - 9, 14, 18, "#FFFFFF"); K.R(x - 4, y - 6, 6, 2, MND); [0, 1, 2, 3].forEach((i) => K.R(x - 4, y - 2 + i * 2, i === 3 ? 5 : 8, 1, "#A9B4C6")); };

  SC.roller = {
    dur: 17, still: 15.8,
    build(svg, api) {
      const L = { a: "half answers", b: "new chat", c: "only the brief" }, FO = 142, AF = 136, WX = 114;
      const T1 = 3.3, RH = 4.2, RB = 4.95, RC = 5.7, RD = 6.05, RE = 8.2, RF = 8.8, G0 = 9, G1 = 10.9, P0 = 11, P1 = 11.7, WR = 12.1, SHK = 11.2;
      const X = (t) => (t < T1 ? lerp(-42, 26, cl(t / T1)) : t < G0 ? 26 : lerp(26, 122, mov(t, G0, G1))), AX = (t) => lerp(99, 98, mov(t, G1, G1 + 0.4));
      const FLO = [[12, 34, 19, 15, "#FFFFFF", "q", 1], [35, 27, 17, 13, "#FFEE9A", "x", 1], [58, 35, 19, 15, "#BFDDFF", "q", -1], [82, 25, 19, 15, "#FFEE9A", "q", 1], [93, 42, 17, 13, "#FFFFFF", "x", -1], [14, 61, 17, 13, "#BFDDFF", "x", 1], [36, 47, 17, 14, "#FFEE9A", "q", 1], [100, 68, 17, 13, "#BFDDFF", "q", 1]];
      /* the bubbles that stick: where they hang on the founder, when they land, when the roller takes them, where they sit on the roll */
      const ST = [[18, 8, 1.9, RH + 0.35, "#FFFFFF", "q", -13, -8], [5, 41, 1.1, RD + 0.15, "#FFEE9A", "q", 12, 8], [24, 43, 2.3, RD + 0.45, "#BFDDFF", "x", -2, 9], [9, 52, 1.5, RD + 1.05, "#FFFFFF", "x", 5, -9], [25, 56, 2.8, RD + 1.45, "#FFEE9A", "x", -15, 7]];
      const HM = [84, 117];
      const roll = (t) => { const id = [81, 72]; const p = [[T1 + 0.3, id], [RH, [42, FO - 64 - 4]], [RB, [40, FO - 64 - 3]], [RB + 0.35, [71, 81]], [RC - 0.15, [69, 99]], [RC + 0.1, [60, 119]], [RD, [43, 122]], [RE, [43, 132]], [RE + 0.2, [68, 124]], [RE + 0.35, [76, 104]], [RF, id]]; if (t <= p[0][0]) return id; for (let i = 0; i + 1 < p.length; i++) if (t < p[i + 1][0]) { const k = mov(t, p[i][0], p[i + 1][0]), on = t > RH && t < RB || t > RD && t < RE; return [lerp(p[i][1][0], p[i + 1][1][0], k) + (on ? Math.sin(t * 9) * 3 : 0), lerp(p[i][1][1], p[i + 1][1][1], k)]; } return id; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K, FY = 124;
        /* the full room on the left, the bright and empty one on the right */
        { const Z = clip(K, 0, 0, WX + 3, SH); hall(Z, SW, SH, FY, "#E2F6EC", "#F7FDFA", "#CFEEDF"); const Y = clip(K, WX + 3, 0, SW, SH); hall(Y, SW, SH, FY, "#FFF9DC", "#FFFEF6", "#FBF0C4", ["#F1E3C6", "#E6D4B0"]); }
        rbox(150, 12, 40, 36, "#C29468"); K.vgrad(153, 15, 34, 30, "#A9D9FA", "#FFF6DC", 5); { const Z = clip(K, 153, 15, 187, 45); pxDisc(Z, 162, 25, 7, "#FFF6C9"); pxDisc(Z, 162, 25, 5, "#FFE97A"); for (let i = 0; i < 4; i++) ell(Z, 156 + i * 10, 46, 8, 4 + (i % 2) * 2, i % 2 ? "#A5E8CB" : "#BFF0D8"); } R(169, 13, 2, 34, "#C29468"); rbox(147, 47, 46, 4, "#DDB98D");
        /* the light of the door on the floor and in the opening */
        poly(K, [[WX + 3, FY], [WX + 3, SH], [76, SH], [90, FY]], "rgba(255,240,150,0.45)", null); poly(K, [[WX, 60], [WX, FY], [92, FY], [104, 60]], "rgba(255,240,150,0.28)", null);
        R(WX, 0, 8, 60, "#FFFFFF"); R(WX, 0, 1, 60, OUTL); R(WX + 7, 0, 1, 60, OUTL); R(WX + 2, 0, 2, 58, "#E6EAF2"); rbox(WX - 3, 57, 14, 5, YLW); R(WX - 1, 58, 10, 1, "#FFF3A8"); R(WX + 1, 62, 6, FO - 62, "rgba(255,244,170,0.55)"); rbox(WX - 6, FO - 1, 20, 4, YLW); R(WX - 4, FO, 16, 1, "#FFF3A8");
        /* the open door, behind the people */
        poly(K, [[WX + 8, 62], [WX + 23, 67], [WX + 23, 146], [WX + 8, 141]], "#FFFFFF"); poly(K, [[WX + 11, 67], [WX + 20, 70], [WX + 20, 98], [WX + 11, 96]], "#FFF3A8", "#D9B93A"); poly(K, [[WX + 11, 102], [WX + 20, 104], [WX + 20, 139], [WX + 11, 136]], "#FFF3A8", "#D9B93A");
        /* the bubbles in the air */
        FLO.forEach(([x, y, w, h, c, k, s], i) => bub(K, x + Math.sin(t * 0.9 + i * 2) * 1.4, y + Math.sin(t * 1.3 + i * 1.3) * 2, w, h, c, k, s));
        /* the desk of the second agent */
        const wr = t > WR, wk = run1(t, WR, 15); ell(K, 172, 141, 22, 1, SHD); robo(K, 178, 129, LI, { d: t > G0 + 0.6 && t < WR ? -2 : 0, up: wr ? -1 : 0, happy: t > P1 && t < WR ? 1 : 0, aL: [165, 112], aR: wr ? [187 + Math.round(Math.sin(t * 9) * 2), 111 - (Math.floor(t * 8) % 2)] : [191, 112] });
        const desk = () => { rbox(153, 116, 41, 26, "#EBCB97"); R(155, 122, 37, 1, "#C29468"); rbox(150, 113, 47, 5, "#DDB98D"); R(152, 114, 43, 1, "#F2DDBD"); };
        /* the roller, its bubbles, the first agent */
        const x = X(t), y = FO - 64, ax = AX(t), c = roll(t), free = t > SHK, on = (t > RH && t < RB) || (t > RD && t < RE), hands = [HM[0], HM[1]];
        const drawRoll = () => { const lean = free ? mov(t, SHK, SHK + 0.35) : 0, C = [lerp(c[0], 62, lean), c[1]], q = lint(K, C, free ? [lerp(hands[0], 63, lean), 130] : hands, on ? Math.floor(t * 14) % 27 : 0); ST.forEach(([dx, dy, a, b, col, k, u, v]) => { if (t < b) return; const e = cl((t - b) / 0.22), p = q(u, v), o = [x + dx, y + dy]; bub(K, lerp(o[0], p[0], e), lerp(o[1], p[1], e), 11, 9, col, k === "q" ? "s" : "y", 1); }); return q; };
        const small1 = (px, py, col, k) => { bub(K, px, py, 11, 9, col, k === "q" ? "s" : "y", 1); };
        const agent1 = () => { ell(K, ax, AF + 1, 14, 1, SHD); const sh = free ? [78 + Math.round(Math.sin(t * 15) * 3), 108 + Math.round(Math.cos(t * 15) * 3)] : null; robo(K, ax, AF, SK, { d: free ? -2 : t < 0.6 ? -1 : -2, up: 0, unsure: free && t > SHK + 0.3 ? 1 : 0, happy: t > RE && t < RF + 1.4 ? 1 : 0, aL: free ? sh : hands, aR: free ? [ax + 13, AF - 8] : [hands[0] + 7, hands[1] + 4] }); if (free) { const lag = [78 + Math.round(Math.sin(t * 15 - 0.9) * 3), 108 + Math.round(Math.cos(t * 15 - 0.9) * 3)]; bub(K, lag[0] - 3, lag[1] - 5, 14, 11, "#BFDDFF", "q", 1); pxDisc(K, sh[0] + 2, sh[1] + 2, 3, OUTL); pxDisc(K, sh[0] + 2, sh[1] + 2, 2, SK.l); } };
        const mv = t < T1 || (t > G0 && t < G1), st = ft(t, mv, 6), bob = mv && st === 1 ? 1 : 0;
        const person = () => { ell(K, Math.round(x) + 18, FO + 1, 18, 1, SHD); const tick = t > RD && t < RE; walk(K, x, y + bob, st, { d: t < T1 ? 1 : t < G0 ? (tick ? 1 : 1) : 1, up: t > RH - 0.3 && t < RB ? 1 : 0, m: t < 1 ? 0 : t < RH ? 3 : t < RB ? 2 : 0 });
          /* the clean page goes along in one hand, changes hands in the new room and lies down on the desk */
          const hl = [x - 4, y + 38 + bob], pg = t < G0 ? [hl[0] - 2, hl[1] - 9] : null; const a0 = [x + 5, y + 45 + bob], b0 = [x + 31, y + 45 + bob];
          if (t < G0) { armW(K, FN, b0, [x + 38, y + 55 + bob]); brief(K, pg[0], pg[1]); arm2(K, FN, a0, [x - 3, y + 52 + bob], hl); }
          else { const k1 = mov(t, G0, G0 + 0.45), k2 = mov(t, P0, P1), bk2 = mov(t, P1 + 0.2, P1 + 0.6), mid = [x + 17, y + 48 + bob]; const pc = k2 > 0 ? [lerp(mid[0], 162, k2), lerp(mid[1], 107, k2) - Math.sin(k2 * Math.PI) * 3] : [lerp(x - 6, mid[0], k1), lerp(y + 29, mid[1], k1) + Math.sin(k1 * Math.PI) * 9];
            armW(K, FN, a0, k2 > 0 ? [lerp(x + 9, x - 2, k2), lerp(y + 54, y + 55, k2)] : [lerp(x - 4, x + 9, k1), lerp(y + 38, y + 54, k1) + Math.sin(k1 * Math.PI) * 9]); if (k2 < 1) brief(K, pc[0], pc[1]); armW(K, FN, b0, t > P1 + 0.2 ? [lerp(158, x + 37, bk2), lerp(108, y + 55, bk2)] : k2 > 0 ? [pc[0] - 3, pc[1] + 3] : [lerp(x + 38, x + 24, k1), lerp(y + 55, y + 50, k1)]); }
          ST.forEach(([dx, dy, a, b, col, k]) => { if (t < a - 0.35 || t >= b) return; const e = mov(t, a - 0.35, a), o = [x + dx + 16, y + dy - 34]; small1(lerp(o[0], x + dx, e), lerp(o[1], y + dy, e) + bob, col, k); }); };
        if (free) drawRoll(); else if (t < T1 + 0.3 || t > RF - 0.05) drawRoll();
        agent1(); person();
        if (!free && t >= T1 + 0.3 && t <= RF - 0.05) { drawRoll(); robo(K, ax, AF, SK, { d: -2, aL: hands, aR: [hands[0] + 7, hands[1] + 4], happy: 0 }); }
        desk();
        /* on the desk: the brief, and the first lines of the second agent */
        if (t >= P1) { poly(K, [[156, 114], [160, 105], [173, 105], [170, 114]], "#FFFFFF"); R(162, 107, 6, 2, MND); R(161, 110, 9, 1, "#A9B4C6"); R(160, 112, 9, 1, "#A9B4C6"); }
        poly(K, [[177, 114], [179, 107], [193, 107], [192, 114]], "#FFFFFF"); if (wr) { R(181, 109, Math.round(10 * cl(wk * 2)), 1, "#8F78E0"); if (wk > 0.5) R(180, 111, Math.round(10 * cl(wk * 2 - 1)), 1, "#8F78E0"); const px = 187 + Math.round(Math.sin(t * 9) * 2), py = 111 - (Math.floor(t * 8) % 2); seg1(K, [px - 1, py], [px + 4, py - 7], OUTL, 4); seg1(K, [px, py - 1], [px + 4, py - 7], YLW, 2); }
        /* a small plop each time the roller takes one */
        ST.forEach(([dx, dy, a, b]) => { const k = run1(t, b, b + 0.35); if (k > 0 && k < 1) [[-1, -0.6], [1, -0.8], [-0.7, 0.9], [0.9, 0.7]].forEach(([i, j]) => pxDisc(K, Math.round(x + dx + i * (6 + k * 7)), Math.round(y + dy + j * (5 + k * 6)), k > 0.6 ? 0 : 1, "#8F78E0")); });
      }, (g) => {
        const A = mpl(g, L.a, { size: 19, fill: "#FFFFFF" }).g, B = mpl(g, L.b, { size: 19, fill: MNL }).g, C = mpl(g, L.c, { size: 18, fill: "#FFF3A8" }).g;
        return (t) => { popPut(A, t, 0.4, 50 * 4, 10 * 4); popPut(B, t, 1.4, 118 * 4, 51 * 4); popPut(C, t, P1 + 0.05, 174 * 4, 129 * 4); };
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
