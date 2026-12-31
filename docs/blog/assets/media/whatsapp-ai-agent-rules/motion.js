/* Bright coded scenes for "WhatsApp AI agent: what may your shop run?". Vanilla JS, no library.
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
    const limb = (k, to) => { const a = [cx + k * (to && to[1] < foot - 38 && Math.abs(to[0] - cx) < 24 ? 14 : 9), foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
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
  /* a rectangle with round corners and a dark line */
  const rrect = (K, x, y, w, h, r, fill, line = OUTL) => { for (let j = 0; j < h; j++) { const q = j < r ? r - j - 0.5 : j >= h - r ? j - (h - r) + 0.5 : 0, d = q ? Math.round(r - Math.sqrt(Math.max(0, r * r - q * q))) : 0; K.R(x + d, y + j, w - d * 2, 1, line); } if (fill) { x += 1; y += 1; w -= 2; h -= 2; r -= 1; for (let j = 0; j < h; j++) { const q = j < r ? r - j - 0.5 : j >= h - r ? j - (h - r) + 0.5 : 0, d = q ? Math.round(r - Math.sqrt(Math.max(0, r * r - q * q))) : 0; K.R(x + d, y + j, w - d * 2, 1, fill); } } };
  /* a striped awning with round ends */
  const awning = (K, x, y, w, h, c, n) => { const s = w / n; for (let i = 0; i < n; i++) { const a = Math.round(x + i * s), b = Math.round(x + (i + 1) * s), f = i % 2 ? "#FFFFFF" : c; K.R(a, y, b - a, h + 1, OUTL); K.R(a + 1, y + h, b - a - 2, 3, OUTL); K.R(a + (i ? 0 : 1), y + 1, b - a - (i ? 0 : 1) - (i === n - 1 ? 1 : 0), h - 1, f); K.R(a + 1, y + h, b - a - 2, 1, f); K.R(a + 2, y + h + 1, b - a - 4, 1, f); } K.R(x, y, w, 1, OUTL); };
  /* a bunch of tulips. x, y is where a hand holds it */
  const tulips = (K, x, y, c, wrap = 1) => { x = Math.round(x); y = Math.round(y); [[-6, -14], [6, -14], [0, -18]].forEach(([a, b]) => { seg1(K, [x, y], [x + a, y + b + 4], "#4E9A5A"); }); [[-6, -14], [6, -14], [0, -18]].forEach(([a, b]) => { const u = x + a, v = y + b; K.R(u - 3, v - 2, 7, 6, OUTL); K.R(u - 2, v + 4, 5, 1, OUTL); K.R(u - 2, v - 1, 5, 5, c[0]); K.P(u - 1, v - 2, OUTL); K.P(u + 1, v - 2, OUTL); K.P(u - 1, v - 1, c[2]); K.P(u + 1, v - 1, c[2]); K.R(u - 2, v, 1, 3, c[1]); }); if (wrap) { poly(K, [[x - 7, y - 9], [x + 7, y - 9], [x + 2, y + 5], [x - 2, y + 5]], "#FFFFFF"); K.R(x - 2, y, 5, 2, MNT); } else { seg1(K, [x, y], [x - 5, y - 6], "#4E9A5A"); seg1(K, [x, y], [x + 5, y - 6], "#4E9A5A"); } };
  const TUL = [["#B69CFF", "#EFE8FF", "#8F74E6"], ["#FFE08C", "#FFF9E0", "#E3B93E"]];
  /* the bib of an apron on the agent */
  const bib = (K, cx, foot) => { K.R(cx - 6, foot - 19, 13, 13, OUTL); K.R(cx - 5, foot - 19, 11, 12, "#FFFFFF"); K.R(cx - 5, foot - 13, 11, 1, PYL); K.R(cx - 5, foot - 21, 2, 3, "#FFFFFF"); K.R(cx + 4, foot - 21, 2, 3, "#FFFFFF"); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "WhatsApp AI agent: what may your shop run?", (K, t) => {
        const { R, P, box, rbox } = K;
        hall(K, AW, AH, 124, "#FFF9EA", "#FFFEF9", "#F8EDD0"); pane(K, 10, 14, 34, 34); pane(K, 56, 14, 34, 34);
        /* the giant speech bubble. Its tail is the doorstep */
        R(92, 148, 170, 4, SHD); poly(K, [[112, 124], [160, 136], [91, 152]], "#BFF0D8"); rrect(K, 104, 26, 132, 114, 13, "#BFF0D8"); poly(K, [[114, 126], [156, 134], [95, 150]], "#BFF0D8", null); R(118, 28, 104, 2, "#E3FBEF"); R(107, 40, 2, 84, "#E3FBEF"); R(231, 40, 3, 86, "#9FE0C2"); R(118, 136, 106, 2, "#9FE0C2");
        /* the shop inside */
        box(114, 48, 112, 82, "#FFF3D2"); K.vgrad(115, 49, 110, 60, "#FFF6DC", "#FFFDF4", 5); [[117, 72, 32], [191, 72, 32]].forEach(([x, y, w]) => { box(x, y, w, 3, "#DDB98D"); });
        [[119, "#B69CFF", 9], [127, "#7FD8AE", 7], [135, "#FFE08C", 10], [142, "#8FC3F7", 6], [193, "#8FC3F7", 8], [201, "#FFE08C", 6], [208, "#B69CFF", 10], [216, "#7FD8AE", 7]].forEach(([x, c, h]) => { rbox(x, 73 - h, 6, h, c); R(x + 1, 72 - h, 4, 2, OUTL); P(x + 1, 74 - h, "#FFFFFF"); });
        const F = 116, cx = 172, gv = Math.round(Math.sin(t * 3)); robo(K, cx, F, SK, { d: -2, happy: t % 4 > 3.5, aR: [cx + 14, F - 9] }); bib(K, cx, F);
        box(110, 104, 120, 5, "#DDB98D"); R(111, 105, 118, 1, "#F2DDBD"); box(114, 108, 112, 22, "#8FA9F8"); R(115, 109, 110, 1, "#C9D7FF"); for (let x = 128; x < 224; x += 14) R(x, 111, 1, 17, "#7C95E6");
        /* goods on the counter */
        [[196, "#B69CFF"], [207, "#FFE08C"]].forEach(([x, c], i) => { rbox(x, 95 - i * 2, 9, 10 + i * 2, c); R(x + 1, 98 - i, 7, 2, "#FFFFFF"); }); pxPlant(K, 222, 105);
        awning(K, 108, 40, 124, 10, "#FFE08C", 10);
        /* the lamp over the shop is still off */
        const lx = 176; [[222, 26], [222, 10], [214, 5], [186, 5], [178, 8]].forEach((p, i, a) => { if (i) seg1(K, a[i - 1], p, OUTL, 4); }); [[222, 26], [222, 10], [214, 5], [186, 5], [178, 8]].forEach((p, i, a) => { if (i) seg1(K, a[i - 1], p, "#8FA9F8", 2); }); poly(K, [[lx - 4, 8], [lx + 4, 8], [lx + 11, 17], [lx - 11, 17]], "#8FA9F8"); R(lx - 3, 10, 5, 1, "#C9D7FF"); ell(K, lx, 19, 6, 4, OUTL); ell(K, lx, 19, 5, 3, "#D9DCE4"); R(lx - 11, 17, 23, 1, OUTL);
        /* three customers in a line */
        [["pam", 1, 0], ["dwight", 32, 1], ["stanley", 63, 0]].forEach(([n, x, k]) => { const y = 85 + (Math.floor(t * 1.5) % 3 === k + 1 ? -1 : 0); R(x + 2, 148, 34, 3, SHD); fig(K, n, x, y, 1, n === "stanley" ? 1 : 0); armW(K, n, [x + 5, y + 45], [x + 1, y + 55]); if (n !== "stanley") armW(K, n, [x + 31, y + 45], [x + 34, y + 55]); });
        /* the bag goes from the agent to the first customer */
        const bx = 113, by = 92 + (gv > 0 ? -1 : 0); seg1(K, [cx - 9, F - 15], [bx + 9, by + 5], OUTL, 5); seg1(K, [cx - 9, F - 15], [bx + 9, by + 5], SK.c, 3); [[-4, -8], [4, -8]].forEach(([a]) => R(bx + a, by - 7, 1, 5, OUTL)); R(bx - 4, by - 8, 9, 1, OUTL); rbox(bx - 8, by - 3, 17, 17, "#FFFFFF"); pxDisc(K, bx, by + 5, 3, PYL); pxDisc(K, bx + 9, by + 5, 3, OUTL); pxDisc(K, bx + 9, by + 5, 2, SK.l); armW(K, "stanley", [94, 130], [bx - 7, by + 9]);
        /* the owner on a stepladder, with a rule book as big as a door */
        const px = 238, py = 25; R(236, 149, 60, 3, SHD); [[242, 238], [268, 273]].forEach(([a, b]) => { seg1(K, [a, 90], [b, 150], OUTL, 4); seg1(K, [a, 90], [b, 150], "#DDB98D", 2); }); [100, 112, 124, 136].forEach((y, i) => box(240 - i, y, 32 + i * 2, 4, "#C29468")); box(236, 88, 46, 5, "#DDB98D"); fig(K, "angela", px, py, 1);
        poly(K, [[277, 24], [318, 20], [318, 88], [277, 88]], "#B69CFF"); poly(K, [[279, 27], [297, 29], [297, 86], [279, 85]], "#FFFFFF"); poly(K, [[297, 29], [315, 24], [315, 85], [297, 86]], "#FFFFFF"); for (let i = 0; i < 12; i++) { const y = 33 + i * 4; if (i !== 5) { R(282, y, i % 4 === 3 ? 7 : 12, 1, "#A9B4C6"); R(300, y - 1, i % 3 === 2 ? 7 : 12, 1, "#A9B4C6"); } } box(273, 87, 47, 4, "#C29468");
        armW(K, "angela", [px + 31, py + 45], [280, 81]); const mx = 288 + Math.round(Math.sin(t * 1.6) * 3), my = 52; pxDisc(K, mx, my, 9, OUTL); pxDisc(K, mx, my, 8, "#6C8EF5"); pxDisc(K, mx, my, 6, "#EAF6FF"); [48, 52, 56].forEach((y) => R(mx - 4, y, 8, 2, "#7F8BA3")); R(mx - 4, my - 5, 3, 1, "#FFFFFF"); seg1(K, [mx - 6, my + 7], [mx - 13, my + 15], OUTL, 5); seg1(K, [mx - 6, my + 7], [mx - 13, my + 15], "#FFCA54", 3); armW(K, "angela", [px + 5, py + 46], [mx - 14, my + 17]);
      });
    },
  };

  SC.market = {
    dur: 14.4, still: 13.8,
    build(svg, api) {
      const W = { own: "answers your own customers", any: "general AI assistant", open: "UK, EEA, Brazil, Türkiye" };
      const PT = 0.8, CD = 1.4, AN = 2.3, GV = 3.2, G2 = 3.9, G3 = 4.5, LV = 5.6, L2 = 6.8, C2 = 7.4, C3 = 8.4, P2 = 8.8, A2 = 9.6, V2 = 10.4, V3 = 11, V4 = 11.5, CR = [2.8, 3.3, 3.9], SD = 5.4, SD2 = 6.9, OUTC = [7.9, 7.6, 7.3], WN = 10, WN2 = 10.4, WV = 10.6;
      const F = 118;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 112, "#EAF5FF", "#FBFDFF", "#D9E9F8"); R(0, 0, SW, 3, "#C9D7FF"); for (let x = 10; x < SW; x += 36) { seg1(K, [x, 3], [x + 18, 14], "#C9D7FF", 2); seg1(K, [x + 36, 3], [x + 18, 14], "#C9D7FF", 2); } R(0, 14, SW, 2, "#C9D7FF");
        /* two stalls of the same build */
        const stall = (x, w) => { [x, x + w - 4].forEach((q) => { box(q, 46, 4, 96, "#DDB98D"); }); }; stall(38, 58); stall(110, 86);
        /* left: the flower stall, its agent */
        const cx = 68, cd = mov(t, CD, CD + 0.4) * (1 - mov(t, AN + 0.3, AN + 0.7)) + mov(t, P2 + 0.3, P2 + 0.7) * (1 - mov(t, A2 + 0.2, A2 + 0.6)), tk = mov(t, GV, G2 - 0.2) + mov(t, V2, V3 - 0.2), second = t > C2, a0 = second ? V2 : GV, g1 = mov(t, a0, a0 + 0.4), g2 = mov(t, a0 + 0.5, a0 + 1), g3 = mov(t, a0 + 1.2, a0 + 1.6);
        const bkt = [46, 90], give = [39, 106]; let aL = [cx - 13, F - 9]; if (g1 > 0) aL = [lerp(aL[0], bkt[0], g1), lerp(aL[1], bkt[1] + 4, g1)]; if (g2 > 0) aL = [lerp(bkt[0], give[0] + 3, g2), lerp(bkt[1] + 4, give[1], g2)]; if (g3 > 0) aL = [lerp(give[0] + 3, cx - 13, g3), lerp(give[1], F - 9, g3)];
        const aR = [lerp(cx + 13, cx + 20, cl(cd)), lerp(F - 9, F - 26, cl(cd))]; robo(K, cx, F, SK, { d: cd > 0.5 && t < 20 ? 2 : -2, happy: g2 > 0.5 || t > V3, aR: cd > 0 ? aR : undefined }); bib(K, cx, F);
        if (cd > 0.3) { const x = Math.round(aR[0]), y = Math.round(aR[1]); rbox(x - 5, y - 15, 12, 15, "#FFFFFF"); R(x - 3, y - 12, 8, 2, MNT); [8, 5].forEach((q) => R(x - 3, y - q, 8, 1, "#A9B4C6")); pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, SK.l); }
        box(36, 104, 62, 5, "#DDB98D"); R(37, 105, 60, 1, "#F2DDBD"); box(39, 108, 56, 34, "#A37853"); R(40, 109, 54, 1, "#C29468"); for (let x = 50; x < 94; x += 11) R(x, 111, 1, 30, "#94694A");
        /* buckets of tulips */
        const pail = (x, y, c, n) => { tulips(K, x, y - 6, c, 0); poly(K, [[x - 7, y - 8], [x + 7, y - 8], [x + 5, y + 2], [x - 5, y + 2]], "#8FC3F7"); R(x - 5, y - 6, 2, 6, "#DCEEFF"); }; pail(44, 102, TUL[second ? 1 : 0]); pail(92, 102, TUL[second ? 0 : 1]); pail(62, 139, TUL[1]); pail(83, 139, TUL[0]);
        awning(K, 33, 40, 68, 9, "#FFE08C", 8);
        /* the answer: a small plain bubble with a flower and a tick */
        const an = Math.max(pop(t, AN) * (1 - cl((t - G3) / 0.2)), pop(t, A2) * (1 - cl((t - V4) / 0.2))); if (an > 0.6) { rbox(52, 53, 32, 14, MNL); poly(K, [[57, 66], [62, 66], [62, 71]], MNL); R(58, 65, 4, 2, MNL); const c = TUL[second ? 1 : 0]; R(59, 60, 1, 5, "#4E9A5A"); R(56, 55, 7, 5, OUTL); R(57, 56, 5, 4, c[0]); P(58, 55, "#BFF0D8"); P(60, 55, "#BFF0D8"); P(58, 56, c[2]); P(60, 56, c[2]); K.rows(69, 57, [".......#", "......##", "#....##.", "##..##..", ".####...", "..##...."], "#3F8F5E"); }
        /* its customers, one after the other */
        const cust = (n, px, wk, pt, hv, c) => { const py = 84 - (wk ? Math.floor(t * 8) % 2 : 0); if (px < -38) return; R(px + 2, 147, 34, 2, SHD); fig(K, n, px, py, wk && t < C2 ? -1 : 1, 0); armW(K, n, [px + 5, py + 45], [px, py + 54]); const h = hv > 0 ? [lerp(px + 38, px + 38, hv), lerp(give[1] + 1, py + 40, hv)] : [lerp(px + 36, px + 43, pt), lerp(py + 54, py + 17, pt)]; if (hv > 0) tulips(K, h[0], h[1], c); armW(K, n, [px + 31, py + 45], h); };
        const p1 = Math.round(lerp(0, -44, run1(t, LV, L2))), p2x = Math.round(lerp(-44, 0, run1(t, C2, C3)));
        const pt1 = mov(t, PT, PT + 0.4) * (1 - mov(t, AN + 0.3, AN + 0.7)), pt2 = mov(t, P2, P2 + 0.4) * (1 - mov(t, A2 + 0.2, A2 + 0.6)), reach = (a) => mov(t, a + 0.5, a + 1);
        if (t < C2) cust("jim", p1, t > LV, pt1, t > GV + 1 ? Math.max(0.01, mov(t, GV + 1.1, GV + 1.6)) : 0, TUL[0]); else cust("pam", p2x, t < C3, pt2, t > V2 + 1 ? Math.max(0.01, mov(t, V2 + 1.1, V2 + 1.6)) : 0, TUL[1]);
        /* the bunch on its way, held by the agent */
        { const s = [cx - 9, F - 15]; seg1(K, s, aL, OUTL, 5); seg1(K, s, aL, SK.c, 3); if (g1 >= 1 && t < a0 + 1.05) tulips(K, aL[0] - 2, aL[1], TUL[second ? 1 : 0]); pxDisc(K, Math.round(aL[0]), Math.round(aL[1]), 3, OUTL); pxDisc(K, Math.round(aL[0]), Math.round(aL[1]), 2, SK.l); }
        /* right: a stall with no goods, only an agent that answers anything */
        const bx = 153, sd = mov(t, SD, SD2), nod = t > CR[0] && t < SD + 1 ? Math.floor(t * 2) % 2 : 0; if (sd < 1) {
          robo(K, bx, F, LI, { d: t > 3.6 && nod ? 2 : -2, happy: t > CR[1] && t < SD, up: 0, aR: [bx + 15, F - 9 - nod * 6], aL: [bx - 15, F - 15 + nod * 6] });
          /* a globe, rolled maps, cook books and a chess board */
          pxDisc(K, 124, 92, 9, OUTL); pxDisc(K, 124, 92, 8, "#8FC3F7"); [[-5, -4, 6, 4], [-3, 0, 4, 5], [2, -6, 4, 3], [3, 1, 4, 3]].forEach(([a, b, w, h]) => R(124 + a, 92 + b, w, h, "#7DB548")); R(121, 101, 7, 3, OUTL); R(134, 88, 5, 16, OUTL); R(135, 89, 3, 15, "#FFF3D2"); R(135, 91, 3, 1, "#C29468");
          box(172, 90, 14, 14, "#FFFFFF"); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) if ((i + j) % 2) R(173 + i * 3, 91 + j * 3, 3, 3, "#6E6A7E"); [[186, "#B69CFF", 13], [189, "#7FD8AE", 11]].forEach(([x, c, h]) => box(x, 104 - h, 4, h + 1, c));
        }
        box(108, 104, 90, 5, "#DDB98D"); R(109, 105, 88, 1, "#F2DDBD"); box(111, 108, 84, 34, "#A37853"); R(112, 109, 82, 1, "#C29468"); for (let x = 122; x < 194; x += 11) R(x, 111, 1, 30, "#94694A");
        /* the mint shutter */
        if (sd > 0) { const y1 = Math.round(lerp(50, 104, sd)), h = y1 - 50; R(114, 50, 78, h, "#8FDDB9"); for (let y = y1 - 4; y > 50; y -= 5) { R(114, y, 78, 1, "#5FC296"); R(114, y + 1, 78, 1, "#BFF0D8"); } R(114, y1 - 1, 78, 1, OUTL); if (h > 4) { R(114, y1 - 3, 78, 2, "#5FC296"); if (sd < 1) R(148, y1 - 3, 10, 2, OUTL); } R(113, 50, 1, h, OUTL); R(192, 50, 1, h, OUTL); }
        awning(K, 105, 40, 94, 9, "#A9BEF5", 11);
        /* one small side window stays open */
        const wn = mov(t, WN, WN2); if (t > WN - 0.5) { const x = 163, y = 58, w = 22, h = 22; box(x, y, w, h, "#7FD8AE"); if (wn > 0) { const o = Math.round((w - 2) * wn); R(x + 1, y + 1, o, h - 2, "#FFF3C4"); R(x + 1 + o, y + 1, 1, h - 2, OUTL); if (t > WV) { const s = Math.sin((t - WV) * 7) * 2.4 - 1.6, up = mov(t, WV, WV + 0.4), hx = x + 11 + s, hy = lerp(y + 24, y + 9, up), G = clip(K, x + 1, y + 1, x + w - 1, y + h - 1); seg1(G, [x + 11, y + 26], [hx, hy], OUTL, 6); seg1(G, [x + 11, y + 26], [hx, hy], LI.c, 4); const X = Math.round(hx), Y = Math.round(hy) + 2; [[-5, -8], [-1, -9], [3, -8]].forEach(([a, b]) => G.rbox(X + a, Y + b, 4, 8, LI.l)); G.rbox(X + 4, Y - 3, 5, 4, LI.l); G.rbox(X - 5, Y - 4, 11, 9, LI.l); G.R(X - 4, Y - 5, 2, 2, LI.l); G.R(X, Y - 6, 2, 3, LI.l); G.R(X + 4, Y - 5, 1, 2, LI.l); G.R(X + 4, Y - 2, 2, 2, LI.l); } } R(x - 1, y + h - 1, w + 2, 3, OUTL); R(x, y + h, w, 1, "#DDB98D"); }
        /* the crowd in front */
        [["ryan", 102], ["kevin", 164], ["phyllis", 133]].forEach(([n, x], i) => { const a = run1(t, CR[i], CR[i] + 1.1), b = run1(t, OUTC[i], OUTC[i] + 1.3); if (a <= 0 || b >= 1) return; const px = Math.round(lerp(lerp(206, x, a), 208, b)), mv = (a < 1 || b > 0) ? Math.floor(t * 8 + i) % 2 : 0, py = 106 - mv; fig(K, n, px, py, a < 1 ? -1 : b > 0 ? 1 : px > 150 ? -1 : 1, b > 0 ? 0 : 1); });
      }, (g) => {
        const A = mpl(g, W.own, { size: 17, fill: MNL }).g, B = mpl(g, W.any, { size: 17, fill: "#FFFFFF" }).g, C = mpl(g, W.open, { size: 18, fill: PYL }).g;
        return (t) => { popPut(A, t, 0.4, 268, 124); popPut(B, t, 2.2, 608, 124); popPut(C, t, WV + 0.3, 612, 368); };
      });
    },
  };

  /* a paper plane. s is the way it flies, k its size */
  const plane = (K, x, y, s, k = 1, r = 0) => { const q = (a, b) => { const X = a * s * k, Y = b * k; return [Math.round(x + X * Math.cos(r) - Y * Math.sin(r)), Math.round(y + X * Math.sin(r) + Y * Math.cos(r))]; }; poly(K, [q(8, 0), q(-7, -6), q(-3, 0)], "#FFFFFF"); poly(K, [q(8, 0), q(-3, 0), q(-6, 4)], "#DCE6F7"); };

  SC.window = {
    dur: 15.4, still: 14.8,
    build(svg, api) {
      const W = { win: "24 hour window", tpl: "approved template" };
      const T1 = 0.9, U1 = 1.2, U2 = 1.6, T1E = 2, SEND = [2.6, 3.4, 4.2], FL = 0.8, T2 = 5.3, T2E = 6.2, JB = 6, JB2 = 6.3, END = 8.8, CLS = 9.3, BN = 9.8, BH = 10.1, BL = 10.7, DR = 11.1, DR2 = 11.4, LT = 11.7, WK = 11.9, WK2 = 12.5, PSH = 12.7, PSH2 = 13.2, GOT = 13.6;
      const F = 144, OX = 50, OW = 64, OY = 38, OB = 116, MID = 77, CK = [82, 13], HC = [106, 100];
      const frac = (t) => (t < U2 ? 0 : t < JB ? (0.52 * (t - U2)) / (JB - U2) : t < JB2 ? 0.52 * (1 - (t - JB) / (JB2 - JB)) : cl((t - JB2) / (END - JB2)));
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 130, "#FFF9EA", "#FFFEF9", "#F8EDD0"); box(150, 22, 34, 26, "#C29468"); R(152, 24, 30, 22, "#EAF6FF"); poly(K, [[154, 45], [164, 32], [174, 45]], "#7FD8AE", null); poly(K, [[166, 45], [174, 36], [181, 45]], "#5FC296", null); pxDisc(K, 176, 30, 2, "#FFE08C");
        const open = mov(t, U1, U2) * (1 - mov(t, END, CLS)), G = clip(K, OX, OY, OX + OW, OB), f = frac(t);
        /* outside: sky, a hedge, the customer */
        K.vgrad(OX, OY, OW, OB - OY, "#BFE3FA", "#F3FAFF", 6); pxDisc(G, 60, 50, 5, "#FFFFFF"); pxDisc(G, 67, 48, 6, "#FFFFFF"); pxDisc(G, 74, 51, 4, "#FFFFFF"); for (let x = 48; x < 118; x += 9) pxDisc(G, x, 112, 9, "#8FD08A"); 
        const px = 69, py = 76, thr = (a) => (t > a - 0.5 && t < a + 0.35 ? (t < a ? mov(t, a - 0.5, a - 0.1) : 1 - mov(t, a, a + 0.35)) : 0), th = Math.max(thr(T1), thr(T2)), got = mov(t, GOT, GOT + 0.4), n = SEND.filter((s) => t > s + FL).length;
        fig(G, "pam", px, py, t < 1 || (t > SEND[0] && t < END) || (t > BN - 0.3 && t < BL + 0.3) ? 1 : t > WK && t < GOT ? 1 : got > 0 ? -1 : 0, t > PSH && t < GOT ? -1 : 0);
        const hr = [HC[0] - th * 6, HC[1] + 6 - th * 10]; armW(G, "pam", [px + 31, py + 45], t > GOT ? [px + 36, py + 50] : hr); if ((t < T1 && t > 0.1) || (t > T2 - 0.6 && t < T2)) plane(G, hr[0] + 2, hr[1] - 6, 1, 0.8); if (n && t < T2 - 0.6) for (let i = 0; i < n; i++) plane(G, hr[0] + 1, hr[1] - 6 - i * 4, -1, 0.6);
        /* the letter has arrived outside */
        const letter = (Q, x, y) => { x = Math.round(x); y = Math.round(y); Q.box(x - 8, y - 10, 17, 20, "#FFFFFF"); [-6, -3, 3, 6].forEach((q, i) => Q.R(x - 6, y + q, i < 2 ? 7 : 12, 1, "#A9B4C6")); Q.box(x + 2, y - 8, 5, 6, "#FFCA54"); Q.R(x + 3, y - 7, 1, 1, "#FFF3C4"); }; if (got > 0) { const h = [lerp(px + 2, 62, got), lerp(126, 108, got)]; letter(G, h[0], h[1] - 9); armW(G, "pam", [px + 5, py + 45], h); }
        /* planes that are still outside, or already outside again */
        const fly = (a, b, c, k) => qb(a, c, b, k), IN1 = [121, 117];
        const inn = [[T1, T1E], [T2, T2E]].map(([a, b]) => run1(t, a, b)), out = SEND.map((s) => run1(t, s, s + FL)); inn.forEach((k) => { if (k > 0 && k < 0.45) { const p = fly([HC[0] - 4, HC[1] - 6], IN1, [112, 66], k); plane(G, p[0], p[1], 1, 0.8 + k * 0.4, 0.3 * k); } }); out.forEach((k) => { if (k >= 0.5 && k < 1) { const p = fly([120, 110], [HC[0], HC[1]], [114, 70], k); plane(G, p[0], p[1], -1, 1 - (k - 0.5) * 0.8, 0.2); } });
        /* the sash: the lower half slides up */
        const sash = (y, h) => { R(OX, y, OW, h, "rgba(214,238,255,0.2)"); [[OX, y, OW, 4], [OX, y + h - 4, OW, 4], [OX, y, 4, h], [OX + OW - 4, y, 4, h]].forEach(([a, b, c, d]) => R(a, b, c, d, OUTL)); [[OX, y + 1, OW, 2], [OX, y + h - 3, OW, 2], [OX + 1, y, 2, h], [OX + OW - 3, y, 2, h]].forEach(([a, b, c, d]) => R(a, b, c, d, "#FFFFFF")); }; sash(OY, MID - OY + 2); const sy = Math.round(lerp(MID - 1, OY + 2, open)); sash(sy, OB - MID + 1); if (open < 0.05) { seg1(K, [58, 92], [66, 82], "#FFFFFF"); seg1(K, [58, 97], [70, 82], "#FFFFFF"); }
        /* the frame, the sill and the flap under it */
        [[OX - 5, OY - 5, OW + 10, 5], [OX - 5, OY - 5, 5, OB - OY + 8], [OX + OW, OY - 5, 5, OB - OY + 8]].forEach(([a, b, c, d]) => box(a, b, c, d, "#DDB98D")); box(OX - 9, OB, OW + 18, 5, "#DDB98D"); R(OX - 8, OB + 1, OW + 16, 1, "#F2DDBD");
        const fo = mov(t, PSH - 0.3, PSH) * (1 - mov(t, PSH2 + 0.1, PSH2 + 0.4)); box(66, 122, 32, 10, "#6E6A7E"); if (fo < 0.5) { box(66, 122, 32, 10, "#C9D7FF"); R(68, 124, 28, 1, "#FFFFFF"); R(80, 126, 4, 4, OUTL); R(81, 127, 2, 2, "#FFFFFF"); } else { R(67, 123, 30, 8, "#3A3843"); box(66, 119, 32, 4, "#C9D7FF"); }
        /* the clock: mint is the time that is left */
        pxDisc(K, CK[0], CK[1], 11, OUTL); pxDisc(K, CK[0], CK[1], 10, "#FFFFFF"); const on = t > U2 && f < 1; for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) if (x * x + y * y <= 84) { let a = Math.atan2(x, -y) / (Math.PI * 2); if (a < 0) a += 1; if (on && a >= f) P(CK[0] + x, CK[1] + y, "#9FE6C6"); } [[0, -9], [9, 0], [0, 9], [-9, 0]].forEach(([a, b]) => P(CK[0] + a, CK[1] + b, OUTL)); { const a = f * Math.PI * 2; seg1(K, CK, [CK[0] + Math.sin(a) * 8, CK[1] - Math.cos(a) * 8], OUTL, 2); } if (t > JB && t < JB2 + 0.4) [[-15, -4], [15, -4], [-14, 6], [14, 6]].forEach(([a, b]) => { R(CK[0] + a, CK[1] + b - 1, 1, 3, "#E3B93E"); R(CK[0] + a - 1, CK[1] + b, 3, 1, "#E3B93E"); });
        /* a cabinet with drawers */
        const dr = mov(t, DR, DR2) * (1 - mov(t, WK + 0.3, WK2)); R(166, 144, 34, 2, SHD); box(168, 100, 32, 44, "#8FA9F8"); R(169, 101, 30, 1, "#C9D7FF"); [104, 117, 130].forEach((y, i) => { box(171, y, 27, 11, "#B7C8FA"); rbox(181, y + 3, 7, 4, "#FFFFFF"); }); if (dr > 0) { const o = Math.round(dr * 7); box(171 - o, 104 + Math.round(dr * 2), 27, 12, "#B7C8FA"); R(173 - o, 103 + Math.round(dr * 2), 23, 3, "#FFFFFF"); R(173 - o, 102 + Math.round(dr * 2), 23, 1, OUTL); rbox(181 - o, 108 + Math.round(dr * 2), 7, 4, "#FFFFFF"); }
        /* the agent inside */
        const w = mov(t, WK, WK2), cx = lerp(143, 121, w), hitN = SEND.findIndex((s) => t > s - 0.35 && t < s + 0.3), bt = t > BN - 0.4 && t < BN + 0.3, cat = [[T1, T1E], [T2, T2E]].some(([a, b]) => t > a + 0.2 && t < b + 0.35), dwn = [cx - 13, F - 8]; let aL = dwn, aR = [cx + 13, F - 8], hold = null, lt = null;
        if (cat) aL = [IN1[0] - 1, IN1[1] + 3]; const sw = (a) => { const k = t < a ? mov(t, a - 0.35, a - 0.05) : 1 - mov(t, a, a + 0.3); return [lerp(dwn[0], t < a ? 122 : 117, k), lerp(dwn[1], t < a ? 116 : 108, k)]; }; if (hitN >= 0) { aL = sw(SEND[hitN]); if (t < SEND[hitN]) hold = aL; } if (bt) { aL = sw(BN); if (t < BN) hold = aL; }
        if (t > DR - 0.3 && t < LT) { const k = mov(t, DR - 0.3, DR); aR = [lerp(cx + 13, 168 - dr * 4, k), lerp(F - 8, 112, k)]; if (t > DR2) { const u = mov(t, DR2, LT); aR = [lerp(164, 162, u), lerp(112, 104, u)]; lt = [aR[0] + 1, aR[1] - 7]; } } if (t >= LT && t < PSH2) { const u = mov(t, LT, WK2), q = mov(t, PSH - 0.2, PSH2); const hx = lerp(lerp(162, 100, u), 94, q), hy = lerp(lerp(104, 116, u), 122, q); if (u < 0.5) aR = [hx, hy]; else aL = [hx, hy]; lt = [hx - (u < 0.5 ? -1 : 7), hy - (u < 0.5 ? 7 : 4)]; }
        const uns = t > BH && t < DR, hap = (t > SEND[0] && t < T2 - 0.4) || t > GOT; robo(K, cx, F, SK, { d: t > DR - 0.3 && t < WK ? 2 : -2, up: t > U1 && t < BH ? 1 : 0, happy: hap, unsure: uns, step: t > WK && t < WK2 ? ft(t, 1) : 0, aL, aR });
        /* a small pile of the notes that came in */
        inn.forEach((k, i) => { if (k >= 0.45 && k < 1) { const p = fly([HC[0] - 4, HC[1] - 6], IN1, [112, 66], k); plane(K, p[0], p[1], 1, 0.98, 0.35); } }); if (cat) inn.forEach((k, i) => { if (k >= 1 && t < [T1E, T2E][i] + 0.35) plane(K, IN1[0], IN1[1], 1, 1, 0.35); });
        out.forEach((k) => { if (k > 0 && k < 0.5) { const p = fly([120, 110], [HC[0], HC[1]], [114, 70], k); plane(K, p[0], p[1], -1, 1, 0.3); } }); if (hold) plane(K, hold[0] - 1, hold[1] - 5, -1, 1, 0.3);
        /* the plane that hits the glass and comes down on the agent's head */
        if (t > BN) { const k = run1(t, BN, BH), b = run1(t, BH, BL), hd = [cx + 5, F - 43]; if (b <= 0) { const p = qb([120, 110], [118, 96], [111, 90], k); plane(K, p[0], p[1], -1, 1, 0.2); } else { const p = b < 1 ? qb([111, 90], [130, 58], hd, b) : hd; plane(K, p[0], p[1], b < 1 ? -1 : 1, 1, b < 1 ? b * 5 : -0.15); } if (t > BH && t < BH + 0.35) [[-4, -9], [2, -11], [-4, 9]].forEach(([a, q]) => R(107 + a, 90 + q, 2, 2, "#8FA9F8")); }
        if (lt) { const q = mov(t, PSH, PSH2); if (t < PSH) letter(K, lt[0], lt[1]); else { const C = clip(K, 0, 0, SW, 126); letter(C, 86, lerp(116, 138, q)); } if (t > LT && mov(t, LT, WK2) >= 0.5) { pxDisc(K, Math.round(aL[0]), Math.round(aL[1]), 3, OUTL); pxDisc(K, Math.round(aL[0]), Math.round(aL[1]), 2, SK.l); } else { pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 3, OUTL); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 2, SK.l); } }
      }, (g) => {
        const A = mpl(g, W.win, { size: 18, fill: "#FFFFFF" }).g, B = mpl(g, W.tpl, { size: 20, fill: MNL }).g;
        return (t) => { popPut(A, t, 0.4, 328, 128); popPut(B, t, PSH + 0.1, 300, 558); };
      });
    },
  };

  SC.turntable = {
    dur: 14.4, still: 13.8,
    build(svg, api) {
      const W = { ask: "I want a person", over: "a person takes over" };
      const CH = [0.5, 1.3, 2.1, 2.9], CHE = 3.5, HU = 3.6, ASK = 3.9, NO = 4.7, PD = 5, PD2 = 5.5, LV = 5.7, LV2 = 6.1, PL = 6.3, PL2 = 6.7, Q0 = 6.8, Q1 = 9.2, TK = 9.6, TK2 = 10, RD = 10.1, RD2 = 11.4, PK = 11.6, PK2 = 12.2;
      const CX = 112, RX = 48, TY = 110, RY = 8, H = 24, FR = 20;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 112, "#F6F2FF", "#FEFDFF", "#E8E1FA"); pane(K, 6, 14, 34, 30); pane(K, 172, 14, 26, 30);
        const th = mov(t, Q0, Q1) * Math.PI, at0 = (p) => [Math.sin(p - th), Math.cos(p - th)];
        /* the turntable in the floor */
        ell(K, CX, 136, 63, 13, OUTL); ell(K, CX, 136, 62, 12, "#C9D7FF"); ell(K, CX, 135, 58, 10, "#DCE6FF"); for (let i = 0; i < 16; i++) { const [s, c] = at0((i * Math.PI) / 8); R(Math.round(CX + s * 60) - 1, Math.round(136 + c * 11) - 1, 3, 2, "#6C8EF5"); }
        
        /* back of the round counter */
        ell(K, CX, TY, RX + 1, RY + 1, OUTL); ell(K, CX, TY, RX, RY, "#DDB98D"); ell(K, CX, TY, RX - 9, RY - 3, OUTL); ell(K, CX, TY, RX - 10, RY - 4, "#B9976F");
        /* who stands where */
        const A = at0(0), B = at0(Math.PI), D = at0(Math.PI / 2), pk = mov(t, PK, PK2), wv = pk >= 1 ? Math.floor(t * 4) % 2 : 0;
        const agent = () => { const cx = CX + A[0] * FR + pk * 58, F = 121 + A[1] * 3 - (pk > 0 && pk < 1 ? Math.floor(t * 8) % 2 : 0); const chat = t < CHE, wr = CH.some((c, i) => i % 2 && t > c && t < c + 0.7) ? Math.floor(t * 8) % 2 : 0, pd = mov(t, PD, PD2), lv = mov(t, LV, LV2), pl2 = mov(t, PL, PL2), rl = mov(t, Q0, Q0 + 0.3);
          let aL = [cx - 6, F - 11], aR = [cx + 5 + wr * 3, F - 11 - wr]; const pad = [lerp(cx - 1, CX + 44, pd), lerp(F - 14, 107, pd)]; if (t > PD) { aL = [cx - 13, F - 8]; aR = [lerp(cx + 5, CX + 38, pd), lerp(F - 11, 106, pd)]; } if (lv > 0) aR = [lerp(CX + 38, 163, lv), lerp(106, 91, lv)]; if (pl2 > 0) aR = [lerp(163, 148, pl2), lerp(91, 99, pl2)]; if (rl > 0) aR = [lerp(148, cx + 13, rl), lerp(99, F - 8, rl)]; if (pk > 0) aR = [cx + 17, F - 28 - wv * 4];
          robo(K, cx, F, SK, { d: t > PD && t < Q0 ? (t > LV ? 2 : 1) : pk > 0 ? -2 : -2, happy: (t > NO && t < PD) || pk > 0.5, up: 0, aL, aR }); if (t < PD2) { const x = Math.round(pad[0]), y = Math.round(pad[1]); padd(x, y, t); [aL, aR].forEach((h, i) => { if (i || t < PD) { pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, SK.l); } }); if (t < PD) { seg1(K, [aR[0] - 1, aR[1] + 1], [aR[0] + 5, aR[1] - 8], OUTL, 3); seg1(K, [aR[0], aR[1]], [aR[0] + 5, aR[1] - 8], "#FFCA54"); } } };
        const padd = (x, y, q) => { rbox(x - 7, y - 9, 15, 17, "#FFFFFF"); R(x - 6, y - 9, 13, 3, MNT); [CH[1], CH[1] + 0.35, CH[3], CH[3] + 0.35].forEach((c, i) => { if (q > c + 0.2) R(x - 4, y - 4 + i * 3, i % 2 ? 6 : 9, 1, "#7F8BA3"); }); };
        const tk = mov(t, TK, TK2), who = "phyllis", human = () => { const px = Math.round(CX + B[0] * FR) - 18, py = Math.round(121 + B[1] * 3) - 62; fig(K, who, px, py, t < TK || t > RD2 ? -1 : -1, t > RD && t < RD2 ? -1 : 0);
          /* a headset */
          const bnd = (r, w, c) => { for (let a = 0; a <= 70; a++) { const q = Math.PI * (1 + a / 70); R(Math.round(px + 17.5 + Math.cos(q) * r - w / 2 + 0.5), Math.round(py + 15 + Math.sin(q) * r - w / 2 + 0.5), w, w, c); } }; bnd(17, 4, OUTL); bnd(17, 2, "#FFFFFF"); rbox(px - 2, py + 15, 6, 10, "#6C8EF5"); rbox(px + 32, py + 15, 6, 10, "#6C8EF5"); seg1(K, [px + 1, py + 25], [px + 5, py + 30], OUTL, 2); R(px + 5, py + 29, 3, 3, OUTL);
          /* a cup in one hand */
          armW(K, who, [px + 31, py + 45], [px + 40, py + 41]); { const x = px + 37, y = py + 27; rbox(x, y, 9, 12, "#FFFFFF"); R(x + 1, y + 4, 7, 4, MNT); R(x + 1, y, 7, 2, "#A37853"); hand(K, who, [px + 41, py + 40]); }
          return [px, py]; };
        if (A[1] < 0) agent(); let pp = null; if (B[1] < 0) human();
        /* the wall across the middle, two sides */
        const c0 = Math.cos(th), hw = Math.max(2, Math.round(46 * Math.abs(c0))), wx = (u) => Math.round(CX + u * 46 * Math.abs(c0)), front = c0 > 0; box(CX - hw - 1, 40, hw * 2 + 3, 74, front ? "#EAF4FF" : "#FFF3D2"); if (hw > 5) { R(CX - hw, 41, hw * 2 + 1, 3, front ? "#A9C8F7" : "#FFE08C"); R(CX - hw, 92, hw * 2 + 1, 1, front ? "#A9C8F7" : "#F0D488"); }
        if (hw > 12) { if (front) { const a = wx(-0.9), b = wx(-0.56); box(a, 50, b - a, 16, "#FFFFFF"); R(a + 2, 61, b - a - 4, 3, "#7FD8AE"); const c = wx(0.32), d = wx(0.82); box(c, 66, d - c, 3, "#DDB98D"); [["#B69CFF", 0.4, 9], ["#7FD8AE", 0.55, 11], ["#FFE08C", 0.68, 8]].forEach(([q, u, h]) => box(wx(u), 67 - h, Math.max(3, Math.round(5 * Math.abs(c0))), h, q)); } else { const a = wx(-0.8), b = wx(-0.44); box(a, 52, b - a, 18, "#FFFFFF"); pxDisc(K, Math.round((a + b) / 2), 60, Math.max(1, Math.round(4 * Math.abs(c0))), "#B69CFF"); const c = wx(0.5), d = wx(0.84); box(c, 74, d - c, 3, "#DDB98D"); const m = Math.round((c + d) / 2), k = Math.abs(c0); box(m - Math.round(4 * k), 66, Math.max(3, Math.round(9 * k)), 9, "#8FC3F7"); pxDisc(K, m, 60, Math.round(6 * k) + 1, OUTL); pxDisc(K, m, 60, Math.round(6 * k), "#7DB548"); } }
        if (A[1] >= 0) agent(); if (B[1] >= 0) pp = human();
        /* front of the counter. Its planks turn with it */
        for (let x = -RX; x <= RX; x++) { const y1 = Math.round(TY + RY * Math.sqrt(1 - (x * x) / (RX * RX + 40))), q = RX - 9, y0 = Math.abs(x) < q ? Math.round(TY + (RY - 3) * Math.sqrt(1 - (x * x) / (q * q))) : TY; R(CX + x, y0, 1, y1 - y0, "#DDB98D"); if (Math.abs(x) < q) P(CX + x, y0, OUTL); P(CX + x, y1, OUTL); P(CX + x, y1 - 1, "#F2DDBD"); R(CX + x, y1 + 1, 1, H - 1, x > 30 ? "#7C95E6" : "#8FA9F8"); P(CX + x, y1 + 2, "#C9D7FF"); P(CX + x, y1 + H, OUTL); } [-RX, RX].forEach((x) => R(CX + x, TY, 1, H + 3, OUTL));
        for (let i = 0; i < 18; i++) { const [s, c] = at0((i * Math.PI) / 9 + 0.17); if (c > 0.08) { const x = Math.round(s * RX), y1 = Math.round(TY + RY * Math.sqrt(1 - (x * x) / (RX * RX + 40))); R(CX + x, y1 + 3, 1, H - 4, i % 9 === 4 ? "#FFE08C" : "#6C82D8"); if (i % 9 === 4 && c > 0.3) R(CX + x - 1, y1 + 3, 3, H - 4, "#FFE08C"); } }
        /* the pad lies at the end of the counter and comes along */
        if (t >= PD2 && t < TK2) { const x = CX + D[0] * 44, y = 107 + D[1] * 7; padd(Math.round(x), Math.round(y), 9); }
        if (pp) { const [px, py] = pp, L0 = [px + 1, py + 54], PP = [CX - 44, 108], up = mov(t, TK2, RD + 0.3), HD = [px - 5, py + 46]; let h = L0; if (tk > 0) h = [lerp(L0[0], PP[0] + 6, tk), lerp(L0[1], PP[1] - 2, tk)]; if (up > 0) h = [lerp(PP[0] + 6, HD[0], up), lerp(PP[1] - 2, HD[1], up)]; if (tk > 0) { if (t >= TK2) padd(Math.round(h[0] - 5), Math.round(h[1] - 6), 9); armW(K, who, [px + 5, py + 45], h); } else if (B[1] > 0.7) armW(K, who, [px + 5, py + 45], [px + 1, py + 50]); }
        /* the mint lever on the floor */
        const pl = mov(t, PL, PL2), hx = lerp(165, 150, pl), hy = lerp(90, 98, pl); R(170, 142, 20, 3, SHD); seg1(K, [180, 136], [hx, hy], OUTL, 5); seg1(K, [180, 136], [hx, hy], "#B8BEC6", 3); rbox(171, 133, 18, 11, "#6E7480"); R(172, 134, 16, 1, "#B8BEC6"); pxDisc(K, Math.round(hx), Math.round(hy), 5, OUTL); pxDisc(K, Math.round(hx), Math.round(hy), 4, MNT); R(hx - 2, hy - 3, 2, 2, MNL); if (t > LV2 && t < Q0) { const x = Math.round(hx - 3), y = Math.round(hy + 2); pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, SK.l); }
        /* the customer */
        const cx0 = 2, cy0 = 82, hu = mov(t, HU, HU + 0.35) * (1 - mov(t, Q0 + 0.3, Q0 + 0.8)); R(cx0 + 2, 145, 34, 3, SHD); fig(K, "jim", cx0, cy0, 1, 0); armW(K, "jim", [cx0 + 5, cy0 + 45], [cx0 + 2, cy0 + 54]); armW(K, "jim", [cx0 + 31, cy0 + 45], [lerp(cx0 + 35, cx0 + 41, hu), lerp(cy0 + 54, cy0 + 18, hu)]);
        /* plain bubbles while they talk, then the wish */
        const bub = (x, y, c, k, s) => { rbox(x - 10, y - 6, 21, 12, c); R(x - 9, y - 6, 19, 1, OUTL); const q = Math.floor(t * 5) % 3; [0, 1, 2].forEach((i) => R(x - 6 + i * 5, y - 1, 2, 2, i === q ? OUTL : "#8E949E")); poly(K, [[x + s * 2, y + 5], [x + s * 6, y + 5], [x + s * 5, y + 9]], c); R(x + Math.min(s * 3, s * 5), y + 4, 3, 1, c); }; CH.forEach((c, i) => { if (t > c && t < c + 0.75) bub(i % 2 ? 101 : 26, i % 2 ? 62 : 72, i % 2 ? PYL : MNL, 1, i % 2 ? 1 : -1); });
        if (t > ASK + 0.15) { poly(K, [[18, 73], [26, 73], [20, 80]], "#FFFFFF"); }
      }, (g) => {
        const A = mpl(g, W.ask, { size: 19, fill: "#FFFFFF" }).g, B = mpl(g, W.over, { size: 20, fill: MNL }).g;
        return (t) => { popPut(A, t, ASK, 96, 276); popPut(B, t, Q1 + 0.1, 448, 128); };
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
