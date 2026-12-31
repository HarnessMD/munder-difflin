/* Bright coded scenes for "AI agents and your money: who says yes?". Vanilla JS, no library.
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
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, step lifts one foot */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, unsure = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); if (!aL) limb(-1); if (!aR) limb(1);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  /* the office basket: paper, an ink bottle and a plant. x is its middle, y its foot */
  const bask = (K, x, y) => { const { R, box, rbox } = K; x = Math.round(x); y = Math.round(y); box(x - 13, y - 26, 10, 15, "#FFFFFF"); [23, 20, 17].forEach((a) => R(x - 11, y - a, 6, 1, "#A9BEE8")); rbox(x - 2, y - 20, 8, 10, BLU); rbox(x - 1, y - 23, 6, 4, OUTL); R(x - 1, y - 18, 2, 4, "#C9D7FF"); [[9, 24, 4], [6, 21, 3], [12, 21, 3]].forEach(([a, b, r]) => pxDisc(K, x + a, y - b, r + 1, OUTL)); [[9, 24, 4], [6, 21, 3], [12, 21, 3]].forEach(([a, b, r]) => pxDisc(K, x + a, y - b, r, "#5FA651")); R(x + 8, y - 26, 2, 1, "#A4DB90"); box(x + 5, y - 17, 9, 7, "#B69CFF"); poly(K, [[x - 17, y - 13], [x + 17, y - 13], [x + 14, y - 1], [x - 14, y - 1]], "#DDB98D"); for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) R(x - 14 + i * 4 + (j % 2) * 2, y - 11 + j * 3, 2, 2, "#B9976F"); R(x - 17, y - 14, 35, 3, OUTL); R(x - 16, y - 13, 33, 1, "#F2DDBD"); };
  /* a parcel, x is its middle, y its foot */
  const parcel = (K, x, y, w, h) => { const { R, box } = K; x = Math.round(x - w / 2); y = Math.round(y - h); box(x, y, w, h, "#E3C08F"); R(x + 1, y + 1, w - 2, 1, "#F2DDBD"); const m = x + Math.round(w / 2) - 2; R(m, y + 1, 4, h - 2, MNT); R(x + 1, y + Math.round(h * 0.4), w - 2, 3, MNT); R(m, y + 1, 1, h - 2, MNL); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "AI agents and your money: who says yes?", (K, t) => {
        const { R, P, box, rbox } = K, PG = "#BFF0D8", PD = "#9FE0C2", PH = "#E3FBEF";
        hall(K, AW, AH, 124, "#FFF8E6", "#FFFDF6", "#F8EBC9"); pane(K, 12, 12, 44, 34); pane(K, 266, 8, 44, 34);
        /* a door, a desk and a plant of the usual size */
        box(8, 78, 30, 52, "#C29468"); box(11, 81, 24, 49, "#DDB98D"); box(15, 86, 16, 14, "#DCEEFF"); R(30, 108, 2, 3, OUTL); pxPlant(K, 50, 136);
        box(289, 98, 24, 17, "#3A3843"); R(291, 100, 20, 13, "#DCEEFF"); R(299, 115, 4, 4, "#4B4F5E"); box(284, 119, 36, 5, "#DDB98D"); box(287, 123, 33, 26, "#A37853"); R(288, 124, 32, 1, "#C29468");
        /* the pig */
        R(66, 150, 200, 4, SHD); [[92, 24], [116, 20], [192, 20], [218, 24]].forEach(([x, w]) => { box(x, 132, w, 26, PD); });
        const cx = 158, cy = 106, br = Math.round(Math.sin(t * 2)); const E2 = [[cx, cy, 96, 52], [240, 90, 35, 34]];
        [[[OUTL, 6]], [[PG, 4]]].forEach(([[c, w]]) => { for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 3, r = 7; K.R(Math.round(58 + Math.cos(a) * r * (0.4 + i / 60)) - w / 2 + (i / 40) * 6 - 6, Math.round(92 + Math.sin(a) * r * 0.8) - w / 2, w, w, c); } });
        poly(K, [[246, 62], [263, 42], [268, 72]], PD); E2.forEach(([x, y, a, b]) => ell(K, x, y, a + 1, b + 1, OUTL)); E2.forEach(([x, y, a, b]) => ell(K, x, y, a, b, PG)); poly(K, [[222, 64], [232, 42], [246, 60]], PG); R(224, 60, 20, 6, PG); seg1(K, [230, 60], [233, 49], PD, 3);
        for (let x = -90; x <= 90; x++) { const y = Math.round(52 * Math.sqrt(1 - (x * x) / (97 * 97))); if (y > 8) R(cx + x, cy + y - Math.round(10 * Math.sqrt(1 - (x * x) / 8200)), 1, Math.round(10 * Math.sqrt(1 - (x * x) / 8200)), PD); }
        for (let a = 0; a < 26; a++) { const q = Math.PI * (1.08 + a * 0.008); K.R(Math.round(cx + Math.cos(q) * 88), Math.round(cy + Math.sin(q) * 45), 4, 3, PH); }
        /* its face */
        ell(K, 270, 98, 12, 15, OUTL); ell(K, 270, 98, 11, 14, PD); [266, 273].forEach((x) => R(x, 94, 3, 8, OUTL)); box(246, 78, 6, 8, OUTL); R(247, 79, 2, 3, "#FFFFFF"); [[248, 110], [250, 112], [253, 113], [256, 113], [259, 112]].forEach(([x, y]) => R(x, y, 3, 2, OUTL)); ell(K, 238, 98, 5, 3, "#D6C8FF");
        /* the slot, and the coin that waits in it */
        const CX = 112, CY = 46 + (br > 0 ? -1 : 0), SY = 62; poly(K, [[96, 65], [128, 57], [128, 61], [96, 69]], OUTL); { const C = clip(K, 0, 0, AW, SY + 1); pxDisc(C, CX, CY, 17, OUTL); pxDisc(C, CX, CY, 16, "#FFE08C"); pxDisc(C, CX, CY, 13, "#F2CE6C"); pxDisc(C, CX, CY, 12, "#FFEDB0"); R(CX - 3, CY - 6, 6, 12, "#F2CE6C"); [[-10, -8], [-11, -5]].forEach(([a, b]) => C.R(CX + a, CY + b, 2, 3, "#FFFFFF")); } R(97, 65, 8, 2, OUTL);
        /* the ladder and the small agent on it */
        [66, 88].forEach((x, i) => { seg1(K, [x, 84], [x + (i ? 2 : -4), 153], OUTL, 4); seg1(K, [x, 84], [x + (i ? 2 : -4), 153], "#DDB98D", 2); }); for (let y = 92; y < 152; y += 11) box(63, y, 28, 4, "#C29468"); box(62, 83, 31, 5, "#DDB98D");
        robo(K, 77, 84, LI, { d: 3, up: 1, aL: [97, 60], aR: [96, 45 + (CY - 46)] });
        /* the owner on top, with a coffee and the only key */
        const px = 152, py = 1; [158, 173].forEach((x) => { rbox(x, 52, 10, 27, "#34303F"); R(x + 2, 54, 2, 20, "#4E4A5E"); rbox(x - 1, 76, 13, 6, OUTL); R(x + 1, 77, 9, 2, "#6E6A7E"); }); giant(K, "phyllis", px, py, 27); look(K, px, py, -1, 2, 0);
        [[OUTL, 9], ["#FFCA54", 7]].forEach(([c, w]) => seg1(K, [150, 61], [210, 61], c, w)); seg1(K, [150, 59], [208, 59], "#FFE9A0", 1); pxDisc(K, 145, 61, 11, OUTL); pxDisc(K, 145, 61, 10, "#FFCA54"); pxDisc(K, 145, 61, 6, OUTL); pxDisc(K, 145, 61, 5, "#FFF8E6"); seg1(K, [137, 57], [140, 53], "#FFE9A0", 1); [197, 206].forEach((x, i) => { box(x, 64, 7, i ? 13 : 9, "#FFCA54"); }); R(198, 63, 5, 2, "#FFCA54"); R(207, 63, 5, 2, "#FFCA54");
        armW(K, "phyllis", [px + 5, py + 43], [161, 58]); armW(K, "phyllis", [px + 31, py + 43], [px + 44, py + 38]); { const x = px + 40, y = py + 22; rbox(x, y, 11, 14, "#FFFFFF"); R(x + 1, y + 5, 9, 4, BLU); R(x + 1, y, 9, 2, "#A37853"); for (let i = 0; i < 6; i++) R(x + 4 + Math.round(Math.sin(i / 1.5 + t * 3) * 1.5), y - 3 - i, 1, 1, "#B8BEC6"); hand(K, "phyllis", [px + 45, py + 37]); }
      });
    },
  };

  SC.press = {
    dur: 14.2, still: 13.6,
    build(svg, api) {
      /* the words of this scene, each in one place */
      const W1 = ["you approve", "the amount"], W2 = "one time card", W3 = "works once";
      const IN = 0.7, I2 = 1.9, LB = 2.1, SLP = 3, RE = 4.2, OKK = 4.8, LIT = 5.1, D1 = 5.4, D2 = 5.8, U1 = 6.1, U2 = 6.6, C1 = 6.3, C2 = 6.9, TK = 7.1, SW = 7.5, G0 = 7.9, G1 = 8.4, G2 = 8.6, G3 = 9.7, GV = 9.8, GV2 = 10.2, SH1 = 10.3, SH2 = 11.1, BR = 10.9, BR2 = 11.9;
      const rcx = (t) => (t < G2 ? lerp(126, 108, mov(t, G0, G1)) : lerp(108, 129, run1(t, G2, G3)));
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, 200, SH, 120, "#EEF8F2", "#FBFEFC", "#D9EDE2"); pane(K, 8, 10, 38, 30);
        const lit = t > LIT && t < BR2 + 0.3, a1 = mix("#8E949E", "#7FD8AE", lit ? 1 : 0), a2 = mix("#B8BEC6", "#BFF0D8", lit ? 1 : 0), a3 = lit ? "#FFE08C" : "#6E7480";
        /* the shop: shelf, keeper, counter */
        box(152, 45, 48, 5, "#DDB98D"); R(153, 46, 46, 1, "#F2DDBD"); [157, 192].forEach((x) => box(x, 49, 4, 6, "#A37853")); const bs = mov(t, SH1, SH2), rx = rcx(t), held = t > G1, bx = t < G1 ? 76 : rx - 29, bp = bs > 0 ? qb([100, 142], [126, 6], [178, 46], bs) : [bx, 142 - (held && t < G3 ? 2 : 0)]; 
        const kx = 160, ky = 58, tak = mov(t, GV, GV2), up = mov(t, GV2, GV2 + 0.4), KH = [lerp(lerp(162, 157, tak), 155, up), lerp(lerp(112, 103, tak), 93, up)]; if (bs >= 1) bask(K, bp[0], bp[1]);
        fig(K, "stanley", kx, ky, -1);
        /* the press */
        R(52, 140, 50, 2, SHD); if (lit) [26, 20].forEach((r) => pxDisc(K, 76, 82, r, "rgba(255,232,140,0.35)")); const dn = mov(t, D1, D2) * (1 - mov(t, U1, U2)), py2 = Math.round(lerp(64, 90, dn)); [56, 90].forEach((x) => { box(x, 50, 7, 62, a1); R(x + 1, 51, 2, 60, a2); }); box(52, 44, 49, 9, a1); R(53, 45, 47, 2, a2); box(73, 32, 7, 13, "#6E7480"); { const w = 14; box(76 - w, 31, w * 2 + 1, 5, "#6E7480"); [-w, w].forEach((q) => { pxDisc(K, 76 + q, 33, 4, OUTL); pxDisc(K, 76 + q, 33, 3, lit ? "#FFCA54" : "#B8BEC6"); }); } [60, 68, 76, 84, 92].forEach((x) => { R(x - 1, 48, 3, 3, OUTL); P(x, 49, a3); }); box(74, 53, 5, py2 - 52, "#D9DCE4"); for (let y = 55; y < py2 - 1; y += 3) R(75, y, 3, 1, "#8E949E"); box(63, py2, 27, 9, a1); R(64, py2 + 1, 25, 2, a2); box(61, 101, 31, 5, "#D9DCE4"); box(52, 105, 49, 36, a1); R(53, 106, 47, 2, a2); box(57, 112, 39, 22, a2); 
        /* the chute and the card in it */
        box(97, 106, 13, 4, "#8E949E"); const card = (x, y) => { x = Math.round(x); y = Math.round(y); rbox(x - 9, y - 6, 18, 12, "#DCEEFF"); R(x - 8, y - 3, 16, 2, BLU); };
        /* the big yellow plate for a thumb */
        const pr = t > OKK && t < OKK + 0.9 ? 1 : 0; box(46, 110, 8, 5, "#6E7480"); rbox(38 + pr, 100, 12, 18, "#FFCA54"); R(39 + pr, 101, 10, 2, "#FFE9A0"); pxDisc(K, 44 + pr, 110, 3, "#F2B93C"); pxDisc(K, 44 + pr, 110, 2, "#FFE9A0");
        /* the person who decides */
        const px = Math.round(lerp(-42, -2, run1(t, IN, I2))), wk = t > IN && t < I2, py = 76 - (wk ? Math.floor(t * 8) % 2 : 0); if (t > IN) { R(px + 2, 141, 34, 2, SHD); fig(K, "pam", px, py, 1, t > LB && t < SLP ? -1 : 0); const r = mov(t, RE, OKK) * (1 - mov(t, OKK + 0.9, OKK + 1.4)), h = [lerp(px + 36, 41 + pr, r), lerp(py + 54, 108, r)]; armW(K, "pam", [px + 31, py + 45], h); if (r > 0.8) { rbox(h[0] + 1, h[1] - 1, 6, 5, tint("pam", 8, 10)); } }
        /* the basket on the floor, then with the agent */
        if (bs < 1 && bs === 0) { R(bp[0] - 14, 142, 30, 2, SHD); bask(K, bp[0], bp[1]); }
        /* the agent, its slip and the card */
        const wait = t < IN + 0.6 && Math.floor(t * 4) % 2 ? 2 : 0, sl = mov(t, SLP, SLP + 0.4) * (1 - mov(t, OKK + 0.3, OKK + 0.7)), tk = mov(t, C2, TK), mid = mov(t, TK, SW), gb = mov(t, G0 + 0.2, G1), F = 142, walk = (t > G0 && t < G1) || (t > G2 && t < G3), give = mov(t, GV, GV2);
        let aL = [rx - 13, F - 8], aR = [rx + 13, F - 8]; if (sl > 0) aL = [lerp(aL[0], rx - 17, sl), lerp(aL[1], F - 47, sl)]; else if (t > C2 && t < G0 + 0.2) aL = [lerp(lerp(aL[0], 109, tk), rx, mid), lerp(lerp(aL[1], 104, tk), F - 12, mid)]; else if (t >= G0 + 0.2 && t < SH1) aL = [lerp(rx, rx - 17, gb), lerp(F - 12, F - 14, gb)];
        if (t > TK && t < GV2) aR = [lerp(lerp(aR[0], rx + 7, mid), 149, give), lerp(lerp(aR[1], F - 13, mid), 106, give)]; else if (t >= GV2) { const k = mov(t, GV2, GV2 + 0.4); aR = [lerp(149, rx + 13, k), lerp(106, F - 8, k)]; }
        const cpos = t < C1 ? null : t < C2 ? [lerp(84, 102, mov(t, C1, C2)), 100] : t < SW ? [lerp(102, rx + 3, mid), lerp(100, F - 17, mid)] : t < GV2 ? [aR[0] + 1, aR[1] - 5] : t < BR ? [KH[0] - 3, KH[1] - 6] : null;
        if (cpos && t < C2) card(cpos[0], cpos[1]); robo(K, rx, F, LI, { d: t < IN ? -1 : t < G2 ? -2 : 2, happy: t > LIT && t < TK ? 1 : t > SH2 ? 1 : 0, step: walk ? ft(t, 1) : wait, aL, aR });
        if (sl > 0.2) { rbox(aL[0] - 7, aL[1] - 14, 11, 15, "#FFFFFF"); [11, 8, 5].forEach((q) => R(aL[0] - 5, aL[1] - q, 7, 1, "#A9BEE8")); pxDisc(K, Math.round(aL[0]), Math.round(aL[1]), 3, OUTL); pxDisc(K, Math.round(aL[0]), Math.round(aL[1]), 2, LI.l); }
        /* the counter, in front of the keeper */
        R(144, 142, 56, 2, SHD); box(146, 107, 56, 5, "#DDB98D"); R(147, 108, 54, 1, "#F2DDBD"); box(149, 111, 53, 32, "#8FA9F8"); R(150, 112, 51, 1, "#C9D7FF"); armW(K, "stanley", [kx + 5, ky + 45], KH); if (cpos && t >= C2) { card(cpos[0], cpos[1]); if (t < GV2) { const h = t < SW && mid < 1 ? aL : aR; pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, LI.l); } if (t >= GV2) hand(K, "stanley", KH); }
        /* the card has worked once: it falls into mint pixels */
        if (t >= BR) for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) { const k = run1(t, BR + ((i * 7 + j * 5) % 9) * 0.07, BR + 0.75 + ((i * 7 + j * 5) % 9) * 0.07), q = ((i * 13 + j * 29) % 23) - 11, x0 = KH[0] - 12 + i * 2, y0 = KH[1] - 12 + j * 2, x1 = 157 + q, y1 = 105 - ((i * 5 + j * 3) % 4) * (Math.abs(q) < 7 ? 1 : 0) * 2; R(Math.round(lerp(x0, x1, k)), Math.round(lerp(y0, y1, k * k) - Math.sin(k * Math.PI) * 5), 2, 2, k <= 0 ? "#DCEEFF" : (i + j) % 3 ? MNT : MND); }
        if (bs > 0 && bs < 1) bask(K, bp[0], bp[1]);
      }, (g) => {
        const A = cardN(g, W1, 19, 146, 54, "#FFE08C"), B = mpl(g, W2, { size: 20, fill: "#DCEEFF" }).g, C = mpl(g, W3, { size: 20, fill: MNL }).g;
        return (t) => { popPut(A, t, OKK + 0.1, 98, 244); popPut(B, t, C2 + 0.05, 498, 292); popPut(C, t, BR + 0.4, 700, 508); };
      });
    },
  };
  function mix(a, b, k) { const f = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), x = f(a), y = f(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, "0")).join(""); }

  SC.relay = {
    dur: 13.2, still: 12.6,
    build(svg, api) {
      const W1 = "the agent fills in the order", W2 = ["the customer approves", "in their UPI app"];
      /* the white line runs from LX to LX + 3. The agent's toes end on it and never go past it */
      const LX = 98, STOP = LX - 6, R1 = 0.2, R2 = 2.4, H1 = 2.8, H2 = 3.2, T1 = 3.5, T2 = 4, UN = 4.3, U2 = 4.9, RD = 6.3, PH = 6.5, P2 = 7, TAP = 7.7, RB = 8.4, PL = 8.7, P3 = 9.2, CLP = 9.6;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 92, "#F3F0FF", "#FDFCFF", "#E6E0FA"); [[14, 44], [76, 44]].forEach(([x, w]) => pane(K, x, 42, w, 32)); box(136, 44, 26, 48, "#C9D7FF"); R(138, 46, 22, 1, "#FFFFFF"); box(141, 50, 16, 14, "#EAF6FF"); R(156, 70, 2, 3, OUTL);
        /* the corridor is a running track: two lanes and one line across */
        R(0, 96, SW, 50, OUTL); R(0, 97, SW, 48, "#A9BEF5"); R(0, 99, SW, 2, "#FFFFFF"); R(0, 119, SW, 2, "#FFFFFF"); R(0, 141, SW, 2, "#FFFFFF"); for (let i = 0; i < 30; i++) R((i * 47) % 200, 102 + ((i * 13) % 38), 3, 1, "#98AEEB"); R(LX, 97, 4, 48, "#FFFFFF");
        /* the finish: two posts and a ribbon */
        const fl = run1(t, RB, RB + 0.6); [182, 196].forEach((x) => { box(x - 1, 100, 3, 36, "#FFFFFF"); pxDisc(K, x, 98, 2, OUTL); P(x, 98, "#FFCA54"); }); if (fl <= 0) { for (let i = 0; i < 13; i++) R(184 + i, 111, 1, 5, Math.floor(i / 3) % 2 ? "#FFFFFF" : "#B69CFF"); R(184, 110, 13, 1, OUTL); R(184, 116, 13, 1, OUTL); } else [[184, -1], [190, 1]].forEach(([x, k]) => { const y = Math.round(lerp(111, 134, fl * fl)); R(x + Math.round(k * fl * 4), y, 7, 3, OUTL); R(x + 1 + Math.round(k * fl * 4), y + 1, 5, 1, "#B69CFF"); });
        if (t > PL) { const k = run1(t, PL, P3), b = t > P3 && t < P3 + 0.3 ? Math.round(Math.sin(((t - P3) / 0.3) * Math.PI) * 4) : 0; R(181, 139, 17, 2, SHD); parcel(K, 189, lerp(-2, 139, k * k) - b, 16, 16); }
        /* the agent runs up to the line and stops */
        const cx = Math.min(STOP, lerp(-20, STOP, 1 - Math.pow(1 - run1(t, R1, R2), 1.6))), run = t > R1 && t < R2 - 0.15, F = 139, bob = run ? Math.floor(t * 9) % 2 : 0; R(cx - 12, 139, 20, 2, "rgba(38,34,46,0.2)");
        const out = mov(t, H1, H2), giv = mov(t, T1, T2), bck = mov(t, T2, T2 + 0.4), cp = t > CLP ? (Math.floor(t * 6) % 2 ? 1 : 0) : -1;
        const bat = (x, y) => { x = Math.round(x); y = Math.round(y); rbox(x - 10, y - 4, 21, 8, "#FFFFFF"); R(x - 9, y + 2, 19, 1, "#D9DCE4"); R(x - 2, y - 3, 4, 6, MNT); R(x + 8, y - 2, 1, 4, "#8E949E"); };
        let hr = [cx + lerp(15, 18, out), F - lerp(16, 22, out) - bob], hl; if (bck > 0) hr = [lerp(cx + 18, cx + 11, bck), lerp(F - 22, F - 8, bck)]; if (cp >= 0) { hr = [cx + 3 + cp * 5, F - 14]; hl = [cx - 3 - cp * 5, F - 14]; }
        robo(K, cx, F - bob, LI, { d: 2, happy: t > PL, step: run ? ft(t, 1, 9) : 0, aR: hr, aL: hl });
        if (giv <= 0) bat(hr[0] + 6, hr[1] - 2); if (giv <= 0) { pxDisc(K, Math.round(hr[0]), Math.round(hr[1]), 3, OUTL); pxDisc(K, Math.round(hr[0]), Math.round(hr[1]), 2, LI.l); }
        /* the customer, on the other half from the start */
        const px = 125, py = 75, tk = mov(t, T1 - 0.4, T1), un = mov(t, UN, U2), ph = mov(t, PH, P2), tap = t > TAP && t < TAP + 0.25; R(px + 2, 139, 34, 2, "rgba(38,34,46,0.2)"); fig(K, "jim", px, py, t > PL && t < CLP + 0.4 ? 1 : t > PH && t < PL ? 1 : -1, t > UN && t < RD ? -1 : 0);
        const SX = lerp(134, 137, un), SY = lerp(118, 116, un); let h = [px - 1, py + 54]; if (tk > 0) h = [lerp(h[0], 119, tk), lerp(h[1], 117, tk)]; if (giv > 0) h = [lerp(119, px + 6, giv), lerp(117, 124, giv)];
        if (giv > 0) { const x = lerp(cx + 24, 137, giv), y = lerp(F - 24, 121, giv); if (un <= 0) bat(x, y); else { const H = Math.round(lerp(8, 20, un)), Y = 117; box(127, Y, 23, H, "#FFFFFF"); for (let q = 4; q < H - 4; q += 4) R(130, Y + q, q === 12 ? 9 : 16, 1, q === 4 ? BLU : "#A9BEE8"); rbox(125, Y - 2, 27, 5, "#FFFFFF"); if (H > 14) rbox(125, Y + H - 3, 27, 5, "#E9EEF7"); } }
        armW(K, "jim", [px + 5, py + 45], h);
        /* a plain phone, tapped once */
        if (ph > 0) { const hx = lerp(px + 36, 171, ph), hy = lerp(py + 54, 107, ph), ok = t > TAP + 0.1; rbox(hx - 7, hy - 24, 15, 24, "#3A3843"); R(hx - 5, hy - 21, 11, 17, ok ? MNL : "#EAF6FF"); if (ok) K.rows(Math.round(hx - 4), Math.round(hy - 16), [".......#", "......##", "#....##.", "##..##..", ".####...", "..##...."], "#3F8F5E"); else R(hx - 3, hy - 9, 7, 3, BLU); armW(K, "jim", [px + 31, py + 45], [hx, hy]); const th = tap ? 0 : 3; rbox(hx - 5 - th * 0.3, hy - 9 + th, 5, 7, tint("jim", 8, 10)); if (t > TAP && t < TAP + 0.5) [[-11, -20], [11, -20], [-12, -10], [12, -10]].forEach(([a, b]) => R(hx + a, hy + b, 2, 2, "#5FC296")); }
        else armW(K, "jim", [px + 31, py + 45], [px + 36, py + 54]);
      }, (g) => {
        const A = mpl(g, W1, { size: 19, fill: "#E6DEFF" }).g, B = cardN(g, W2, 20, 262, 58, MNL);
        return (t) => { popPut(A, t, 1.1, 184, 92); popPut(B, t, TAP + 0.3, 586, 92); };
      });
    },
  };

  SC.barrier = {
    dur: 14.2, still: 13.6,
    build(svg, api) {
      const I1 = 0.2, BP = 1.7, L1 = 2, TN = 3.1, TN2 = 3.6, O2 = 4.8, E1 = 5.2, E2 = 7.4, RE = 8, R2 = 8.4, DK2 = 8.9, ST = 9.8, S2 = 10.2, HIT = 10.45, UPP = 10.9, GO = 11, G2 = 11.6;
      const F = 135, DK = F - 10, BX0 = 52, BXW = 42, BY = 54;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 112, "#EAF4FF", "#FBFDFF", "#DCEAF8"); pane(K, 4, 10, 30, 28); pxClock(K, 186, 22, 9, 1);
        /* the lane through the office */
        R(0, 117, SW, 21, OUTL); R(0, 118, SW, 19, "#CDD3E2"); for (let x = 4; x < SW; x += 22) R(x, 127, 12, 1, "#FFFFFF");
        /* the frame that carries the height bar */
        [47, 95].forEach((x) => { box(x, 22, 6, 96, "#8FA9F8"); R(x + 1, 23, 1, 94, "#C9D7FF"); box(x - 2, 114, 10, 5, "#6C8EF5"); }); box(43, 18, 62, 7, "#8FA9F8"); R(44, 19, 60, 1, "#C9D7FF");
        /* the desk and the person who says yes, here from the first moment */
        const px = 120, py = 48; const see1 = t > RE ? 1 : 0; fig(K, "angela", px, py, t > DK2 && t < UPP ? 1 : -1, t > DK2 && t < ST ? -1 : 0);
        R(110, 119, 60, 2, SHD); box(108, 96, 60, 5, "#DDB98D"); R(109, 97, 58, 1, "#F2DDBD"); box(111, 100, 54, 20, "#A37853"); R(112, 101, 52, 1, "#C29468");
        /* the small gate at the end of the lane */
        const go1 = mov(t, GO, G2); [172, 194].forEach((x) => { box(x - 2, 96, 5, 42, "#FFFFFF"); pxDisc(K, x, 94, 3, OUTL); pxDisc(K, x, 94, 2, t > GO ? MNT : "#FFE08C"); }); { const w = Math.round(lerp(18, 6, go1)), d = Math.round(go1 * 4), x0 = 192 - w; poly(K, [[192, 102], [192, 132], [x0, 132 + d], [x0, 102 + d]], MNL); for (let i = 1; i < 4; i++) { const x = Math.round(lerp(192, x0, i / 4)); if (w > 10) R(x, 104, 1, 28, MND); } if (w > 10) { R(x0 + 1, 110, w - 2, 1, MND); R(x0 + 1, 124, w - 2, 1, MND); } }
        /* the height bar on its two chains */
        const sg = t > BP && t < BP + 1.6 ? Math.sin((t - BP) * 9) * 6 * (1 - (t - BP) / 1.6) : 0, bx = Math.round(BX0 + Math.max(0, sg) + Math.min(0, sg) * 0.4), chain = (x) => { for (let y = 25; y < BY; y += 3) { const q = lerp(0, bx - BX0, (y - 25) / (BY - 25)); R(Math.round(x + q) - 1, y, 3, 3, OUTL); P(Math.round(x + q), y + 1, "#D9DCE4"); } };
        const bar = () => { [BX0 + 6, BX0 + BXW - 6].forEach(chain); box(bx, BY, BXW, 11, "#FFE08C"); for (let x = 2; x < BXW - 4; x += 8) for (let j = 0; j < 9; j++) R(bx + x + Math.floor(j / 3), BY + 1 + j, 3, 1, "#FFFFFF"); };
        /* the trolley: first a tall parcel, then a low one */
        const low = t > O2 + 0.1, fp = mov(t, TN, TN2); let cart, off = 27; if (!low) { cart = t < BP ? lerp(-60, 41, run1(t, I1, BP)) : 41; const rx0 = 41 - 27; if (t > TN) off = lerp(27, -27, fp); const rob = t > TN2 ? lerp(rx0, -60, run1(t, TN2, O2)) + (t > TN2 ? 0 : 0) : t > TN ? lerp(rx0, rx0 + 6, fp) : cart - 27; cart = t > TN ? (t > TN2 ? rob - 27 : rob + off) : cart; drawT(rob, cart, 1); } else { cart = lerp(-60, 134, run1(t, E1, E2)); drawT(cart - 27, cart, 0); }
        bar();
        function drawT(rob, c, tall) {
          const mv = tall ? t < BP || t > TN : t > E1 && t < E2, back = tall && t > TN + 0.25, s = c > rob ? 1 : -1; const cartP = () => { R(c - 14, F, 29, 2, SHD); parcel(K, c, DK, tall ? 21 : 23, tall ? 76 : 27); box(c - 14, DK, 28, 4, "#6C8EF5"); R(c - 13, DK + 1, 26, 1, "#A9BEFF"); [-9, 9].forEach((q) => { pxDisc(K, Math.round(c + q), F - 3, 3, OUTL); pxDisc(K, Math.round(c + q), F - 3, 2, "#B8BEC6"); }); seg1(K, [c - s * 14, DK + 1], [c - s * 15, DK - 10], OUTL, 3); seg1(K, [c - s * 14, DK + 1], [c - s * 15, DK - 10], "#8FA9F8", 1); }; cartP();
          const hold = [c - s * 15, DK - 9], cr = Math.abs(c - rob) < 20; robo(K, rob, F, LI, { d: back ? -2 : 2, up: tall && t > BP && t < TN ? 1 : 0, unsure: tall && t > BP + 0.1 && t < TN + 0.3, happy: !tall && t > GO, step: ft(t, mv), aR: !cr && s > 0 ? hold : undefined, aL: !cr && s < 0 ? hold : undefined });
        }
        /* the slip: from the parcel to the desk, read, stamped */
        const A = [cart + 2, DK - 27], g1 = mov(t, RE, R2), g2 = mov(t, R2, DK2), sh = [px + 31, py + 45], rest = [150, 84], SL = [161, 97];
        const slip = (x, y, ok) => { x = Math.round(x); y = Math.round(y); rbox(x - 6, y - 15, 13, 16, "#FFFFFF"); [12, 9, 6].forEach((q) => R(x - 4, y - q, 8, 1, "#A9BEE8")); if (ok) { R(x - 5, y - 12, 11, 10, MNL); K.rows(x - 4, y - 10, [".......#", "......##", "#....##.", "##..##..", ".####...", "..##...."], "#3F8F5E"); } };
        let h = rest, sp = [cart + 2, DK - 26]; if (g1 > 0) h = [lerp(rest[0], 137, g1), lerp(rest[1], 93, g1)]; if (g2 > 0) { h = [lerp(137, 158, g2), lerp(93, 95, g2)]; sp = [lerp(136, SL[0], g2), lerp(DK - 26, SL[1], g2)]; }
        /* the stamp waits on the desk, comes up, comes down once and goes back */
        const u0 = mov(t, ST - 0.45, ST), u1 = mov(t, ST, S2), dw = mov(t, S2 + 0.1, HIT), u2 = mov(t, HIT + 0.15, UPP), ok = t > HIT, S0 = [150, 84]; if (u0 > 0) { h = [lerp(158, S0[0], u0), lerp(95, S0[1], u0)]; if (u1 > 0) h = [lerp(S0[0], 163, u1), lerp(S0[1], 68, u1)]; if (dw > 0) h = [lerp(163, 161, dw), lerp(68, 79, dw)]; if (u2 > 0) h = [lerp(161, S0[0], u2), lerp(79, S0[1], u2)]; }
        if (low) slip(sp[0], sp[1], ok);
        { const on = u1 > 0 && u2 < 1, x = on ? Math.round(h[0]) : S0[0], y = on ? Math.round(h[1]) : S0[1]; armW(K, "angela", sh, h); rbox(x - 2, y + 1, 5, 7, "#A37853"); rbox(x - 7, y + 7, 15, 5, MNT); R(x - 6, y + 8, 13, 1, MNL); hand(K, "angela", h); }
      }, (g) => {
        const cap = mpl(g, "cap", { size: 20 }).g, A = mpl(g, "over the cap: stop", { size: 19, fill: PYL }).g, B = mpl(g, "under the cap: ask me", { size: 20, fill: MNL }).g;
        return (t) => { const sg = t > BP && t < BP + 1.6 ? Math.sin((t - BP) * 9) * 6 * (1 - (t - BP) / 1.6) : 0; put(cap, (Math.round(BX0 + Math.max(0, sg) + Math.min(0, sg) * 0.4) + BXW / 2) * 4, (BY + 5.5) * 4); popPut(A, t, L1, 124, 578); popPut(B, t, E2 + 0.1, 552, 158); };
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
