/* Bright coded scenes for "What is Agent Reach?". Vanilla JS, no library.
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
    if (fill) for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
      const X = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], m = y + 0.5; if (p[1] > m !== q[1] > m) X.push(p[0] + ((m - p[1]) / (q[1] - p[1])) * (q[0] - p[0])); });
      X.sort((a, b) => a - b); for (let i = 0; i + 1 < X.length; i += 2) K.R(Math.round(X[i]), y, Math.round(X[i + 1]) - Math.round(X[i]) + 1, 1, fill);
    }
    if (line) pts.forEach((p, i) => seg1(K, p, pts[(i + 1) % pts.length], line));
  };
  const tint = (n, i, j) => { const k = CAST[n].r[j].charCodeAt(i); return CAST[n].p[k >= 97 ? k - 97 : k - 65 + 26]; };
  const pop = (t, a) => { const k = cl((t - a) / 0.35); return k <= 0 ? 0 : bk(k); };
  /* a cast member at twice the size, corners smoothed. nod lowers the head by a few pixels */
  const giant = (K, n, x, y, nod = 0) => {
    const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); };
    const part = (j0, j1, dy) => { for (let j = j0; j < j1; j++) for (let i = 0; i < 18; i++) {
      const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1);
      const q = [c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p, d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p];
      q.forEach((v, k) => { if (v) K.P(x + i * 2 + (k % 2), y + dy + j * 2 + (k > 1 ? 1 : 0), v); });
    } };
    part(nod ? 17 : 0, 32, 0); if (nod) part(0, 18, nod);
  };
  /* the eyes: d turns them left or right, up lifts the pupils */
  const look = (K, x, y, d, s = 1, up = 0) => [5, 10].forEach((c) => { K.R(x + c * s, y + 9 * s, 2 * s, s, "#FAF8F4"); K.R(x + (d > 0 ? c + 1 : c) * s, y + 9 * s - up, s, s, OUTL); });
  const fig = (K, n, x, y, d = 0, up = 0, nod = 0) => { giant(K, n, x, y, nod); if (d) look(K, x, y + nod, d, 2, up); };
  const hand = (K, n, b) => K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10));
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); hand(K, n, b); };
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* the same painter, cut to a rectangle */
  const clip = (K, x0, y0, x1, y1) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.max(x, x0), b = Math.max(y, y0), c = Math.min(x + w, x1), d = Math.min(y + h, y1); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, MI = { c: "#7FD8AE", l: "#D3F6E5" }, YE = { c: "#FFD978", l: "#FFF3CC" };
  const F0 = Math.floor, mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  const dot2 = (K, p, c) => { pxDisc(K, Math.round(p[0]), Math.round(p[1]), 3, OUTL); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 2, c); };
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold; a hand held high goes up behind the head */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, step = 0, nod = 0, cap = 0, oh = 0, sw = 0 } = o; cx = Math.round(cx); foot = Math.round(foot); const h = foot + nod, hi = (q) => q && q[1] < foot - 28;
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); dot2(K, b, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => rbox(x + (i ? -sw : sw), foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); if (!cap) { R(cx, h - 45, 1, 5, OUTL); pxDisc(K, cx, h - 46, 2, OUTL); R(cx - 1, h - 47, 3, 3, "#FFCA54"); }
    [cx - 15, cx + 13].forEach((x) => rbox(x, h - 34, 3, 8, "#FFCA54")); rbox(cx - 13, h - 41, 27, 22, C.c); R(cx - 12, h - 40, 25, 1, C.l); rbox(cx - 11, h - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, h - 32, OUTL); R(x + 1, h - 33, 1, 1, OUTL); P(x + 2, h - 32, OUTL); } else { R(x, h - 34 - up, 3, 4, OUTL); P(x, h - 34 - up, "#FFFFFF"); } });
    if (oh) { R(cx - 1 + d, h - 28, 3, 4, OUTL); } else { R(cx - 2 + d, h - 26, 5, 1, OUTL); P(cx - 3 + d, h - 27, OUTL); P(cx + 3 + d, h - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, h - 28, 2, 1, C.l));
    if (cap) { rbox(cx - 12, h - 48, 25, 9, "#6C8EF5"); R(cx - 9, h - 50, 19, 3, OUTL); R(cx - 8, h - 49, 17, 3, "#6C8EF5"); R(cx - 8, h - 49, 17, 1, "#A9BEFA"); rbox(cx - 13 + (d < 0 ? -5 : 5), h - 42, 27, 4, "#4A6BD6"); R(cx - 1, h - 51, 3, 2, OUTL); }
    if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  /* a small office agent, 19 wide and 31 high */
  const mini = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 5, foot - 10], b = to || [cx + k * 9, foot - 6]; seg1(K, a, b, OUTL, 4); seg1(K, a, b, C.c, 2); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, OUTL); R(Math.round(b[0]) - 1, Math.round(b[1]) - 1, 3, 3, C.l); };
    [cx - 5, cx + 1].forEach((x, i) => rbox(x, foot - 5 - (step === i + 1 ? 1 : 0), 5, 5, C.c)); if (!aL) limb(-1); if (!aR) limb(1);
    rbox(cx - 6, foot - 13, 13, 10, C.c); R(cx, foot - 30, 1, 4, OUTL); rbox(cx - 2, foot - 32, 5, 4, "#FFCA54"); rbox(cx - 9, foot - 26, 19, 15, C.c); R(cx - 8, foot - 25, 17, 1, C.l); R(cx - 7, foot - 24, 15, 11, "#FFFFFF");
    [cx - 4 + d, cx + 3 + d].forEach((x) => { if (happy) { P(x - 1, foot - 19, OUTL); P(x, foot - 20, OUTL); P(x + 1, foot - 20, OUTL); P(x + 2, foot - 19, OUTL); } else R(x, foot - 21 - up, 2, 3, OUTL); });
    R(cx - 1 + d, foot - 15, 3, 1, OUTL); P(cx - 2 + d, foot - 16, OUTL); P(cx + 2 + d, foot - 16, OUTL); if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  /* a smooth line through points, one point per pixel or so */
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  /* a thick cable along a smooth line: r is its radius, from a point on it is drawn over what lies below */
  const rope = (K, P0, r, c = ["#FFCA54", "#FFE9A8", "#E3AF2E"], cap = 0) => { const D = (p, q, k) => pxDisc(K, Math.round(p[0]), Math.round(p[1]), Math.round(q), k), rr = (i) => (typeof r === "function" ? r(i / P0.length) : r); P0.forEach((p, i) => { if (i >= cap) D(p, rr(i) + 1, OUTL); }); P0.forEach((p, i) => D([p[0], p[1] + 1], rr(i) - 0.6, c[2])); P0.forEach((p, i) => D([p[0], p[1] - (rr(i) > 2 ? 1 : 0)], rr(i) - (rr(i) > 2 ? 1 : 0), c[0])); P0.forEach((p, i) => { if (rr(i) > 2) K.R(Math.round(p[0]) - 1, Math.round(p[1]) - Math.round(rr(i)) + 1, 2, 1, c[1]); }); };

  /* a rectangle with round corners and a dark line */
  const rrect = (K, x, y, w, h, r, fill, line = OUTL) => { for (let j = 0; j < h; j++) { const q = j < r ? r - j - 0.5 : j >= h - r ? j - (h - r) + 0.5 : 0, d = q ? Math.round(r - Math.sqrt(Math.max(0, r * r - q * q))) : 0; K.R(x + d, y + j, w - d * 2, 1, line); } if (fill) { x += 1; y += 1; w -= 2; h -= 2; r -= 1; for (let j = 0; j < h; j++) { const q = j < r ? r - j - 0.5 : j >= h - r ? j - (h - r) + 0.5 : 0, d = q ? Math.round(r - Math.sqrt(Math.max(0, r * r - q * q))) : 0; K.R(x + d, y + j, w - d * 2, 1, fill); } } };
  /* an arm with a bent elbow */
  const armB = (K, n, a, e, b, w = 7) => { seg1(K, a, e, OUTL, w); seg1(K, a, e, tint(n, 6, 21), w - 2); armW(K, n, e, b, w); seg1(K, a, e, tint(n, 6, 21), w - 2); };
  /* a point turned by an angle around a middle */
  const spin = (c, a) => (u, v) => [c[0] + u * Math.cos(a) - v * Math.sin(a), c[1] + u * Math.sin(a) + v * Math.cos(a)];
  const go2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  /* the things the agent collects. c is the middle, a the angle; only bars, no words */
  const page1 = (K, c, a = 0, w = 16, h = 20, top = "#6C8EF5") => { const q = spin(c, a), x = w / 2, y = h / 2; poly(K, [q(-x, -y), q(x, -y), q(x, y), q(-x, y)], "#FFFFFF"); poly(K, [q(-x + 3, -y + 3), q(x - 3, -y + 3), q(x - 3, -y + 6), q(-x + 3, -y + 6)], top, null); for (let i = 0; i < Math.floor((h - 11) / 3); i++) seg1(K, q(-x + 3, -y + 9 + i * 3), q(x - (i % 3 === 1 ? 6 : 3), -y + 9 + i * 3), "#B8BEC6", 1); };
  const film1 = (K, c, a = 0, w = 12, h = 28) => { const q = spin(c, a), x = w / 2, y = h / 2, n = Math.floor((h - 2) / 9), s = h / n; poly(K, [q(-x, -y), q(x, -y), q(x, y), q(-x, y)], "#55516A"); for (let i = 0; i < n; i++) poly(K, [q(-x + 3, -y + i * s + 2), q(x - 3, -y + i * s + 2), q(x - 3, -y + (i + 1) * s - 2), q(-x + 3, -y + (i + 1) * s - 2)], ["#BFE3FA", "#FFE9A8", "#BFF0D8"][i % 3], null); for (let v = -y + 2; v < y - 1; v += 3) [-x + 1, x - 1].forEach((u) => { const p = q(u, v); K.P(Math.round(p[0]), Math.round(p[1]), "#FFFFFF"); }); };
  const parcel1 = (K, c, w = 14, h = 11) => { const x = Math.round(c[0] - w / 2), y = Math.round(c[1] - h / 2); K.box(x, y, w, h, "#E3C08F"); K.R(x + 1, y + 1, w - 2, 1, "#F2DDBD"); K.R(x + Math.floor(w / 2) - 1, y + 1, 3, h - 2, "#B69CFF"); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "What is Agent Reach?", (K, t) => {
        const { R, P, box, rbox } = K, F = Math.floor, IN = clip(K, 0, 0, 150, AH);
        /* the street outside */
        const street = (Q) => { Q.vgrad(118, 0, AW - 118, 112, "#A9D9F8", "#F3FAFF", 8); [[176 + F(t * 1.5), 16], [226 + F(t * 1.5), 34]].forEach(([x, y]) => { pxDisc(Q, x, y, 4, "#FFFFFF"); pxDisc(Q, x + 7, y - 2, 6, "#FFFFFF"); pxDisc(Q, x + 14, y, 4, "#FFFFFF"); Q.R(x, y + 1, 15, 4, "#FFFFFF"); });
          [[118, 40, 52, "#E7E9FA", "#C9CFF0"], [158, 42, 70, "#FFF1CF", "#EBD79F"], [200, 46, 62, "#DDF3E8", "#B4DECB"], [246, 36, 74, "#EDE7FD", "#CFC4F2"], [282, 40, 66, "#FFF1CF", "#EBD79F"]].forEach(([x, w, y, c, l], i) => { Q.R(x, y, w, 114 - y, c); Q.R(x, y, w, 2, l); Q.R(x + w - 1, y, 1, 114 - y, l); for (let a = x + 6; a < x + w - 7; a += 11) for (let b = y + 7; b < 104; b += 14) { Q.R(a, b, 6, 8, "#FFFFFF"); Q.R(a + 1, b + 1, 4, 6, "#CDE9FB"); } });
          Q.R(118, 112, AW - 118, 68, "#E9E4DA"); Q.R(118, 112, AW - 118, 1, "#C9C2B4"); for (let y = 122; y < 180; y += 10) { Q.R(118, y, AW - 118, 1, "#D8D1C3"); for (let x = 118 + ((y * 3) % 22); x < AW; x += 22) Q.R(x, y - 10, 1, 10, "#D8D1C3"); } };
        street(K);
        /* the pigeon on the street lamp */
        const LX = 207; R(LX - 5, 139, 11, 2, SHD); R(LX - 1, 38, 5, 102, OUTL); R(LX, 38, 3, 102, "#6E7480"); box(LX - 4, 134, 11, 6, "#6E7480"); poly(K, [[LX - 5, 26], [LX + 8, 26], [LX + 5, 38], [LX - 2, 38]], "#FFF3C4"); box(LX - 7, 23, 17, 4, "#6E7480");
        { const s = Math.sin(t * 1.6), hx = LX + 5 + (s > 0 ? 1 : 0), hy = 9, b = LX - 2; poly(K, [[b - 7, 13], [b - 14, 19], [b - 11, 20], [b - 2, 18]], "#8E9BB8"); ell(K, b, 16, 9, 6, OUTL); ell(K, b, 16, 8, 5, "#B4BED4"); ell(K, b - 2, 16, 5, 3, "#8E9BB8"); pxDisc(K, hx, hy, 4, OUTL); pxDisc(K, hx, hy, 3, "#B4BED4"); R(hx - 3, hy + 3, 6, 3, "#B69CFF"); R(hx + 4, hy, 4, 3, OUTL); R(hx + 4, hy + 1, 3, 1, "#FFCA54"); R(hx, hy - 1, 2, 2, OUTL); [b - 2, b + 2].forEach((x) => R(x, 21, 1, 2, "#C29468")); }
        /* café tables under two parasols */
        [[178, "#8FA9F8"], [236, MNT]].forEach(([x, c], k) => { R(x - 17, 139, 36, 2, SHD); R(x - 1, 84, 3, 54, OUTL); R(x, 84, 1, 54, "#C29468"); for (let j = 0; j < 12; j++) { const w = 8 + Math.round(Math.sqrt(j) * 5); R(x - w - 1, 80 + j, w * 2 + 3, 1, OUTL); for (let u = -w; u <= w; u++) R(x + u, 80 + j, 1, 1, Math.floor(((u / w) * 2.5) + 10.5) % 2 ? c : "#FFFFFF"); } R(x - 9, 79, 19, 1, OUTL); R(x - 27, 92, 55, 1, OUTL); ell(K, x, 118, 17, 3, OUTL); ell(K, x, 117, 16, 2, "#FFFFFF"); R(x - 1, 120, 3, 18, OUTL); R(x, 120, 1, 18, "#8E949E"); R(x - 7, 138, 15, 2, OUTL); rbox(x - 12, 110, 7, 6, "#FFFFFF"); R(x - 11, 111, 5, 1, k ? "#B69CFF" : "#FFE08C"); });
        R(265, 139, 20, 2, SHD); mini(K, 275, 140, YE, { d: 1, up: 2, happy: 0 });
        /* the bright office, cut open at its side wall */
        hall(IN, 150, AH, 104, "#FFF9EA", "#FFFEF9", "#F8EDD0"); box(12, 12, 40, 34, "#C29468"); K.vgrad(14, 14, 36, 30, "#BFE3FA", "#FFF6DC", 5); R(31, 13, 2, 32, "#C29468");
        poly(K, [[118, 0], [150, 0], [150, 142], [118, 104]], "#F6EBCF", null); poly(K, [[118, 100], [150, 137], [150, 142], [118, 104]], "#FFFFFF", null); R(118, 0, 1, 105, "#D8C7A4");
        /* the window in it, wide open */
        const HL = [[122, 27], [144, 17], [144, 108], [122, 92]]; { const S = pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let i = Math.max(x, 122); i < Math.min(x + w, 145); i++) { const a = lerp(27, 17, (i - 122) / 22), b = lerp(92, 108, (i - 122) / 22), y0 = Math.max(y, Math.round(a)), y1 = Math.min(y + h, Math.round(b)); if (y1 > y0) K.R(i, y0, 1, y1 - y0, this.fillStyle); } } }); street(S); }
        poly(K, HL, null); poly(K, HL.map(([x, y], i) => [x + (i === 0 || i === 3 ? -2 : 2), y + (i < 2 ? -3 : 3)]), null, "#DDB98D"); poly(K, HL.map(([x, y], i) => [x + (i === 0 || i === 3 ? -3 : 3), y + (i < 2 ? -4 : 4)]), null); poly(K, [[116, 94], [146, 113], [146, 117], [116, 98]], "#F2DDBD");
        /* its sash stands open against the back wall */
        poly(K, [[119, 24], [88, 30], [88, 88], [119, 94]], "#FFFFFF"); poly(K, [[115, 29], [92, 34], [92, 57], [115, 57]], "#CDE9FB"); poly(K, [[115, 61], [92, 61], [92, 84], [115, 89]], "#CDE9FB"); seg1(K, [97, 50], [106, 37], "#FFFFFF", 2); rbox(89, 57, 3, 6, "#FFCA54");
        /* the small agent at its tidy desk */
        const sw = Math.sin(t * 1.6), A = [6, 94], B = [252 + sw * 3, 52 + sw * 2], at1 = (x) => lerp(A[1], B[1], (x - A[0]) / (B[0] - A[0])), AX = 26, AF = 105;
        robo(K, AX, AF, SK, { d: 2, up: 1, happy: 0, aL: [15, at1(15)], aR: [42, at1(42)] });
        /* the grabber: one long wooden pole, a grip with a lever, a claw. Three things are pinched in it */
        const Q = [B[0] + 19, B[1]], wv = Math.sin(t * 1.6 + 0.6) * 0.06;
        film1(K, [Q[0] - 3 + wv * 20, Q[1] - 25], -0.06 + wv, 14, 40);
        { const bx = Math.round(Q[0] + 23), by = Math.round(Q[1] + 21 + wv * 14); poly(K, [[Q[0] - 2, Q[1] + 2], [bx - 14, by - 6], [bx - 6, by - 10]], "#FFFFFF"); rrect(K, bx - 19, by - 12, 40, 27, 6, "#FFFFFF"); poly(K, [[Q[0], Q[1] + 3], [bx - 13, by - 6], [bx - 7, by - 9]], "#FFFFFF", null); [[27, 0], [21, 0], [14, 0]].forEach(([w], i) => R(bx - 12, by - 5 + i * 5, w, 2, i ? "#C3C8D1" : "#A3AAB6")); }
        page1(K, [Q[0] + 21, Q[1] - 18], 0.22 + wv, 26, 32, "#A3AAB6");
        seg1(K, A, B, OUTL, 9); seg1(K, A, B, "#DDB98D", 7); seg1(K, [A[0], A[1] - 2], [B[0], B[1] - 2], "#F2DDBD", 2); seg1(K, [A[0], A[1] + 3], [B[0], B[1] + 3], "#B98E62", 1);
        [70, 112, 172, 214].forEach((x) => { const y = Math.round(at1(x)); R(x - 2, y - 5, 5, 11, OUTL); R(x - 1, y - 4, 3, 9, "#8FA9F8"); R(x - 1, y - 4, 3, 2, "#C9D7FF"); });
        /* the claw */
        [-1, 1].forEach((s) => { const a = [B[0], B[1]], b = [B[0] + 9, B[1] + s * 10], c = [Q[0], Q[1] + s * 3]; seg1(K, a, b, OUTL, 5); seg1(K, b, c, OUTL, 5); seg1(K, a, b, "#B8BEC6", 3); seg1(K, b, c, "#B8BEC6", 3); }); pxDisc(K, Math.round(B[0]), Math.round(B[1]), 5, OUTL); pxDisc(K, Math.round(B[0]), Math.round(B[1]), 4, "#FFCA54"); pxDisc(K, Math.round(B[0]), Math.round(B[1]), 1, OUTL); pxDisc(K, Math.round(Q[0]), Math.round(Q[1]), 4, OUTL); pxDisc(K, Math.round(Q[0]), Math.round(Q[1]), 3, "#6C8EF5");
        /* the wall between the window and the cut runs in front of the pole */
        poly(K, [[148, 12], [151, 10], [151, 142], [148, 138]], "#F6EBCF", null); R(145, 14, 3, 97, "#DDB98D"); R(144, 17, 1, 92, OUTL); R(148, 13, 1, 101, OUTL); R(151, 0, 4, 146, OUTL); R(152, 0, 2, 146, "#C29468"); R(149, 0, 2, 140, "#F6EBCF");
        /* hands, grip, desk */
        poly(K, [[24, at1(24) + 4], [38, at1(38) + 4], [34, at1(34) + 11], [28, at1(28) + 11]], "#6C8EF5"); [15, 42].forEach((x) => { dot2(K, [x, at1(x)], SK.l); });
        R(2, 143, 60, 2, SHD); box(1, 101, 60, 5, "#DDB98D"); R(2, 102, 58, 1, "#F2DDBD"); box(4, 105, 54, 38, "#C29468"); box(8, 111, 20, 11, "#DDB98D"); rbox(15, 115, 6, 3, "#FFCA54"); box(8, 124, 20, 11, "#DDB98D"); rbox(15, 128, 6, 3, "#FFCA54"); box(50, 94, 8, 8, "#B69CFF"); 
        /* the person at the next desk ducks, coffee in hand */
        const du = Math.round(sw * 1.2) + 5, px = 76, py = 81; fig(K, "jim", px, py, 1, 1, du); { const s = Math.floor(t * 3) % 2; armW(K, "jim", [px + 5, py + 46], [px + 1, py + 57]); box(70, 141, 58, 6, "#DDB98D"); R(71, 142, 56, 1, "#F2DDBD"); box(73, 146, 52, 20, "#C29468"); const mx = px + 40, my = py + 41; armW(K, "jim", [px + 31, py + 46], [mx - 1, my + 7]); box(mx + 6, my + 1, 5, 6, null); R(mx + 7, my + 2, 3, 4, "#FFFFFF"); rbox(mx - 3, my - 2, 11, 12, "#FFFFFF"); R(mx - 2, my + 2, 9, 3, "#8FA9F8"); R(mx, my - 6 - s, 1, 3, "#B8BEC6"); R(mx + 4, my - 5 + s, 1, 3, "#B8BEC6"); hand(K, "jim", [mx - 3, my + 7]); }
      });
    },
  };

  /* an open counter with a striped awning; a small agent sells there */
  const stall = (K, x, w, c, C, look1, t) => {
    const { R, box, rbox } = K; box(x, 48, w, 42, "#FFF6DC"); R(x + 1, 49, w - 2, 8, "#F3E6C2"); const m = clip(K, x, 40, x + w, 86); mini(m, x + w / 2, 92, C, { d: look1 }); [x, x + w - 4].forEach((q) => box(q, 46, 4, 42, "#DDB98D"));
    for (let i = 0; i < 6; i++) { const a = x - 2 + Math.round((i * (w + 4)) / 6), b = x - 2 + Math.round(((i + 1) * (w + 4)) / 6), f = i % 2 ? "#FFFFFF" : c, m2 = Math.round((a + b) / 2), r = Math.floor((b - a) / 2); pxDisc(K, m2, 51, r, OUTL); R(a, 36, b - a, 16, f); pxDisc(K, m2, 50, r - 1, f); R(a, 50, 1, 2, OUTL); } R(x - 2, 35, w + 4, 1, OUTL); R(x - 3, 36, 1, 16, OUTL); R(x + w + 2, 36, 1, 16, OUTL); R(x - 2, 36, w + 4, 1, "rgba(255,255,255,0.6)");
    R(x, 117, w + 2, 2, SHD); box(x + 1, 88, w - 2, 28, "#F2DDBD"); for (let q = x + 8; q < x + w - 3; q += 7) R(q, 92, 1, 23, "#DDC8A4"); box(x - 1, 85, w + 2, 5, "#DDB98D"); R(x, 86, w, 1, "#F2DDBD");
  };
  /* a small key. d is the side it points to */
  const key1 = (K, x, y, d = -1) => { x = Math.round(x); y = Math.round(y); pxDisc(K, x, y, 4, OUTL); K.R(d < 0 ? x - 13 : x + 3, y - 1, 11, 4, OUTL); K.R(d < 0 ? x - 12 : x + 7, y + 2, 5, 4, OUTL); pxDisc(K, x, y, 3, "#FFCA54"); pxDisc(K, x, y, 1, OUTL); K.R(d < 0 ? x - 12 : x + 3, y, 10, 2, "#FFCA54"); K.R(d < 0 ? x - 11 : x + 8, y + 2, 1, 3, "#FFCA54"); K.R(d < 0 ? x - 9 : x + 10, y + 2, 1, 3, "#FFCA54"); };

  SC.counters = {
    dur: 13.4, still: 12.8,
    build(svg, api) {
      const W = { a: "no account needed", b: "your own login" };
      const S = [22, 60, 98], CXS = [39, 77, 113], T = [1, 2.3, 3.6], W0 = 0, W1 = 0.8, W2 = 1.7, W3 = 2.2, W4 = 3, W5 = 3.5, LA = 1.9, BK = 4.7, BD = 5.2, WV = 5.4, WE = 6.6, PI = 5.9, PO = 7, KP = 7.2, KO = 7.6, KL = 8.2, TN = 8.6, GO1 = 8.7, GO2 = 9.3, LB = 9, KB = 9.4, KI = 9.9, KE = 10.3, AI = 10.3, AJ = 11, PG = 11.2, PH = 11.7;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 114, "#FFF9EA", "#FFFEF9", "#F8EDD0", ["#E9E4DA", "#D8D1C3"]);
        /* sunny roof of the hall */
        box(0, 0, SW, 14, "#CDE9FB"); for (let x = 0; x < SW; x += 25) R(x, 0, 2, 14, "#FFFFFF"); R(0, 13, SW, 2, "#C29468"); R(0, 15, SW, 1, OUTL);
        const inn = t > AI, ins = t > AI + 0.45, ax = t < W1 ? lerp(-22, CXS[0], mov(t, W0, W1)) : t < W3 ? lerp(CXS[0], CXS[1], mov(t, W2, W3)) : t < W5 ? lerp(CXS[1], CXS[2], mov(t, W4, W5)) : t < AI ? lerp(CXS[2], 107, mov(t, BK - 0.2, BK)) : lerp(107, 140, mov(t, AI, AI + 0.5));
        [["#8FA9F8", LI], ["#FFD978", MI], [MNT, SK]].forEach(([c, C], i) => stall(K, S[i] - 17, 34, c, C, ax > S[i] + 6 ? 2 : 0, t));
        [["#B69CFF", YE], ["#8FC3F7", LI]].forEach(([c, C], i) => stall(K, 130 + i * 35, 33, c, C, t > 5 ? -2 : 0, t));
        /* what it has collected goes into the basket */
        const mvg = t < W1 || (t > W2 && t < W3) || (t > W4 && t < W5) || (t > AI && t < AJ), bd = mov(t, BK, BD), AF = inn ? lerp(140, 132, mov(t, AI + 0.45, AJ)) : 140, bk1 = [lerp(ax + 17, 88, bd), lerp(130, 137, bd)];
        const got = (i) => run1(t, T[i], T[i] + 0.5), items = [(Q, c, s) => page1(Q, c, s, 14, 18), (Q, c, s) => film1(Q, c, s, 9, 20), (Q, c) => parcel1(Q, c, 13, 11)], off = [[-6, -9, -0.15], [2, -10, 0.12], [6, -5, 0]];
        const basket = () => { const [x, y] = bk1; R(x - 10, y + 6, 22, 2, SHD); if (bd < 1) { seg1(K, [x - 8, y - 6], [x - 3, y - 12], OUTL, 1); seg1(K, [x + 8, y - 6], [x + 3, y - 12], OUTL, 1); } items.forEach((f, i) => { if (got(i) >= 1) f(K, [x + off[i][0], y + off[i][1]], off[i][2]); }); poly(K, [[x - 11, y - 6], [x + 11, y - 6], [x + 8, y + 6], [x - 8, y + 6]], "#DDB98D"); for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) R(Math.round(x) - 8 + i * 4 + (j % 2) * 2, Math.round(y) - 4 + j * 3, 2, 2, "#B9976F"); R(Math.round(x) - 11, Math.round(y) - 7, 23, 3, OUTL); R(Math.round(x) - 10, Math.round(y) - 6, 21, 1, "#F2DDBD"); };
        /* the agent */
        const agent = () => {
          let aL, aR = [bk1[0] - (bd > 0 ? 0 : 3), bk1[1] - (bd < 1 ? 11 : 8)], held = null; if (t > BD + 0.1) aR = undefined;
          T.forEach((a, i) => { if (t > a - 0.3 && t < a + 0.6) { const k = got(i), up = mov(t, a - 0.3, a), pU = [CXS[i] - 21, 98], pD = [ax - 21, 130]; if (k <= 0) { aL = go2([ax - 13, 132], pU, up); held = [i, pU]; } else if (k < 0.45) { aL = go2(pU, pD, k / 0.45); held = [i, aL]; } else if (k < 1) { aL = go2(pD, [ax + 9, 134], (k - 0.45) / 0.55); held = [i, aL]; } else aL = go2([ax + 9, 134], [ax - 13, 132], mov(t, a + 0.5, a + 0.6)); } });
          const wv = t > WV && t < WE; if (t > WV - 0.2 && t < WE + 0.2) { const u = mov(t, WV - 0.2, WV) * (1 - mov(t, WE, WE + 0.2)); aR = go2([ax + 13, 132], [ax + 17 + (wv ? Math.sin(t * 13) * 3 : 0), 88], u); }
          const pg = mov(t, PG, PH); if (t > PG - 0.3) aL = go2([ax - 13, AF - 8], [ax - 17, 86], mov(t, PG - 0.3, PG)); if (pg > 0) aL = go2([ax - 17, 86], [ax - 16, 92], pg);
          const cur = t > PO && t < PG ? 2 : t > WV - 0.2 && t < PG ? 2 : t > PG ? -2 : held ? -2 : 1;
          if (held && got(held[0]) <= 0) items[held[0]](K, [held[1][0], held[1][1] - 5], 0);
          R(ax - 13, AF, 28, 2, SHD); if (t > PG - 0.6 && pg <= 0) { page1(K, [ax - 18, 77], 0, 16, 20, "#B69CFF"); seg1(K, [140, 84], [131, 82], OUTL, 5); seg1(K, [140, 84], [131, 82], YE.c, 3); dot2(K, [130, 82], YE.l); } robo(K, ax, AF, SK, { d: cur, up: t > WV - 0.2 && t < PG ? 1 : 0, happy: t > PH + 0.1 || (t > T[2] + 0.5 && t < W5 + 0.9), step: ft(t, mvg), aL, aR });
          if (held && got(held[0]) > 0) { items[held[0]](K, [held[1][0], held[1][1] - 3], 0); dot2(K, [held[1][0] - 2, held[1][1] + 4], SK.l); }
          if (pg > 0) { page1(K, [aL[0] - 1, aL[1] - 9], -0.08, 18, 22, "#B69CFF"); dot2(K, aL, SK.l); }
        };
        /* the low gate in front of the two counters on the right */
        const FY = 134, post = (x) => { R(x - 2, FY + 1, 8, 2, SHD); box(x, 104, 5, 31, "#FFFFFF"); R(x + 1, 105, 1, 29, "#E3E6EB"); box(x - 1, 102, 7, 4, "#B69CFF"); };
        const rail = (x0, x1) => { for (let x = x0 + 4; x < x1 - 2; x += 7) box(x, 108, 4, 25, "#FFFFFF"); box(x0, 111, x1 - x0, 4, "#FFFFFF"); box(x0, 125, x1 - x0, 4, "#FFFFFF"); };
        rail(159, 201); const g = mov(t, GO1, GO2), th = g * 2.55, hx = 126, w = Math.cos(th) * 27, e = Math.sin(th) * 9, q = (u, v) => [hx + w * u, lerp(108 - e * u, 133 - e * u, v)];
        const leaf = () => { if (Math.abs(w) > 11) { [0.12, 0.38, 0.64, 0.88].forEach((u) => poly(K, [q(u - 0.07, 0), q(u + 0.07, 0), q(u + 0.07, 1), q(u - 0.07, 1)], "#FFFFFF")); [0.12, 0.68].forEach((v) => poly(K, [q(0, v), q(1, v), q(1, v + 0.14), q(0, v + 0.14)], "#FFFFFF")); const l = q(0.9, 0.36); rbox(Math.round(l[0]) - 3, Math.round(l[1]) - 4, 7, 9, "#FFCA54"); R(Math.round(l[0]), Math.round(l[1]) - 1, 1, 3, OUTL); } else if (Math.abs(w) > 2) poly(K, [q(0, 0), q(1, 0), q(1, 1), q(0, 1)], "#FFFFFF"); else seg1(K, q(0, 0), q(0, 1), OUTL, 3); };
        leaf(); if (ins) { agent(); rail(159, 201); } post(121); post(154);
        if (!inn) { basket(); agent(); } else { basket(); if (!ins) agent(); }
        /* the person brings the key and keeps it */
        const pi = mov(t, PI, PO), px = Math.round(lerp(204, 162, pi)); if (t > PI) { const py = 83 - (pi < 1 ? F0(t * 8) % 2 : 0), PK = [px + 12, py + 47], LT = [163, 119], rest = [px + 1, py + 56], kd = t < KP ? 0 : t < TN ? 1 : 2;
          R(px + 2, 147, 34, 2, SHD); fig(K, "pam", px, py, -1, t > KP && t < KB ? -1 : 0);
          rbox(px + 7, py + 42, 11, 9, "#F4B8CB"); R(px + 8, py + 43, 9, 1, "#FFFFFF");
          let h = rest; if (t > KP - 0.3) h = go2(rest, PK, mov(t, KP - 0.3, KP)); if (t > KO) h = go2(PK, LT, mov(t, KO, KL)); if (t > KB) h = go2(LT, PK, mov(t, KB, KI)); if (t > KI + 0.1) h = go2(PK, rest, mov(t, KI + 0.1, KE));
          const kv = t > KP && t < KI, inP = Math.min(cl((t - KP) / 0.3), 1 - cl((t - KI + 0.15) / 0.15)), tw = t > KL && t < TN ? Math.round(Math.sin(((t - KL) / (TN - KL)) * Math.PI) * 2) : 0;
          if (kv) { const C = h[0] > px + 4 && inP < 1 ? clip(K, 0, 0, SW, py + 43 + Math.round(inP * 20)) : K; if (inP > 0.05) key1(C, h[0] - 5, h[1] - 3 + tw, -1); }
          armB(K, "pam", [px + 5, py + 43], [lerp(px + 1, (px + 5 + h[0]) / 2 - 1, 0.7), Math.max(py + 48, (py + 43 + h[1]) / 2 + 3)], h); armW(K, "pam", [px + 31, py + 45], [px + 35, py + 55]); }
      }, (g) => {
        const A = mpl(g, W.a, { size: 20, fill: PYL }).g, B = mpl(g, W.b, { size: 20, fill: MNL }).g;
        return (t) => { popPut(A, t, LA, 240, 104); popPut(B, t, LB, 652, 104); };
      });
    },
  };

  /* the library card: a tiny portrait of its person, bars for the text, one mark for every stamp */
  const card1 = (K, cx, cy, n = 0, a = 0) => { const q = spin([cx, cy], a), x = Math.round(cx - 15), y = Math.round(cy - 10); if (a) { poly(K, [q(-15, -10), q(15, -10), q(15, 10), q(-15, 10)], "#F4F0FF"); } else { K.rbox(x, y, 31, 21, "#F4F0FF"); K.R(x + 1, y + 1, 29, 3, "#B69CFF"); }
    K.box(x + 2, y + 5, 13, 14, "#CDE9FB"); K.R(x + 4, y + 6, 9, 12, "#784C2A"); K.R(x + 5, y + 6, 7, 2, "#925D33"); K.R(x + 6, y + 8, 5, 7, "#F7C9AA"); K.P(x + 7, y + 10, OUTL); K.P(x + 9, y + 10, OUTL); K.R(x + 7, y + 13, 3, 1, "#9E5650"); K.R(x + 4, y + 15, 9, 3, "#ECAEC0"); K.R(x + 7, y + 15, 3, 1, "#F7C9AA");
    [[17, 6, 11], [17, 9, 8]].forEach(([u, v, w]) => K.R(x + u, y + v, w, 1, "#A9A3BE")); for (let i = 0; i < n; i++) K.R(x + 17 + (i % 4) * 3, y + 12 + Math.floor(i / 4) * 3, 2, 2, MND); };
  const BKC = ["#7FD8AE", "#B69CFF", "#FFE08C", "#8FC3F7", "#6C8EF5", "#BFF0D8", "#C9B6FF", "#FFD978", "#8FA9F8"];
  const book1 = (K, x, y, i) => { const w = 20 + ((i * 5) % 4); x = Math.round(x - w / 2); y = Math.round(y); K.rbox(x, y - 6, w, 7, BKC[i % 9]); K.R(x + w - 3, y - 4, 2, 3, "#FFFFFF"); K.R(x + 3, y - 5, 2, 5, "rgba(255,255,255,0.65)"); };

  SC.card = {
    dur: 12, still: 11.4,
    build(svg, api) {
      const W = { a: "your account", b: "you carry the risk" };
      const PUT = 0.3, PUTE = 0.8, LA = 0.9, B = [1.7, 2.25, 2.75, 3.15, 3.5, 3.82, 4.1, 4.36, 4.6], BF = 0.42, UPT = 3.7, TK = 5.6, TK2 = 6, DO = 6, DO2 = 6.4, IN2 = 7, DC = 7.2, DC2 = 7.8, LA2 = 7.9, RB = 7.6, PT = 8.6, PT2 = 9.6, LN = 9.7, LB = 9.9;
      const AX = 55, AF = 136, DT = 96, px = 154, py = 66, lx = 100, ly = 49;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 112, "#FFFAEE", "#FFFEFA", "#F6ECD4");
        /* bright shelves, and a sunny window over the chair */
        box(4, 4, 136, 62, "#E9D3B0"); [24, 44, 64].forEach((y, r) => { R(6, y - 18, 132, 18, "#FBF1DD"); let x = 7; for (let i = 0; x < 134; i++) { const w = 4 + ((i * 7 + r * 3) % 3), h = 12 + ((i * 5 + r) % 4); if ((i + r * 2) % 9 !== 7) { R(x, y - h, w, h, ["#CFEFE0", "#E1D8FC", "#FCEBC0", "#D3E6FB", "#DCE4FD"][(i * 3 + r) % 5]); R(x + w, y - h, 1, h, "#D9C8A8"); } x += w + 1; } R(5, y, 134, 2, "#C9A97C"); });
        pane2(K, 156, 6, 36, 32);
        const nb = B.filter((b) => t > b + BF).length, cur = B.findIndex((b) => t > b - 0.12 && t < b + BF), took = t > TK2, puz = t > UPT;
        /* the next one in the line, with one book */
        R(0, 128, 20, 2, SHD); mini(K, 9, 128, YE, { d: 2, up: nb > 5 ? 2 : nb > 2 ? 1 : 0, aR: [12, 121], aL: [4, 121] }); book1(K, 10, 122, 6);
        /* the librarian behind the desk */
        const C2 = clip(K, 0, 0, SW, DT), st = cur >= 0 ? Math.sin(run1(t, B[cur] - 0.12, B[cur] + 0.2) * Math.PI) : 0, tilt = t > 5 && t < TK ? 1 : 0;
        fig(C2, "phyllis", lx, ly, t < 1.2 ? -1 : t > DO && t < LA2 ? 1 : -1, t > DO && t < LA2 ? -1 : puz ? 1 : -1, 0); if (puz && t < TK) [9, 19].forEach((u) => R(lx + u, ly + 14 - (Math.floor(t * 2) % 2), 6, 1, "#8A6A3C")); if (puz && t < LA2) { R(lx + 13, ly + 25, 11, 5, tint("phyllis", 8, 12)); R(lx + 14, ly + 27, 7, 1, "#9E5650"); }
        /* the desk with one drawer */
        R(69, 137, 76, 2, SHD); box(68, DT, 74, 5, "#DDB98D"); R(69, DT + 1, 72, 1, "#F2DDBD"); box(71, DT + 4, 68, 37, "#C29468"); R(72, DT + 5, 66, 1, "#D9B486");
        const o = mov(t, DO, DO2) * (1 - mov(t, DC, DC2)), dy = Math.round(o * 9), inn = mov(t, DO2, IN2);
        if (dy > 0) { box(104, 103, 33, 14, "#5E4430"); }
        const hx = lerp(86, 120, mov(t, TK2, DO2)), hy = t < DO2 ? lerp(86, 92, mov(t, TK2, DO2)) : lerp(92, 116, inn);
        if (took && t < DC2) card1(clip(K, 0, 0, SW, 104 + dy), hx, hy, 9);
        box(104, 103 + dy, 33, 13, "#DDB98D"); R(105, 104 + dy, 31, 1, "#F2DDBD"); rbox(117, 108 + dy, 7, 4, "#FFCA54");
        /* the card lies at the desk, on its ribbon */
        const pu = mov(t, PUT, PUTE); if (!took) { const c = [lerp(56, 86, pu), lerp(126, 85, pu)]; if (pu >= 1) card1(K, 86, 85, nb + (cur >= 0 && st > 0.7 ? 1 : 0)); }
        /* the stack grows beside the agent */
        R(17, 139, 26, 2, SHD); for (let i = 0; i < nb; i++) book1(K, 29, 138 - i * 6, i);
        /* the agent */
        const emp = t > TK2 + 0.2, bz = cur >= 0 && t > B[cur], bk1 = bz ? run1(t, B[cur], B[cur] + BF) : 0, top = 138 - nb * 6, bp = bk1 < 0.55 ? go2([98, 104], [56, 129], bk1 / 0.55) : /* first to the side, then up along the stack, so it never crosses the face */ [lerp(56, 29, Math.sin(cl((bk1 - 0.55) / 0.3) * Math.PI / 2)), Math.min(lerp(129, top - 2, cl((bk1 - 0.68) / 0.3) ** 2), 129)];
        R(AX - 13, AF, 28, 2, SHD); const lookD = emp ? 0 : bz ? (bk1 < 0.55 ? 2 : -2) : 2;
        robo(K, AX, AF, SK, { d: lookD, up: emp ? -2 : 0, happy: 0, oh: emp && t > RB ? 1 : 0, aL: bz && bk1 >= 0.5 && bp[1] > AF - 27 ? [bp[0] + 6, bp[1]] : undefined, aR: pu < 1 ? go2([64, 124], [72, 98], pu) : t < 1.5 ? go2([72, 98], [67, 128], mov(t, 0.9, 1.4)) : bz && bk1 < 0.55 ? [bp[0] + 2, bp[1] + 1] : emp && t > RB ? [61, 130] : undefined });
        /* its ribbon: with the card, then empty */
        const rib = (a, b) => { seg1(K, a, b, OUTL, 3); }, ribc = (a, b) => seg1(K, a, b, "#6C8EF5", 1);
        if (!took) { const e = pu >= 1 ? [73, 94] : [lerp(56, 74, pu), lerp(120, 94, pu)], P2 = Array.from({ length: 13 }, (_, i) => qb([AX + 7, AF - 19], [68, 122], e, i / 12)); P2.forEach((p, i) => i && rib(P2[i - 1], p)); P2.forEach((p, i) => i && ribc(P2[i - 1], p)); if (pu < 1) card1(K, lerp(57, 86, pu), lerp(127, 85, pu), 0); }
        else { const w = Math.round(Math.sin(t * 5) * 2 * cl(1 - (t - TK2) / 2.4)), y = lerp(112, 130, mov(t, TK2, TK2 + 0.4)); [[AX - 6, AF - 20], [AX + 6, AF - 20]].forEach((a) => rib(a, [AX + w, y])); [[AX - 6, AF - 20], [AX + 6, AF - 20]].forEach((a) => ribc(a, [AX + w, y])); rbox(AX + w - 2, Math.round(y), 5, 4, "#FFCA54"); if (t > RB) dot2(K, [61, 130], SK.l); }
        if (bz) { book1(K, bp[0], bp[1], nb); if (bk1 < 0.55) dot2(K, [bp[0] + 2, bp[1] + 1], SK.l); }
        /* the stamp, then the hand that puts the card away */
        { const sh = [lx + 5, ly + 44], up2 = [lx + 1, 78], dn2 = [lx - 1, 85]; let h = go2(up2, dn2, st), a = 1; if (t > 5) { h = go2(up2, [lx + 2, 92], mov(t, 5, 5.3)); a = t < 5.3 ? 1 : 0; } if (t > 5.4) h = go2([lx + 2, 92], [98, 88], mov(t, 5.4, TK2)); if (t > TK2) h = [hx + 12, hy + 2]; if (t > IN2 - 0.25) h = go2([132, 108], [120, 108 + dy], mov(t, IN2 - 0.25, IN2 + 0.1)); if (t > DC2 + 0.1) h = go2([120, 108], [lx + 3, 92], mov(t, DC2 + 0.1, DC2 + 0.6));
          if (a) { R(Math.round(h[0]) - 6, Math.round(h[1]) - 1, 5, 6, OUTL); R(Math.round(h[0]) - 5, Math.round(h[1]) - 1, 3, 5, "#C29468"); rbox(Math.round(h[0]) - 9, Math.round(h[1]) + 3, 11, 5, MNT); } armW(K, "phyllis", sh, h); }
        /* the person in the reading chair */
        const lo = mov(t, PT - 0.7, PT - 0.2), pat = t > PT && t < PT2, ln = mov(t, LN - 0.1, LN + 0.2);
        R(145, 141, 55, 2, SHD); rrect(K, 147, 72, 50, 60, 9, "#A9E6CB"); R(152, 74, 40, 1, "#D3F6E5"); fig(clip(K, 0, 0, SW, py + 54), "pam", px, py, t > PT - 0.7 ? (pat || t < LN ? 1 : -1) : t > 5.9 && t < PT - 0.9 ? -1 : 0, t > PT - 0.7 && t < LN + 0.4 ? -1 : 0);
        if (t > PT - 0.7) { R(px + 13, py + 25, 9, 5, tint("pam", 8, 12)); R(px + 15, py + 26, 5, 3, OUTL); R(px + 16, py + 27, 3, 1, "#9E5650"); }
        rrect(K, 151, 119, 42, 14, 3, "#A9E6CB"); [159, 175].forEach((x) => { box(x, 114, 11, 23, "#3E3A4A"); rbox(x - 1, 135, 13, 5, "#6E7480"); }); [146, 189].forEach((x) => { rrect(K, x, 101, 11, 39, 4, "#7FD8AE"); R(x + 3, 103, 5, 1, "#BFF0D8"); });
        /* the pocket, and its white lining when it is empty */
        rbox(px + 21, py + 41, 11, 10, "#F6C3D2"); R(px + 22, py + 42, 9, 1, "#FFFFFF"); if (ln > 0) { const l = Math.round(ln * 10); poly(K, [[px + 22, py + 42], [px + 31, py + 42], [px + 34, py + 42 + l], [px + 27, py + 45 + l], [px + 21, py + 42 + l]], "#FFFFFF"); if (ln >= 1) { R(px + 25, py + 46, 1, 4, "#D5DAE3"); R(px + 29, py + 45, 1, 5, "#D5DAE3"); } }
        const bx = lerp(172, 163, lo), by = lerp(112, 122, lo); poly(K, [[bx - 13, by - 7], [bx, by - 5], [bx + 13, by - 7], [bx + 13, by + 5], [bx, by + 7], [bx - 13, by + 5]], "#8FC3F7"); poly(K, [[bx - 11, by - 8], [bx, by - 6], [bx, by + 4], [bx - 11, by + 2]], "#FFFFFF"); poly(K, [[bx, by - 6], [bx + 11, by - 8], [bx + 11, by + 2], [bx, by + 4]], "#FFFFFF"); [-5, -2].forEach((v) => { seg1(K, [bx - 9, by + v], [bx - 3, by + v + 1], "#C3C8D1"); seg1(K, [bx + 3, by + v + 1], [bx + 9, by + v], "#C3C8D1"); });
        armW(K, "pam", [px + 5, py + 44], [bx - 12, by + 1]); const pk = [px + 30, py + 44 + (pat ? Math.round(Math.abs(Math.sin((t - PT) * 9)) * 4) : 0)], rh = go2([bx + 12, by + 1], ln > 0 ? go2(pk, [px + 36, py + 56], ln) : pk, lo); armB(K, "pam", [px + 31, py + 43], [px + 37, py + 50], rh);
      }, (g) => {
        const A = mpl(g, W.a, { size: 19, fill: "#FFFFFF" }).g, A2 = mpl(g, W.a, { size: 19, fill: "#FFFFFF" }).g, C = mpl(g, W.b, { size: 19, fill: PYL }).g;
        return (t) => { popPut(A, t, LA, 334, 280); if (t > TK - 0.1) see(A, 1 - cl((t - TK + 0.1) / 0.2)); popPut(A2, t, LA2, 482, 500); popPut(C, t, LB, 686, 212); };
      });
    },
  };
  const pane2 = (K, x, y, w, h) => { K.box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); K.R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); K.R(x - 3, y + h, w + 6, 3, "#DDB98D"); };

  SC.toolbox = {
    dur: 13, still: 12.4,
    build(svg, api) {
      const W = { a: "the list first", b: "then your yes" };
      const E0 = 0, E1 = 1, D1 = 1.4, H0 = 1.5, H1 = 1.95, U0 = 2.2, U1 = 2.8, LA = 2.9, RD = 3.4, RE = 7, N0 = 7.1, N1 = 7.7, K0 = 7.9, K1 = 8.5, LB = 8.6, J0 = 9, J1 = 9.5, O0 = 9.7, O1 = 10.1, G0 = 10.2, G1 = 10.6, G2 = 11.1;
      const BX = 47, FL = 138, px = 142, py = 68, LX0 = 84, LY = 80, LW = 30, LH = 55;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 112, "#FFFAEE", "#FFFEFA", "#F6ECD4"); pane2(K, 8, 10, 42, 36);
        /* a picture, a rug, the clock on the wall */
        box(150, 12, 40, 30, "#C29468"); R(152, 14, 36, 26, "#EAF6FF"); pxDisc(K, 178, 22, 4, "#FFE08C"); poly(K, [[154, 39], [164, 26], [174, 39]], MNT, null); poly(K, [[166, 39], [176, 30], [186, 39]], MND, null);
        ell(K, 92, 139, 78, 8, "#D8CCF6"); ell(K, 92, 139, 72, 6, "#E9E1FC");
        { const c = [98, 28]; pxDisc(K, c[0], c[1], 13, OUTL); pxDisc(K, c[0], c[1], 12, "#8FA9F8"); pxDisc(K, c[0], c[1], 10, "#FFFFFF"); [[0, -8], [8, 0], [0, 8], [-8, 0]].forEach(([a, b]) => R(c[0] + a, c[1] + b, 1, 1, "#8E949E")); const s = t < RD ? 0 : Math.min(8, Math.floor((t - RD) / 0.45)), a = (s * Math.PI) / 8 - Math.PI / 2; seg1(K, c, [c[0] + Math.cos(a) * 7, c[1] + Math.sin(a) * 7], OUTL, 2); seg1(K, c, [c[0] + Math.cos(a / 8 + 2.4) * 5, c[1] + Math.sin(a / 8 + 2.4) * 5], "#6E7480", 2); }
        /* the sofa and the person on it */
        const sf = "#8FC3F7", sl = "#B9DAFA"; R(120, 141, 80, 2, SHD); rrect(K, 122, 78, 82, 56, 9, sf); R(130, 80, 70, 1, "#DCEEFF"); const nod = t > N0 && t < N1 ? Math.round(Math.max(0, Math.sin(((t - N0) / (N1 - N0)) * Math.PI * 4)) * 3) : 0; fig(clip(K, 0, 0, SW, py + 54), "jim", px, py, -1, t < RD ? 0 : t < N0 ? -1 : t < K1 ? 0 : 0, nod);
        rrect(K, 126, 120, 76, 16, 4, sl); [147, 163].forEach((x) => { box(x, 115, 11, 22, "#3E3A4A"); rbox(x - 2, 135, 13, 5, "#6E7480"); }); rrect(K, 118, 104, 13, 36, 5, sf); R(121, 106, 6, 1, "#DCEEFF"); 
        /* where the agent is: it walks in, sits on the closed box, later stands beside it */
        const wk = mov(t, E0, E1), hop = run1(t, H0, H1), jm = run1(t, J0, J1); let ax = lerp(-36, 17, wk), af = FL; if (t > H0) { ax = lerp(17, BX, hop); af = lerp(FL, 119, hop) - Math.sin(hop * Math.PI) * 10; } if (t > J0) { ax = lerp(BX, 17, jm); af = lerp(119, FL, jm) - Math.sin(jm * Math.PI) * 20; }
        const bx = t < D1 ? ax + 30 : BX, by = FL - (t < E1 ? 8 : t < D1 ? lerp(8, 0, mov(t, E1, D1)) : 0), sit = t >= H1 && t < J0, op = mov(t, O0, O1);
        const tool = mov(t, G1, G2);
        /* the box: closed until the tick is there */
        const boxd = () => { const x = Math.round(bx) - 21, y = Math.round(by); R(x + 1, FL, 42, 2, SHD); if (op > 0) { const h = Math.round(op * 11); poly(K, [[x + 1, y - 21], [x + 41, y - 21], [x + 39, y - 21 - h], [x + 3, y - 21 - h]], "#E3B93E"); R(x + 2, y - 22, 39, 3, "#4B4F5E"); } box(x, y - 21, 42, 21, "#FFCA54"); R(x + 1, y - 20, 40, 1, "#FFE9A8"); R(x + 1, y - 6, 40, 1, "#E3B93E"); if (op <= 0) { box(x - 1, y - 26, 44, 7, "#FFD978"); R(x, y - 25, 42, 1, "#FFF3CC"); [x + 7, x + 31].forEach((q) => rbox(q, y - 22, 5, 7, "#8E949E")); if (!sit && t < H0 + 0.25) { R(x + 14, y - 31, 15, 6, OUTL); R(x + 16, y - 29, 11, 4, "#FFF9EA"); } } else { R(x + 1, y - 21, 40, 2, OUTL); [x + 7, x + 31].forEach((q) => rbox(q, y - 17, 5, 5, "#8E949E")); } };
        const lh = Math.round(lerp(8, LH, mov(t, U0, U1))), hasL = t > U0 - 0.1, rel = t > J0 - 0.1;
        /* the long list: bars only */
        const list = () => { if (!hasL) return; const x = LX0, y = LY; R(x + 2, y + lh + 3, LW, 2, SHD); box(x, y, LW, lh, "#FFFFFF"); R(x + 1, y + 1, LW - 2, 2, "#C9D7FF"); const Q = clip(K, x + 1, y + 1, x + LW - 1, y + lh - 1); for (let i = 0; i < 6; i++) { const v = y + 6 + i * 5; Q.R(x + 3, v, 2, 2, "#8FA9F8"); Q.R(x + 7, v, [16, 12, 17, 14, 11, 15][i], 2, "#B8BEC6"); } ell(K, x + LW / 2, y + lh, LW / 2 + 1, 2, OUTL); ell(K, x + LW / 2, y + lh, LW / 2, 1, "#E9EEF6"); const k = run1(t, K0 + 0.1, K1 - 0.1); if (k > 0) { const A = [x + 7, y + 43], Bq = [x + 12, y + 48], C = [x + 23, y + 37], T1 = go2(A, Bq, cl(k / 0.35)), T2 = go2(Bq, C, cl((k - 0.35) / 0.65)); [[5, OUTL], [3, GRN]].forEach(([w, c]) => { seg1(K, A, T1, c, w); if (k > 0.35) seg1(K, Bq, T2, c, w); }); } };
        const carry = t < D1 ? [bx - 3, by - 30] : null;
        let aR, aL; if (carry) aR = carry; if (t > U0 - 0.3 && t < J0) { const k = mov(t, U0 - 0.3, U0); aR = go2([ax + 13, af - 8], [LX0 + 1, LY + 5], k); aL = go2([ax - 13, af - 8], [LX0 + 1, LY + 23], k); } if (t > G0) { const a = [ax + 13, af - 8], b = [BX - 8, 114], c = [BX - 6, 90]; aR = t < G1 ? go2(a, b, mov(t, G0, G1)) : go2(b, c, tool); }
        const me = () => { if (af >= FL - 1) R(ax - 13, FL, 28, 2, SHD); robo(K, ax, af, MI, { cap: 1, d: t < U0 - 0.3 ? 2 : t > G0 ? 2 : 2, up: t > G1 ? 1 : 0, happy: t > K1 && t < J0 + 0.1 || t > G2, step: t < E1 ? ft(t, 1) : 0, sw: sit ? Math.round(Math.sin(t * 5) * 2) : 0, aL, aR }); };
        list(); boxd(); if (tool > 0) { const c = [aR[0], aR[1] - 2], Q = clip(K, 0, 0, SW, t < G1 + 0.15 ? 118 : 150); const X = Math.round(c[0]), Y = Math.round(c[1]); pxDisc(Q, X, Y - 13, 5, OUTL); pxDisc(Q, X, Y - 13, 4, "#D5DAE3"); Q.R(X - 1, Y - 18, 3, 6, OUTL); Q.R(X, Y - 19, 1, 6, "#FFFDF4"); Q.R(X - 2, Y - 9, 5, 12, OUTL); Q.R(X - 1, Y - 9, 3, 11, "#D5DAE3"); Q.R(X - 1, Y - 9, 1, 11, "#FFFFFF"); }
        me(); if (t > G0) dot2(K, aR, MI.l);
        /* the person reads down the list with a finger, then puts the tick */
        { const r = cl((t - RD) / (RE - RD)), ry = LY + 8 + Math.min(5, Math.floor(r * 6)) * 5 + Math.sin(t * 6) * 0.6, on = mov(t, RD - 0.5, RD), sh = [px + 5, py + 44], rest = [px - 2, py + 55]; let h = go2(rest, [LX0 + LW + 1, ry], on), pen = 0; if (t > N0) h = go2([LX0 + LW + 1, LY + 33], [LX0 + 14, LY + 46], mov(t, N0 + 0.3, K0)); const k = run1(t, K0 + 0.1, K1 - 0.1); if (t > K0) h = k < 0.35 ? go2([LX0 + 7, LY + 43], [LX0 + 12, LY + 48], k / 0.35) : go2([LX0 + 12, LY + 48], [LX0 + 23, LY + 37], (k - 0.35) / 0.65); pen = t > N0 + 0.2 && t < K1 + 0.2; const tip = h; if (pen) h = [h[0] + 9, h[1] + 6]; if (t > K1 + 0.1) { h = go2([LX0 + 32, LY + 43], [LX0 + LW + 2, LY + 16], mov(t, K1 + 0.1, K1 + 0.5)); pen = 0; }
          if (pen) { seg1(K, tip, [h[0] + 3, h[1] + 2], OUTL, 4); seg1(K, tip, [h[0] + 3, h[1] + 2], MNT, 2); } if (on >= 1 && t < N0) { R(Math.round(h[0]) - 8, Math.round(h[1]) - 2, 6, 4, OUTL); R(Math.round(h[0]) - 7, Math.round(h[1]) - 1, 6, 2, tint("jim", 8, 10)); }
          armW(K, "jim", sh, h); armW(K, "jim", [px + 31, py + 44], [px + 36, py + 53]); }
      }, (g) => {
        const A = mpl(g, W.a, { size: 20, fill: "#FFFFFF" }).g, B = mpl(g, W.b, { size: 20, fill: MNL }).g;
        return (t) => { popPut(A, t, LA, 396, 284); popPut(B, t, LB, 396, 576); };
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
