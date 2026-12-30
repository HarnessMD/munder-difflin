/* Bright coded scenes for "Claude's Cyber Verification Program". Vanilla JS, no library.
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
  /* steel, light to dark */
  const ST = ["#F6F9FD", "#D3DBE8", "#A9B5C8", "#8794AB"];
  /* a cast member at three times the size, corners smoothed */
  const big3 = (K, n, x, y) => { const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); }; for (let j = 0; j < 32; j++) for (let i = 0; i < 18; i++) { const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1), X = x + i * 3, Y = y + j * 3; if (p) K.R(X, Y, 3, 3, p); [[c === a && c !== d && a !== b ? a : p, 0, 0], [a === b && a !== c && b !== d ? b : p, 2, 0], [d === c && d !== b && c !== a ? c : p, 0, 2], [b === d && b !== a && d !== c ? d : p, 2, 2]].forEach(([v, u, w]) => { if (v && v !== p) K.P(X + u, Y + w, v); }); } };
  /* plates of armour for the figure at three times the size; x, y is its corner */
  const plate = (K, x, y, p, c = ST[1]) => poly(K, p.map(([u, v]) => [x + u, y + v]), c);
  const breast = (K, x, y) => { plate(K, x, y, [[12, 58], [42, 58], [46, 69], [43, 81], [11, 81], [8, 69]]); plate(K, x, y, [[13, 59], [20, 59], [18, 80], [12, 80], [9, 69]], ST[0]); K.R(x + 27, y + 59, 1, 21, ST[2]); K.R(x + 28, y + 59, 1, 21, ST[0]); poly(K, [[x + 36, y + 60], [x + 41, y + 60], [x + 44, y + 69], [x + 41, y + 79], [x + 36, y + 79]], ST[2], null); [[12, 78], [40, 78]].forEach(([u, v]) => K.R(x + u, y + v, 2, 2, "#FFCA54")); };
  const pauld = (K, cx, cy) => { pxDisc(K, cx, cy, 9, OUTL); pxDisc(K, cx, cy, 8, ST[1]); pxDisc(K, cx - 1, cy - 2, 5, ST[0]); K.R(cx - 7, cy + 4, 15, 1, ST[3]); K.R(cx - 1, cy - 2, 3, 3, "#FFCA54"); };
  const steelArm = (K, a, e, b) => { [[a, e], [e, b]].forEach(([p, q]) => { seg1(K, p, q, OUTL, 11); }); [[a, e], [e, b]].forEach(([p, q]) => { seg1(K, p, q, ST[1], 9); seg1(K, [p[0] - 2, p[1]], [q[0] - 2, q[1]], ST[0], 3); }); pxDisc(K, Math.round(e[0]), Math.round(e[1]), 6, OUTL); pxDisc(K, Math.round(e[0]), Math.round(e[1]), 5, ST[2]); pxDisc(K, Math.round(e[0]) - 1, Math.round(e[1]) - 1, 2, ST[0]); const X = Math.round(b[0]), Y = Math.round(b[1]); K.rbox(X - 7, Y - 4, 14, 5, ST[2]); K.rbox(X - 6, Y, 12, 10, ST[1]); [-3, 0, 3].forEach((u) => K.R(X + u, Y + 5, 1, 4, ST[3])); K.R(X - 5, Y + 1, 4, 2, ST[0]); };
  const plume = (K, x, y, w, c = "#6C8EF5", l = "#A9BEFA", s = 1) => { const P0 = [[0, 0], [2, -9], [11, -15], [23, -15], [31, -7 + w], [33, 3 + w], [26, -2 + w], [17, -5], [9, -4], [5, 1]].map(([u, v]) => [x + u * s, y + v * s]); poly(K, P0, c); seg1(K, [x + 4 * s, y - 6 * s], [x + 12 * s, y - 11 * s], l, 2); seg1(K, [x + 12 * s, y - 11 * s], [x + 25 * s, y - (9 - w) * s], l, 2); };
  /* the helmet with its visor pushed up: the face stays free */
  const helm = (K, x, y, w) => {
    plume(K, x + 25, y - 11, w); plate(K, x, y, [[6, 18], [6, 4], [12, -5], [21, -10], [33, -10], [42, -5], [48, 4], [48, 18]]); plate(K, x, y, [[6, 14], [13, 14], [13, 42], [19, 51], [14, 57], [8, 50], [5, 40]]); plate(K, x, y, [[48, 14], [41, 14], [41, 42], [35, 51], [40, 57], [46, 50], [49, 40]], ST[2]); K.R(x + 8, y + 18, 2, 24, ST[0]);
    plate(K, x, y, [[8, 49], [17, 51], [27, 53], [37, 51], [46, 49], [47, 57], [38, 63], [16, 63], [7, 57]]); K.R(x + 12, y + 55, 12, 2, ST[0]); K.R(x + 17, y + 61, 20, 1, ST[3]);
    plate(K, x, y, [[2, 11], [4, -2], [14, -8], [27, -10], [40, -8], [50, -2], [52, 11], [40, 15], [27, 17], [14, 15]]); poly(K, [[x + 5, y + 8], [x + 7, y], [x + 15, y - 5], [x + 23, y - 7], [x + 20, y + 8], [x + 12, y + 11]], ST[0], null); poly(K, [[x + 42, y - 5], [x + 48, y], [x + 50, y + 9], [x + 42, y + 12]], ST[2], null); [[10, 1], [30, 1]].forEach(([u, v]) => { K.R(x + u, y + v, 14, 3, OUTL); }); [14, 19, 24, 30, 35, 40].forEach((u) => K.R(x + u, y + 9, 2, 2, ST[3])); [6, 48].forEach((u) => { pxDisc(K, x + u, y + 14, 4, OUTL); pxDisc(K, x + u, y + 14, 3, "#FFCA54"); });
  };
  const legs3 = (K, x, y) => { [[12, 0], [29, 0]].forEach(([u]) => { K.box(x + u - 1, y + 84, 15, 10, ST[1]); K.R(x + u, y + 85, 4, 8, ST[0]); K.R(x + u + 10, y + 85, 3, 8, ST[2]); K.rbox(x + u - 3, y + 91, 18, 6, ST[2]); K.R(x + u - 1, y + 92, 9, 1, ST[0]); }); plate(K, x, y, [[10, 79], [26, 79], [25, 89], [9, 88]]); plate(K, x, y, [[28, 79], [44, 79], [45, 88], [29, 89]]); K.R(x + 11, y + 80, 5, 7, ST[0]); K.R(x + 29, y + 80, 5, 7, ST[0]); K.box(x + 9, y + 77, 36, 5, "#8A6A3C"); K.rbox(x + 23, y + 76, 8, 7, "#FFCA54"); };
  const look3 = (K, x, y, d, up = 0) => [15, 30].forEach((c) => { K.R(x + c, y + 26, 7, 4, "#FAF8F4"); K.R(x + c + (d > 0 ? 4 : d < 0 ? 0 : 2), y + 26 - up, 3, 4, OUTL); });

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Claude's Cyber Verification Program", (K, t) => {
        const { R, P, box, rbox } = K, s = Math.sin(t * 1.6), br = s > 0.2 ? 1 : 0; hall(K, AW, AH, 118, "#FFF6DC", "#FFFEF9", "#F6E9C4");
        /* a sunny window, a plant, a light rug */
        box(12, 10, 70, 58, "#C29468"); K.vgrad(14, 12, 66, 54, "#A9D9F8", "#F3FAFF", 6); pxDisc(K, 32, 26, 7, "#FFE08C"); [[52, 32]].forEach(([x, y]) => { pxDisc(K, x + s * 1.5, y, 4, "#FFFFFF"); pxDisc(K, x + 8 + s * 1.5, y - 2, 6, "#FFFFFF"); R(Math.round(x + s * 1.5), y + 1, 12, 4, "#FFFFFF"); }); poly(K, [[14, 65], [14, 56], [30, 50], [48, 57], [64, 51], [79, 57], [79, 65]], "#BFE8CF", null); R(46, 11, 2, 56, "#C29468"); R(8, 68, 78, 4, "#DDB98D"); R(8, 72, 78, 1, "#C29468");
        poly(K, [[60, 113], [130, 113], [200, 150], [104, 150]], "#F6E6C4", null);
        ell(K, 236, 142, 84, 8, "#CFE0FB"); ell(K, 236, 142, 78, 6, "#E4EEFD");
        /* the next in the line: half in armour, helmet under the arm, a coffee */
        { const x = 260, y = 45; R(x + 4, y + 96, 48, 2, SHD); big3(K, "stanley", x, y); look3(K, x, y, -1, 0); breast(K, x, y); seg1(K, [x + 45, y + 66], [x + 49, y + 76], OUTL, 10); seg1(K, [x + 45, y + 66], [x + 49, y + 76], tint("stanley", 6, 21), 8);
          { const hx = x + 40, hy = y + 74; poly(K, [[hx, hy + 14], [hx, hy + 4], [hx + 5, hy - 2], [hx + 13, hy - 2], [hx + 17, hy + 4], [hx + 17, hy + 14], [hx + 12, hy + 18], [hx + 4, hy + 18]], ST[1]); R(hx + 2, hy + 4, 3, 9, ST[0]); R(hx + 4, hy + 6, 10, 3, OUTL); [5, 8, 11].forEach((u) => R(hx + u, hy + 12, 1, 2, ST[3])); K.rbox(hx - 3, hy + 9, 10, 8, tint("stanley", 8, 10)); }
          const cx = x + 3, cy = y + 74; steelArm(K, [x + 9, y + 64], [x + 4, y + 73], [x + 15, y + 77]); pauld(K, x + 9, y + 62); box(x + 20, y + 70, 5, 8, "#FFFFFF"); rbox(x + 9, y + 66, 13, 15, "#FFFFFF"); R(x + 10, y + 71, 11, 4, MNT); K.rbox(x + 8, y + 76, 14, 7, ST[1]); [12, 15, 18].forEach((u) => R(x + u, y + 79, 1, 3, ST[3])); const f = Math.floor(t * 3) % 2; R(x + 12, y + 60 - f, 1, 4, "#B8BEC6"); R(x + 17, y + 61 + f, 1, 4, "#B8BEC6"); }
        /* the engineer in full shining armour, visor up */
        { const x = 190, y = 45 - br; R(192, 141, 52, 2, SHD); big3(clip(K, 0, 0, AW, y + 60), "ryan", x, y); look3(K, x, y, -1, 0); legs3(K, x, 45); breast(K, x, y); steelArm(K, [x + 45, y + 65], [x + 52, y + 74], [x + 45, y + 84]); steelArm(K, [x + 9, y + 65], [x + 1, y + 74], [x + 6, y + 84]); pauld(K, x + 7, y + 63); pauld(K, x + 47, y + 63); helm(K, x, y, s > 0 ? 1 : 0);
          const k = (t % 2) / 0.5; if (k < 1) { const q = Math.round(Math.sin(k * Math.PI) * 4), X = x + 13, Y = y + 65; R(X - q, Y, q * 2 + 1, 1, "#FFFFFF"); R(X, Y - q, 1, q * 2 + 1, "#FFFFFF"); } }
        /* the agent behind the desk leans far forward */
        { const cx = 118, cy = 66, d = Math.floor(t / 1) % 2 ? 5 : 1; const c = "#8FC3F7", l = "#DCEEFF";
          poly(K, [[52, 112], [84, 112], [128, 84], [104, 78], [60, 96]], c); seg1(K, [62, 97], [104, 79], l, 2);
          /* the far arm rests on the desk */
          seg1(K, [76, 96], [92, 105], OUTL, 9); seg1(K, [76, 96], [92, 105], c, 7);
          /* head */
          seg1(K, [cx - 4, cy - 20], [cx - 6, cy - 29], OUTL, 2); pxDisc(K, cx - 6, cy - 32, 5, OUTL); pxDisc(K, cx - 6, cy - 32, 4, "#FFCA54"); pxDisc(K, cx - 7, cy - 33, 1, "#FFF3CC");
          [cx - 29, cx + 23].forEach((x) => rbox(x, cy - 7, 6, 15, "#FFCA54")); rrect(K, cx - 25, cy - 21, 51, 41, 5, c); R(cx - 20, cy - 20, 41, 1, l); rrect(K, cx - 21, cy - 16, 43, 31, 4, "#FFFFFF", "#FFFFFF");
          [cx - 11, cx + 6].forEach((x) => { R(x + d, cy - 7, 6, 9, OUTL); R(x + d + 1, cy - 6, 2, 3, "#FFFFFF"); }); R(cx - 13 + d, cy - 12, 9, 2, OUTL); R(cx + 5 + d, cy - 12, 9, 2, OUTL); R(cx - 3 + d, cy + 8, 9, 2, OUTL); [cx - 18, cx + 15].forEach((x) => R(x, cy + 5, 4, 2, l));
          /* the tiny photo card next to the helmet */
          const px = 161, py = 44 + (s > 0 ? 0 : 1); rbox(px, py, 27, 35, "#FFFFFF"); box(px + 3, py + 3, 21, 23, "#CDE9FB"); { const Q = clip(K, px + 4, py + 4, px + 23, py + 25), X = px + 13, Y = py + 15; plume(Q, X, Y - 9, 0, "#6C8EF5", "#A9BEFA", 0.34); Q.rbox(X - 8, Y + 6, 17, 8, ST[1]); Q.rbox(X - 7, Y - 8, 15, 16, ST[1]); Q.R(X - 4, Y - 3, 9, 9, tint("ryan", 8, 10)); Q.R(X - 3, Y, 2, 2, OUTL); Q.R(X + 2, Y, 2, 2, OUTL); Q.R(X - 1, Y + 4, 3, 1, "#9E5650"); Q.R(X - 7, Y - 5, 15, 2, OUTL); Q.R(X - 6, Y - 8, 13, 3, ST[0]); } R(px + 5, py + 29, 17, 1, "#C3C8D1"); R(px + 8, py + 31, 11, 1, "#C3C8D1");
          /* the arm that holds it */
          seg1(K, [118, 92], [140, 97], OUTL, 9); seg1(K, [140, 97], [163, 82], OUTL, 9); seg1(K, [118, 92], [140, 97], c, 7); seg1(K, [140, 97], [163, 82], c, 7); seg1(K, [119, 90], [139, 95], l, 1); pxDisc(K, 165, 79, 6, OUTL); pxDisc(K, 165, 79, 5, l); }
        /* the small reception desk */
        R(28, 149, 128, 2, SHD); box(24, 108, 132, 7, "#DDB98D"); R(25, 109, 130, 2, "#F2DDBD"); box(30, 114, 120, 40, "#E9D3B0"); for (let x = 42; x < 148; x += 12) R(x, 115, 1, 38, "#D3B98F"); pxDisc(K, 93, 105, 6, OUTL); pxDisc(K, 93, 105, 5, "#DCEEFF"); 
        poly(K, [[34, 98], [48, 98], [46, 108], [36, 108]], "#B69CFF"); [[41, 90, 6], [35, 93, 4], [47, 93, 4]].forEach(([x, y, r]) => { pxDisc(K, x, y, r, OUTL); pxDisc(K, x, y, r - 1, MNT); }); R(40, 88, 2, 2, "#BFF0D8");
        ell(K, 130, 106, 9, 3, OUTL); R(122, 103, 17, 3, "#FFCA54"); ell(K, 130, 102, 8, 4, OUTL); ell(K, 130, 102, 7, 3, "#FFD978"); R(129, 96, 3, 3, OUTL);
      });
    },
  };

  /* someone in an old striped bathing suit: 18 wide, 32 high. aL and aR are the points the hands reach for */
  const bather = (K, n, x, y, o = {}) => {
    const { c = "#6C8EF5", cap = 0, aL, aR, step = 0, d = 0, up = 0, happy = 0 } = o, s = tint(n, 8, 10); x = Math.round(x); y = Math.round(y);
    [x + 5, x + 10].forEach((q, i) => { K.box(q - 1, y + 25, 5, 7 - (step === i + 1 ? 1 : 0), s); }); K.rbox(x + 3, y + 17, 12, 10, c); [19, 22, 25].forEach((v) => K.R(x + 4, y + v, 10, 1, "#FFFFFF"));
    const arm = (a, b) => { seg1(K, a, b, OUTL, 4); seg1(K, a, b, s, 2); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, OUTL); K.R(Math.round(b[0]) - 1, Math.round(b[1]) - 1, 3, 3, s); };
    arm([x + 4, y + 19], aL || [x + 1, y + 25]); arm([x + 14, y + 19], aR || [x + 17, y + 25]); headB(K, n, x, y, d, up, cap, happy);
  };
  const headB = (K, n, x, y, d, up, cap, happy = 0) => { x = Math.round(x); y = Math.round(y); K.agent(n, x, y, 18); const k = tint(n, 8, 10); if (happy) { [5, 10].forEach((c) => { K.R(x + c - 1, y + 9, 4, 1, k); K.R(x + c, y + 9, 2, 1, OUTL); K.P(x + c - 1, y + 10, OUTL); K.P(x + c + 2, y + 10, OUTL); }); K.R(x + 6, y + 13, 6, 3, k); K.R(x + 7, y + 15, 4, 1, OUTL); K.P(x + 6, y + 14, OUTL); K.P(x + 11, y + 14, OUTL); } else if (d) look(K, x, y, d, 1, up); if (cap) { const Q = clip(K, 0, 0, SW, y + 7); ell(Q, x + 8, y + 6, 8, 7, OUTL); ell(Q, x + 8, y + 7, 7, 7, MNT); /* a swimming cap: a pale stripe over the top and a flap over each ear */ K.R(x + 7, y, 3, 7, "#D3F6E5"); [0, 15].forEach((q) => { K.R(x + q, y + 6, 3, 5, OUTL); K.R(x + q + (q ? 0 : 1), y + 6, 2, 4, MNT); }); } };

  SC.pool = {
    dur: 15, still: 14.4,
    build(svg, api) {
      const W = { a: "Defense Access", b: "Red Team Access", c: "Specialized Access", d: "organizations only" };
      const IN = 1, CD = 1.2, NO = 1.6, SL = 2.2, SL2 = 2.7, SW2 = 4.2, UP2 = 4.7, AT = 5, LS = 5.4, SH0 = 6.3, SH1 = 7.1, BK0 = 7.2, BK1 = 7.8, TM = 8, TM2 = 9.4, TC = 9.6, TN = 9.9, CH = 10.3, C0 = 10.6, CS = 0.55, CU = 0.55, CW = 0.6;
      const DY = 66, PLY = 46, TEAM = [["pam", "#B69CFF"], ["jim", "#8FA9F8"], ["phyllis", "#FFCA54"], ["stanley", "#6C8EF5"]];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K;
        /* a bright hall with high windows */
        K.vgrad(0, 0, SW, 86, "#EAF6FF", "#FFFEF6", 6); for (let x = -8; x < SW; x += 42) { R(x, 0, 37, 74, "#FFFFFF"); K.vgrad(x + 2, 0, 33, 72, "#CBE8FB", "#F4FBFF", 6); R(x + 18, 0, 1, 72, "#FFFFFF"); R(x + 2, 36, 33, 1, "#FFFFFF"); }
        R(0, 80, SW, 1, "#C9D9E6"); R(0, 81, SW, 19, "#F3EEDF"); for (let x = 0; x < SW; x += 12) R(x, 81, 1, 19, "#E3DCC8"); R(0, 90, SW, 1, "#E3DCC8");
        /* far away and small: the high tower */
        { const x = 30; R(x - 8, 80, 18, 2, SHD); [x - 6, x + 5].forEach((q) => R(q, 26, 2, 55, "#9FB4CC")); for (let y = 32; y < 80; y += 6) R(x - 5, y, 11, 1, "#9FB4CC"); R(x - 9, 24, 20, 3, "#7F97B5"); R(x - 9, 24, 20, 1, "#C9D9E6"); R(x - 16, 25, 8, 1, "#7F97B5"); }
        /* the pool */
        R(0, 99, SW, 1, OUTL); R(0, 100, SW, 4, "#FFFFFF"); for (let x = 4; x < SW; x += 10) R(x, 100, 1, 4, "#D5E3EE"); R(0, 104, SW, 1, OUTL); K.vgrad(0, 105, SW, 45, "#7FCBF3", "#B4E3FA", 4); for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) { const x = ((i * 37 + j * 19 + F0(t * 3) * (j % 2 ? 1 : -1)) % 214 + 214) % 214 - 8, y = 110 + j * 6; if (y > 124 && x > 62 && x < 134) continue; R(x, y, 2, 1, "#E4F6FF"); R(x + 2, y - 1, 3, 1, "#E4F6FF"); R(x + 5, y, 2, 1, "#E4F6FF"); }
        /* the board on its frame, with the ladder */
        R(134, 97, 20, 2, SHD); [136, 150].forEach((x) => { box(x, 47, 4, 51, "#FFFFFF"); R(x + 1, 48, 1, 49, "#C9D9E6"); }); for (let y = 54; y < 96; y += 6) box(139, y, 12, 3, "#B8D3EA"); box(82, PLY, 74, 5, MNT); R(83, PLY + 1, 72, 1, "#D3F6E5"); [[151, 30]].forEach(([x, y]) => { R(x, y, 4, 17, OUTL); R(x + 1, y + 1, 2, 15, "#FFFFFF"); });
        const op = mov(t, CH, CH + 0.3); { const a = [138, 84], b = go2([151, 84], [139, 96], op); for (let i = 0; i <= 6; i++) { const k = i / 6, x = lerp(a[0], b[0], k), y = lerp(a[1], b[1], k) + Math.sin(k * Math.PI) * 3 * (1 - op); pxDisc(K, Math.round(x), Math.round(y), 1, OUTL); P(Math.round(x), Math.round(y), "#FFCA54"); } }
        /* the post of the sign: its words are the label */
        R(168, 97, 10, 2, SHD); box(171, 58, 4, 40, "#DDB98D");
        /* the attendant */
        const w0 = mov(t, SL + 0.1, 4.3), ax = lerp(70, 187, w0), pt = t > AT + 0.1 && t < SH1 + 0.4, nod1 = (t > NO && t < NO + 0.6) || (t > TN && t < TN + 0.5);
        R(ax - 10, 97, 20, 2, SHD); if (pt) { const b = [175, 72 - Math.round(Math.abs(Math.sin(t * 6)) * 2)]; seg1(K, [182, 88], b, OUTL, 4); seg1(K, [182, 88], b, SK.c, 2); pxDisc(K, b[0], b[1], 3, OUTL); pxDisc(K, b[0], b[1], 2, SK.l); } mini(K, ax, 98, SK, { d: t < SL + 0.4 ? -2 : w0 < 1 ? 2 : -2, up: pt ? 1 : t > C0 ? 2 : 0, happy: nod1, step: ft(t, w0 > 0 && w0 < 1), aL: pt ? [182, 89] : t > CH - 0.25 && t < CH + 0.4 ? go2([178, 90], [174, 86], mov(t, CH - 0.25, CH)) : undefined });
        /* the team of four with one shared card */
        const seat = (i) => 132 - i * 16, q0 = (i) => 116 - i * 17;
        TEAM.map((m, i) => [m, i]).reverse().forEach(([[n, c], i]) => { if (t < TM) return; const s0 = C0 + i * CS, up = run1(t, s0 + 0.2, s0 + 0.2 + CU), go1 = mov(t, s0, s0 + 0.2), ws = run1(t, s0 + 0.2 + CU, s0 + 0.2 + CU + CW); let x = lerp(-24 - i * 17, q0(i), mov(t, TM, TM2)), y = DY, st = ft(t, t < TM2), o = {}; const adv = Math.min(i, Math.max(0, (t - C0) / CS)); if (t > C0) { x = q0(i) + Math.min(adv, i) * 17; st = ft(t, adv < i); }
          if (t > s0) { x = lerp(q0(0), 136, go1); } if (up > 0) { x = 136; y = lerp(DY, PLY - 32, up); st = up < 1 ? ft(t, 1, 10) : 0; if (up < 1) o = { aL: [x + 3, y + 12 + (F0(t * 10) % 2) * 3], aR: [x + 15, y + 15 - (F0(t * 10) % 2) * 3] }; } if (ws > 0) { x = lerp(136, 84 + i * 16, ws); st = ft(t, ws < 1); }
          if (y >= DY - 1) R(Math.round(x) + 2, 97, 15, 2, SHD); const done = ws >= 1; if (i === 0 && t > TC - 0.2 && t < CH) o = { aR: [x + 21, y + 17] }; bather(K, n, x, y, { c, cap: 1, d: done ? 0 : 1, step: st, happy: done && t > C0 + 3 * CS + 1.6, ...o }); if (i === 0 && t > TM && t < CH) { const X = Math.round(o.aR ? x + 19 : x + 14), Y = Math.round(o.aR ? y + 9 : y + 17); rbox(X, Y, 11, 8, "#FFFFFF"); [0, 1, 2, 3].forEach((k) => { R(X + 2 + k * 2, Y + 2, 1, 2, MND); }); R(X + 2, Y + 5, 6, 1, "#B8BEC6"); } });
        /* the lone swimmer */
        const n = "kevin", sc = "#FFCA54"; const WY = 109;
        const inW = (x, y, o = {}) => { const by = Math.round(Math.sin(t * 3) * 1), C = clip(K, 0, 0, SW, y + 18 + by); if (o.stroke) { [-1, 1].forEach((k) => { const v = Math.sin(t * 7 + (k > 0 ? Math.PI : 0)), h = [x + 9 + k * (17 - Math.abs(v) * 2), y + 17 - Math.max(0, v) * 14]; seg1(K, [x + 9 + k * 5, y + 17], h, OUTL, 4); seg1(K, [x + 9 + k * 5, y + 17], h, tint(n, 8, 10), 2); if (v > 0) dot2(K, h, tint(n, 8, 10)); }); } if (o.ring) { ell(K, x + 9, y + 20 + by, 19, 7, OUTL); ell(K, x + 9, y + 20 + by, 18, 6, "#FFFFFF"); for (let u = -18; u <= 18; u++) if (F0((u + 18) / 6) % 2) { const h = Math.round(6 * Math.sqrt(1 - (u * u) / 342)); R(x + 9 + u, y + 20 + by - h, 1, h * 2 + 1, "#FFCA54"); } ell(K, x + 9, y + 18 + by, 10, 3, OUTL); K.rbox(x + 3, y + 15 + by, 12, 5, sc); }
          headB(C, n, x, y + by, o.d || 0, 0, 0, o.happy); if (o.ring) { ell(clip(K, 0, y + 20 + by, SW, SH), x + 9, y + 20 + by, 19, 7, OUTL); const D = clip(K, 0, y + 20 + by, SW, SH); ell(D, x + 9, y + 20 + by, 18, 6, "#FFFFFF"); for (let u = -18; u <= 18; u++) if (F0((u + 18) / 6) % 2) { const h = Math.round(6 * Math.sqrt(1 - (u * u) / 342)); D.R(x + 9 + u, y + 20 + by - h, 1, h * 2 + 1, "#FFCA54"); } [[-1, -4], [1, 22]].forEach(([k, u]) => { const a = [x + (k < 0 ? 4 : 14), y + 18 + by], b = [x + u, y + 22 + by]; seg1(K, a, b, OUTL, 4); seg1(K, a, b, tint(n, 8, 10), 2); }); }
          const rw = 15 + (F0(t * 4) % 2) * 2, ry = y + (o.ring ? 27 : 18) + by; R(Math.round(x) + 9 - rw, ry, rw * 2, 1, "#FFFFFF"); R(Math.round(x) + 9 - rw + 5, ry + 2, rw * 2 - 10, 1, "#E4F6FF"); };
        const splash = (x, a) => { const k = run1(t, a, a + 0.45); if (k > 0 && k < 1) [-14, -8, 0, 8, 14].forEach((u, i) => { const y = 125 - Math.sin(k * Math.PI) * (9 + (i % 2) * 5); R(Math.round(x + u * (0.6 + k * 0.6)), Math.round(y), 3, 3, "#FFFFFF"); }); };
        const towel = (x, y) => { rbox(x, y, 7, 17, "#D3F6E5"); R(x + 1, y + 11, 5, 1, MND); R(x + 1, y + 13, 5, 1, MND); };
        if (t < SL) { const x = lerp(-22, 32, mov(t, 0, IN)), cd = t > CD - 0.2; R(Math.round(x) + 2, 97, 15, 2, SHD); bather(K, n, x, DY, { c: sc, d: 1, step: ft(t, t < IN), aR: cd ? [x + 19, DY + 17] : undefined }); towel(Math.round(x) + 2, DY + 17); if (cd) { const X = Math.round(x) + 17, Y = DY + 8; rbox(X, Y, 10, 8, "#FFFFFF"); R(X + 2, Y + 2, 2, 3, "#8FA9F8"); R(X + 5, Y + 2, 3, 1, "#B8BEC6"); R(X + 5, Y + 4, 3, 1, "#B8BEC6"); } }
        else { { rbox(12, 90, 17, 7, "#D3F6E5"); R(13, 93, 15, 1, MND); R(24, 91, 1, 5, MND); }
          if (t < SL2) { const k = run1(t, SL, SL2), x = lerp(32, 46, k), y = lerp(DY, WY, k * k) - Math.sin(k * Math.PI) * 8, C = clip(K, 0, 0, SW, k > 0.5 ? 127 : SH); bather(C, n, x, y, { c: sc, d: 1, happy: 1, aL: [x - 2, y + 12], aR: [x + 20, y + 12] }); }
          else if (t < SW2) { inW(lerp(46, 116, mov(t, SL2, SW2)), WY, { stroke: 1, happy: 1 }); }
          else if (t < UP2) { const k = mov(t, SW2, UP2), x = lerp(116, 114, k), y = lerp(WY, DY, k); bather(clip(K, 0, 0, SW, lerp(127, 99, k)), n, x, y, { c: sc, d: 1, aL: [x - 1, 98], aR: [x + 19, 98] }); }
          else if (t < BK0) { const x = 114, sh = t > SH0 && t < SH1 ? Math.sin(run1(t, SH0, SH1) * Math.PI) : 0, y = DY; R(x + 2, 97, 15, 2, SHD); R(x + 3, 98, 3, 1, "#9FD8F5"); R(x + 12, 98, 3, 1, "#9FD8F5"); bather(K, n, x, y, { c: sc, d: 1, up: t > UP2 && t < SH0 ? 1 : 0, happy: t > SH0 + 0.2, aR: sh > 0 ? [x + 17 + sh * 5, y + 25 - sh * 12] : t < LS + 0.3 && t > UP2 + 0.1 ? [x + 23, y + 14] : undefined, aL: sh > 0 ? [x + 1 - sh * 5, y + 25 - sh * 12] : undefined }); }
          else if (t < BK1) { const k = run1(t, BK0, BK1), x = lerp(114, 88, k), y = lerp(DY, WY, k * k) - Math.sin(k * Math.PI) * 14, C = clip(K, 0, 0, SW, k > 0.6 ? 127 : SH); bather(C, n, x, y, { c: sc, happy: 1, aL: [x - 4, y + 10], aR: [x + 22, y + 10] }); }
          else inW(lerp(88, 34, mov(t, BK1, BK1 + 3)), WY, { ring: 1, happy: 1 }); }
        splash(56, SL2 - 0.1); splash(97, BK1 - 0.1);
      }, (g) => {
        const A = mpl(g, W.a, { size: 21, fill: "#FFFFFF" }).g, B = mpl(g, W.b, { size: 18, fill: MNL }).g, C = mpl(g, W.c, { size: 17, fill: "#FFFFFF" }).g, D = mpl(g, W.d, { size: 17, fill: PYL }).g;
        return (t) => { popPut(A, t, 0.5, 400, 572); popPut(B, t, 0.9, 432, 228); popPut(C, t, 1.3, 122, 62); popPut(D, t, LS, 697, 232); };
      });
    },
  };

  /* a smile for a figure at twice the size */
  const smile = (K, n, x, y) => { K.R(x + 11, y + 26, 13, 5, tint(n, 8, 10)); K.R(x + 13, y + 29, 9, 2, "#9E5650"); K.R(x + 11, y + 27, 2, 2, "#9E5650"); K.R(x + 22, y + 27, 2, 2, "#9E5650"); };
  /* a sheet with wavy lines only; n lines are written, k is the part of the last one */
  const sheetW = (K, x, y, c = "#FFFFFF", l = "#8A93A3", n = 4, w = 18, h = 21) => { x = Math.round(x); y = Math.round(y); K.box(x, y, w, h, c); for (let i = 0; i < Math.min(4, Math.ceil(n)); i++) { const q = i + 1 > n ? n - i : 1, m = Math.round((i === 3 ? w - 9 : w - 6) * q); for (let u = 0; u < m; u++) K.R(x + 3 + u, y + 4 + i * 4 + [0, 1, 1, 0, -1, -1][u % 6], 1, 1, l); } };
  /* the engineer's photo card */
  const idcard = (K, x, y, st = 0) => { x = Math.round(x); y = Math.round(y); K.rbox(x, y, 25, 18, "#FFFFFF"); K.box(x + 2, y + 2, 12, 14, "#CDE9FB"); K.R(x + 4, y + 4, 8, 5, tint("ryan", 8, 2)); K.R(x + 5, y + 6, 6, 6, tint("ryan", 8, 10)); K.P(x + 6, y + 8, OUTL); K.P(x + 9, y + 8, OUTL); K.R(x + 7, y + 10, 2, 1, "#9E5650"); K.R(x + 4, y + 12, 8, 3, "#4B4F5E"); K.R(x + 7, y + 12, 2, 2, "#FFFFFF"); if (st) { pxDisc(K, x + 19, y + 9, 5, MND); pxDisc(K, x + 19, y + 9, 4, MNT); seg1(K, [x + 17, y + 9], [x + 18, y + 11], "#FFFFFF", 2); seg1(K, [x + 18, y + 11], [x + 22, y + 7], "#FFFFFF", 2); } else [5, 8, 11].forEach((v) => K.R(x + 16, y + v, 6, 1, "#C3C8D1")); };

  SC.carbon = {
    dur: 13.6, still: 13,
    build(svg, api) {
      const W = { a: "identity check", b: "data retention" };
      const LA = 2.7, LB = 6, C = [3.2, 7.1], WR = [1.1, 0.9], N0 = 10.7, N1 = 11.5;
      const n = "ryan", px = 20, py = 50, CT = 104, PX = 62, PY = 83, HO = [104, 95], CX = 92, CY = 87;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 118, "#FFFAEE", "#FFFEFA", "#F6ECD4"); pane2(K, 64, 12, 42, 40); box(8, 14, 34, 24, "#C29468"); R(10, 16, 30, 20, "#E9E1FC"); pxDisc(K, 18, 24, 4, "#FFE08C"); poly(K, [[11, 35], [22, 25], [32, 35]], MNT, null); poly(K, [[24, 35], [32, 28], [39, 35]], MND, null);
        /* times of a letter: written, handed over, read, answered */
        const st = C.map((a, i) => { const w = a + WR[i]; return { a, w, p0: w + 0.1, p1: w + 0.55, g1: w + 0.95, r1: w + 1.5, o1: w + 1.9, h1: w + 2.5, c0: w + 0.8, c1: w + 1.6 }; });
        const cur = t < C[1] - 0.3 ? 0 : 1, s = st[cur];
        /* the agent behind its window */
        box(120, 26, 78, 80, "#EAF6FF"); for (let i = 0; i < 3; i++) { box(132 + i * 20, 34, 16, 12, ["#FFE9A8", "#D3F6E5", "#E9E1FC"][i]); R(138 + i * 20, 39, 4, 2, "#FFFFFF"); } R(121, 50, 76, 1, "#CDE9FB");
        const Q = clip(K, 0, 0, SW, CT), ST0 = 1.8, ST1 = 2.15, ST2 = 2.5, stamp = t > ST0 && t < 2.9, sd = stamp ? Math.max(0, Math.sin(run1(t, ST1, ST2) * Math.PI)) : 0; let aL, d = -2, up = 0, inHand = null, hp = 0;
        if (stamp) { aL = go2([145, 100], [CX + 21, CY - 3 + sd * 6], mov(t, ST0, ST1)); if (t > ST2 + 0.1) aL = go2([CX + 21, CY - 3], [145, 100], mov(t, ST2 + 0.1, 2.9)); }
        if (t > 0.8 && t < 1.3) up = -2; else if (t < 1.8) up = 2; else if (t < 2.9) up = -1; else up = 1;
        const rd = [150, 88]; if (t > s.p0 + 0.1 && t < s.h1 - 0.3) { if (t < s.p1) aL = go2([145, 100], HO, mov(t, s.p0 + 0.1, s.p1)); else if (t < s.g1) { aL = go2(HO, [132, 92], mov(t, s.p1, s.g1)); inHand = [aL[0], 0]; } else if (t < s.r1) { aL = [132, 92]; inHand = [132, 0]; up = -1; d = -2 + (F0(t * 6) % 2); } else if (t < s.o1) { aL = go2([132, 92], HO, mov(t, s.r1, s.o1)); inHand = [aL[0], 1]; hp = 1; } else { aL = go2(HO, [145, 100], mov(t, s.o1, s.o1 + 0.35)); hp = 1; } }
        robo(Q, 160, 112, SK, { d, up, aL, happy: hp || t > N0 });
        /* the window frame, open at the counter */
        box(118, 22, 82, 7, "#DDB98D"); R(119, 23, 80, 1, "#F2DDBD"); box(196, 28, 4, 78, "#DDB98D"); box(118, 28, 5, 48, "#DDB98D"); R(119, 29, 1, 46, "#F2DDBD"); [[178, 60, 190, 48], [184, 64, 192, 56]].forEach((l) => seg1(K, [l[0], l[1]], [l[2], l[3]], "#FFFFFF", 1));
        /* the engineer */
        const nod = t > N0 && t < N1 ? Math.round(Math.max(0, Math.sin(run1(t, N0, N1) * Math.PI * 4)) * 3) : 0, wr = t > s.a && t < s.w, see1 = t > s.h1 - 0.1 && cur === 1; fig(Q, n, px, py, 1, wr || see1 ? -1 : 0, nod); if (t > N0) smile(Q, n, px, py + nod);
        /* the counter */
        R(2, 143, 196, 2, SHD); box(0, CT, SW, 5, "#DDB98D"); R(1, CT + 1, SW - 2, 1, "#F2DDBD"); box(3, CT + 4, 194, 35, "#E9D3B0"); for (let x = 14; x < 194; x += 11) R(x, CT + 5, 1, 33, "#D8C09A");
        /* the drawer under the counter */
        const opn = (x) => mov(t, x.c0 - 0.35, x.c0 - 0.05) - mov(t, x.c1 + 0.1, x.c1 + 0.5) * 0.3, dy = Math.round((t < C[1] ? opn(st[0]) : Math.max(0.7, opn(st[1]))) * 11), DX = 47, DYY = 114, DW = 50;
        if (dy > 0) box(DX, DYY, DW, 14, "#8A6A3C"); const inD = st.filter((x) => t >= x.c1).length; const DC = clip(K, 0, 0, SW, DYY + dy + 1); for (let i = 0; i < inD; i++) sheetW(DC, PX + 1 + i * 5, DYY + 1 + i + (dy < 1 ? 4 : 0), "#BFE0FA", "#6C8EF5", 1);
        st.forEach((x) => { const k = mov(t, x.c0, x.c1); if (t >= x.c0 && t < x.c1) sheetW(DC, lerp(PX + 6, PX + 3, k), lerp(PY, DYY + 2, k), "#BFE0FA", "#6C8EF5", 4); });
        box(DX, DYY + dy, DW, 17, "#DDB98D"); R(DX + 1, DYY + 1 + dy, DW - 2, 1, "#F2DDBD"); rbox(DX + 21, DYY + 7 + dy, 8, 4, "#FFCA54");
        /* the pad: letter, blue carbon paper, pale blue copy */
        const fresh = mov(t, C[1] - 0.6, C[1] - 0.2), topOn = t < s.p0, first = cur === 0;
        box(PX - 3, PY - 3, 31, 25, "#C29468"); R(PX - 2, PY - 2, 29, 1, "#DDB98D"); { const yy = first ? 0 : (1 - fresh) * -8; const n1 = t < s.a ? 0 : cl((t - s.a) / (s.w - s.a)) * 4; if (t < s.c0) { sheetW(K, PX + 7, PY, "#BFE0FA", "#6C8EF5", 0); } if (!(first && t > s.h1 + 0.2 && fresh <= 0)) { box(PX + 4, PY, 18, 21, "#4A6BD6"); R(PX + 5, PY + 1, 16, 1, "#8FA9F8"); } if (topOn) sheetW(K, PX, PY + yy, "#FFFFFF", "#8A93A3", n1); R(PX + 8, PY - 5, 8, 5, OUTL); R(PX + 9, PY - 4, 6, 3, "#B8BEC6"); }
        /* the photo card on the counter */
        const cp = mov(t, 0.2, 0.7), cc = go2([44, 92], [CX, CY], cp); idcard(K, cc[0], cc[1], t > ST1 + 0.18 ? 1 : 0);
        if (stamp) { const X = Math.round(aL[0]), Y = Math.round(aL[1]); R(X - 3, Y, 7, 6, OUTL); R(X - 1, Y, 3, 5, "#C29468"); rbox(X - 5, Y + 4, 11, 5, MNT); dot2(K, aL, SK.l); }
        /* answers lie at the engineer's side */
        const ans = st.filter((x) => t >= x.h1).length; for (let i = 0; i < ans; i++) sheetW(K, 3 + i * 4, 82 + i * 2, "#E9FAF2", MND, 4);
        /* what goes through the window, and the arms */
        let h = [px + 34, 101], pen = 0, car = null; if (t < 0.9) h = go2([cc[0] + 3, cc[1] + 9], [px + 34, 101], mov(t, 0.72, 0.9)); if (wr) { const q = cl((t - s.a) / (s.w - s.a)) * 4, i = Math.min(3, F0(q)); h = [PX + 6 + (q - i) * 11, PY + 7 + i * 4 + Math.sin(t * 30)]; pen = 1; }
        else if (t > s.w && t < s.p0) h = [PX + 14, PY + 14]; else if (t >= s.p0 && t < s.p1) { h = go2([PX + 14, PY + 14], [HO[0] - 9, HO[1] + 2], mov(t, s.p0, s.p1)); car = [h[0] - 9, h[1] - 12, 0]; } else if (t >= s.p1 && t < s.g1) { h = go2([HO[0] - 9, HO[1] + 2], [px + 34, 101], mov(t, s.p1, s.g1)); } else if (t > s.r1 && t < s.o1) h = go2([px + 34, 101], [HO[0] - 9, HO[1] + 2], mov(t, s.r1, s.o1)); else if (t >= s.o1 && t < s.h1) { const k = mov(t, s.o1, s.h1); h = go2([HO[0] - 9, HO[1] + 2], [30 + cur * 4, 99], k); car = [lerp(HO[0] - 14, 3 + cur * 4, k), lerp(HO[1] - 11, 82 + cur * 2, k) + Math.sin(k * Math.PI) * 6, 1]; } else if (t >= s.h1) h = go2([30 + cur * 4, 99], [px + 34, 101], mov(t, s.h1, s.h1 + 0.3));
        if (inHand) { sheetW(K, inHand[0] - 9, 79, inHand[1] ? "#E9FAF2" : "#FFFFFF", inHand[1] ? MND : "#8A93A3", 4); dot2(K, aL, SK.l); }
        if (car) sheetW(K, car[0], car[1], car[2] ? "#E9FAF2" : "#FFFFFF", car[2] ? MND : "#8A93A3", 4);
        if (pen) { seg1(K, [h[0] - 5, h[1] + 1], [h[0] + 2, h[1] - 7], OUTL, 3); seg1(K, [h[0] - 5, h[1] + 1], [h[0] + 2, h[1] - 7], "#FFCA54", 1); }
        armW(K, n, [px + 31, py + 45], h); armW(K, n, [px + 5, py + 45], [px + 2, 101]);
        dyNow = dy;
      }, (g) => {
        const A = mpl(g, W.a, { size: 18, fill: MNL }).g, B = mpl(g, W.b, { size: 18, fill: "#FFFFFF" }).g;
        return (t) => { popPut(A, t, LA, 390, 310); popPut(B, t, LB, 288, (114 + 8.5 + dyNow) * 4); };
      });
    },
  };
  let dyNow = 0;
  const pane2 = (K, x, y, w, h) => { K.box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); K.R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); K.R(x - 3, y + h, w + 6, 3, "#DDB98D"); };

  SC.lamp = {
    dur: 12.4, still: 11.8,
    build(svg, api) {
      const W = { a: "approved", b: "your admin gives you access" };
      const LA = 0.5, CK = [0.9, 1.35, 1.75, 2.1], F1 = 2.7, F2 = 4.3, KN = 4.8, KN2 = 5.8, SEE = 5.9, G0 = 6.4, G1 = 6.9, G2 = 7.6, LB = 7.8, PW = 7.7, ON = 8.4, WK = 8.9;
      const px = 60, py = 45, DT = 98, ax = 158, ay = 66, SK1 = [134, 104], PL = [139, 131];
      const n = "ryan", m = "kevin";
      const CB = spline([[22, 96], [16, 103], [15, 116], [18, 129], [34, 133], [58, 130], [84, 133], [111, 131], [122, 133], [131, 131]]);
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K, L = clip(K, 0, 0, 109, SH), Rr = clip(K, 113, 0, SW, SH); hall(L, SW, SH, 112, "#FFF9EA", "#FFFEF9", "#F8EDD0"); hall(Rr, SW, SH, 112, "#EDF7FF", "#FCFEFF", "#DDEBF7", ["#D8CCF6", "#CDBFF0"]);
        pane2(K, 76, 10, 28, 34); pane2(K, 152, 10, 38, 34); box(120, 14, 22, 26, "#C29468"); R(122, 16, 18, 22, "#EAF6FF"); pxDisc(K, 131, 25, 5, "#FFE08C"); R(123, 32, 16, 5, MNT);
        /* the certificate with its big mint tick */
        box(8, 10, 34, 30, "#DDB98D"); box(11, 13, 28, 24, "#FFFFFF"); R(16, 32, 18, 1, "#C3C8D1"); seg1(K, [17, 22], [23, 28], MND, 5); seg1(K, [23, 28], [33, 17], MND, 5); seg1(K, [17, 22], [23, 28], MNT, 3); seg1(K, [23, 28], [33, 17], MNT, 3);
        const on = t > ON, ck = CK.findIndex((a) => t > a - 0.12 && t < a + 0.16), wk = t > WK, kn = t > KN && t < KN2;
        /* the engineer behind the desk */
        const fol = t > F1 && t < F2, QE = clip(K, 0, 0, 109, DT); fig(QE, n, px, py, kn || fol ? 1 : t > KN2 && t < ON ? (t > 7.3 ? -1 : 1) : -1, fol || wk ? -1 : 0, 0); if (on) smile(QE, n, px, py);
        R(2, 127, 104, 2, SHD); box(2, DT, 104, 5, "#DDB98D"); R(3, DT + 1, 102, 1, "#F2DDBD"); box(5, DT + 4, 98, 24, "#C29468"); R(6, DT + 5, 96, 1, "#D9B486"); box(66, DT + 9, 28, 13, "#DDB98D"); rbox(77, DT + 13, 7, 3, "#FFCA54");
        /* the lamp: only this is off */
        if (on) { poly(K, [[12, 80], [38, 80], [52, 97], [2, 97]], "#FFF0B0", null); poly(K, [[16, 80], [34, 80], [42, 97], [10, 97]], "#FFE27A", null); }
        rbox(18, 94, 22, 5, "#6C8EF5"); const pr = ck >= 0 && Math.abs(t - CK[ck]) < 0.09; rbox(31, pr ? 92 : 90, 6, pr ? 3 : 5, on ? MNT : "#FFFFFF"); seg1(K, [23, 94], [16, 78], OUTL, 4); seg1(K, [23, 94], [16, 78], "#8FA9F8", 2); seg1(K, [16, 78], [25, 66], OUTL, 4); seg1(K, [16, 78], [25, 66], "#8FA9F8", 2); pxDisc(K, 16, 78, 3, OUTL); pxDisc(K, 16, 78, 2, "#FFCA54"); if (on) { pxDisc(K, 25, 79, 5, "#FFE27A"); pxDisc(K, 25, 79, 3, "#FFFDF4"); } else { pxDisc(K, 25, 78, 4, OUTL); pxDisc(K, 25, 78, 3, "#EDF1F6"); } poly(K, [[21, 62], [29, 62], [37, 76], [13, 76]], "#6C8EF5"); seg1(K, [21, 65], [17, 73], "#A9BEFA", 2);
        if (on && t < ON + 0.6) { const k = run1(t, ON, ON + 0.6), a = 8 + k * 6; [[-1, 0.2], [1, 0.2], [-0.8, -0.7], [0.8, -0.7]].forEach(([u, v]) => R(Math.round(25 + u * (a + 12)), Math.round(70 + v * a), 3, 3, "#FFCA54")); }
        /* an open notebook, for later */
        poly(K, [[46, 99], [50, 91], [64, 91], [65, 99]], "#FFFFFF"); poly(K, [[65, 99], [64, 91], [78, 91], [83, 99]], "#FFFFFF"); const wl = Math.min(3, F0(cl((t - WK) / 2) * 4)); for (let i = 0; i < wl; i++) for (let u = 0; u < 11; u++) R(68 + u, 93 + i * 2 + (u % 4 < 2 ? 0 : 1) - 1, 1, 1, "#8A93A3");
        /* the wall between the two rooms */
        box(107, 0, 8, 128, "#FFFFFF"); R(108, 0, 2, 127, "#E3E6EB"); R(106, 122, 10, 7, "#FFFFFF"); R(107, 127, 8, 1, OUTL); pxDisc(K, 111, 130, 6, OUTL); R(104, 129, 15, 8, "#EBD9BC"); 
        R(107, 128, 8, 10, "#5E5A6B"); R(107, 127, 1, 23, OUTL); R(114, 127, 1, 23, OUTL); R(107, 138, 8, 12, "#FFFFFF"); R(107, 138, 8, 1, OUTL); R(107, 139, 1, 11, OUTL); R(114, 139, 1, 11, OUTL);
        /* the socket on the admin's wall */
        rbox(SK1[0] - 7, SK1[1] - 7, 15, 15, "#FFFFFF"); R(SK1[0] - 3, SK1[1] - 1, 2, 3, OUTL); R(SK1[0] + 2, SK1[1] - 1, 2, 3, OUTL);
        /* the admin on a chair, with a sandwich */
        const sn = t > SEE && t < G2 + 0.3, chew = !sn && F0(t * 4) % 2, nn = t > SEE - 0.6; R(154, 141, 40, 2, SHD); rrect(K, 158, 84, 33, 44, 7, "#A9E6CB"); fig(clip(K, 0, 0, SW, ay + 52), m, ax, ay, nn ? -1 : 0, sn ? -1 : 0, 0); if (t > LB) smile(K, m, ax, ay); else if (chew) R(ax + 14, ay + 29, 8, 1, tint(m, 8, 10)); if (sn && t < G0 + 0.3) { R(ax + 13, ay + 25, 10, 5, tint(m, 8, 12)); R(ax + 15, ay + 26, 5, 3, OUTL); }
        rrect(K, 157, 118, 36, 11, 3, "#7FD8AE"); [164, 178].forEach((x) => { box(x, 114, 10, 24, "#3E3A4A"); rbox(x - 2, 135, 13, 5, "#6E7480"); }); [158, 188].forEach((x) => R(x, 128, 3, 12, OUTL));
        /* the cable, all the way from the lamp to the plug */
        const g = t < G1 ? 0 : mov(t, G1, G2), pg = go2(PL, [SK1[0], SK1[1] + 1], g), TL = g > 0 ? spline([[122, 133], [128, 134], [lerp(133, 134, g), lerp(131, 124, g)], [pg[0], pg[1] + (g > 0.5 ? 7 : 0)]]) : [], CP = g > 0 ? CB.filter((p) => p[0] < 122).concat(TL) : CB; CP.forEach((p) => { const X = Math.round(p[0]), Y = Math.round(p[1]); if (Y < DT + 4 && Y > 95 && X > 15) { R(X - 1, Y - 1, 3, 3, OUTL); return; } R(X - 1, Y - 2, 4, 5, OUTL); }); CP.forEach((p) => R(Math.round(p[0]), Math.round(p[1]) - 1, 2, 3, "#6C8EF5"));
        const at = (k) => CP[Math.min(CP.length - 1, Math.max(0, F0(k * (CP.length - 1))))]; if (t > PW) { const k = run1(t, PW, ON); CP.forEach((p, i) => { if (i / CP.length > 1 - k) R(Math.round(p[0]), Math.round(p[1]), 2, 1, "#FFE27A"); }); if (k < 1) { const p = at(1 - k); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 4, "#FFF0B0"); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 2, "#FFCA54"); } }
        /* the plug */
        { const X = Math.round(pg[0]), Y = Math.round(pg[1]); if (g < 0.5) { rbox(X - 9, Y - 4, 11, 8, "#FFFFFF"); R(X + 2, Y - 2, 4, 2, OUTL); R(X + 2, Y + 1, 4, 2, OUTL); } else { rbox(X - 5, Y - 4, 11, 11, "#FFFFFF"); R(X - 3, Y - 2, 7, 1, "#C3C8D1"); if (g < 1) { R(X - 3, Y - 7, 2, 4, OUTL); R(X + 2, Y - 7, 2, 4, OUTL); } } }
        /* a light ring follows the cable to the plug */
        if (t > F1 - 0.1 && t < F2 + 0.5) { const p = at(io(run1(t, F1, F2))), r = 8 + (t > F2 ? Math.round(Math.sin((t - F2) * 12) * 2) : 0); for (let a = 0; a < 48; a++) { const X = p[0] + Math.cos((a * Math.PI) / 24) * r, Y = p[1] + Math.sin((a * Math.PI) / 24) * r; R(Math.round(X) - 1, Math.round(Y) - 1, 3, 3, "#FFCA54"); } }
        /* a thin line joins the label and the plug */
        if (t > LB + 0.2) { const k = run1(t, LB + 0.2, LB + 0.45); R(SK1[0], 61, 1, Math.round(k * 33), OUTL); if (k >= 1) pxDisc(K, SK1[0], 94, 1, OUTL); }
        /* arms: clicking, knocking, working */
        { let h = [38, 101]; const sh = [px + 5, py + 45]; if (t < CK[3] + 0.3) h = [36, ck >= 0 ? 88 + (pr ? 2 : 0) : 85]; else h = go2([36, 85], [px - 4, DT - 2], mov(t, CK[3] + 0.3, CK[3] + 0.7)); armW(K, n, sh, h);
          let q = [px + 32, DT - 2]; if (t > KN - 0.35 && t < KN2 + 0.4) { const k = mov(t, KN - 0.35, KN) * (1 - mov(t, KN2, KN2 + 0.4)), b = kn ? Math.abs(Math.sin((t - KN) * 9.4)) * 5 : 0; q = go2([px + 32, DT - 2], [102 - b, 72], k); } if (wk) { q = [73 + (t < 10.9 ? ((t * 9) % 8) : 6), 95 + (F0(t * 9) % 2)]; seg1(K, [q[0] - 4, q[1] + 1], [q[0] + 2, q[1] - 7], OUTL, 3); seg1(K, [q[0] - 4, q[1] + 1], [q[0] + 2, q[1] - 7], "#FFCA54", 1); } armW(K, n, [px + 31, py + 45], q);
          if (kn) { const f = Math.floor((t - KN) * 6) % 2; [[118, 64], [120, 72], [118, 80]].forEach(([x, y], i) => { R(x + f * 2, y, 4, 2, "#FFCA54"); if (i !== 1) R(x + f * 2 + 3, y + (i ? 2 : -2), 3, 2, "#FFCA54"); }); } }
        { const sR = [ax + 31, ay + 45], up1 = !sn && t < SEE ? Math.max(0, Math.sin(t * 2.2)) : 0, hs = go2([ax + 32, ay + 50], [ax + 27, ay + 41], up1); poly(K, [[hs[0] - 14, hs[1] - 1], [hs[0] - 1, hs[1] - 9], [hs[0] + 1, hs[1] - 1]], "#F2DDBD"); R(hs[0] - 13, hs[1] - 1, 14, 2, MND); poly(K, [[hs[0] - 14, hs[1] + 1], [hs[0] + 1, hs[1] + 1], [hs[0] - 1, hs[1] + 4], [hs[0] - 12, hs[1] + 4]], "#E3C08F"); armW(K, m, sR, hs);
          let h = [ax + 1, ay + 53]; if (t > G0) h = go2([ax + 1, ay + 53], [PL[0] + 1, PL[1]], mov(t, G0, G1)); if (t > G1) h = [pg[0] + 6, pg[1] + 3]; if (t > G2 + 0.2) h = go2([SK1[0] + 6, SK1[1] + 4], [ax + 1, ay + 53], mov(t, G2 + 0.2, G2 + 0.6)); armW(K, m, [ax + 5, ay + 45], h); }
      }, (g) => {
        const A = mpl(g, W.a, { size: 20, fill: MNL }).g, B = mpl(g, W.b, { size: 18, fill: PYL }).g;
        return (t) => { popPut(A, t, LA, 236, 96); popPut(B, t, LB, 630, 226); };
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
