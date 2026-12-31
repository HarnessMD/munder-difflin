/* Bright coded scenes for "ChatGPT voice mode". Vanilla JS, no library.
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

  /* agents are small robots, people are cast figures */
  const FR = "jim", LI = { c: "#B69CFF", l: "#E6DEFF" }, MI = { c: "#7FD8AE", l: "#D3F5E4" }, SK = { c: "#8FC3F7", l: "#DCEEFF" };
  const fig = (K, n, x, y, d = 0) => { giant(K, n, x, y); if (d) look(K, x, y, d, 2); };
  const kind = (K, n, x, y) => ({ dwight: [7, 11], kevin: [6, 11], ryan: [6, 11] }[n] || []).forEach((c) => K.P(x + c, y + 13, tint(n, 9, 14)));
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10)); };
  const laugh = (K, n, x, y) => { const s = tint(n, 8, 10), m = tint(n, 8, 14); [5, 10].forEach((c) => { K.R(x + c * 2 - 1, y + 16, 6, 4, s); K.R(x + c * 2, y + 18, 1, 1, OUTL); K.R(x + c * 2 + 1, y + 17, 2, 1, OUTL); K.R(x + c * 2 + 3, y + 18, 1, 1, OUTL); }); K.R(x + 12, y + 26, 12, 1, m); K.R(x + 12, y + 27, 12, 2, "#FFFFFF"); K.R(x + 13, y + 29, 10, 2, m); K.R(x + 15, y + 31, 6, 1, m); };
  /* a small robot: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold */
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
  /* a cast member at three times the size, corners smoothed; rows 0 to n */
  const huge = (K, n, x, y, rowsN = 32) => {
    const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); };
    for (let j = 0; j < rowsN; j++) for (let i = 0; i < 18; i++) {
      const A = C(i - 1, j - 1), B = C(i, j - 1), Q = C(i + 1, j - 1), D = C(i - 1, j), E = C(i, j), F = C(i + 1, j), G = C(i - 1, j + 1), H = C(i, j + 1), I = C(i + 1, j + 1);
      const a = D === B && D !== H && B !== F, b = B === F && B !== D && F !== H, c = H === D && H !== F && D !== B, d = F === H && F !== B && H !== D;
      [a ? D : E, (a && E !== Q) || (b && E !== A) ? B : E, b ? F : E, (c && E !== A) || (a && E !== G) ? D : E, E, (b && E !== I) || (d && E !== Q) ? F : E, c ? D : E, (d && E !== G) || (c && E !== I) ? H : E, d ? F : E].forEach((v, k) => { if (v) K.P(x + i * 3 + (k % 3), y + j * 3 + Math.floor(k / 3), v); });
    }
  };
  const harm = (K, n, a, b) => { seg1(K, a, b, OUTL, 13); seg1(K, a, b, tint(n, 6, 21), 11); K.rbox(Math.round(b[0]) - 7, Math.round(b[1]) - 6, 14, 12, tint(n, 8, 10)); };
  /* a soft patch of light */
  const beam = (K, pts, c = "rgba(255,226,120,0.38)") => poly(K, pts, c, null);
  /* a value that follows a list of [time, value] stops */
  const track = (t, L) => { for (let i = 1; i < L.length; i++) if (t < L[i][0]) { const [a, b] = [L[i - 1], L[i]]; return lerp(a[1], b[1], io(cl((t - a[0]) / (b[0] - a[0])))); } return L[L.length - 1][1]; };
  /* a cone of soft light from a point to a round patch, one even tone */
  const cone = (K, a, b, rx, ry, c) => { const M = new Map(); for (let i = 0; i <= 40; i++) { const s = i / 40, x = lerp(a[0], b[0], s), y = lerp(a[1], b[1], s), q = Math.max(1, ry * s), z = Math.max(1, rx * s); for (let d = -Math.round(q); d <= q; d++) { const w = z * Math.sqrt(Math.max(0, 1 - (d * d) / ((q + 0.4) * (q + 0.4)))), Y = Math.round(y + d), m = M.get(Y) || [999, -999]; M.set(Y, [Math.min(m[0], x - w), Math.max(m[1], x + w)]); } } M.forEach(([l, r], y) => K.R(Math.round(l), y, Math.round(r) - Math.round(l) + 1, 1, c)); };
  /* a small smile over the big face */
  const laughS = (K, n, x, y) => { const m = tint(n, 8, 14); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "ChatGPT voice mode", (K, t) => {
        const { R, P, box, rbox } = K, N = "jim", WX = 34, WY = 38;
        K.vgrad(0, 0, AW, 118, "#EAF8F1", "#F8FDF6", 8); for (let x = 9; x < AW; x += 16) R(x, 0, 1, 113, "#DDF1E6"); R(0, 113, AW, 5, "#FFFFFF"); R(0, 118, AW, 1, "#D8C7A4"); R(0, 119, AW, AH - 119, "#EBD9BC"); for (let y = 128; y < AH; y += 9) { R(0, y, AW, 1, "#DDC8A4"); for (let x = (y * 7) % 60; x < AW; x += 60) R(x, y - 8, 1, 8, "#DDC8A4"); }
        [[8, 62], [258, 54]].forEach(([x, w]) => { box(x, 10, w, 56, "#C29468"); K.vgrad(x + 3, 13, w - 6, 50, "#BFE0F7", "#FFF9E2", 6); R(x + w / 2 - 1, 13, 3, 50, "#C29468"); box(x - 3, 65, w + 6, 4, "#DDB98D"); });
        /* two office chairs, seen from the side */
        const chair = (bx, sx, c, l) => { R(sx + 2, 143, 60, 2, "rgba(38,34,46,0.18)"); rbox(sx + 28, 120, 6, 17, "#8E949E"); rbox(sx + 8, 135, 46, 5, "#8E949E"); [sx + 10, sx + 30, sx + 50].forEach((x) => { pxDisc(K, x, 141, 3, OUTL); pxDisc(K, x, 141, 1, "#C9CFD6"); }); rbox(bx, 62, 10, 58, c); R(bx + 2, 63, 6, 2, l); rbox(sx, 114, 62, 8, c); R(sx + 1, 115, 60, 1, l); };
        chair(26, 27, "#8FC3F7", "#DCEEFF"); chair(286, 233, "#B69CFF", "#E6DEFF");
        /* the desk */
        R(108, 143, 112, 2, "rgba(38,34,46,0.18)"); [116, 204].forEach((x) => box(x, 104, 7, 40, "#A37853")); box(110, 98, 108, 8, "#DDB98D"); R(111, 99, 106, 2, "#EED3AC");
        /* light from the lens to the paper */
        const PX = 257, PY = 66, T = turn(PX, PY, -9), ln0 = T(0, -40); beam(K, [[ln0[0] - 5, ln0[1] - 3], [158, 26], [158, 74], [ln0[0] - 5, ln0[1] + 5]]);
        /* the worker sits: body, then legs to the right */
        huge(K, N, WX, WY, 25); [5, 10].forEach((c) => { R(WX + c * 3, WY + 27, 3, 3, "#FAF8F4"); R(WX + c * 3 + 3, WY + 27, 3, 3, OUTL); });
        { const m = Math.floor(t * 4) % 3; R(WX + 18, WY + 39, 21, 6, tint(N, 8, 10)); rbox(WX + 21, WY + 38, 13, m ? 7 : 4, "#83403F"); if (m) R(WX + 23, WY + 39, 9, 2, "#FFFFFF"); }
        rbox(WX + 8, 107, 58, 12, "#363846"); rbox(WX + 56, 110, 12, 28, "#363846"); R(WX + 57, 111, 10, 6, "#363846"); rbox(WX + 54, 136, 19, 7, "#FFFFFF");
        const g = Math.floor(t * 3) % 2; harm(K, N, [WX + 6, WY + 60], [WX - 14, WY + 48 - g * 3]); [-20, -15, -10].forEach((d) => rbox(WX + d, WY + 38 - g * 3 + (d === -15 ? -1 : 0), 5, 7, tint(N, 8, 10)));
        /* the crumpled form */
        const f = Math.floor(t * 1.5) % 2, Q = (x, y) => [140 + x, 50 + y - f]; poly(K, [[-19, -22], [-6, -25], [4, -22], [18, -25], [20, -10], [17, 2], [20, 14], [16, 25], [2, 22], [-8, 26], [-19, 22], [-17, 8], [-20, -4]].map(([x, y]) => Q(x, y)), "#FFFDF0"); [[[-17, -9], [-4, -4]], [[-4, -4], [17, -13]], [[-4, -4], [2, 9]], [[2, 9], [17, 6]], [[2, 9], [-14, 17]]].forEach(([a, b]) => seg1(K, Q(...a), Q(...b), "#DDD6C4")); [[-13, -17, 18, "#6C8EF5"], [-6, -9, 16, "#8E949E"], [-6, 0, 19, "#8E949E"], [-6, 9, 14, "#8E949E"], [-6, 18, 17, "#8E949E"]].forEach(([x, y, w, c], i) => { R(...Q(x, y), w, 2, c); if (i) box(...Q(-14, y - 2), 5, 5, i === 2 ? "#BFF0D8" : "#FFFFFF"); });
        harm(K, N, [WX + 45, WY + 61], [120, 68 - f]);
        /* the phone in the other chair, leaning in */
        const pq = (a, b, c, d) => [T(a, b), T(c, b), T(c, d), T(a, d)]; poly(K, [T(-24, -50), T(24, -50), T(27, -47), T(27, 45), T(24, 48), T(-24, 48), T(-27, 45), T(-27, -47)], "#3A3843"); poly(K, pq(-22, -30, 22, 40), "#EAF6FF"); seg1(K, T(-20, -48), T(20, -48), "#6E6A7A");
        const L = [Math.round(ln0[0]), Math.round(ln0[1])]; pxDisc(K, L[0], L[1], 8, OUTL); pxDisc(K, L[0], L[1], 7, "#C9CFD6"); pxDisc(K, L[0], L[1], 5, OUTL); pxDisc(K, L[0] - 1, L[1], 3, "#6C8EF5"); R(L[0] - 3, L[1] - 2, 2, 2, "#FFFFFF");
        for (let i = 0; i < 7; i++) { const h = [6, 13, 21, 27, 19, 12, 7][i] * (0.72 + 0.28 * Math.sin(t * 6 + i * 1.7)), x = -18 + i * 6; seg1(K, T(x, 5 - h), T(x, 5 + h), "#3FAF82", 3); }
        /* the keyboard, asleep under its blanket */
        rbox(117, 86, 22, 12, "#FFFFFF"); R(119, 87, 18, 1, "#DCEEFF"); poly(K, [[128, 80], [198, 80], [203, 97], [123, 97]], "#C9CFD6"); R(129, 81, 68, 1, "#F4F6FB"); [0, 1].forEach((r) => { for (let i = 0; i < 6; i++) R(131 - r + i * 6, 83 + r * 4, 4, 3, "#FFFFFF"); }); [[137, 91], [147, 91]].forEach(([x, y]) => { P(x, y, OUTL); P(x + 1, y + 1, OUTL); P(x + 2, y + 1, OUTL); P(x + 3, y, OUTL); }); R(143, 94, 3, 1, OUTL); [133, 153].forEach((x) => R(x, 93, 3, 1, "#F2A9BC"));
        const br = Math.sin(t * 2.2) > 0 ? 1 : 0; poly(K, [[168, 78 - br], [198, 77 - br], [207, 97], [166, 97]], "#7FD8AE"); for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) R(176 + i * 7 + k * 2, 82 + k * 5 - br, 2, 2, "#FFFFFF"); poly(K, [[164, 77 - br], [171, 77 - br], [172, 97], [162, 97]], "#FFFFFF");
      });
    },
  };

  SC.show = {
    dur: 12.4, still: 11.8,
    build(svg, api) {
      const IN = 1.3, FU = 1.7, L1 = 2, LX = 3.9, T0 = 4.2, T1 = 5.2, SW0 = 5.4, SW1 = 6.7, LA = 6.7, LB = 7.8, UP = 8.2, SG = 8.6, SIT = 10, ALL = 10.4, N = "jim", PX = 104, PF = 121, PH = 103, PT = PF - PH;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 118); R(0, 0, SW, 113, "#EFF8FF"); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 113, "#DEEDFB"); box(6, 34, 30, 34, "#C29468"); K.vgrad(8, 36, 26, 30, "#BFE0F7", "#FFF9E2", 5); R(20, 36, 2, 30, "#C29468");
        /* the turntable */
        ell(K, PX, 130, 40, 5, "rgba(38,34,46,0.18)"); ell(K, PX, 126, 38, 6, OUTL); ell(K, PX, 125, 37, 5, "#8E949E"); ell(K, PX, 122, 38, 6, OUTL); ell(K, PX, 121, 37, 5, "#C9CFD6"); ell(K, PX, 121, 30, 3, "#DDE2E8"); const turnK = io(cl((t - T0) / (T1 - T0))), a = turnK * Math.PI; for (let i = 0; i < 6; i++) { const q = a + (i * Math.PI) / 3; if (Math.sin(q) > 0) P(Math.round(PX + Math.cos(q) * 35), Math.round(121 + Math.sin(q) * 4), OUTL); }
        /* light from the lens to the form */
        const wx = lerp(-40, 2, oc(cl((t - 0.1) / (IN - 0.1)))), up = io(cl((t - IN) / (FU - IN))), fx = Math.round(wx + 53), fy = Math.round(lerp(92, 62, up)), on1 = (t > L1 && t < LX) || t > ALL, front = a > Math.PI / 2, hw = Math.max(3, Math.round(Math.abs(Math.cos(a)) * 27)), LXp = front ? PX - 13 : PX - 8;
        if (on1) { K.rbox(fx - 19, fy - 24, 38, 48, "#FFE9A0", "#FFF3CF"); }
        /* the phone, as tall as a door: back first, then its screen */
        const x0 = PX - hw, w = hw * 2, all = t > ALL; if (front && hw > 20 && all) rbox(x0 - 3, PT - 3, w + 6, PH + 5, "#FFE9A0", "#FFF3CF"); rbox(x0, PT, w, PH, front ? "#3A3843" : "#6E7CA8"); R(x0 + 2, PT + 1, w - 4, 1, front ? "#6E6A7A" : "#A9B6DC");
        const lens = (x, y, r) => { const q = Math.max(1, Math.round((r * hw) / 27)); for (let d = -r; d <= r; d++) { const e = Math.round(q * Math.sqrt(1 - (d * d) / ((r + 0.3) * (r + 0.3)))); R(x - e, y + d, e * 2 + 1, 1, OUTL); } if (hw > 14) { pxDisc(K, x, y, r - 1, "#C9CFD6"); pxDisc(K, x, y, r - 3, OUTL); pxDisc(K, x - 1, y, 1, "#6C8EF5"); } };
        if (!front) { lens(Math.round(PX - (hw * 8) / 27), PT + 14, 8); if (hw > 14) { R(x0 + 4, PT + 34, w - 8, 1, "#5E6B96"); [0, 1, 2, 3, 4].forEach((i) => { const h = [3, 7, 11, 7, 3][i]; R(PX - 9 + i * 4, PT + 62 - h, 2, h * 2, "#A9B6DC"); }); } }
        else { const sw = Math.max(1, w - 8), sx = x0 + 4, sy = PT + 23, sh = PH - 41; R(sx, sy, sw, sh, "#FFFFFF"); if (hw > 14) { pxDisc(K, PX - 13, PT + 12, 6, OUTL); pxDisc(K, PX - 13, PT + 12, 5, "#C9CFD6"); pxDisc(K, PX - 13, PT + 12, 3, OUTL); pxDisc(K, PX - 14, PT + 12, 1, "#6C8EF5"); [0, 1, 2, 3, 4].forEach((i) => { const h = 1 + Math.round(Math.abs(Math.sin(t * 5 + i)) * 4); R(PX - 1 + i * 4, PT + 12 - h, 2, h * 2, MNT); }); }
          const cw = sw / 4, ch = sh / 5, sweep = all ? 2 : cl((t - SW0) / (SW1 - SW0)) * 1.6; for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { const p = (i + j * 0.25) / 4, lit = all || (sweep > p && sweep < p + 0.45); R(sx + i * cw, sy + j * ch, Math.ceil(cw), Math.ceil(ch), lit ? "#FFE08C" : j === 0 ? "#DCEEFF" : "#FFFFFF"); } for (let i = 1; i < 4; i++) R(sx + i * cw, sy, 1, sh, "#8E949E"); for (let j = 1; j < 5; j++) R(sx, sy + j * ch, sw, 1, "#8E949E"); if (hw > 14) [[0, 1, 5], [0, 2, 6], [0, 3, 4], [2, 1, 4], [2, 2, 5], [2, 3, 4], [3, 4, 5]].forEach(([i, j, l]) => R(sx + i * cw + 3, sy + j * ch + 5, l, 2, "#6C8EF5"));
          /* the plus button */
          if (hw > 14) { const bx = PX + 15, by = PT + PH - 10; pxDisc(K, bx, by, 6, OUTL); pxDisc(K, bx, by, 5, "#FFFFFF"); R(bx - 3, by, 7, 1, OUTL); R(bx, by - 3, 1, 7, OUTL); } }
        if (on1) { const k = t > ALL ? io(cl((t - ALL) / 0.3)) : io(cl((t - L1) / 0.3)); beam(K, [[LXp, PT + 11], [lerp(LXp, fx + 14, k), lerp(PT + 11, fy - 20, k)], [lerp(LXp, fx + 14, k), lerp(PT + 11, fy + 20, k)], [LXp, PT + 16]], "rgba(255,224,110,0.5)"); }
        /* the worker with the form */
        const bob = t < IN ? Math.floor(t * 8) % 2 : 0, WX = Math.round(wx), WY = 82 - bob; R(WX + 4, 145, 30, 2, "rgba(38,34,46,0.2)"); fig(K, N, WX, WY, 1); armW(K, N, [WX + 5, WY + 41], [WX + 6, WY + 51]);
        box(fx - 15, fy - 20, 30, 40, "#FFFFFF"); R(fx - 11, fy - 15, 16, 2, "#6C8EF5"); [0, 1, 2, 3].forEach((i) => { box(fx - 11, fy - 9 + i * 7, 4, 4, i === 1 ? "#BFF0D8" : "#FFFFFF"); R(fx - 4, fy - 8 + i * 7, [13, 10, 14, 9][i], 2, "#8E949E"); }); armW(K, N, [WX + 31, WY + 41], [fx - 14, fy + 15]);
        /* the laptop on short legs */
        const lx = Math.round(t < LB ? lerp(206, 143, oc(cl((t - LA) / (LB - LA)))) : 143), run = t > LA && t < LB, hop = run ? Math.floor(t * 9) % 2 : 0, st = io(cl((t - LB) / (UP - LB))) * (1 - io(cl((t - SIT) / 0.35))), sit = io(cl((t - SIT) / 0.35)), ly = Math.round(141 - hop - st * 12 + sit * 5);
        if (t > LA) { R(lx + 2, 146, 42, 2, "rgba(38,34,46,0.2)"); if (sit < 1) [lx + 8, lx + 33].forEach((x, i) => { const lift = run && Math.floor(t * 9) % 2 === i ? 2 : 0; rbox(x, ly - 1, 5, Math.max(3, 147 - ly - lift), "#8E949E"); }); poly(K, [[lx + 2, ly - 6], [lx + 43, ly - 6], [lx + 46, ly], [lx - 1, ly]], "#C9CFD6"); for (let i = 0; i < 8; i++) R(lx + 5 + i * 4.6, ly - 4, 3, 1, "#8E949E"); rbox(lx + 2, ly - 37, 42, 32, "#4B4F5E"); R(lx + 5, ly - 34, 36, 26, "#EDEFF4"); for (let i = 1; i < 4; i++) R(lx + 5 + i * 9, ly - 22, 1, 14, "#C9CFD6"); R(lx + 5, ly - 22, 36, 1, "#C9CFD6"); R(lx + 5, ly - 15, 36, 1, "#C9CFD6"); const e = t > SG + 0.2 && t < SIT ? -1 : -2, blink = Math.floor(t * 2) % 7 === 0; [lx + 16, lx + 27].forEach((x) => { R(x, ly - 31, 4, blink ? 1 : 5, OUTL); if (!blink) R(x + (e < -1 ? 0 : 1), ly - 31, 2, 2, "#FFFFFF"); }); }
        /* the phone's arm with the sign */
        const sg = io(cl((t - SG) / 0.35)); if (sg > 0) { const hx = PX + 27, hy = PT + 46; seg1(K, [hx, hy + 6], [lerp(hx, 146, sg), lerp(hy, 46, sg)], OUTL, 5); seg1(K, [hx - 2, hy + 6], [lerp(hx, 146, sg), lerp(hy, 46, sg)], "#6E7CA8", 3); pxDisc(K, Math.round(lerp(hx, 147, sg)), Math.round(lerp(hy, 46, sg)), 4, OUTL); pxDisc(K, Math.round(lerp(hx, 147, sg)), Math.round(lerp(hy, 46, sg)), 3, "#C9D7FF"); }
      }, (g) => {
        const A = mpl(g, "Live video", { size: 20, fill: "#FFE08C" }).g, B = mpl(g, "Share screen", { size: 20, fill: "#FFE08C" }).g, C = cardN(g, ["iOS and Android", "apps only"], 20, 192, 64); return (t) => { popPut(A, t, L1 + 0.1, 226, 118); popPut(B, t, SW0 + 0.1, 416, 40); popPut(C, t, SG + 0.2, 690, 150); };
      });
    },
  };

  SC.walk = {
    dur: 12.8, still: 12.2,
    build(svg, api) {
      const N = "phyllis", FY = 130, WAY = [[0, 2], [0.3, 2], [1.5, 28], [2.3, 28], [4.2, 110], [5, 110], [6.4, 164], [7.2, 164], [8.5, 222]], D1 = 1.7, D2 = 4.4, D3 = 6.6, FLY = [8.7, 8.95, 9.2], PG = 9.9, PG2 = 10.6, LB = 10.8, HM = [112, 40], GAP = 182, SC1 = 248;
      const wx = (t) => track(t, WAY), cam = (t) => Math.round(clampX(wx(t) - 50, 0, 160)), ph = (t) => [wx(t) + 53, FY - 24];
      const phK2 = (K, t, a, b) => { K.rbox(a - 5, b - 15, 11, 19, "#3A3843"); K.R(a - 3, b - 13, 7, 14, "#DCEEFF"); [0, 1, 2].forEach((i) => K.R(a - 2 + i * 2, b - 7 - (Math.floor(t * 6 + i) % 3), 1, 3 + (Math.floor(t * 6 + i) % 3) * 2, "#3FAF82")); };
      return pxStage(svg, api, (K0, t) => {
        const c = cam(t), K = { ...K0, R: (x, y, w, h, q) => K0.R(Math.round(x) - c, y, w, h, q), P: (x, y, q) => K0.P(Math.round(x) - c, y, q), box: (x, y, w, h, a, b) => K0.box(Math.round(x) - c, y, w, h, a, b), rbox: (x, y, w, h, a, b) => K0.rbox(Math.round(x) - c, y, w, h, a, b), vgrad: (x, y, w, h, a, b, s) => K0.vgrad(Math.round(x) - c, y, w, h, a, b, s), rows: (x, y, r, q) => K0.rows(Math.round(x) - c, y, r, q) }, { R, P, box, rbox } = K;
        /* the long room */
        K.vgrad(0, 0, 362, 104, "#EFFAF4", "#F7FCF3", 6); for (let x = 8; x < 362; x += 14) R(x, 0, 1, 99, "#DDF1E6"); R(0, 99, 362, 5, "#E2CBA3"); R(0, 99, 362, 1, "#FFF6E6"); R(0, 104, 362, 1, "#B9976F"); R(0, 105, 362, 45, "#D9B486"); for (let y = 111, k = 0; y < 150; y += 7, k++) { R(0, y, 362, 1, "#C9A57A"); for (let x = (k % 2) * 17 + 5; x < 362; x += 34) R(x, y + 1, 1, 6, "#C9A57A"); }
        /* the window with the crooked blind */
        box(88, 12, 48, 56, "#C29468"); K.vgrad(91, 15, 42, 50, "#BFE0F7", "#FFF9E2", 6); box(85, 67, 54, 4, "#DDB98D"); { const T = turn(112, 13, 11); for (let i = 0; i < 6; i++) { const y = 5 + i * 8; poly(K, [T(-20, y), T(20, y), T(20, y + 5), T(-20, y + 5)], i % 2 ? "#FFFFFF" : "#E4E8EF", "#8E949E"); } [-12, 12].forEach((x) => seg1(K, T(x, 2), T(x, 50), "#5F6570")); rbox(90, 9, 44, 6, "#8E949E"); R(91, 10, 42, 1, "#B8BEC6"); }
        /* a picture and a clock on the wall, over the table */
        box(152, 22, 40, 26, "#A37853"); K.vgrad(154, 24, 36, 22, "#DCEEFF", "#D3F5E4", 4); pxDisc(K, 180, 30, 3, "#FFCA54"); for (let i = 0; i < 7; i++) R(164 - 4 - i, 39 + i, 9 + i * 2, 1, "#7FD8AE");
        /* the scuff */
        [[232, 60, 250, 46], [238, 61, 260, 46], [246, 61, 265, 49]].forEach(([a, b, c2, d]) => { seg1(K, [a, b], [c2, d], "#8E949E", 3); seg1(K, [a + 3, b - 2], [c2 - 4, d + 3], "#5F6570", 1); });
        /* the door */
        box(324, 26, 34, 79, "#C29468"); box(328, 30, 26, 75, "#DDB98D"); [[332, 35, 18, 26], [332, 68, 18, 28]].forEach(([x, y, w, h]) => box(x, y, w, h, "#E6C79C", "#C29468")); pxDisc(K, 332, 64, 2, OUTL); pxDisc(K, 332, 64, 1, "#FFCA54");
        /* the light: from the phone to what it looks at */
        const x = wx(t), p = ph(t), walk = [[0.3, 1.5], [2.3, 4.2], [5, 6.4], [7.2, 8.5]].some(([a, b]) => t > a && t < b), bob = walk ? Math.floor(t * 7) % 2 : 0, end = t > FLY[0] - 0.1;
        const tx = track(t, [[0, 60], [0.3, 60], [1.5, HM[0]], [2.3, HM[0]], [4.1, GAP], [5.1, GAP], [6.4, SC1], [7.2, SC1], [8.4, 312]]), ty = track(t, [[0, 40], [2.3, 40], [4.1, 126], [5.1, 126], [6.4, 53], [8.4, 60]]); if (!end) { cone(K, [p[0] + 3, p[1] - 3], [tx, ty], 25, 21, "rgba(255,220,110,0.42)"); cone(K, [tx, ty], [tx, ty], 19, 16, "rgba(255,244,190,0.4)"); }
        /* the worker */
        const X = Math.round(x), Y = FY - 64 - bob, mv = io(cl((t - PG2) / 0.4)); R(X + 4, FY - 1, 30, 2, "rgba(38,34,46,0.2)"); if (t > PG2) phK2(K, t, lerp(X + 52, X - 6, mv), FY - 26); fig(K, N, X, Y, 1); if (walk) { const s = Math.floor(t * 7) % 2; R(X + (s ? 9 : 19), FY - 4 - bob, 9, 4 + bob, "#D9B486"); R(X + (s ? 9 : 19), FY - 5 - bob, 9, 1, OUTL); }
        const hx = lerp(X + 50, X - 5, mv), hy = FY - 19, phK = (a, b) => phK2(K, t, a, b);
        if (mv <= 0) armW(K, N, [X + 5, Y + 41], [X + 6, Y + 51]); else armW(K, N, [X + 5, Y + 41], [lerp(X + 6, X - 5, mv), lerp(Y + 51, FY - 24, mv)]); if (mv <= 0) { phK(hx + 2, hy - 1 - bob); armW(K, N, [X + 31, Y + 42], [hx, hy - bob]); }
        /* the page comes out of the phone */
        const k = io(cl((t - PG) / (PG2 - PG))); if (k > 0) { const w = Math.round(48 * k), h = Math.round(54 * k), cx = lerp(X + 52, X + 72, k), by = lerp(FY - 34, FY - 14, k); box(cx - w / 2, by - h, w, h, "#FFFFFF"); if (k > 0.95) { [0, 1, 2].forEach((i) => R(cx - 20, by - h + 17 + i * 16, 40, 1, "#6C8EF5")); } if (mv <= 0) phK(hx + 2, hy - 1); armW(K, N, [X + 31, Y + 42], [X + 50, FY - 19]); }
        /* the table in front: three chairs and a gap */
        const chair = (a, q, l) => { [a - 7, a + 5].forEach((z) => R(z, 136, 3, 14, OUTL)); rbox(a - 9, 116, 19, 22, q); R(a - 7, 118, 15, 1, l); rbox(a - 6, 121, 13, 9, l, q); }; R(136, 146, 92, 3, "rgba(38,34,46,0.18)"); [140, 220].forEach((z) => box(z, 118, 5, 30, "#A37853")); box(134, 111, 96, 7, "#DDB98D"); R(135, 112, 94, 1, "#EED3AC"); [[146, 107], [190, 107]].forEach(([a, b]) => { box(a, b, 12, 4, "#FFFFFF"); });
        chair(151, "#8FC3F7", "#DCEEFF"); chair(213, "#8FC3F7", "#DCEEFF"); chair(236, "#8FC3F7", "#DCEEFF"); if (t > 3.8 && t < 8) for (let i = 0; i < 9; i++) { [[GAP - 9 + i * 2, 118], [GAP - 9 + i * 2, 147]].forEach(([a, b]) => { if (i % 2 === 0) R(a, b, 2, 1, "#83603F"); }); }
      }, (g) => {
        const L = [["broken", D1, 112, 30], ["missing", D2, GAP, 131], ["marked", D3, SC1, 42]].map(([s, a, x, y], i) => ({ g: mpl(g, s, { size: 20, fill: "#FFE08C" }).g, a, x, y, i })), H = mpl(g, "the list", { size: 22, fill: "#BFF0D8" }).g;
        return (t) => {
          const c = cam(t), X = Math.round(wx(t)); L.forEach((l) => { const k = io(cl((t - FLY[l.i]) / 0.5)), sx = Math.max((l.x - c) * 4, -60), sy = l.y * 4; if (t < FLY[l.i]) { const d = cl((t - l.a) / 0.3); see(l.g, d > 0 ? 1 : 0); put(l.g, (l.x - c) * 4, sy - (1 - oc(d)) * 60, 1, 1); } else if (k < 1) { see(l.g, 1); const p = qb([sx, sy], l.i === 1 ? [(X + 34 - c) * 4, 570] : [(X + 62 - c) * 4, 50], [(X + 52 - c) * 4, (FY - 30) * 4], k), z = 1 - k * 0.7; put(l.g, p[0], p[1], z, z); } else { const q = pop(t, PG2 - 0.1 + l.i * 0.12); see(l.g, q > 0 ? 1 : 0); put(l.g, (X + 72 - c) * 4 - 26, (FY - 14 - 54 + 10.5 + l.i * 16) * 4, 0.86 * (q || 0.01), 0.86 * (q || 0.01)); } });
          popPut(H, t, LB, (X + 72 - c) * 4, 208);
        };
      });
    },
  };

  SC.screw = {
    dur: 13.4, still: 12.9,
    build(svg, api) {
      const N = "kevin", FL = [[0.4, 1.1], [2, 2.7], [3.4, 4.1]], SC2 = [[1.1, 1.5], [0, 0], [4.1, 4.5]], TK = [1.6, 3, 4.6], ZI = 5, ZI2 = 5.7, SK = 5.8, ZO = 7.3, ZO2 = 7.9, F0 = 8.1, F1 = 8.7, PU = 9, W0 = 9.15, W1 = 10.1, G0 = 10.5, G1 = 11.2, OK = 11.5, SX = 114, SY = 90, SW3 = [76, 104];
      const zoom = (t) => io(cl((t - ZI) / (ZI2 - ZI))) * (1 - io(cl((t - ZO) / (ZO2 - ZO)))), Z = (t) => 1 + zoom(t) * 2, fo = (t) => { const k = zoom(t); return (x, y) => [(x - SW3[0]) * Z(t) + lerp(SW3[0], 100, k), (y - SW3[1]) * Z(t) + lerp(SW3[1], 84, k)]; };
      const LEG = [[-12, -8, -16, 17], [0, -8, 0, 17], [12, -8, 16, 17]], ORD = [2, 1, 0];
      return pxStage(svg, api, (K0, t) => {
        const f = fo(t), K = Z(t) === 1 ? K0 : pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = f(x, y), b = f(x + w, y + h), X = Math.round(a[0]), Y = Math.round(a[1]); K0.R(X, Y, Math.round(b[0]) - X, Math.round(b[1]) - Y, this.fillStyle); } }), { R, P, box, rbox } = K;
        pxRoom(K, 122); R(0, 0, SW, 117, "#FFF8E6"); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 117, "#F8EBC9"); box(8, 12, 38, 46, "#C29468"); K.vgrad(10, 14, 34, 42, "#BFE0F7", "#FFF9E2", 5); R(26, 14, 2, 42, "#C29468"); R(10, 35, 34, 2, "#C29468");
        /* the board with three boxes */
        box(134, 16, 60, 50, "#A37853"); R(135, 17, 58, 1, "#C29468"); box(137, 19, 54, 44, "#FFFFFF"); [0, 1, 2].forEach((i) => { const y = 22 + i * 14, on = t > TK[i], k = pop(t, TK[i]); box(141, y, 11, 11, on ? "#BFF0D8" : "#FFFFFF"); if (on && k > 0.6) K.rows(143, y + 3, TK2, GRN); if (i !== 1 || t < G0 + 0.45) R(157, y + 5, 28, 2, "#C9CFD6"); });
        /* the worker, behind the table */
        const lookD = t < ZO ? (t > ZI ? 1 : 1) : t < PU ? 1 : t < W1 ? 1 : t < G0 ? -1 : 1, WX = 48, WY = 43, wob = t > W0 && t < W1 ? Math.sin((t - W0) * 15) * 7 * (1 - (t - W0) / (W1 - W0)) : 0; fig(K, N, WX, WY, lookD); if (t > W0 + 0.1 && t < G0) { R(WX + 14, WY + 25, 9, 6, tint(N, 8, 10)); rbox(WX + 15, WY + 26, 6, 5, "#83403F"); } else if (t > OK) laughS(K, N, WX, WY);
        /* the table: a deep top, then its front */
        box(3, 97, 194, 21, "#DDB98D"); R(4, 98, 192, 1, "#EED3AC"); R(4, 113, 192, 4, "#C29468"); R(4, 112, 192, 1, OUTL); R(8, 146, 184, 3, "rgba(38,34,46,0.18)"); [10, 180].forEach((x) => box(x, 117, 10, 31, "#A37853")); box(20, 117, 160, 8, "#A37853");
        /* the phone on its stand */
        rbox(160, 106, 22, 4, "#8E949E"); poly(K, [[168, 106], [174, 106], [176, 98], [166, 98]], "#8E949E"); rbox(162, 76, 18, 27, "#3A3843"); R(164, 80, 14, 19, "#EAF6FF"); pxDisc(K, 171, 78, 1, "#8FA9F8"); [0, 1, 2, 3, 4].forEach((i) => { const h = 2 + Math.round(Math.abs(Math.sin(t * 5 + i * 1.3)) * 5); R(165 + i * 3, 89 - h, 1, h * 2, "#3FAF82"); });
        /* the stool: first upside down, then it turns over */
        const fl = io(cl((t - F0) / (F1 - F0))), jump = Math.sin(fl * Math.PI) * 10, deg = 180 * (1 - fl) + wob, base = 107, cy = base - 17 - jump, T = turn(SX + (wob ? wob * 0.3 : 0), cy, deg), fin = (i) => t > FL[i][1], okS2 = t > G1; ell(K, SX, 107, 22, 2, "rgba(38,34,46,0.2)");
        const leg = (K, a, b, c, d, T2) => { seg1(K, T2(a, b), T2(c, d), OUTL, 6); seg1(K, T2(a, b), T2(c, d), "#8FC3F7", 4); };
        [1, 0, 2].forEach((q) => { const i = ORD.indexOf(q); if (fin(i)) { const [a, b, c, d] = LEG[q], loose = i === 1 && !okS2 ? 1 : 0; leg(K, a + loose, b, c + loose * 3, d - loose * 2, T); } }); poly(K, [T(-20, -17), T(20, -17), T(22, -13), T(20, -9), T(-20, -9), T(-22, -13)], "#FFCA54"); seg1(K, T(-18, -15), T(18, -15), "#FFE9A0");
        [0, 1, 2].forEach((q) => { const i = ORD.indexOf(q), p = T(LEG[q][0] * 0.98, -6).map(Math.round); if (fin(i)) { const has = i === 1 ? okS2 : t > SC2[i][1]; if (has) { pxDisc(K, p[0], p[1], 2, OUTL); R(p[0] - 1, p[1] - 1, 3, 3, "#C9CFD6"); P(p[0], p[1], OUTL); } else { pxDisc(K, p[0], p[1], 2, OUTL); P(p[0], p[1], "#FFFFFF"); } } });
        /* spare legs and screws lie on the table */
        [0, 1, 2].forEach((i) => { if (t < FL[i][0]) { const y = 100 + i * 4; seg1(K, [10 + i, y], [34 + i, y], OUTL, 5); seg1(K, [10 + i, y], [34 + i, y], "#8FC3F7", 3); } });
        const screw = (x, y, lit) => { x = Math.round(x); y = Math.round(y); rbox(x - 7, y - 3, 5, 7, lit ? "#FFCA54" : "#C9CFD6"); R(x - 6, y - 2, 1, 5, "#FFFFFF"); R(x - 2, y - 2, 9, 5, OUTL); R(x - 2, y - 1, 8, 3, lit ? "#FFE08C" : "#C9CFD6"); [0, 2, 4, 6].forEach((d) => R(x - 1 + d, y - 1, 1, 3, lit ? "#C99A2E" : "#8E949E")); R(x + 7, y, 1, 1, OUTL); };
        if (t < SC2[0][0]) screw(50, 102, 0); if (t < SC2[2][0]) screw(61, 108, 0); const lit = t > ZI + 0.3 && t < G1; if (t < G0) { screw(SW3[0], SW3[1], lit); if (lit && t < ZO2) { const q = Math.floor(t * 5) % 3, L = [[-11, -7], [12, -6], [-10, 7], [11, 7], [0, -9]]; L.forEach(([a, b], i) => { if ((i + q) % 3) { const x = SW3[0] + a, y = SW3[1] + b; R(x, y - 1, 1, 3, "#FFFFFF"); R(x - 1, y, 3, 1, "#FFFFFF"); } }); } }
        /* hands: they fit a leg, turn a screw, push, and put the last one in */
        const S1 = [WX + 31, WY + 42], S0 = [WX + 5, WY + 42], rest0 = [WX - 11, 104], rest1 = [WX + 43, 101]; let a0 = rest0, a1 = rest1, hold = null;
        FL.forEach(([a, b], i) => { const q = ORD[i], J = turn(SX, base - 17, 180)((LEG[q][0] + LEG[q][2]) / 2, 5), st = [22, 100 + i * 4]; const g = cl((t - a + 0.3) / 0.3), k = io(cl((t - a) / (b - a))), back = io(cl((t - b) / 0.3)); if (t > a - 0.3 && t < a) a0 = [lerp(rest0[0], st[0], io(g)), lerp(rest0[1], st[1], io(g))]; if (t >= a && t <= b) { const p = qb(st, [70, 84], J, k), an = lerp(0, 90 + (q - 1) * 9, k); hold = [p, an]; if (k < 0.5) a0 = p; else a1 = p; } if (t > b && t < SC2[i][1] + 0.01 && i !== 1) { const s = SC2[i], u = io(cl((t - s[0]) / 0.2)), from = i === 0 ? [50, 102] : [61, 108], to = turn(SX, base - 17, 180)(LEG[q][0], -6), p = [lerp(J[0], to[0], u), lerp(J[1], to[1] - 3, u)]; a1 = p; R(p[0] - 1, p[1] - 8, 3, 6, "#C9CFD6"); } if (t > b && back < 1 && i === 1) a1 = [lerp(J[0], rest1[0], back), lerp(J[1], rest1[1], back)]; });
        if (hold) { const T3 = turn(hold[0][0], hold[0][1], hold[1]); seg1(K, T3(-12, 0), T3(12, 0), OUTL, 6); seg1(K, T3(-12, 0), T3(12, 0), "#8FC3F7", 4); }
        if (t > F0 - 0.25 && t < F1 + 0.15) { const u = io(cl((t - F0 + 0.25) / 0.25)); a1 = [lerp(rest1[0], SX - 21, u), lerp(rest1[1], cy - 2 + 4, u)]; }
        let point = 0; if (t > PU - 0.25 && t < W1) { const u = io(cl((t - PU + 0.25) / 0.25)) * (1 - io(cl((t - PU - 0.5) / 0.3))); a1 = [lerp(rest1[0], SX - 27, u), lerp(rest1[1], 78, u)]; point = u > 0.6 ? 1 : 0; }
        if (t > W1 + 0.1 && t < G0) { const u = io(cl((t - W1 - 0.1) / (G0 - W1 - 0.1))); a1 = [lerp(rest1[0], SW3[0] + 4, u), lerp(rest1[1], SW3[1] - 3, u)]; } if (t >= G0 && t < G1) { const u = io(cl((t - G0) / (G1 - G0))), e = T(LEG[1][0], -6), p = qb([SW3[0] + 4, SW3[1] - 3], [92, 84], [e[0] - 5, e[1] + 2], u); a1 = p; screw(p[0] + 6, p[1] - 2, 1); } if (t >= G1 && t < G1 + 0.35) { const u = io(cl((t - G1) / 0.35)), e = T(0, -6); a1 = [lerp(e[0] - 5, rest1[0], u), lerp(e[1] + 2, rest1[1], u)]; }
        armW(K, N, S0, a0); armW(K, N, S1, a1); if (point) rbox(Math.round(a1[0]) + 3, Math.round(a1[1]) - 2, 6, 3, tint(N, 8, 10));
        if (t > OK - 0.2 && t < OK + 0.7) [[-28, -8], [27, -8], [-27, 8], [28, 8]].forEach(([a, b], i) => { const d = Math.floor((t - OK) * 8) % 2; R(SX + a, 88 + b - d, 2, 2, GRN); });
      }, (g) => {
        const A = pl(g, 656, 34, "one step at a time", { size: 20 }), B = mpl(g, "skipped", { size: 24, fill: "#FFE08C" }).g, C = mpl(g, "check it yourself", { size: 22, fill: "#BFF0D8" }).g;
        return (t) => { see(A.g, 1 - cl(zoom(t) * 4)); const m = io(cl((t - G0) / 0.6)), f = fo(t)(SW3[0], SW3[1]), s = 0.84, p = pop(t, SK), near = [f[0] * 4, (f[1] + 16 + zoom(t) * 9) * 4]; see(B, p > 0 ? 1 : 0); const x = lerp(near[0], 172 * 4, m), y = lerp(near[1], 41.5 * 4, m), z = lerp(1, s, Math.max(m, 1 - zoom(t))); put(B, x, y, (p || 0.01) * z, (p || 0.01) * z); popPut(C, t, OK, 400, 548); };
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
