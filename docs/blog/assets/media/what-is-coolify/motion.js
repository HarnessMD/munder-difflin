/* Bright coded scenes for "Coolify: free, and it needs you". Vanilla JS, no library.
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
  /* a cast member at its own size, 18 wide and 32 high, with arms that reach a point */
  const small = (K, n, x, y, d = 0) => { x = Math.round(x); y = Math.round(y); K.agent(n, x, y, 32); if (d) look(K, x, y, d, 1); };
  const arm1 = (K, n, a, b) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, tint(n, 6, 21), 3); K.rbox(Math.round(b[0]) - 2, Math.round(b[1]) - 2, 5, 5, tint(n, 8, 10)); };
  /* a fluffy shape: ellipses with a rim of small tufts, one outline round all of them. parts: [cx, cy, rx, ry, tufts, tuft size] */
  const fluff = (K, parts, c, line = OUTL) => { const D = parts.map(([x, y, rx, ry, n, r]) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + 0.2; return [Math.round(x + Math.cos(a) * (rx - r + 1)), Math.round(y + Math.sin(a) * (ry - r + 1)), r]; })); if (line) { D.forEach((d) => d.forEach(([x, y, r]) => pxDisc(K, x, y, r + 1, line))); } parts.forEach(([x, y, rx, ry, n, r]) => ell(K, Math.round(x), Math.round(y), rx - r + 1, ry - r + 1, c)); D.forEach((d) => d.forEach(([x, y, r]) => pxDisc(K, x, y, r, c))); };
  /* a sack of dog food with a bone on it: x its middle, f its foot */
  const sack = (K, x, f) => { x = Math.round(x); f = Math.round(f); K.rbox(x - 13, f - 34, 27, 34, "#A9D2FA"); K.R(x - 12, f - 33, 25, 5, "#6C8EF5"); K.R(x - 12, f - 28, 25, 1, OUTL); K.R(x - 11, f - 27, 2, 24, "#DCEEFF"); const y = f - 14; [[-7, -2], [-7, 2], [7, -2], [7, 2]].forEach(([a, b]) => pxDisc(K, x + a, y + b, 2, "#FFFFFF")); K.R(x - 7, y - 1, 15, 3, "#FFFFFF"); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Coolify: free, and it needs you", (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, FL = 112, X = 166, hb = Math.sin(w4 * 2) > 0 ? 1 : 0, wag = Math.sin(w4 * 4), CR = "#FFF1D6", CS = "#EBD3A8", BR = "#B98B62", BD = "#96694A";
        hall(K, AW, AH, FL, "#EAF5FF", "#FFFDF6", "#D9EAF8"); R(0, 0, AW, 4, "#FFFFFF"); R(0, 4, AW, 1, "#D5E3F0");
        /* the office: two windows, light on the floor */
        pane(K, 16, 11, 56, 36); R(12, 47, 64, 3, "#DDB98D"); pane(K, 248, 11, 56, 36); R(244, 47, 64, 3, "#DDB98D");
        ell(K, X, 142, 66, 3, SHD); ell(K, 288, 141, 16, 2, SHD); ell(K, 62, 144, 20, 2, SHD);
        /* the tail, wagging behind it */
        { const p = spline([[X + 30, 122], [X + 52, 116], [X + 62 + wag * 3, 100], [X + 58 + wag * 6, 82]]); [[OUTL, 8], [CR, 7]].forEach(([c, r]) => p.forEach((q, i) => pxDisc(K, Math.round(q[0]), Math.round(q[1]), Math.max(3, r - (i < p.length * 0.75 ? 0 : 1) - (i % 5 === 0 ? 1 : 0)), c))); }
        /* the body, the hind feet */
        fluff(K, [[X, 101, 46, 37, 24, 6]], CR); [-1, 1].forEach((d) => { ell(K, X + d * 31, 125, 14, 17, CS); ell(K, X + d * 31, 127, 13, 17, "#F6E4C2"); [[-26, 84], [-34, 94], [-30, 104]].forEach(([a, b]) => { R(X - d * a, b, 4, 1, CS); R(X - d * a + 1, b + 1, 2, 1, CS); }); });
        [-1, 1].forEach((d) => { ell(K, X + d * 38, 135, 17, 8, OUTL); ell(K, X + d * 38, 135, 16, 7, CR); [-5, 1, 7].forEach((q) => R(X + d * 38 + q - 1, 137, 1, 5, CS)); });
        /* the front legs with their paws */
        [-1, 1].forEach((d) => { rbox(X + d * 15 - 9, 100, 19, 38, CR); R(X + d * 15 - 8, 99, 17, 6, CR); ell(K, X + d * 15, 137, 12, 6, OUTL); ell(K, X + d * 15, 137, 11, 5, "#FFFBF0"); [-4, 3].forEach((q) => R(X + d * 15 + q, 138, 1, 4, "#C9AE82")); });
        fluff(K, [[X, 98, 24, 13, 12, 4]], "#FFFBF0", null);
        /* the head */
        const Y = 48 + hb; fluff(K, [[X, Y, 38, 32, 22, 6], [X, Y - 27, 12, 8, 7, 4]], CR);
        /* a brown patch round one eye, the snout */
        ell(K, X + 16, Y - 1, 12, 12, BR); ell(K, X + 16, Y - 6, 10, 9, BR);
        { const mo = 3 + (Math.sin(w4 * 4) > 0 ? 1 : 0); ell(K, X, Y + 25, 9, 6, OUTL); ell(K, X, Y + 25, 8, 5, "#7A4A5C"); rbox(X - 5, Y + 22, 11, 13 + mo, "#F7A8C4"); R(X, Y + 23, 1, 9 + mo, "#E388AA"); }
        [-1, 1].forEach((d) => { ell(K, X + d * 8, Y + 15, 11, 8, "#FFFFFF"); }); ell(K, X, Y + 11, 13, 7, "#FFFFFF");
        [-1, 1].forEach((d) => { for (let i = 0; i < 13; i++) R(X + d * (1 + i), Y + 20 + Math.round(Math.sin((i / 12) * Math.PI) * 3), 1, 2, OUTL); }); R(X, Y + 13, 1, 8, OUTL); [[-12, 14], [-9, 17], [12, 14], [9, 17]].forEach(([a, b]) => R(X + a, Y + b, 1, 1, "#C9AE82"));
        ell(K, X, Y + 9, 7, 4, OUTL); R(X - 4, Y + 6, 4, 2, "#6B6478");
        /* eyes that look down at the founder */
        const bl = t > 3.2 && t < 3.4; [-1, 1].forEach((d) => { const ex = X + d * 16, ey = Y - 2; if (bl) R(ex - 4, ey + 1, 9, 2, OUTL); else { pxDisc(K, ex, ey, 6, OUTL); R(ex - 4, ey - 4, 3, 3, "#FFFFFF"); R(ex + 1, ey + 2, 2, 2, "#FFFFFF"); } R(ex - 4 + d, ey - 11, 8, 2, d > 0 ? BD : "#C9AE82"); });
        /* floppy ears */
        [-1, 1].forEach((d) => { const f = Math.round(Math.max(0, wag) * 1.5), q = [[24, -28], [36, -24], [45, -6], [47 + f, 14], [42 + f, 25], [34, 24], [31, 8], [27, -10]].map(([a, b]) => [X + d * a, Y + b]); poly(K, q, BR); const z = [[35, -18], [41, -4], [43 + f, 13], [40 + f, 19], [37, 8], [33, -8]].map(([a, b]) => [X + d * a, Y + b]); poly(K, z, BD, null); });
        /* the big blue bow with its tag, the word is set on top */
        [-1, 1].forEach((d) => { poly(K, [[X + d * 3, 91], [X + d * 20, 80], [X + d * 32, 82], [X + d * 32, 101], [X + d * 20, 103], [X + d * 3, 96]], BLU); poly(K, [[X + d * 6, 92], [X + d * 20, 84], [X + d * 20, 88]], "#A9BFFF", null); R(X + d * 14 - 3, 93, 7, 2, "#4F6FD8"); }); rbox(X - 6, 87, 13, 13, "#4F6FD8"); R(X - 4, 89, 8, 3, "#8FA9FA");
        R(X, 100, 1, 5, OUTL); rbox(X - 25, 104, 51, 20, "#FFFFFF"); R(X - 24, 105, 49, 1, "#E4EAF4"); pxDisc(K, X, 107, 1, OUTL);
        /* the founder, very small: a lamp on the head, a towel, a bowl under the arm, a brush */
        { const n = "jim", x = 42, y = 81, br = Math.sin(w4 * 3) * 3, h = [x + 46, y + 36 + br]; fig(K, n, x, y, 1, 1); smile(K, n, x, y);
          rbox(x + 2, y + 5, 32, 6, BLU); R(x + 3, y + 6, 30, 1, "#A9BFFF"); rbox(x + 11, y + 1, 14, 13, "#DCE5F2"); pxDisc(K, x + 18, y + 7, 5, OUTL); pxDisc(K, x + 18, y + 7, 4, "#FFE08C"); R(x + 16, y + 5, 2, 2, "#FFFFFF"); [[18, -5, 0, -4], [8, -2, -3, -3], [28, -2, 3, -3]].forEach(([a, b, c, d]) => seg1(K, [x + a, y + b], [x + a + c, y + b + d], "#FFCA54", 2));
          /* the bowl sits on the hip, the arm goes round it */
          poly(K, [[x - 15, y + 46], [x + 7, y + 46], [x + 4, y + 58], [x - 12, y + 58]], "#B69CFF"); rbox(x - 17, y + 43, 26, 5, "#E6DEFF"); R(x - 11, y + 51, 12, 2, "#E6DEFF"); arm2(K, n, [x + 5, y + 43], [x + 1, y + 50], [x - 5, y + 58]);
          /* the towel */
          rbox(x + 22, y + 35, 10, 24, "#FFFFFF"); R(x + 23, y + 40, 8, 3, MNT); R(x + 23, y + 46, 8, 3, MNT); R(x + 23, y + 52, 8, 3, MNT); R(x + 21, y + 35, 12, 2, OUTL); R(x + 22, y + 35, 10, 1, "#FFFFFF");
          armW(K, n, [x + 33, y + 46], h); seg1(K, [h[0] + 3, h[1] - 2], [h[0] + 13, h[1] - 9], OUTL, 5); seg1(K, [h[0] + 3, h[1] - 2], [h[0] + 13, h[1] - 9], "#DDB98D", 3); const b = [h[0] + 18, h[1] - 13]; seg1(K, [b[0] - 5, b[1] + 9], [b[0] + 4, b[1] - 9], OUTL, 7); seg1(K, [b[0] - 5, b[1] + 9], [b[0] + 4, b[1] - 9], "#DDB98D", 5); for (let i = 0; i < 5; i++) seg1(K, [b[0] - 1 + i * 2, b[1] + 8 - i * 4], [b[0] + 4 + i * 2, b[1] + 11 - i * 4], OUTL, 1); }
        /* the first sack stands there, a small agent brings the second one */
        sack(K, 250, 142); { const st = Math.floor(t * 4) % 2, cx = 288, f = 140; robo(K, cx, f, SK, { d: -2, happy: 0, step: st + 1, aL: [cx - 12, f - 48 - st], aR: [cx + 13, f - 48 - st] }); sack(K, cx, f - 47 - st); [[-13, 1], [14, 1]].forEach(([a]) => { pxDisc(K, cx + a, f - 48 - st, 3, OUTL); pxDisc(K, cx + a, f - 48 - st, 2, SK.l); }); }
      }, (g) => { txt(g, 499, 361, "free", { "text-anchor": "middle", "font-size": 46, "font-weight": 700, fill: OUTL }); });
    },
  };
  /* legs in dark trousers from the hip to a foot, for a wide stand */
  const leg = (K, a, b) => { const e = [(a[0] + b[0]) / 2 + (b[0] - a[0]) * 0.08, (a[1] + b[1]) / 2 - 2]; [[OUTL, 10], ["#3E4A66", 8]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); };
  /* a rowing boat from the side: back rim first, then the front over whoever sits in it. x its middle, y its rim */
  const boatB = (K, x, y, c) => { x = Math.round(x); y = Math.round(y); poly(K, [[x - 35, y - 3], [x - 28, y - 5], [x + 28, y - 5], [x + 35, y - 3], [x + 28, y + 5], [x - 28, y + 5]], c[2]); };
  const boatF = (K, x, y, c, t) => { x = Math.round(x); y = Math.round(y); poly(K, [[x - 37, y - 4], [x - 29, y], [x + 29, y], [x + 37, y - 4], [x + 28, y + 16], [x - 28, y + 16]], c[0]); for (let i = 0; i < 62; i++) R0(K, x - 31 + i, y + 2, c[1]); [[OUTL, 3], ["#F2DDBD", 1]].forEach(([q, w]) => { seg1(K, [x - 37, y - 4], [x - 29, y], q, w); seg1(K, [x - 29, y], [x + 29, y], q, w); seg1(K, [x + 29, y], [x + 37, y - 4], q, w); }); for (let i = 0; i < 15; i++) { const a = x - 34 + i * 5, w = Math.sin(t * 3 + i) > 0 ? 0 : 1; ell(K, a, y + 17 + w, 3, 1, "#FFFFFF"); } };
  const R0 = (K, x, y, c) => K.R(x, y, 1, 1, c);
  /* an oar from its grip a to its blade b */
  const oar = (K, a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], m = [b[0] - u[0] * 11, b[1] - u[1] * 11]; seg1(K, a, b, OUTL, 4); seg1(K, a, b, "#DDB98D", 2); seg1(K, m, b, OUTL, 8); seg1(K, m, b, "#FFF3CC", 6); };
  /* a mint cap with a peak on the head of an agent */
  const cap = (K, cx, foot, d) => { cx = Math.round(cx); foot = Math.round(foot); K.rbox(cx - 12, foot - 45, 25, 8, MNT); K.R(cx - 10, foot - 47, 21, 3, OUTL); K.R(cx - 9, foot - 46, 19, 3, MNT); K.R(cx - 8, foot - 45, 8, 2, "#D3F6E5"); K.R(cx - 12, foot - 40, 25, 2, MND); K.rbox(d < 0 ? cx - 21 : cx + 9, foot - 40, 13, 4, MND); };
  SC.boats = {
    dur: 15.8, still: 14.4,
    build(svg, api) {
      const L = { a: "dashboard", b: "your server", c: "Coolify Cloud" };
      const n = "jim", CX = 100, W1 = 4.2, S0 = 4, S1 = 5.6, J0 = 5.7, J1 = 6.4, O0 = 6.9, O1 = 7.4, M0 = 7.6, M1 = 8.6, G0 = 8.8, G1 = 11.6, K0 = 9, K1 = 11, B1C = ["#B69CFF", "#E6DEFF", "#CDB8FF"], B2C = ["#8FC3F7", "#DCEEFF", "#A9D2FA"];
      const where = (t) => { const D = lerp(37, 58, mov(t, 0.5, W1)), wob = t < O0 ? cl((O0 - t) / 0.8) : 0, th = t * 2.1, g = mov(t, G0, G1), o = mov(t, G0, G0 + 1.6); return { D, x1: lerp(CX - D, 92, g), y1: lerp(105 + Math.sin(th) * 4 * wob, 64, g) + Math.sin(t * 2.4) * 0.8, x2: lerp(CX + D, 153, o), y2: lerp(105 - Math.sin(th) * 4 * wob, 116, o) + Math.sin(t * 2.4 + 2) * 0.8, wob }; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K, q = where(t), HY = 38;
        /* sky, the far bank with the office, the lake */
        K.vgrad(0, 0, SW, HY, "#BFE3FA", "#F3FBFF", 6); pxDisc(K, 20, 14, 9, "#FFF3CC"); pxDisc(K, 20, 14, 7, "#FFE08C"); [[120, 11], [44, 8]].forEach(([x, y], i) => { const a = x + Math.round(t * 0.5); ell(K, a, y, 11, 3, "#FFFFFF"); ell(K, a - 3, y - 3, 6, 3, "#FFFFFF"); });
        for (let x = 0; x < SW; x += 9) ell(K, x, HY - 2, 8, 5 + ((x * 7) % 4), "#BFF0D8"); R(0, HY - 2, SW, 4, "#9FE3C4");
        box(146, 18, 44, 20, "#FFF6DE"); R(144, 15, 48, 4, OUTL); R(145, 16, 46, 2, "#CDB8FF"); [0, 1, 2, 3].forEach((i) => { box(150 + i * 10, 23, 7, 8, "#8FC3F7"); R(151 + i * 10, 24, 2, 2, "#FFFFFF"); });
        K.vgrad(0, HY + 2, SW, 150 - HY - 2, "#CDEBFB", "#9BD3F5", 7); for (let i = 0; i < 26; i++) { const y = 46 + i * 4, x = ((i * 53 + Math.round(t * 3)) % 220) - 12; R(x, y, 8 + (i % 4) * 3, 1, i % 3 ? "#E6F6FF" : "#84C5EE"); }
        /* a whirl round the pair while it only turns on the spot */
        if (q.wob > 0) for (let r = 0; r < 2; r++) for (let i = 0; i < 40; i++) { if ((i % 10) > 5) continue; const a = (i / 40) * Math.PI * 2 + t * 2.1, rx = 92 - r * 26, ry = 25 - r * 7; const y = 121 + Math.sin(a) * ry; R(Math.round(CX + Math.cos(a) * rx) - 2, Math.round(y), 5, 2, "#FFFFFF"); }
        /* the straight line the first boat leaves behind it */
        if (t > G0 + 0.2) { const e = [q.x1 - 30, q.y1 + 17], s0 = [12, 122]; const N = Math.max(2, Math.round((e[0] - s0[0]) / 1.9)); for (let i = 0; i <= N; i++) { if (i % 3 === 2) continue; const u = i / N, x = lerp(s0[0], e[0], u), y = lerp(s0[1], e[1], u); [[0, 0], [9, 3]].forEach(([a, b]) => R(Math.round(x) + a, Math.round(y) + b, 3, 2, "#FFFFFF")); } }
        const own = t < M0 ? 0 : t < M1 ? 1 : 2, m = mov(t, M0, M1);
        /* where the owner stands: between the boats, then on the seat of the second one */
        const f1 = [q.x1 + 22, q.y1 + 4], f2 = [q.x2 - 22, q.y2 + 4], half = (f2[0] - f1[0]) / 2, hip = Math.sqrt(Math.max(200, 41 * 41 - (half - 7) * (half - 7))), rk = Math.sin(t * 5), stX = (f1[0] + f2[0]) / 2 - 18, stY = (f1[1] + f2[1]) / 2 - hip - 53, siX = q.x2 - 20, siY = q.y2 - 48;
        const x = own === 0 ? stX : lerp(stX, siX, m), y = own === 0 ? stY : lerp(stY, siY, m) - Math.sin(m * Math.PI) * 6, rower = t > J1;
        /* the swimmer comes along the far side and climbs in from behind */
        if (t > S0 && t < J1) { const sw = mov(t, S0, S1), j = run1(t, J0, J1), rx = q.x1 - 6, rf = q.y1 + 13, wl = Math.round(lerp(94, q.y1 - 7, sw)), px = lerp(-18, rx, sw), py = t < J0 ? wl + 22 + Math.sin(t * 6) : lerp(wl + 22, rf, io(j)) - Math.sin(j * Math.PI) * 17, st = Math.sin(t * 9), Q = clip(K, 0, 0, SW, t < J0 ? wl : Math.round(q.y1) + 3);
          robo(Q, px, py, YE, { d: 2, happy: 1, aL: t < J0 ? [px - 17, wl - 4 + st * 3] : [px - 14, py - 24], aR: t < J0 ? [px + 18, wl - 4 - st * 3] : [px + 14, py - 24] }); cap(Q, px, py, 1); if (t < J0) { for (let i = 0; i < 9; i++) ell(K, Math.round(px - 20 + i * 5), wl + (i % 2), 3, 1, "#FFFFFF"); [[24, -6], [28, -2], [-25, -4]].forEach(([a, b], i) => { if ((Math.floor(t * 8) + i) % 2) R(px + a, wl + b, 2, 2, "#FFFFFF"); }); } }
        /* the first boat with its rower */
        boatB(K, q.x1, q.y1, B1C);
        const rs = t > G0 ? Math.sin(t * 4.2) : 0, rx = q.x1 - 6, rf = q.y1 + 13;
        if (rower) { const got = mov(t, O0, O1); const h1 = [lerp(rx - 13, rx - 15 + rs * 2, got), lerp(rf - 9, rf - 13, got)], h2 = [lerp(rx + 13, rx - 4 + rs * 2, got), lerp(rf - 9, rf - 17, got)]; robo(K, rx, rf, YE, { d: 2, happy: t > O1 && t < G0 + 0.5, aL: t < O0 ? null : h1, aR: t < O0 ? [rx + 14, rf - 22] : h2 }); cap(K, rx, rf, 1); }
        if (own === 0) { const hp = [x + 11, y + 53], hq = [x + 25, y + 53]; leg(K, hp, f1); }
        boatF(K, q.x1, q.y1, B1C, t);
        if (rower && t > O1 - 0.1) { const a = [rx - 1 + rs * 2, rf - 19], b = [rx - 27 - rs * 5, q.y1 + 21 - Math.max(0, rs) * 4]; oar(K, a, b); [[rx - 4 + rs * 2, rf - 17], [rx - 14 + rs * 1, rf - 11]].forEach(([u, v]) => { pxDisc(K, Math.round(u), Math.round(v), 3, OUTL); pxDisc(K, Math.round(u), Math.round(v), 2, YE.l); }); }
        /* the second boat with the owner */
        boatB(K, q.x2, q.y2, B2C);
        if (own === 0) leg(K, [x + 25, y + 53], f2); else if (own === 1) { leg(K, [x + 25, y + 53], f2); const u = m, fx = lerp(f1[0], q.x2 - 6, u), fy = lerp(f1[1], q.y2 + 4, u) - Math.sin(u * Math.PI) * 16; leg(K, [x + 11, y + 53], [fx, fy]); }
        const lookO = t > K0 && t < K1, rowing = t > K1; const dd = t < 0.6 ? -1 : t < W1 ? (Math.sin(t * 2.6) > 0 ? 1 : -1) : t < M0 ? -1 : t < K0 ? -1 : 1;
        if (own === 2) { R(q.x2 - 24, q.y2 - 3, 48, 4, "#DDB98D"); }
        giant(clip(K, 0, 0, SW, own === 2 ? Math.round(q.y2) + 3 : 150), n, Math.round(x), Math.round(y), 27); look(K, Math.round(x), Math.round(y), dd, 2, 0); if (own === 0 && t > 1.6) { /* a worried mouth */ R(x + 10, y + 25, 16, 6, tint(n, 8, 10)); R(x + 14, y + 27, 8, 2, "#9E5650"); if (t > 2.6 && t < O0) rbox(x + 14, y + 26, 8, 5, "#7A4A5C"); } else smile(K, n, Math.round(x), Math.round(y));
        const X = Math.round(x), Y = Math.round(y), sL = [X + 4, Y + 45], sR = [X + 32, Y + 45];
        boatF(K, q.x2, q.y2, B2C, t);
        /* one oar on each side while the owner rows both */
        if (t < M0) { const k1 = Math.sin(t * 6), k2 = Math.sin(t * 6 + 1.6), rest = t > S1 ? 0 : 1, h2 = [X + 43 + k2 * 2 * rest, Y + 49 + k2 * 2 * rest];
          oar(K, [h2[0] - 2, h2[1] - 5], [q.x2 - 17 + k2 * 4 * rest, q.y2 + 25 - k2 * 3 * rest]); armW(K, n, sR, h2);
          if (t < O0) { const h1 = [X - 7 + k1 * 2 * rest, Y + 49 + k1 * 2 * rest]; oar(K, [h1[0] + 2, h1[1] - 5], [q.x1 + 17 + k1 * 4 * rest, q.y1 + 25 - k1 * 3 * rest]); armW(K, n, sL, h1); }
          else { const u = mov(t, O0, O1); armW(K, n, sL, [lerp(X - 7, X - 3, u), lerp(Y + 49, Y + 54, u)]); if (t < O1) { const a = [lerp(X - 4, rx + 6, u), lerp(Y + 45, rf - 20, u)]; oar(K, a, [a[0] - 20, a[1] + 42]); } } }
        else if (t < M1) { armW(K, n, sL, [X + 1, Y + 55]); const h2 = [X + 43, Y + 47]; oar(K, [h2[0] - 3, h2[1] - 5], [Math.min(191, lerp(q.x2 - 17, X + 57, m)), q.y2 + 23]); armW(K, n, sR, h2); }
        if (t > M1) { /* the oar in both hands: a long look at it, then the first strokes */
          const up = mov(t, K0, K0 + 0.4) * (1 - mov(t, K1 - 0.3, K1)), s = rowing ? Math.sin((t - K1) * 3.6) : 0; const h2 = [X + 45 + s * 3, Y + lerp(46, 34, up) + s], h1 = [X + 24 + s * 3, Y + lerp(41, 47, up) + s]; const a = [lerp(X + 19, X + 46, up) + s * 3, lerp(Y + 39, Y + 46, up) + s], b = [Math.min(191, lerp(X + 57, X + 47, up) + s * 4), lerp(q.y2 + 22 - Math.max(0, s) * 5, Y + 8, up)];
          oar(K, a, b); if (up < 0.5) armW(K, n, sL, h1); else armW(K, n, sL, [X + 1, Y + 53]); armW(K, n, sR, h2); }
      }, (g) => {
        const A = mpl(g, L.a, { size: 20, fill: "#FFFFFF" }).g, B = mpl(g, L.b, { size: 20, fill: "#FFFFFF" }).g, C = mpl(g, L.c, { size: 20, fill: MNL }).g;
        return (t) => { const q = where(t); popPut(A, t, 0.5, (q.x1 + lerp(-10, 7, mov(t, O0, O1))) * 4, (Math.round(q.y1) + 9) * 4); popPut(B, t, 1, (q.x2 + lerp(11, -8, mov(t, M0, M1))) * 4, (Math.round(q.y2) + 9) * 4); popPut(C, t, G0 - 0.9, q.x1 * 4 - 8, (Math.round(q.y1) - 46) * 4); };
      });
    },
  };
  /* a car key, hanging from its ring at x, y; k turns it flat, so it lies with the ring at x, y */
  const ckey = (K, x, y, c, k = 0) => { x = Math.round(x); y = Math.round(y); const dk = c[1]; if (k) { K.R(x + 3, y - 2, 12, 5, OUTL); K.R(x + 9, y, 6, 6, OUTL); } else { K.R(x - 2, y + 3, 5, 12, OUTL); K.R(x, y + 9, 6, 6, OUTL); } pxDisc(K, x, y, 5, OUTL); pxDisc(K, x, y, 4, c[0]); pxDisc(K, x, y, 1, OUTL); K.R(x - 2, y - 3, 3, 1, "#FFFFFF"); if (k) { K.R(x + 4, y - 1, 10, 3, c[0]); K.R(x + 10, y + 1, 1, 4, c[0]); K.R(x + 13, y + 1, 1, 4, c[0]); K.R(x + 4, y + 1, 5, 1, dk); } else { K.R(x - 1, y + 4, 3, 10, c[0]); K.R(x + 1, y + 10, 4, 1, c[0]); K.R(x + 1, y + 13, 4, 1, c[0]); K.R(x + 1, y + 4, 1, 5, dk); } };
  const KY = ["#FFCA54", "#D9A63A"], KM = ["#7FD8AE", "#5FC296"];
  /* a small blue car seen from its side, the trunk on the left. lid and door run from 0 shut to 1 open; inside() paints what is seen through the glass */
  const carS = (K, x, F, o = {}) => {
    const { R, rbox } = K, { lid = 0, door = 0, lamp = 0, inside } = o, C = BLU, CL = "#A9BFFF", CD = "#4F6FD8", q = (a, b) => [x + a, F + b]; x = Math.round(x);
    ell(K, x + 56, F + 1, 60, 2, SHD);
    /* behind the glass */
    poly(K, [q(8, -26), q(18, -53), q(78, -53), q(91, -26)], "#E3F3FE", null); if (inside) inside(clip(K, x + 9, F - 52, x + 90, F - 24)); R(x + 8, F - 26, 82, 3, "#CDB8FF");
    if (o.key) o.key();
    /* a shine on the glass, the pillars, the roof */
    [[22, 0], [80, 0]].forEach(([a]) => seg1(K, q(a, -44), q(a - 3, -36), "#FFFFFF", 1));
    [[[78, -53], [92, -26]], [[41, -53], [41, -26]]].forEach(([a, b]) => { seg1(K, q(...a), q(...b), OUTL, 6); seg1(K, q(...a), q(...b), C, 4); });
    { const p0 = q(18, -53), A = lerp(1.93, 4.0, lid), L = 29, p1 = [p0[0] + Math.cos(A) * L, p0[1] + Math.sin(A) * L]; seg1(K, p0, p1, OUTL, 7); seg1(K, p0, p1, C, 5); seg1(K, p0, p1, CL, 1); }
    rbox(x + 14, F - 57, 68, 6, C); R(x + 16, F - 56, 64, 1, CL);
    /* the body */
    poly(K, [q(2, -26), q(92, -26), q(108, -21), q(113, -14), q(113, -4), q(1, -4), q(0, -20)], C); R(x + 4, F - 25, 88, 1, CL); R(x + 2, F - 8, 110, 3, CD); rbox(x - 2, F - 8, 12, 5, "#DCE5F2"); rbox(x + 104, F - 8, 12, 5, "#DCE5F2"); rbox(x + 1, F - 21, 5, 7, "#FFE08C"); rbox(x + 105, F - 19, 8, 7, lamp ? "#FFF3A8" : "#FFFBEA"); if (lamp) for (let i = 0; i < 12; i++) R(x + 114 + i, F - 17 - Math.round(i * 0.3), 1, 5 + Math.round(i * 0.7), i % 2 ? "rgba(255,240,150,0.9)" : "rgba(255,240,150,0.7)");
    /* the front door */
    if (door > 0.05) { poly(K, [q(44, -26), q(44, -5), q(82, -5), q(88, -14), q(88, -26)], "#FFF6DE"); rbox(x + 47, F - 41, 9, 34, "#CDB8FF"); R(x + 49, F - 39, 2, 26, "#E6DEFF"); rbox(x + 50, F - 13, 24, 8, "#CDB8FF"); seg1(K, q(80, -20), q(75, -34), OUTL, 3); const w = 6 + Math.round(door * 15); poly(K, [q(88, -51), q(88 + w, -47), q(88 + w, 5), q(88, -5)], C); poly(K, [q(91, -46), q(88 + w - 3, -43), q(88 + w - 3, -25), q(91, -26)], "#E3F3FE"); if (w > 12) R(x + 88 + w - 8, F - 17, 5, 2, "#FFFFFF"); }
    else { [[OUTL]].forEach(([c]) => { seg1(K, q(43, -25), q(43, -5), c); seg1(K, q(86, -25), q(86, -5), c); }); rbox(x + 47, F - 20, 9, 4, "#FFFFFF"); }
    [22, 92].forEach((a) => { pxDisc(K, x + a, F - 6, 11, OUTL); pxDisc(K, x + a, F - 5, 9, "#4F5568"); pxDisc(K, x + a, F - 5, 6, "#DCE5F2"); pxDisc(K, x + a, F - 5, 2, "#8E9BB3"); });
  };
  SC.trunk = {
    dur: 16.8, still: 12.95,
    build(svg, api) {
      const L = { a: "same server", b: "a copy elsewhere" };
      const n = "jim", nb = "phyllis", CX0 = 62, F = 131, OX = 13, KI = 0.7, KE = 1.5, LC = 1.7, LD = 2.1, DR = 3.1, DE = 3.6, WK = 4.2, WE = 5.2, NP = 6.2, EA = 8, RW = 8.2, B0 = 9.6, TH = 10.4, TE = 11.1, HE = 11.7, D2 = 12.6, D3 = 13.2, TK = 13.6, TB = 14, TC = 14.7, OP = 14.8;
      const grid = [2, 139, 19, 8], hk = [139, 27];
      return pxStage(svg, api, (K, t0) => {
        const { R, P, box, rbox } = K, back = t0 > RW && t0 < B0, t = t0 < RW ? Math.min(t0, EA) : back ? lerp(EA, 0.2, (t0 - RW) / (B0 - RW)) : t0, two = t0 >= B0;
        /* the houses across the street */
        R(0, 0, SW, 84, "#FFF3D6"); for (let y = 6; y < 80; y += 7) R(0, y, SW, 1, "#F6E5BE"); R(0, 0, 60, 84, "#E3F6EC"); for (let y = 6; y < 80; y += 7) R(0, y, 60, 1, "#CDEBDB"); R(60, 0, 1, 84, OUTL);
        pane(K, 12, 10, 34, 34); R(9, 44, 40, 3, "#DDB98D"); for (let i = 0; i < 5; i++) pxDisc(K, 14 + i * 7, 43, 3, i % 2 ? MNT : MND); [15, 29, 43].forEach((x, i) => pxDisc(K, x, 40, 2, ["#F4C6D6", "#FFE08C", "#CDB8FF"][i]));
        /* the neighbour at the window, the hook beside it */
        rbox(149, 7, 49, 52, "#C29468"); K.vgrad(152, 10, 43, 46, "#DCEEFF", "#F3FAFF", 5); const nx = 156, ny = 17, W = clip(K, 152, 10, 195, 56);
        fig(W, nb, nx, ny, two && t > HE && t < TK - 0.2 ? -1 : -1, 0); smile(W, nb, nx, ny); R(147, 57, 53, 4, OUTL); R(148, 58, 51, 2, "#DDB98D");
        rbox(hk[0] - 6, hk[1] - 6, 13, 9, "#DDB98D"); R(hk[0], hk[1] - 2, 2, 7, OUTL); R(hk[0] - 3, hk[1] + 4, 5, 2, OUTL); R(hk[0] - 3, hk[1] + 2, 1, 3, OUTL);
        /* pavement, street, pavement */
        R(0, 84, SW, 5, "#F2EADB"); R(0, 84, SW, 1, "#D8C7A4"); R(0, 89, SW, 1, OUTL); R(0, 90, SW, 42, "#DDE3EE"); [8, 48, 88, 128, 168].forEach((x) => R(x, 100, 20, 2, "#FFFFFF")); R(0, 132, SW, 1, OUTL); R(0, 133, SW, 3, "#FBF5EA"); R(0, 136, SW, 14, "#EFE3CD"); for (let x = 26; x < SW; x += 34) R(x, 136, 1, 14, "#DDCBA8"); R(0, 143, SW, 1, "#DDCBA8");
        rbox(grid[0], grid[1], grid[2], grid[3], "#8E9BB3"); for (let i = 0; i < 4; i++) R(grid[0] + 3 + i * 4, grid[1] + 2, 2, 4, OUTL);
        /* where everybody is */
        const inT = !two && t < LC + 0.05, lid = two ? 1 - mov(t, B0 + 0.1, B0 + 0.5) : 1 - mov(t, LC, LD), wk = !two && t > WK && t < WE, x = two ? OX : lerp(OX, CX0 + 40, mov(t, WK, WE)), dn = two ? 0 : mov(t, WE + 0.1, WE + 0.5), y = lerp(F - 64, F - 65, dn) + (wk ? -(Math.floor(t * 8) % 2) : 0), pull = !two && t > WE + 0.6 && t < NP ? Math.round(Math.sin(t * 34)) : 0, nose = !two && t > NP + 0.15;
        const behind = !two && t > WK + 0.12, spareIn = !two && t > KE, cx = CX0 + pull;
        const man = (Z) => { const d = behind ? (nose ? -1 : 1) : two ? (t < D2 ? 1 : t < TK ? -1 : 1) : t < LD + 0.3 ? 1 : -1, up = two && t > B0 + 0.4 && t < HE + 0.4 ? 1 : 0; fig(Z, n, Math.round(x), Math.round(y), d, up); const sad = (!two && t > DR + 0.1) || (two && t > D2 + 0.1 && t < TC - 0.5); if (!sad) smile(Z, n, Math.round(x), Math.round(y)); else { Z.R(x + 10, y + 25, 16, 6, tint(n, 8, 10)); if (!two && t < WK) Z.rbox(x + 14, y + 26, 8, 5, "#7A4A5C"); else Z.R(x + 14, y + 27, 8, 2, "#9E5650"); } if (nose) { const X = Math.round(x), Y = Math.round(y); Z.rbox(X + 13, Y + 20, 9, 6, "#FBD9C0", "#D49E7E"); Z.R(X + 15, Y + 21, 2, 1, "#FFFFFF"); } };
        if (behind) man(clip(K, 0, 0, SW, F - 6));
        carS(K, cx, F, { lid, door: two ? mov(t, OP, OP + 0.5) : 0, lamp: two && t > OP && Math.floor((t - OP) * 4) % 2 === 0 && t < OP + 1.3, inside: (Z) => { if (behind) man(Z); if (dn > 0.8) { const q = Z; const pm = (a) => { q.rbox(Math.round(a), F - 36, 9, 8, tint(n, 8, 10)); [2, 4, 6].forEach((k) => q.R(Math.round(a) + k, F - 36, 1, 3, "#D49E7E")); }; pm(x + 0); pm(x + 30); } }, key: () => { if (spareIn) { ckey(K, cx + 18, F - 32, KM, 1); if (nose && Math.floor(t * 5) % 2) [[12, -41], [36, -42], [24, -46]].forEach(([a, b]) => { R(cx + a, F + b - 1, 1, 3, "#FFCA54"); R(cx + a - 1, F + b, 3, 1, "#FFCA54"); }); } } });
        /* the owner on the pavement beside the trunk */
        if (!behind) { ell(K, Math.round(x) + 18, F + 1, 16, 2, SHD); man(K); const X = Math.round(x), Y = Math.round(y), sL = [X + 5, Y + 45], sR = [X + 31, Y + 45], DA = two ? D2 : DR, DB = two ? D3 : DE;
          /* the first key: held up, then lost */
          const hL = [X - 4, Y + 40]; armW(K, n, sL, t < DA + 0.7 ? hL : [X + 1, Y + 55]); if (t < DB) { const f = t < DA ? 0 : (t - DA) / (DB - DA), ky = hL[1] + 6 + f * f * 44; ckey(clip(K, 0, 0, SW, grid[1] + 4), hL[0] + 1, ky, KY); if (t < DA) hand(K, n, hL); } else if (t < DB + 0.4) [[-6, -5], [0, -9], [6, -5]].forEach(([a, b]) => R(grid[0] + 9 + a, grid[1] + b, 2, 3, "#6C8EF5"));
          /* the spare key: into the trunk, or over the street */
          if (!two) { const u = mov(t, KI, KE), rest = [X + 39, Y + 48], h = t < KE ? [lerp(rest[0], CX0 + 11, u), lerp(rest[1], F - 40, u)] : [lerp(CX0 + 11, X + 35, mov(t, KE, KE + 0.4)), lerp(F - 40, Y + 55, mov(t, KE, KE + 0.4))]; if (t < KE) ckey(K, h[0] + 3, h[1] + 5, KM); armW(K, n, sR, h); }
          else { const u = mov(t, B0 + 0.4, TH - 0.1), dn2 = mov(t, TE, TE + 0.5), c = mov(t, TB + 0.1, TC - 0.1), upH = [X + 43, Y + 14], lo = [X + 37, Y + 53]; const h = t < TH + 0.3 ? [lerp(X + 39, upH[0], u), lerp(Y + 48, upH[1], u)] : t < TB ? [lerp(upH[0], lo[0], dn2), lerp(upH[1], lo[1], dn2)] : [lerp(lo[0], upH[0], c), lerp(lo[1], upH[1], c)]; if (t < TH || t > TC) ckey(K, h[0] + 2, h[1] + (t > TC ? 5 : 5), KM); armW(K, n, sR, h); } }
        /* the spare key over the street and on the hook */
        if (two) { const sN = [nx + 5, ny + 41], hook = [hk[0] - 1, hk[1] + 8]; let hN = null, ko = null; if (t > TH - 0.2 && t < TE) hN = [lerp(155, 146, mov(t, TH - 0.2, TE - 0.2)), 46]; else if (t < HE && t >= TE) { const u = mov(t, TE, HE - 0.1); hN = [lerp(146, hook[0] + 3, u), lerp(46, hook[1] - 1, u)]; } else if (t >= HE && t < HE + 0.4) { const u = mov(t, HE, HE + 0.4); hN = [lerp(hook[0] + 3, 156, u), lerp(hook[1] - 1, 52, u)]; } else if (t > TK - 0.4 && t < TB + 0.1) { const u = mov(t, TK - 0.4, TK), v = mov(t, TK + 0.05, TB); hN = t < TK ? [lerp(156, hook[0] + 3, u), lerp(52, hook[1] - 1, u)] : [lerp(hook[0] + 3, 140, v), lerp(hook[1] - 1, 54, v)]; } else if (t >= TB + 0.1 && t < TB + 0.5) hN = [lerp(140, 156, mov(t, TB + 0.1, TB + 0.5)), lerp(54, 52, mov(t, TB + 0.1, TB + 0.5))];
          if (t >= TH && t < TE) { const u = (t - TH) / (TE - TH); ko = qb([x + 45, y + 18], [98, -4], [145, 48], u); } else if (t >= TE && t < HE) ko = [hN[0] - 1, hN[1] + 4]; else if (t >= HE && t < TK) ko = hook; else if (t >= TK && t < TB) ko = [hN[0] - 1, hN[1] + 4]; else if (t >= TB && t < TC) { const u = (t - TB) / (TC - TB); ko = qb([139, 58], [96, 26], [x + 45, y + 19], u); }
          if (ko) ckey(K, ko[0], ko[1], KM); if (hN) armW(K, nb, sN, hN, 7); }
        /* everything rolls back */
        if (back) { const on = Math.floor(t0 * 6) % 3; [0, 1, 2].forEach((i) => poly(K, [[92 + i * 11, 60], [101 + i * 11, 52], [101 + i * 11, 68]], i === 2 - on ? BLU : "#DCE5FF")); [3, 62, 140, 146].forEach((yy, i) => R(((i * 47 + Math.floor(t0 * 90)) % 220) - 20, yy, 26, 1, "#FFFFFF")); }
      }, (g) => {
        const A = mpl(g, L.a, { size: 20, fill: PYL }).g, B = mpl(g, L.b, { size: 20, fill: MNL }).g;
        return (t) => { if (t < RW) popPut(A, t, LD + 0.1, 85 * 4, 64 * 4); else see(A, 0); popPut(B, t, HE + 0.1, 113 * 4, 12 * 4); };
      });
    },
  };
  /* a giant friendly snowman, his nose is coal: x his middle, f his foot */
  const snowman = (K, x, f, tl = 0) => {
    x = Math.round(x); f = Math.round(f); const { R } = K, a = Math.round(tl), W = "#FFFFFF", SH = "#DCE9F8";
    [[-1, x - 16, f - 48, x - 31, f - 60], [1, x + 16, f - 48, x + 30, f - 58]].forEach(([d, a0, b0, a1, b1]) => { seg1(K, [a0 + a, b0], [a1 + a, b1], OUTL, 4); seg1(K, [a1 + a, b1], [a1 + a + d * 1, b1 - 6], OUTL, 4); seg1(K, [a1 + a, b1], [a1 + a + d * 6, b1 - 1], OUTL, 4); seg1(K, [a0 + a, b0], [a1 + a, b1], "#A87C58", 2); seg1(K, [a1 + a, b1], [a1 + a + d * 1, b1 - 6], "#A87C58", 2); seg1(K, [a1 + a, b1], [a1 + a + d * 6, b1 - 1], "#A87C58", 2); });
    ell(K, x, f - 18, 24, 18, OUTL); ell(K, x, f - 18, 23, 17, SH); ell(K, x - 3, f - 19, 20, 16, W);
    ell(K, x + a, f - 45, 18, 15, OUTL); ell(K, x + a, f - 45, 17, 14, SH); ell(K, x + a - 2, f - 46, 15, 13, W); [-50, -42].forEach((q) => pxDisc(K, x + a, f + q, 1, OUTL));
    const h = x + a * 2, g = f - 67; ell(K, h, g, 14, 12, OUTL); ell(K, h, g, 13, 11, SH); ell(K, h - 1, g - 1, 12, 10, W);
    [-6, 5].forEach((q) => { R(h + q - 1, g - 4, 4, 4, OUTL); R(h + q - 1, g - 4, 1, 1, "#FFFFFF"); }); R(h - 2, g + 1, 5, 4, OUTL); R(h - 1, g, 3, 1, OUTL); R(h - 1, g + 1, 2, 1, "#8E9BB3"); [[-7, 4], [-5, 6], [-2, 7], [1, 7], [4, 6], [6, 4]].forEach(([q, w]) => R(h + q, g + w, 2, 2, OUTL)); [[-10, 1], [9, 1]].forEach(([q, w]) => R(h + q, g + w, 2, 2, "#F4C6D6"));
    /* a blue scarf, a mint hat */
    K.rbox(h - 12, g + 10, 25, 6, BLU); R(h - 11, g + 11, 23, 1, "#A9BFFF"); K.rbox(h + 5, g + 13, 7, 14, BLU); R(h + 6, g + 23, 5, 1, "#A9BFFF");
    ell(K, h, g - 13, 11, 7, OUTL); ell(K, h, g - 13, 10, 6, MNT); K.rbox(h - 13, g - 13, 27, 6, MNL); for (let i = 0; i < 6; i++) R(h - 10 + i * 4, g - 12, 1, 4, MNT); pxDisc(K, h, g - 21, 4, OUTL); pxDisc(K, h, g - 21, 3, W);
  };
  /* a small owl: x its middle, f its foot, wing 0 to 1 lifts the left wing, d turns its eyes */
  const owl = (K, x, f, wing, d) => { x = Math.round(x); f = Math.round(f); const { R } = K, C = "#B98B62"; [-4, 2].forEach((q) => R(x + q, f - 2, 3, 3, "#FFE08C")); ell(K, x, f - 9, 8, 8, OUTL); ell(K, x, f - 9, 7, 7, C); ell(K, x, f - 6, 5, 5, "#FFF1D6"); R(x - 3, f - 6, 2, 1, "#D8B98C"); R(x + 1, f - 6, 2, 1, "#D8B98C"); R(x - 1, f - 4, 2, 1, "#D8B98C"); poly(K, [[x - 8, f - 20], [x - 3, f - 17], [x + 3, f - 17], [x + 8, f - 20], [x + 8, f - 9], [x - 8, f - 9]], C); [-4, 4].forEach((q) => { pxDisc(K, x + q, f - 13, 4, OUTL); pxDisc(K, x + q, f - 13, 3, "#FFF3A8"); R(x + q - 1 + d, f - 14, 2, 3, OUTL); }); R(x - 1, f - 11, 3, 3, "#FFCA54"); R(x, f - 8, 1, 1, "#FFCA54"); if (wing > 0) { const e = [x - 15, f - 2]; seg1(K, [x - 7, f - 5], e, OUTL, 5); seg1(K, [x - 7, f - 5], e, "#96694A", 3); } else { K.rbox(x - 10, f - 12, 4, 9, "#96694A"); } K.rbox(x + 7, f - 12, 4, 9, "#96694A"); };
  /* the owner's lilac dressing gown over a small figure at x, y, and one of its sleeves */
  const gown = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.rbox(x + 1, y + 20, 16, 12, "#B69CFF"); K.R(x + 7, y + 20, 4, 4, "#FFFFFF"); K.R(x + 8, y + 24, 2, 2, "#FFFFFF"); K.R(x + 5, y + 20, 2, 6, "#E6DEFF"); K.R(x + 11, y + 20, 2, 6, "#E6DEFF"); K.R(x + 2, y + 27, 14, 2, "#8F78E0"); K.R(x + 9, y + 29, 1, 3, "#8F78E0"); };
  const gsl = (K, a, b) => { seg1(K, a, b, OUTL, 6); seg1(K, a, b, "#B69CFF", 4); };
  SC.snowman = {
    dur: 17, still: 9.8,
    build(svg, api) {
      const L = { a: "running", b: "outside check" };
      const F = 139, N = "jim", CU = ["kelly", "kevin", "angela"], CX = [137, 157, 177], BG = [MNT, "#CDB8FF", "#FFE08C"], TI = [1, 1.8, 2.6], S0 = 3.9, S1 = 5.3, C0 = 5.2, BL = 7, W0 = 8.1, W1 = 8.6, WX = 10.6, P0 = 11.4, P1 = 12.9, A0 = 14, A1 = 14.6, AX = (t) => t < 0.7 ? lerp(74, 67, mov(t, 0, 0.7)) : lerp(67, 45, mov(t, A0, A1));
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K;
        /* a bright winter morning */
        K.vgrad(0, 0, SW, 138, "#BFE3FA", "#F6FBFF", 7); ell(K, 176, 132, 46, 26, "#E4EFFB"); ell(K, 142, 134, 30, 16, "#EEF6FF");
        [[158, 118, 1], [197, 114, 1]].forEach(([x, y]) => { for (let i = 0; i < 3; i++) { const w = 6 + i * 3, y0 = y - 18 + i * 8; for (let j = 0; j < 9; j++) R(x - Math.round((w * j) / 9), y0 + j, Math.round((w * j) / 9) * 2 + 1, 1, j < 3 ? "#FFFFFF" : MND); } });
        R(0, 136, SW, 14, "#FFFFFF"); R(0, 136, SW, 1, "#C9DBF0"); for (let i = 0; i < 9; i++) ell(K, 10 + i * 25, 146 + (i % 2), 9, 1, "#E3EDFA");
        /* the lamp post with the bell and the owl */
        const ring = t > BL && t < 10.8, LX = 186; R(LX - 2, 50, 5, 90, OUTL); R(LX - 1, 50, 3, 89, "#8E9BB3"); rbox(LX - 6, 136, 13, 5, "#8E9BB3"); rbox(LX - 6, 47, 13, 14, "#FFF6DE"); R(LX - 2, 51, 5, 6, "#FFE08C"); rbox(LX - 9, 43, 19, 5, "#8E9BB3"); R(LX - 21, 44, 13, 3, OUTL); R(LX - 20, 45, 12, 1, "#8E9BB3");
        { const sw = ring ? Math.round(Math.sin(t * 16) * 2) : 0, bx = LX - 18 + sw; R(LX - 18, 46, 1, 4, OUTL); poly(K, [[bx - 2, 50], [bx + 2, 50], [bx + 4, 57], [bx + 5, 59], [bx - 5, 59], [bx - 4, 57]], "#FFCA54"); R(bx - 1, 52, 1, 5, "#FFF3CC"); R(bx - sw - 1, 60, 3, 2, OUTL); if (ring && Math.floor(t * 6) % 2) [[-11, -1], [-15, 5], [-11, 11]].forEach(([a, b]) => { R(LX - 19 + a, 50 + b, 3, 1, "#FFCA54"); R(LX - 18 + a, 49 + b, 1, 3, "#FFCA54"); }); }
        { const see0 = t > 6.2; owl(K, LX, 43 - (ring && Math.floor(t * 8) % 2 ? 1 : 0), ring ? 1 : 0, see0 ? -1 : 1); }
        /* the house: upstairs shut, the shop cut open on the left, its front door on the right */
        box(2, 18, 132, 121, "#FFF0C8"); for (let y = 26; y < 70; y += 7) R(3, y, 130, 1, "#F5E2B0"); poly(K, [[-2, 22], [6, 8], [130, 8], [139, 22]], "#CDB8FF"); poly(K, [[-2, 18], [6, 5], [130, 5], [139, 18], [132, 21], [122, 17], [110, 21], [96, 17], [82, 21], [66, 17], [50, 21], [34, 17], [18, 21], [6, 18]], "#FFFFFF"); R(3, 70, 130, 4, "#DDB98D"); R(3, 70, 130, 1, OUTL); R(3, 74, 130, 1, OUTL);
        /* the window upstairs */
        { const o = mov(t, W0, W1), wx = 38, wy = 30, ow = t > W0 + 0.15 && t < WX + 0.35; rbox(wx, wy, 30, 34, "#C29468"); K.vgrad(wx + 2, wy + 2, 26, 30, o > 0.1 ? "#E6DEFF" : "#BFE3FA", o > 0.1 ? "#F6F2FF" : "#FFF6DC", 4); if (o < 0.1) { R(wx + 14, wy + 1, 2, 32, "#C29468"); } if (ow) { const k = mov(t, W0 + 0.15, W1 + 0.1) * (1 - mov(t, WX, WX + 0.35)), y = Math.round(wy + 34 - 28 * k), Z = clip(K, wx + 2, wy + 2, wx + 28, wy + 32); small(Z, N, wx + 6, y, 1); gown(Z, wx + 6, y); }
          const sh = (x, w) => { rbox(x, wy, w, 34, MNT); for (let i = 0; i < 5; i++) R(x + 2, wy + 4 + i * 6, Math.max(1, w - 4), 2, MND); }; const w = Math.round(lerp(4, 12, o)); sh(wx - w + 1, w); sh(wx + 29, w); rbox(wx - 3, wy + 33, 36, 4, "#DDB98D"); R(wx - 2, wy + 32, 34, 2, "#FFFFFF"); }
        /* the shop inside */
        R(4, 75, 78, 63, "#FFFBF0"); for (let x = 10; x < 80; x += 12) R(x, 75, 1, 58, "#F6ECD2"); R(4, 133, 78, 5, "#EBD9BC"); R(4, 132, 78, 1, "#D8C7A4");
        const on = TI.map((a) => t > a + 0.1), glow = (x, y, r) => { pxDisc(K, x, y, r, "#FFF3B8"); };
        if (on[0]) glow(22, 88, 10); R(22, 75, 1, 7, OUTL); poly(K, [[18, 82], [26, 82], [30, 89], [14, 89]], on[0] ? "#FFE08C" : "#C9CFDC"); if (on[0]) R(19, 90, 7, 2, "#FFCA54");
        rbox(5, 114, 40, 24, "#DDB98D"); R(6, 115, 38, 2, "#F2DDBD"); R(9, 121, 13, 13, "#CDA778"); R(27, 121, 13, 13, "#CDA778");
        rbox(8, 104, 17, 11, "#8FC3F7"); R(10, 110, 13, 1, "#DCEEFF"); R(10, 112, 13, 1, "#DCEEFF"); rbox(11, 96, 12, 9, on[1] ? "#BFF0D8" : "#8E9BB3"); if (on[1]) [[13, 98, 8], [13, 101, 5]].forEach(([x, y, w]) => R(x, y, w, 1, MND));
        rbox(29, 103, 12, 12, "#B69CFF"); R(31, 105, 2, 7, "#E6DEFF"); R(33, 101, 4, 2, OUTL); seg1(K, [41, 109], [44, 105], OUTL, 2); if (on[2]) for (let i = 0; i < 3; i++) { const k = (t * 0.6 + i / 3) % 1; if (k < 0.9) pxDisc(K, Math.round(44 + Math.sin(k * 6) * 2), Math.round(102 - k * 13), 1 + (k > 0.4 ? 1 : 0), "#DCE5F2"); } R(28, 115, 14, 1, on[2] ? "#FFCA54" : "#8E9BB3");
        /* who is where */
        const sx = t < P0 ? lerp(232, 108, mov(t, S0, S1)) : lerp(108, 149, mov(t, P0, P1)), wob = t > S0 && t < S1 ? Math.sin(t * 13) * 1.4 : t > P0 - 0.5 && t < P1 ? Math.sin(t * 15) * 1 : 0;
        const E = [13.3, 13.9, 14.4], cust = (i) => { const inn = C0 + i * 0.3, a = mov(t, inn, inn + 1), x0 = lerp(204 + i * 20, CX[i], a), e = E[i], u = mov(t, e, e + (i === 2 ? 0.6 : 0.9)), v = i ? 0 : mov(t, e + 0.95, e + 1.9), x = v > 0 ? lerp(99, 62, v) : lerp(x0, [99, 98, 142][i], u), walk = (t > inn && t < inn + 1) || (t > e && t < e + (i === 2 ? 0.6 : i ? 0.9 : 1.9)); return { x: Math.round(x), y: Math.round(lerp(112, i === 2 ? 112 : 107, u)) - (walk && Math.floor(t * 8) % 2 ? 1 : 0), u, v, i }; };
        const person = (Z, c) => { const n = CU[c.i]; if (c.v === 0 && c.u < 1) ell(Z, c.x + 9, c.y + 32, 8, 1, "#D3E0F0"); small(Z, n, c.x, c.y, -1); if (c.u === 0 && t > S1) look(Z, c.x, c.y, -1, 1, 1); const h = [c.x + 17, c.y + 26]; Z.rbox(h[0] - 5, h[1] + 1, 9, 9, BG[c.i]); Z.R(h[0] - 3, h[1] + 4, 5, 1, "#FFFFFF"); arm1(Z, n, [c.x + 15, c.y + 21], h); };
        const C = [0, 1, 2].map(cust);
        /* the agent with the list */
        { const cx = AX(t), wk = t < 0.7 || (t > A0 && t < A1), lx = Math.round(cx) - 21, ly = 110; if (C[0].v > 0) person(clip(K, 4, 75, 82, 138), C[0]);
          mini(K, cx, 138, SK, { d: t < TI[2] + 0.6 ? -1 : 0, up: t > TI[0] - 0.3 && t < TI[0] + 0.3 ? 1 : 0, happy: t > 3, step: ft(t, wk), aR: [cx + 9, 132] }); rbox(lx, ly, 15, 20, "#FFFFFF"); rbox(lx + 4, ly - 2, 7, 4, "#8E9BB3");
          [0, 1, 2].forEach((i) => { const y = ly + 4 + i * 5; R(lx + 2, y + 1, 5, 2, ["#FFCA54", "#8FC3F7", "#B69CFF"][i]); if (t > TI[i]) { seg1(K, [lx + 8, y + 1], [lx + 9, y + 3], "#2F9E6E", 1); seg1(K, [lx + 9, y + 3], [lx + 12, y], "#2F9E6E", 1); } }); pxDisc(K, Math.round(cx) - 8, 126, 2, OUTL); R(Math.round(cx) - 9, 125, 3, 3, SK.l); }
        /* the wall beside the shop, the front door with its awning */
        R(82, 75, 51, 63, "#FFF0C8"); for (let y = 82; y < 138; y += 7) R(83, y, 49, 1, "#F5E2B0"); R(82, 75, 2, 63, OUTL); box(90, 94, 36, 45, "#C29468"); const op = mov(t, P0 - 0.9, P0 - 0.4); if (op < 1) { R(92, 96, 32, 42, MNT); box(96, 100, 24, 15, "#DCEEFF"); pxDisc(K, 119, 122, 1, "#FFCA54"); }
        if (op > 0) { R(92, 96, 32, 42, "#FFFBF0"); R(92, 133, 32, 5, "#EBD9BC"); rbox(92, 95, 6, 44, MNT); }
        for (let i = 0; i < 8; i++) { rbox(85 + i * 6, 80, 7, 12, i % 2 ? "#FFFFFF" : "#8FC3F7"); } R(84, 79, 50, 2, OUTL); R(85, 77, 48, 3, "#FFFFFF");
        /* the owner in a dressing gown pushes with a broom from the doorway */
        if (t > P0 - 0.4 && t < P1 + 0.35) { const pu = mov(t, P0, P1), ox = t < P1 ? 99 : lerp(99, 120, mov(t, P1, P1 + 0.35)), oy = 107, bx = sx - 22; small(K, N, ox, oy, 1); gown(K, ox, oy); void pu; if (t < P1) { const b0 = Math.max(ox + 20, bx - 4); seg1(K, [ox + 6, oy + 27], [b0, 128], OUTL, 4); seg1(K, [ox + 6, oy + 27], [b0, 128], "#DDB98D", 2); rbox(Math.round(b0) - 1, 119, 6, 17, "#FFE08C"); arm1(K, N, [ox + 14, oy + 22], [ox + 19, oy + 24]); gsl(K, [ox + 14, oy + 22], [ox + 17, oy + 23]); } }
        if (C[1].u === 1) person(clip(K, 98, 90, 126, 139), C[1]); if (C[0].v > 0) person(clip(K, 98, 90, 124, 138), C[0]);
        if (t > S0) { ell(K, Math.round(sx), F + 2, 25, 2, "#C9DBF0"); snowman(K, sx, F + 1 - (t > S0 && t < S1 ? Math.abs(Math.round(Math.sin(t * 13) * 1.4)) : 0), wob); }
        if (t >= P1 + 0.35) { const ox = 121, oy = 110; ell(K, ox + 9, oy + 32, 8, 1, "#D3E0F0"); seg1(K, [ox + 19, oy - 2], [ox + 19, oy + 25], OUTL, 4); seg1(K, [ox + 19, oy - 2], [ox + 19, oy + 25], "#DDB98D", 2); rbox(ox + 15, oy + 23, 9, 9, "#FFE08C"); small(K, N, ox, oy, t < E[2] ? 1 : -1); gown(K, ox, oy); arm1(K, N, [ox + 15, oy + 22], [ox + 19, oy + 14]); gsl(K, [ox + 15, oy + 22], [ox + 18, oy + 17]); }
        [2, 1, 0].forEach((i) => { const c = C[i]; if (t > C0 + i * 0.3 && c.v === 0 && !(i === 1 && c.u === 1)) person(K, c); });
        /* a few snowflakes */
        for (let i = 0; i < 12; i++) { const y = (i * 37 + t * 9) % 108, x = 140 + ((i * 23 + Math.sin(t + i) * 3) % 58); if (y > 62 || i % 2) R(Math.round(x), Math.round(y), 2, 2, "#FFFFFF"); }
      }, (g) => {
        const A = mpl(g, L.a, { size: 20, fill: MNL }).g, B = mpl(g, L.b, { size: 20, fill: PYL }).g;
        return (t) => { popPut(A, t, TI[2] + 0.5, (Math.round(AX(t)) - 8 + Math.round(11 * cl((67 - AX(t)) / 22))) * 4, (98 - Math.round(10 * cl((67 - AX(t)) / 8))) * 4); popPut(B, t, BL + 0.2, 172 * 4, 13 * 4); };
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
