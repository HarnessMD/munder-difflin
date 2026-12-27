/* Bright coded scenes for "Claude for Excel: add in or Copilot?". Vanilla JS, no library.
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


  /* the eyes of a cast member, turned to the left or the right */
  const look = (K, x, y, d, s = 1) => [5, 10].forEach((c) => { K.R(x + c * s, y + 9 * s, s, s, d > 0 ? "#FAF8F4" : OUTL); K.R(x + (c + 1) * s, y + 9 * s, s, s, d > 0 ? OUTL : "#FAF8F4"); });
  /* a plain phone, wide top edge for its name; lit = screen on */
  const museph = (K, x, y, w, h, o = {}) => {
    const { R, rbox } = K, { bz = 9, a = "#9CC4FF", b = "#E4F0FF" } = o;
    R(x - 1, y + Math.round(h * 0.24), 2, Math.round(h * 0.1), OUTL); R(x + w - 1, y + Math.round(h * 0.28), 2, Math.round(h * 0.14), OUTL);
    rbox(x, y, w, h, "#3A3843"); R(x + 2, y + 1, w - 4, 1, "#6E6A7A"); const S = { x: x + 4, y: y + bz, w: w - 8, h: h - bz - 7 };
    K.vgrad(S.x, S.y, S.w, S.h, a, b, 8); R(S.x, S.y + S.h, S.w, 7, "#3A3843"); R(x + 1, y + h - 2, w - 2, 1, "#3A3843"); R(x + 1, y + h - 1, w - 2, 1, OUTL); R(x + Math.round(w / 2) - 5, y + h - 4, 10, 1, "#6E6A7A"); return S;
  };
  const word = (p, x, y, s, size) => txt(p, x, y + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL });
  const YOU = "pam", MNT = "#7FD8AE";
  const mix = (a, b, k) => { const h = (s, i) => parseInt(s.slice(i, i + 2), 16); return "#" + [1, 3, 5].map((i) => Math.round(lerp(h(a, i), h(b, i), cl(k))).toString(16).padStart(2, "0")).join(""); };
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const done = (K, cx, cy, k, r0 = 8) => { if (k <= 0) return; const r = Math.round(r0 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, "#BFF0D8"); if (r >= r0 - 1) pxTick(K, cx - 6, cy - 4); };
  const env = (K, x, y, w = 24, h = 15, ok = 0) => { const { box, P } = K; x = Math.round(x); y = Math.round(y); box(x, y, w, h, "#FFFFFF"); for (let i = 0; i < w / 2 - 1; i++) { const d = Math.floor(i * 0.62); P(x + 1 + i, y + 1 + d, "#8E949E"); P(x + w - 2 - i, y + 1 + d, "#8E949E"); } if (ok) { pxDisc(K, x + 12, y + h - 7, 7, OUTL); pxDisc(K, x + 12, y + h - 7, 6, MNT); K.rows(x + 8, y + h - 10, ["......##", ".....##.", "#...##..", "##.##...", ".###....", "..#....."], OUTL); } };
  const garm2 = (K, n, a, e, b) => { seg1(K, a, e, OUTL, 9); seg1(K, e, b, OUTL, 9); seg1(K, a, e, tint(n, 6, 21), 7); seg1(K, e, b, tint(n, 6, 21), 7); K.rbox(Math.round(b[0]) - 5, Math.round(b[1]) - 4, 10, 9, tint(n, 8, 10)); };
  const TK2 = ["......#", ".....##", "#...##.", "##.##..", ".###...", "..#...."];
  /* a small mint tick for small things */
  const okS = (K, cx, cy, k) => { if (k <= 0) return; const r = Math.round(5 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, "#BFF0D8"); if (r >= 5) K.rows(cx - 3, cy - 3, TK2, GRN); };
  /* the small helper of this page: a round head with two eyes, an aerial, two feet. w is odd. line = only its outline, for the plan on the wall */
  const helper = (K, cx, foot, w = 11, o = {}) => {
    const { R, P, rbox } = K, { c = "#B69CFF", d = 0, up = 0, line = "" } = o, h = (w - 1) / 2, hh = Math.round(w * 0.7), bh = Math.max(3, Math.round(w * 0.32)), b = Math.floor(w * 0.3), top = foot - 2 - bh - hh, L = line || OUTL;
    cx = Math.round(cx); R(cx, top - 2, 1, 2, L); if (line) P(cx, top - 3, L); else { R(cx - 1, top - 4, 3, 3, OUTL); P(cx, top - 3, "#FFCA54"); }
    if (line) { R(cx - h + 1, top, w - 2, 1, L); R(cx - h + 1, top + hh - 1, w - 2, 1, L); R(cx - h, top + 1, 1, hh - 2, L); R(cx + h, top + 1, 1, hh - 2, L); P(cx - 2, top + 3, L); P(cx + 2, top + 3, L); R(cx - b, top + hh, 1, bh + 1, L); R(cx + b, top + hh, 1, bh + 1, L); R(cx - b, foot - 1, b * 2 + 1, 1, L); return top; }
    const e = w > 13 ? 3 : 2, s = w > 13 ? 2 : 1; R(cx - b, foot - 2, 2, 2, OUTL); R(cx + b - 1, foot - 2, 2, 2, OUTL); rbox(cx - b - 1, top + hh - 1, b * 2 + 3, bh + 1, c);
    [-1, 1].forEach((k) => { const x0 = cx + k * (b + 1), y0 = top + hh + 1; if (up && (up === 2 || k === (d < 0 ? -1 : 1))) { const z = [x0 + k * Math.round(w * 0.3), y0 - Math.round(w * (w > 13 ? 0.5 : 0.35))]; seg1(K, [x0, y0], z, OUTL, w > 13 ? 4 : 2); if (w > 13) seg1(K, [x0, y0], z, c, 2); } else R(k > 0 ? x0 : x0 - 1, y0, 2, 2, OUTL); });
    rbox(cx - h, top, w, hh, c); R(cx - h + 1, top + 1, w - 2, 1, "#D6C8FF"); rbox(cx - h + 1, top + 2, w - 2, hh - 3, "#FFFFFF", "#FFFFFF"); [-e, e - s + 1].forEach((x) => R(cx + x + d, top + Math.round(hh * 0.42), s, s + 1, OUTL)); return top;
  };
  const clampX = (v, a, b) => Math.max(a, Math.min(b, v));

  /* this page: agents are small robots, lilac for the add in and sky for Copilot. People are cast figures */
  const FR = "jim", LI = { c: "#B69CFF", l: "#E6DEFF" }, MI = { c: "#7FD8AE", l: "#D3F5E4" }, SK = { c: "#8FC3F7", l: "#DCEEFF" };
  const fig = (K, n, x, y, d = 0) => { giant(K, n, x, y); if (d) look(K, x, y, d, 2); };
  const kind = (K, n, x, y) => ({ dwight: [7, 11], kevin: [6, 11], ryan: [6, 11] }[n] || []).forEach((c) => K.P(x + c, y + 13, tint(n, 9, 14)));
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10)); };
  const laugh = (K, n, x, y) => { const s = tint(n, 8, 10), m = tint(n, 8, 14); [5, 10].forEach((c) => { K.R(x + c * 2 - 1, y + 16, 6, 4, s); K.R(x + c * 2, y + 18, 1, 1, OUTL); K.R(x + c * 2 + 1, y + 17, 2, 1, OUTL); K.R(x + c * 2 + 3, y + 18, 1, 1, OUTL); }); K.R(x + 12, y + 26, 12, 1, m); K.R(x + 12, y + 27, 12, 2, "#FFFFFF"); K.R(x + 13, y + 29, 10, 2, m); K.R(x + 15, y + 31, 6, 1, m); };
  /* a Muse: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold */
  const museB = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, aL, aR, happy = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x) => rbox(x, foot - 7, 7, 7, C.c)); if (!aL) limb(-1); if (!aR) limb(1);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34, 3, 4, OUTL); P(x, foot - 34, "#FFFFFF"); } });
    R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  const cup = (K, x, y, t, c = "#FFFFFF") => { const { R, rbox } = K; rbox(x, y, 8, 8, c); R(x + 1, y + 1, 6, 1, "#83603F"); R(x + 8, y + 2, 1, 4, OUTL); const s = Math.floor(t * 3) % 2; [2, 5].forEach((d, i) => R(x + d + ((s + i) % 2), y - 4 - i, 1, 2, "#B8BEC6")); };
  const cardK = (K, cx, cy, w, h, c = "#FFFFFF") => K.box(Math.round(cx - w / 2), Math.round(cy - h / 2), w, h, c);

  /* a padlock: body w by h, k = 0 shut, 1 sprung open */
  const lock = (K, cx, y, w, h, k, th) => { const { R, rbox } = K, q = Math.round(w * 0.32), up = Math.round(k * h * 0.4), sh = Math.round(h * 0.62); const L = (a, b, c, d) => { R(a - 1, b - 1, c + 2, d + 2, OUTL); }, F = (a, b, c, d) => R(a, b, c, d, "#D9DCE4"); const S = [[cx - q - th + 1, y - sh - up, th, sh + up + 1], [cx + q, y - sh - up, th, k > 0 ? sh - 2 : sh + 1], [cx - q - th + 1, y - sh - up, q * 2 + th * 2 - 1, th]]; S.forEach((s) => L(...s)); S.forEach((s) => F(...s)); const c = "#7FD8AE"; rbox(cx - Math.floor(w / 2), y, w, h, c); R(cx - Math.floor(w / 2) + 1, y + 1, w - 2, 1, "#D3F5E4"); const r = w > 18 ? 3 : 2; pxDisc(K, cx, y + Math.round(h * 0.42), r - 1, OUTL); R(cx - (w > 18 ? 1 : 0), y + Math.round(h * 0.42), w > 18 ? 3 : 1, Math.round(h * 0.34), OUTL); };
  /* a small smile over the big face */
  const laughS = (K, n, x, y) => { const m = tint(n, 8, 14); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };

  /* a yellow or plain tile of the cell walls */
  const TW = 17, TH = 16;
  const tileK = (K, x, y, c, w = TW) => { const { R, box } = K; x = Math.round(x); y = Math.round(y); if (w < 3) { R(x + 8, y, 1, TH + 1, OUTL); return; } const a = x + Math.round((TW - w) / 2); box(a, y, w + 1, TH + 1, c === 1 ? "#FFCA54" : "#FFFFFF"); if (w > 6) R(a + 1, y + 1, w - 1, 2, c === 1 ? "#FFE9A0" : "#EAF8F1"); };
  const wallK = (K, x, y, c) => { const { R, box } = K; R(x + 2, y + 2, c * TW + 3, 3 * TH + 3, "rgba(38,34,46,0.14)"); box(x - 1, y - 1, c * TW + 3, 3 * TH + 3, "#7FD8AE"); for (let j = 0; j < 3; j++) for (let i = 0; i < c; i++) { R(x + i * TW + 1, y + j * TH + 1, TW - 1, TH - 1, "#FFFFFF"); R(x + i * TW + 1, y + j * TH + 1, TW - 1, 1, "#EAF8F1"); } };
  const sheetK = (K, x, y, w = 18, h = 20, line = "#6C8EF5") => { const { R, box } = K; x = Math.round(x); y = Math.round(y); box(x, y, w, h, "#FFFFFF"); if (h > 9) for (let j = 4; j < h - 1; j += 4) R(x + 1, y + j, w - 2, 1, "#7FD8AE"); if (w > 9) for (let i = 5; i < w - 1; i += 5) R(x + i, y + 1, 1, h - 2, "#7FD8AE"); if (h > 9) R(x + 1, y + 1, w - 2, 3, "#BFF0D8"); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.4,
    build(svg) {
      return pxHero16(svg, "Claude for Excel: add in or Copilot?", (K, t) => {
        const { R, P, box, rbox, vgrad } = K; vgrad(0, 0, AW, 142, "#CFE8FA", "#FFF6DC", 10); pxDisc(K, 24, 34, 15, "#FFF0C2"); pxDisc(K, 24, 34, 11, "#FFE08C"); [[286, 20], [2, 62]].forEach(([x, y], i) => { const a = Math.round(Math.sin(t * 0.8 + i) * 2); R(x + a, y, 26, 5, "#FFFFFF"); R(x + a + 5, y - 3, 14, 3, "#FFFFFF"); });
        [[0, 92, 22], [22, 80, 18], [40, 98, 14], [280, 84, 18], [298, 72, 22]].forEach(([x, y, w], k) => { R(x, y, w, 60, k % 2 ? "#D9EEF0" : "#CBE6E4"); for (let j = y + 5; j < 134; j += 9) for (let i = x + 3; i < x + w - 4; i += 7) R(i, j, 3, 4, "#F3FBFA"); });
        R(0, 138, AW, 42, "#EDE6D6"); R(0, 138, AW, 1, "#B9A98A"); for (let x = 14; x < AW; x += 30) R(x, 139, 1, 41, "#DBD1BC"); R(0, 156, AW, 1, "#DBD1BC");
        /* the workbook, as tall as an office block */
        const X = 58, Y = 3, CW = 33, CH = 23, C0 = 9, H0 = 8; R(X + 4, 138, 214, 4, "rgba(38,34,46,0.16)"); box(X - 1, Y - 1, C0 + CW * 6 + 3, 138, "#FFFFFF"); R(X, Y, C0 + CW * 6 + 1, H0, "#BFF0D8"); R(X, Y, C0, 136, "#BFF0D8"); for (let i = 0; i < 6; i++) R(X + C0 + i * CW + 13, Y + 3, 8, 2, "#7FBFA0"); for (let j = 0; j < 3; j++) R(X + 3, Y + H0 + j * CH + 10, 4, 2, "#7FBFA0");
        const LIT = { "1,0": "phyllis", "4,0": "stanley", "0,1": "jim", "5,1": "angela", "2,2": "dwight" }, ON = ["3,1", "4,2"];
        for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const x = X + C0 + i * CW, y = Y + H0 + j * CH, k = `${i},${j}`, n = LIT[k]; if (n) { vgrad(x + 1, y + 1, CW - 1, CH - 1, "#FFF3C4", "#FFE59A", 4); const b = Math.floor(t * 2 + i) % 3 === 0 ? 1 : 0; R(x + 26, y + 1, 1, 4, OUTL); R(x + 23, y + 5, 7, 1, OUTL); R(x + 22, y + 6, 9, 3, "#FFCA54"); R(x + 22, y + 9, 9, 1, OUTL); K.agent(n, x + 3, y + 2 + b, 20 - b); kind(K, n, x + 3, y + 2 + b); R(x + 1, y + CH - 3, CW - 1, 3, "#C29468"); R(x + 1, y + CH - 3, CW - 1, 1, OUTL); rbox(x + 21, y + 14, 10, 7, "#C9CFD6"); R(x + 25, y + 17, 2, 1, "#8E949E"); } else if (ON.includes(k)) { vgrad(x + 1, y + 1, CW - 1, CH - 1, "#FFF9E2", "#FFF0C2", 3); R(x + 16, y + 1, 1, 4, OUTL); R(x + 13, y + 5, 7, 1, OUTL); R(x + 12, y + 6, 9, 3, "#FFCA54"); R(x + 12, y + 9, 9, 1, OUTL); R(x + 1, y + CH - 4, CW - 1, 4, "#EED3AC"); } else { R(x + 1, y + 1, CW - 1, CH - 1, (i + j) % 2 ? "#F4FAFF" : "#EAF4FF"); R(x + CW - 6 - [12, 8, 15][(i * 2 + j) % 3], y + 10, [12, 8, 15][(i * 2 + j) % 3], 3, "#C3CEDD"); } }
        for (let i = 0; i <= 6; i++) R(X + C0 + i * CW, Y, 1, H0 + CH * 3, "#5DBB91"); for (let j = 0; j <= 3; j++) R(X, Y + H0 + j * CH, C0 + CW * 6 + 1, 1, "#5DBB91"); R(X, Y + H0 + 1 + CH * 3, C0 + CW * 6 + 1, 1, "#5DBB91");
        { const x = X + C0 + 3 * CW, y = Y + H0 + CH; [[x - 1, y - 1, CW + 3, 2], [x - 1, y + CH - 1, CW + 3, 2], [x - 1, y - 1, 2, CH + 2], [x + CW, y - 1, 2, CH + 2]].forEach(([a, b, c, d]) => R(a, b, c, d, "#2F8F63")); R(x + CW - 1, y + CH - 2, 4, 4, "#FFFFFF"); R(x + CW, y + CH - 1, 3, 3, "#2F8F63"); }
        /* street level: two doors in the bottom row of cells */
        R(X + C0 + 1, 82, CW * 6 - 1, 56, "#F3FBF7"); R(X + C0 + 1, 133, CW * 6 - 1, 5, "#DCEFE6"); const door = (x, c, l) => { box(x - 3, 88, 38, 51, "#FFFFFF"); box(x, 91, 32, 48, c); R(x + 1, 92, 30, 1, l); box(x + 5, 96, 22, 21, "#DCF0FF"); seg1(K, [x + 9, 112], [x + 18, 99], "#FFFFFF", 2); R(x + 2, 121, 28, 1, l); rbox(x + 25, 121, 4, 6, "#FFCA54"); R(x - 5, 138, 42, 3, OUTL); R(x - 4, 139, 40, 1, "#D8D2C4"); };
        door(88, "#7FD8AE", "#BFF0D8"); door(212, "#8FA9F8", "#C9D7FF");
        /* the socket and the big round plug, ready to go in */
        const s = Math.round((Math.sin(t * 2.4) + 1) * 1.5), px = 22 + s; rbox(52, 90, 9, 26, "#FFFFFF"); R(53, 96, 3, 4, OUTL); R(53, 107, 3, 4, OUTL); { let a = [px - 8, 103]; [[4, 104], [4, 122], [14, 133], [34, 142], [30, 150]].forEach((b) => { seg1(K, a, b, OUTL, 5); a = b; }); a = [px - 8, 103]; [[4, 104], [4, 122], [14, 133], [34, 142], [30, 150]].forEach((b) => { seg1(K, a, b, "#8C70E0", 3); a = b; }); } rbox(px + 13, 96, 12, 4, "#C9CFD6"); rbox(px + 13, 107, 12, 4, "#C9CFD6"); pxDisc(K, px, 103, 14, OUTL); pxDisc(K, px, 103, 13, "#B69CFF"); rbox(px + 9, 91, 6, 25, "#8C70E0"); pxDisc(K, px - 2, 101, 8, "#D6C8FF"); pxDisc(K, px - 1, 102, 7, "#B69CFF"); rbox(px - 16, 99, 6, 9, "#8C70E0");
        /* the badge reader with a pass on a ribbon */
        rbox(250, 92, 15, 21, "#3B3D4C"); R(252, 94, 11, 7, "#BFF0D8"); pxDisc(K, 257, 107, 2, Math.floor(t * 2) % 2 ? "#7FD8AE" : "#BFF0D8"); const sw = Math.round(Math.sin(t * 2) * 1); [[251, 112, 247 + sw, 128], [263, 112, 267 + sw, 128], [247 + sw, 128, 257 + sw, 134], [267 + sw, 128, 257 + sw, 134]].forEach(([a, b, c, d]) => { seg1(K, [a, b], [c, d], OUTL, 4); }); [[251, 112, 247 + sw, 128], [263, 112, 267 + sw, 128], [247 + sw, 128, 257 + sw, 134], [267 + sw, 128, 257 + sw, 134]].forEach(([a, b, c, d]) => { seg1(K, [a, b], [c, d], "#6C8EF5", 2); }); rbox(249, 109, 17, 12, "#FFFFFF"); R(251, 111, 5, 6, "#FFE08C"); R(258, 112, 6, 1, "#8E949E"); R(258, 115, 5, 1, "#B8BEC6");
        /* one person with a coffee */
        const d = t < 2 ? -1 : 1, x = 148; R(x + 1, 146, 36, 2, "rgba(38,34,46,0.2)"); fig(K, YOU, x, 83, d); armW(K, YOU, [x + 4, 130], [x + 1, 139]); cup(K, x + 34, 122, t, "#FFFFFF"); armW(K, YOU, [x + 32, 130], [x + 37, 132]);
      });
    },
  };

  SC.marks = {
    dur: 11.4, still: 10.8,
    build(svg, api) {
      const LX = 7, RX = 106, WY = 20, A1 = 1.1, ND = 2.6, PR = 3.6, IN = 4, P = [0.7, 1.6, 2.5], PD = 0.6, LS = 3.6, FG = [5.1, 6.1, 7.1], LV = 7.7, FL = 8.1, FT = 130, LC = 25, RC = 121;
      const SL = [[2, 2], [0, 2], [2, 1]], EY = [79, 91, 103];
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K; pxRoom(K, 118); R(0, 0, 99, 113, "#F1EDFF"); R(99, 0, 101, 113, "#EAF4FF"); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 113, x < 99 ? "#E4DCFB" : "#D9E8FB"); wallK(K, LX, WY, 4); wallK(K, RX, WY, 4); box(97, -2, 5, 121, "#DDB98D"); R(98, 0, 1, 117, "#F2E0C2");
        /* left: the tile waits in the air until the person nods */
        const slot = [LX + 2 * TW, WY + 2 * TH], pr = io(cl((t - PR) / (IN - PR))), nod = t > ND && t < ND + 0.8 ? [0, 2, 0, 2][Math.floor((t - ND) * 5) % 4] : 0, bob = t < PR ? Math.floor(t * 2) % 2 : 0; if (pr < 1) { R(slot[0] + 1, slot[1] + 1, TW - 1, TH - 1, "#D3DBE6"); R(slot[0] + 1, slot[1] + 1, TW - 1, 2, "#B4C0D0"); }
        const lt = [lerp(43, slot[0], pr), lerp(77 - bob, slot[1], pr)], back = io(cl((t - IN - 0.3) / 0.5)), hand = [lerp(lt[0] + 2, LC + 15, back), lerp(lt[1] + 15, FT - 9, back)];
        const stool = (cx) => { R(cx - 17, 138, 35, 2, "rgba(38,34,46,0.2)"); [cx - 14, cx + 11].forEach((x) => box(x, FT + 2, 4, 7, "#A37853")); box(cx - 16, FT, 33, 4, "#DDB98D"); R(cx - 15, FT + 1, 31, 1, "#F2E0C2"); };
        stool(LC); R(63, 138, 34, 2, "rgba(38,34,46,0.2)"); fig(K, "jim", 62, 74 + nod, t > IN + 0.4 ? -1 : -1); if (t > ND) laughS(K, "jim", 62, 74 + nod); armW(K, "jim", [66, 121 + nod], [64, 130]); armW(K, "jim", [94, 121 + nod], [94, 130]);
        if (pr < 1) tileK(K, lt[0], lt[1], 1); museB(K, LC, FT, LI, { d: t > ND + 0.4 && t < IN + 0.4 ? 1 : 2, happy: t > IN ? 1 : 0, aR: hand }); if (pr >= 1) { tileK(K, slot[0], slot[1], 1); if (t < IN + 0.5) [[-3, 3], [TW + 2, 3], [-3, 12], [TW + 2, 12]].forEach(([a, b]) => R(slot[0] + a, slot[1] + b, 2, 2, "#3F8F5E")); }
        /* right: three tiles go in at once */
        const fl = cl((t - FL) / 0.6); SL.forEach(([i, j], n) => { if (t < P[n] + PD) return; const x = RX + i * TW, y = WY + j * TH; if (n < 2) { tileK(K, x, y, 1); okS(K, x + 9, y + 9, pop(t, FG[n] + 0.35)); } else tileK(K, x, y, fl < 0.5 ? 1 : 0, Math.round(TW * Math.abs(1 - fl * 2))); });
        /* the list rolls down beside the wall */
        const lh = Math.round(46 * io(cl((t - LS) / 0.7))); rbox(179, 65, 20, 6, "#C9CFD6"); if (lh > 2) { box(180, 69, 18, lh, "#FFFFFF"); EY.forEach((y, n) => { if (y + 4 > 69 + lh) return; box(182, y - 3, 6, 6, n === 2 && fl >= 0.5 ? "#FFFFFF" : "#FFCA54"); R(190, y - 1, 6, 1, "#8E949E"); R(190, y + 1, 4, 1, "#B8BEC6"); }); rbox(179, 68 + lh, 20, 3, "#C9CFD6"); }
        /* the lever hangs from the wall */
        const lv = io(cl((t - LV) / 0.35)), ly = Math.round(84 + lv * 9); box(139, 69, 6, 5, "#8E949E"); R(141, 74, 3, ly - 73, OUTL); R(142, 74, 1, ly - 73, "#C9CFD6"); pxDisc(K, 142, ly, 4, OUTL); pxDisc(K, 142, ly, 3, t > LV + 0.2 ? "#7FD8AE" : "#FFCA54");
        /* the robot on the right */
        const n = P.findIndex((a) => t > a - 0.05 && t < a + PD); let o = { d: 0 }, fly = null; if (n >= 0) { const [i, j] = SL[n], q = [RX + i * TW, WY + j * TH], k = io(cl((t - P[n]) / (PD - 0.1))), p = i ? qb([RC - 8, 104], [RC + 14, 92], q, k) : qb([RC - 8, 104], [RC - 24, 92], q, k); fly = p; o = i ? { d: 2, aR: [Math.min(p[0] + 4, RC + 22), p[1] + 16] } : { d: -2, aL: [p[0] + 4, p[1] + 16] }; } stool(RC); if (t > P[2] + PD) o = { d: 2, happy: 1 };
        museB(K, RC, FT, SK, o); if (fly) { tileK(K, fly[0], fly[1], 1); const h = o.aR || o.aL; pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, SK.l); }
        /* the person goes down the list */
        const PX = 143, PY = 74; R(PX + 1, 140, 34, 2, "rgba(38,34,46,0.2)"); fig(K, YOU, PX, PY, t < LS ? -1 : t > LV - 0.4 && t < FL + 0.9 ? -1 : 1); if (t > FL + 0.6) laughS(K, YOU, PX, PY);
        const on = io(cl((t - FG[0] + 0.4) / 0.4)) * (1 - io(cl((t - FL - 0.7) / 0.4))), e = t < FG[1] - 0.3 ? EY[0] : t < FG[1] ? lerp(EY[0], EY[1], io((t - FG[1] + 0.3) / 0.3)) : t < FG[2] - 0.3 ? EY[1] : t < FG[2] ? lerp(EY[1], EY[2], io((t - FG[2] + 0.3) / 0.3)) : EY[2]; armW(K, YOU, [PX + 32, PY + 47], [lerp(PX + 32, 187, on), lerp(PY + 57, e + 6, on)]);
        const lr = io(cl((t - LV + 0.5) / 0.4)) * (1 - io(cl((t - FL - 0.7) / 0.4))); armW(K, YOU, [PX + 4, PY + 47], [lerp(PX + 2, 142, lr), lerp(PY + 57, ly + 3, lr)]);
      }, (g) => {
        pl(g, 168, 38, "add in", { size: 22, fill: "#E6DEFF" }); pl(g, 564, 38, "Copilot", { size: 22, fill: "#DCEEFF" }); const A = mpl(g, "asks first", { size: 20, fill: "#BFF0D8" }).g, B = mpl(g, "edits, then you review", { size: 20, fill: "#FFE08C" }).g, U = mpl(g, "undo", { size: 18 }).g;
        return (t) => { popPut(A, t, A1, 196, 577); popPut(B, t, LS + 0.2, 606, 577); popPut(U, t, LV - 0.3, 514, 301); };
      });
    },
  };

  SC.cloakroom = {
    dur: 12.2, still: 11.6,
    build(svg, api) {
      const W = [2, 68, 134], G1 = 0.5, H1 = 1.2, K1 = 2, C1 = 2.4, F1 = 3.3, G2 = 4.1, RD = 4.7, WR = 5.4, B2 = 6.2, N2 = 6.7, AD = 7, KY = 8.1, OP = 8.8, UP = 9.2, UE = 10.1, CT = 90, FT = 146;
      const small = (K, n, x, y, d, up = 0) => { x = Math.round(x); y = Math.round(y); K.R(x, 146, 19, 2, "rgba(38,34,46,0.2)"); K.agent(n, x, y - up, 32); kind(K, n, x, y - up); look(K, x, y - up, d); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 134); R(0, 0, SW, 129, "#FFF8E6"); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 129, "#F8EBC9");
        /* the shelf wall behind the counter */
        R(2, 17, 196, 74, "#EAF8F1"); for (let x = 9; x < 197; x += 11) R(x, 36, 1, 55, "#D8F0E4"); box(1, 23, 197, 13, "#C29468"); R(2, 24, 195, 1, "#E0BD92"); W.slice(0, 2).forEach((x) => { R(x + 46, 36, 2, 4, OUTL); R(x + 46, 39, 5, 2, OUTL); R(x + 50, 37, 1, 3, OUTL); });
        /* the calendar beside the first hook */
        const cf = t > C1 && t < F1 + 0.3 ? Math.floor((t - C1) * 10) % 3 : 0; box(W[0] + 42, 70, 17, 17, "#FFFFFF"); R(W[0] + 43, 71, 15, 4, "#6C8EF5"); [0, 1, 2].forEach((j) => [0, 1, 2, 3].forEach((i) => R(W[0] + 45 + i * 3, 77 + j * 3, 2, 2, "#C3CEDD"))); if (cf) { poly(K, [[W[0] + 42, 75], [W[0] + 58, 75], [W[0] + 60, 86 - cf * 5], [W[0] + 44, 86 - cf * 5]], "#FFFFFF"); }
        /* sheet one: over the counter, on the hook, folds itself away */
        const g1 = io(cl((t - G1) / 0.6)), h1 = io(cl((t - H1) / 0.6)), f1 = cl((t - F1) / 0.6), hold1 = [W[0] + 50, 105], des = [W[0] + 30, 68], hk = [W[0] + 38, 40]; let a1 = null, b1 = null, s1 = null; if (t < H1) { s1 = qb(hold1, [W[0] + 48, 80], des, g1); if (g1 < 0.5) b1 = [s1[0] - 1, s1[1] + 14]; else a1 = [s1[0] + 1, s1[1] + 14]; } else { s1 = [lerp(des[0], hk[0], h1), lerp(des[1], hk[1], h1)]; if (h1 < 1) a1 = [s1[0] + 1, s1[1] + 14]; }
        /* sheet two: read, answered, handed straight back */
        const g2 = io(cl((t - G2) / 0.6)), r2 = io(cl((t - B2) / 0.6)), hold2 = [W[1] + 50, 105], des2 = [W[1] + 32, 66], pp = r2 > 0 ? qb(des2, [W[1] + 48, 80], hold2, r2) : qb(hold2, [W[1] + 48, 80], des2, g2), ans = t > WR; let a2 = null, b2 = null; if (r2 > 0 ? r2 < 0.5 : g2 >= 0.5) a2 = [pp[0] + 1, pp[1] + 14]; else b2 = [pp[0] - 1, pp[1] + 14];
        const wr = t > WR && t < B2;
        [[0, LI], [1, SK], [2, SK]].forEach(([i, C]) => { const cx = W[i] + 17, o = i === 0 ? { d: t < K1 ? 2 : 1, aR: a1, happy: t > K1 ? 1 : 0 } : i === 1 ? { d: 2, aR: a2, happy: t > N2 ? 1 : 0 } : { d: t > UE ? 2 : 0, happy: 1, aR: t > UE - 0.3 ? [cx + 17, 80 - (Math.floor(t * 3) % 2) * 2] : null }; museB(K, cx, 109, C, o); });
        if (s1 && t > H1 && f1 < 1) { const w = Math.round(lerp(18, 6, cl(f1 * 2))), h = Math.round(lerp(20, 5, cl(f1 * 2 - 0.6))); if (t < F1) sheetK(K, s1[0], s1[1]); else sheetK(K, hk[0] + (18 - w) / 2, hk[1], w, h); if (a1) { pxDisc(K, Math.round(a1[0]), Math.round(a1[1]), 3, OUTL); pxDisc(K, Math.round(a1[0]), Math.round(a1[1]), 2, LI.l); } }
        /* the shutter of the third window */
        const up = io(cl((t - UP) / (UE - UP))), sb = Math.round(lerp(99, 20, up)); R(134, 17, 64, sb - 17, "#D9E2F2"); R(134, 17, 1, sb - 17, OUTL); R(197, 17, 1, sb - 17, OUTL); for (let y = sb - 6; y > 17; y -= 6) { R(135, y, 62, 1, "#A9B6CC"); R(135, y + 1, 62, 1, "#F1F5FC"); } box(134, sb - 5, 64, 5, "#A9BEFF"); box(133, 15, 66, 6, "#8FA9F8"); R(134, 16, 64, 1, "#C9D7FF");
        [66, 132].forEach((x) => { box(x, 13, 3, 78, "#DDB98D"); });
        /* the counter */
        box(0, CT, 200, 7, "#DDB98D"); R(1, CT + 1, 198, 1, "#F2E0C2"); box(1, CT + 6, 198, 39, "#A37853"); R(2, CT + 7, 196, 1, "#C29468"); W.forEach((x) => { box(x + 5, CT + 12, 54, 27, "#B58A62", "#8A6446"); }); if (up < 1) { box(134, Math.min(sb, 99) - 5, 64, 5, "#A9BEFF"); if (up <= 0) { R(135, CT, 62, 4, "#D9E2F2"); R(134, CT, 1, 5, OUTL); R(197, CT, 1, 5, OUTL); } }
        if (t > WR - 0.1 && t < B2 + 0.1 || ans) { const k = pop(t, WR), y = Math.round(pp[1]) + (r2 > 0 ? 3 : 3); if (r2 > 0 || k > 0) { box(Math.round(pp[0]) + 5, y, 16, 19, "#FFFFFF"); [0, 1, 2, 3].forEach((i) => { if (t > WR + 0.12 + i * 0.13) R(Math.round(pp[0]) + 8, y + 4 + i * 3, [10, 8, 9, 6][i], 1, "#3F8F5E"); }); } }
        /* the customers in front */
        const c1 = W[0] + 28, c2 = W[1] + 28; small(K, "jim", c1, 114, g1 < 1 ? -1 : 1); if (b1) { sheetK(K, s1[0], s1[1]); arm(K, "jim", [c1 + 15, 135], b1); } else { if (t < H1) { sheetK(K, s1[0], s1[1]); pxDisc(K, Math.round(a1[0]), Math.round(a1[1]), 3, OUTL); pxDisc(K, Math.round(a1[0]), Math.round(a1[1]), 2, LI.l); } }
        small(K, "phyllis", c2, 114, t > B2 + 0.4 ? 1 : -1); sheetK(K, pp[0], pp[1]); if (b2) arm(K, "phyllis", [c2 + 15, 135], b2); else { pxDisc(K, Math.round(a2[0]), Math.round(a2[1]), 3, OUTL); pxDisc(K, Math.round(a2[0]), Math.round(a2[1]), 2, SK.l); } if (wr) { const q = Math.floor(t * 8) % 3; seg1(K, [pp[0] + 16 + q, pp[1] + 12 + q], [pp[0] + 21 + q, pp[1] + 5 + q], OUTL, 3); seg1(K, [pp[0] + 16 + q, pp[1] + 12 + q], [pp[0] + 21 + q, pp[1] + 5 + q], "#FFCA54", 1); }
        /* the admin with the key ring */
        const o = cl((t - OP) / 0.25), lk = up > 0 ? 0 : 1; if (lk) { const h = t > OP && t < OP + 0.2 ? 1 : 0; lock(K, 166, 103 - h, 15, 12, o, 2); } const w = io(cl((t - AD) / 1)), ax = lerp(204, 178, w), wk = w > 0 && w < 1 ? Math.floor(t * 8) % 2 : 0; if (t > AD) { small(K, "dwight", ax, 114, -1, wk); const rc = io(cl((t - KY) / 0.35)) * (1 - io(cl((t - UP + 0.1) / 0.3))), hx = lerp(ax - 1, 174, rc), hy = lerp(134, 110, rc) - wk, tn = t > KY + 0.4 && t < OP ? Math.floor(t * 9) % 2 : 0; arm(K, "dwight", [ax + 3, 135 - wk], [hx, hy]); const rx = Math.round(hx) - 1, ry = Math.round(hy) + 5; band(K, rx, ry, 4, 2, OUTL); band(K, rx, ry, 3, 2, "#FFCA54"); [[-3, 4], [0, 5], [3, 4]].forEach(([a, b]) => { R(rx + a, ry + b, 1, 5, OUTL); R(rx + a + 1, ry + b + 3, 1, 1, OUTL); }); if (rc > 0.8) { R(rx - 7, ry - 6 + tn, 7, 2, OUTL); } }
      }, (g) => {
        pl(g, 136, 30, "add in", { size: 19, fill: "#E6DEFF" }); pl(g, 400, 30, "Copilot, Sonnet 5.6", { size: 19, fill: "#DCEEFF" }); pl(g, 664, 30, "Copilot, Opus 5.6", { size: 19, fill: "#DCEEFF" }); word(g, 400, 118, "kept by Anthropic", 20);
        const A = mpl(g, "within 30 days", { size: 18, fill: "#FFE08C" }).g, B = mpl(g, "nothing kept", { size: 18, fill: "#BFF0D8" }).g; pl(g, 668, 192, "eligible, or opt in", { size: 18, fill: "#FFE08C" }); return (t) => { popPut(A, t, K1, 176, 252); popPut(B, t, N2, 446, 192); };
      });
    },
  };

  SC.leak = {
    dur: 12.2, still: 11.6,
    build(svg, api) {
      const BX = [5, 45, 85, 125, 165], BW = 30, BY = 32, BH = 27, PC = 46, T4 = 1.3, W3 = 2.4, T3 = 3, W2 = 4, T2 = 4.7, SA = 6, PI = 6, WU = 6.9, TK = 7.4, TI = 8.4, TE = 9.4, FX = 9.6, FT = 138, JX = 80;
      const qm = ["###.", "...#", "..#.", ".#..", "....", ".#.."];
      const rx = (t) => (t < W3 ? lerp(149, 146, io(cl((t - T4 + 0.3) / 0.3))) : t < W2 ? lerp(146, 112, io(cl((t - W3) / 0.6))) : t < SA ? lerp(112, 80, io(cl((t - W2) / 0.6))) : lerp(80, 128, io(cl((t - SA) / 0.8))));
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 120); R(0, 0, SW, 115, "#EFFAF4"); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 115, "#DDF1E6"); const fixed = t > FX, found = t > T2 + 0.5;
        /* the pipes: clear, with blue water that runs to the right */
        const pipe = (x, w) => { R(x, PC - 5, w, 11, OUTL); R(x, PC - 4, w, 9, "#F4FBFF"); R(x, PC - 2, w, 7, "#8FC3F7"); R(x, PC - 4, w, 1, "#FFFFFF"); for (let i = 0; i < w; i++) if ((((x + i - Math.floor(t * 14)) % 9) + 9) % 9 < 3) R(x + i, PC + 1, 1, 1, "#DCEEFF"); };
        pipe(0, BX[0] + 1); for (let i = 0; i < 4; i++) pipe(BX[i] + BW - 1, BX[i + 1] - BX[i] - BW + 2);
        /* the drain under the gauge */
        box(177, BY + BH - 1, 6, 6, "#C9CFD6"); if (!fixed) { const k = (t * 1.3) % 1, y = 66 + k * k * 50; rbox(178, Math.round(y), 4, 5, "#8FC3F7", "#6C8EF5"); if (k < 0.15) { R(174, 116, 2, 2, "#8FC3F7"); R(185, 115, 2, 2, "#8FC3F7"); } } poly(K, [[166, 119], [194, 119], [190, 138], [170, 138]], "#C9D7FF"); R(168, 120, 25, 3, "#8FC3F7"); R(167, 119, 27, 1, OUTL); R(171, 124, 2, 11, "#EEF3FF");
        /* five boxes */
        BX.forEach((x, i) => { const y5 = i === 1 && found, sh = i === 4 && !fixed && Math.floor(t * 3) % 6 === 0 ? 1 : 0; if (y5) { const r = 2 + (Math.floor(t * 3) % 2); rbox(x - r, BY - r, BW + r * 2, BH + r * 2, "#FFF0C2", "#FFF0C2"); } box(x + sh, BY, BW, BH, y5 ? "#FFD978" : "#FFFFFF"); R(x + sh + 1, BY + 1, BW - 2, 3, y5 ? "#FFF0C2" : "#BFF0D8"); if (i < 4 && !y5) { R(x + 1, BY + 4, 1, BH - 5, "#7FD8AE"); R(x + BW - 2, BY + 4, 1, BH - 5, "#7FD8AE"); R(x + 1, BY + BH - 2, BW - 2, 1, "#7FD8AE"); } if (i === 4) { R(x + sh + 1, BY + 1, BW - 2, 3, fixed ? "#7FD8AE" : "#FFCA54"); } });
        [[3, T4 + 0.7], [2, T3 + 0.7]].forEach(([i, a]) => { const c = BX[i] + 15, k = pop(t, a); if (k <= 0) return; if (t > FX + 0.2) { done(K, c, BY + 15, 1, 7); return; } const r = Math.round(7 * k); pxDisc(K, c, BY + 15, r + 1, OUTL); pxDisc(K, c, BY + 15, r, "#E6DEFF"); if (r > 5) K.rows(c - 2, BY + 11, ["####.", "...##", "..##.", ".##..", ".....", ".##..", ".##.."], OUTL); }); done(K, BX[0] + 15, BY + 15, pop(t, T2 + 1), 7); done(K, BX[4] + 15, BY + 16, pop(t, FX), 9);
        /* the joint behind the second box */
        { const k = io(cl((t - TI) / (TE - TI))), a = 16 * (1 - k), T = turn(JX, PC, a), f = 1 - k; poly(K, [T(-3, -8), T(3, -8), T(3, 8), T(-3, 8)], found && k < 1 ? "#FFCA54" : "#C9CFD6"); if (f > 0.05) [0, 1].forEach((i) => { const q = (t * 1.6 + i / 2) % 1; R(JX - 1 + (i ? 2 : -2), Math.round(PC + 8 + q * 14), 2, 3, "#6C8EF5"); }); }
        /* the agent with the torch, then with the wrench */
        const x = Math.round(rx(t)), mv = Math.abs(rx(t + 0.05) - rx(t - 0.05)) > 0.4, F = FT - (mv ? Math.floor(t * 8) % 2 : 0), first = t < T4 - 0.15, tor = t < SA; let o = { d: first ? 2 : -2 };
        if (tor) { const h = first ? [x + 18, F - 38] : [x - 18, F - 38], tx = first ? 178 : t < W3 ? BX[3] + 13 : t < W2 ? BX[2] + 13 : t > T2 + 0.8 && t < T2 + 1.5 ? BX[0] + 17 : BX[1] + 17, on = !mv; o[first ? "aR" : "aL"] = h; if (on) poly(K, [[h[0] - 3, h[1] - 8], [h[0] + 3, h[1] - 8], [tx + 15, BY + BH - 2], [tx - 15, BY + BH - 2]], "rgba(255,226,130,0.45)", null); museB(K, x, F, LI, o); rbox(h[0] - 2, h[1] - 6, 5, 8, "#3B3D4C"); rbox(h[0] - 4, h[1] - 9, 9, 4, "#FFE08C"); pxDisc(K, h[0], h[1], 3, OUTL); pxDisc(K, h[0], h[1], 2, LI.l); }
        const wrench = (cx, cy, d) => { const T = turn(cx, cy, d); seg1(K, T(0, 10), T(0, -5), OUTL, 5); poly(K, [T(-5, -13), T(-2, -13), T(-2, -8), T(2, -8), T(2, -13), T(5, -13), T(5, -5), T(2, -3), T(-2, -3), T(-5, -5)], "#C9CFD6"); seg1(K, T(0, 9), T(0, -5), "#C9CFD6", 3); };
        const px = Math.round(lerp(-40, 36, io(cl((t - PI) / 1)))), pw = t < PI + 1 && t > PI ? Math.floor(t * 8) % 2 : 0, PY = 74, tk = io(cl((t - TK) / 0.4)), rz = io(cl((t - TK - 0.5) / 0.4)), dn = io(cl((t - TE - 0.2) / 0.5)), hold = [104, 104];
        if (!tor) { if (!mv && t < TK + 0.35) o.aL = [hold[0] + 7, hold[1] + 5]; if (t > FX) o = { d: -2, happy: 1, aL: [x - 18, F - 30 - (Math.floor(t * 3) % 2) * 2] }; museB(K, x, F, LI, o); if (!mv && t < TK + 0.35 && t > WU - 0.1) { wrench(hold[0], hold[1], 0); pxDisc(K, hold[0] + 6, hold[1] + 5, 3, OUTL); pxDisc(K, hold[0] + 6, hold[1] + 5, 2, LI.l); } }
        if (t > PI) { R(px + 1, 137, 35, 2, "rgba(38,34,46,0.2)"); fig(K, YOU, px, PY - pw, 1); if (t > FX) laughS(K, YOU, px, PY); armW(K, YOU, [px + 4, PY + 47 - pw], [px + 2, PY + 57 - pw]); const tw = t > TI && t < TE ? Math.sin((t - TI) * 9) * 22 : 0; let h = [px + 34, PY + 57 - pw]; if (tk > 0) { h = [lerp(h[0], hold[0] - 1, tk), lerp(h[1], hold[1] + 6, tk)]; h = [lerp(h[0], JX + 1, rz), lerp(h[1], 68, rz)]; h = [lerp(h[0], px + 42, dn), lerp(h[1], 112, dn)]; } const has = t > TK + 0.35; if (has) wrench(h[0], h[1] - 7, rz > 0.9 && dn < 0.1 ? tw : dn * 20); armW(K, YOU, [px + 32, PY + 47 - pw], h); }
      }, (g) => {
        const E = word(g, 720, 190, "#REF!", 23), A = mpl(g, "first broken cell", { size: 20, fill: "#FFE08C" }).g, B = mpl(g, "you approve the fix", { size: 20, fill: "#BFF0D8" }).g; return (t) => { see(E, t < FX ? 1 : 0); popPut(A, t, T2 + 0.6, 240, 92); popPut(B, t, TK + 0.4, 220, 577); };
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
