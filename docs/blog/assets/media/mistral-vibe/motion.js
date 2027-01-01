/* Bright coded scenes for "Mistral Vibe: one name, two tools". Vanilla JS, no library.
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
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, YE = { c: "#FFD978", l: "#FFF3CC" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  /* an arm with a bent elbow, so it goes round a face or a chin */
  const arm2 = (K, n, a, e, b) => { [[OUTL, 7], [tint(n, 6, 21), 5]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); hand(K, n, b); };
  /* a small picture made of rows, cx its middle, foot its last row, sx and sy its size (sx below 0 turns it round) */
  const spr = (K, rs, pal, cx, foot, sx = 1, sy = 1) => { const n = rs[0].length, w = Math.max(1, Math.round(n * Math.abs(sx))), h = Math.max(1, Math.round(rs.length * sy)), x0 = Math.round(cx - w / 2), y0 = Math.round(foot) - h + 1; for (let j = 0; j < h; j++) { const r = rs[Math.min(rs.length - 1, Math.floor((j + 0.5) / sy))]; for (let i = 0; i < w; i++) { let q = Math.min(n - 1, Math.floor((i + 0.5) / Math.abs(sx))); if (sx < 0) q = n - 1 - q; const c = pal[r[q]]; if (c) K.P(x0 + i, y0 + j, c); } } };
  /* a plain sneaker, no mark on it */
  const SHOE = ["....oooo..........", "...obbbbo.........", "...obbbbwo........", "...obbbbbwo.......", "...obbbbbbwoo.....", "...olbbbbbbbboo...", "...ollbbbbbbbbbo..", "..oollbbbbbbbttto.", "..owwwwwwwwwwwwwo.", "...ooooooooooooo.."], SHP = { o: OUTL, b: "#6C8EF5", l: "#B69CFF", w: "#FFFFFF", t: "#C9D7FF" };
  /* a plain mint coin, lying down */
  const coin = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.rbox(x - 2, y - 2, 6, 4, MNT); K.R(x - 1, y - 1, 3, 1, "#D3F6E5"); };
  /* a teapot: x its middle, f its foot, s its size, dir the side of the spout */
  const teapot = (K, x, f, s = 1, dir = -1, C = { Y: "#7FD8AE", H: "#D3F6E5", D: "#5FC296", M: "#A5E8C8" }) => {
    x = Math.round(x); f = Math.round(f); const q = (n) => Math.round(n * s), cy = f - q(9); const { Y, H, D, M } = C;
    const sp = [[x + dir * q(7), cy + q(3)], [x + dir * q(14), cy - q(1)], [x + dir * q(17), cy - q(8)]], hd = [[x - dir * q(8), cy - q(5)], [x - dir * q(16), cy - q(5)], [x - dir * q(16), cy + q(3)], [x - dir * q(8), cy + q(4)]];
    [[OUTL, q(3) + 2], [Y, Math.max(1, q(3))]].forEach(([c, w]) => { for (let i = 0; i < 2; i++) seg1(K, sp[i], sp[i + 1], c, w + (i ? 0 : 1)); }); [[OUTL, q(2) + 2], [D, Math.max(1, q(2))]].forEach(([c, w]) => { for (let i = 0; i < 3; i++) seg1(K, hd[i], hd[i + 1], c, w); });
    ell(K, x, cy, q(12) + 1, q(9) + 1, OUTL); ell(K, x, cy, q(12), q(9), Y); ell(K, x - q(1), cy - q(2), q(9), q(5), M); ell(K, x - q(5), cy - q(4), q(2), q(1), H); K.R(x - q(8), f - q(2), q(16), 1, D); K.R(x - q(8), f, q(16) + 1, 1, OUTL);
    ell(K, x, cy - q(9), q(7) + 1, q(2) + 1, OUTL); ell(K, x, cy - q(9), q(7), q(2), H); pxDisc(K, x, cy - q(12), q(2) + 1, OUTL); pxDisc(K, x, cy - q(12), q(2), Y);
  };
  /* a small office agent, 19 wide and 31 high */
  const mini = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 5, foot - 10], b = to || [cx + k * 9, foot - 6]; seg1(K, a, b, OUTL, 4); seg1(K, a, b, C.c, 2); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, OUTL); R(Math.round(b[0]) - 1, Math.round(b[1]) - 1, 3, 3, C.l); };
    [cx - 5, cx + 1].forEach((x, i) => rbox(x, foot - 5 - (step === i + 1 ? 1 : 0), 5, 5, C.c)); const hi = (q) => q && q[1] < foot - 18; if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 6, foot - 13, 13, 10, C.c); R(cx, foot - 30, 1, 4, OUTL); rbox(cx - 2, foot - 32, 5, 4, "#FFCA54"); rbox(cx - 9, foot - 26, 19, 15, C.c); R(cx - 8, foot - 25, 17, 1, C.l); R(cx - 7, foot - 24, 15, 11, "#FFFFFF");
    [cx - 4 + d, cx + 3 + d].forEach((x) => { if (happy) { P(x - 1, foot - 19, OUTL); P(x, foot - 20, OUTL); P(x + 1, foot - 20, OUTL); P(x + 2, foot - 19, OUTL); } else R(x, foot - 21 - up, 2, 3, OUTL); });
    R(cx - 1 + d, foot - 15, 3, 1, OUTL); P(cx - 2 + d, foot - 16, OUTL); P(cx + 2 + d, foot - 16, OUTL); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  /* a heap of n coins, counted: x its middle, f its foot; m, when given, is the widest row, for a cup or a bucket */
  const heap = (K, x, f, n, m) => { if (m) { for (let row = 0, left = n; left > 0; row++) { const c = Math.min(m - (row % 2), left); for (let i = 0; i < c; i++) coin(K, x + (i - (c - 1) / 2) * 5 - 0.5, f - 2 - row * 3); left -= c; } return; } let b = 1; while ((b * (b + 1)) / 2 < n) b++; for (let row = 0, left = n; left > 0 && b - row > 0; row++) { const c = Math.min(b - row, left); for (let i = 0; i < c; i++) coin(K, x + (i - (c - 1) / 2) * 5 - 0.5, f - 2 - row * 3); left -= c; } };
  /* a box with round corners, turned by a: c its middle */
  const turn2 = (c, a) => (x, y) => [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)];
  const rr = (K, c, w, h, a, r, fill, line = OUTL) => { const q = turn2(c, a), P0 = []; [[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]].forEach(([i, j, d]) => { for (let k = 0; k <= 4; k++) { const z = ((d + k * 22.5) * Math.PI) / 180; P0.push(q(i * (w / 2 - r) + Math.cos(z) * r, j * (h / 2 - r) + Math.sin(z) * r)); } }); poly(K, P0, fill, line); };
  /* a soft tube through some points */
  const tube = (K, pts, w, c, l) => { [[OUTL, w + 2], [c, w]].forEach(([k, q]) => { for (let i = 0; i + 1 < pts.length; i++) { seg1(K, pts[i], pts[i + 1], k, q); } }); if (l) for (let i = 0; i + 1 < pts.length; i++) seg1(K, [pts[i][0] - 1, pts[i][1] - Math.floor(w / 4)], [pts[i + 1][0] - 1, pts[i + 1][1] - Math.floor(w / 4)], l, Math.max(1, Math.floor(w / 5))); };
  /* a smooth line through some points */
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  /* a tall stool: x its middle, s the height of its seat, f the floor */
  const stool = (K, x, s, f, w = 13, c = "#C29468") => { const { R, rbox } = K; [-1, 1].forEach((k) => { for (let i = 0; i < 2; i++) seg1(K, [x + k * (w - 4), s + 3], [x + k * (w - 1), f], i ? c : OUTL, i ? 2 : 4); }); for (let y = s + (f - s > 24 ? 16 : 9); y < f - 3; y += 18) { R(x - w + 2, y - 1, w * 2 - 3, 4, OUTL); R(x - w + 2, y, w * 2 - 3, 2, "#DDB98D"); } rbox(x - w, s, w * 2 + 1, 5, "#EBCFA3"); R(x - w + 1, s + 1, w * 2 - 1, 1, "#F8E6C8"); };
  /* a painter that turns the picture round a point: q quarter turns, then mirrored when m is set */
  const turnP = (K, cx, cy, q, m = 0) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { let a = x - cx, b = y - cy, c = w, d = h; for (let i = 0; i < q; i++) { const n = [-(b + d), a, d, c]; a = n[0]; b = n[1]; c = n[2]; d = n[3]; } if (m) a = -(a + c); K.R(cx + a, cy + b, c, d, this.fillStyle); } });
  /* one cookie: brown with dark chips */
  const cookie = (K, x, y, b = 0) => { x = Math.round(x); y = Math.round(y); pxDisc(K, x, y, 5, OUTL); pxDisc(K, x, y, 4, "#D3A067"); K.R(x - 2, y - 3, 3, 1, "#EBC797"); [[-2, 0], [1, -1], [0, 2], [2, 2]].forEach(([a, c]) => K.R(x + a, y + c, 1, 1, "#6B4A33")); };
  /* a plain grey and white office cat. x its middle, f its foot, s its size; d the side it faces, px py the pupils, lid half closed eyes, walk its step or null */
  const CG = "#A9B3C4", CD = "#7E889B", CW = "#FFFFFF";
  const puss = (K, x, f, s, o = {}) => {
    const { d = 1, px = 1, py = 0, lid = 0, wag = 0, walk = null, sad = 0, hy = 0, paw = null, munch = 0, hd = d } = o, q = (n) => Math.round(n * s), X = (a) => Math.round(x + d * a * s), Y = (b) => Math.round(f + b * s), E = (L) => { L.forEach(([a, b, rx, ry]) => ell(K, X(a), Y(b), q(rx) + 1, q(ry) + 1, OUTL)); L.forEach(([a, b, rx, ry, c]) => ell(K, X(a), Y(b), q(rx), q(ry), c)); };
    const tl = (pts) => { const p = spline(pts.map(([a, b]) => [X(a), Y(b)])), r = Math.max(2, q(2.4)); p.forEach((c) => pxDisc(K, Math.round(c[0]), Math.round(c[1]), r + 1, OUTL)); p.forEach((c, i) => pxDisc(K, Math.round(c[0]), Math.round(c[1]), r, i > p.length * 0.78 ? CW : CG)); }, w = Math.sin(wag) * 2.5; let H;
    if (walk === null) {
      tl([[-10, -4], [-19, -5], [-22 + w * 0.4, -14], [-18 + w, -21]]); E([[-1, -14, 11, 14, CG], [-6, -7, 10, 7, CG]]); ell(K, X(4), Y(-14), q(6), q(10), CW); R0(K, X(1), Y(-10), X(1), Y(-3), CD); [2, 9].forEach((a) => { E([[a, -2, 4, 2, CW]]); }); H = [4, -32 + hy];
    } else {
      tl([[-17, -15], [-25, -19], [-26 + w, -27], [-22 + w, -33]]); const lg = (a, i) => { const st = Math.sin(walk + i * Math.PI) * 3.5, u = Math.max(0, Math.cos(walk + i * Math.PI)) * 2; seg1(K, [X(a), Y(-9)], [X(a + st), Y(-2 - u)], OUTL, q(5) + 2); seg1(K, [X(a), Y(-9)], [X(a + st), Y(-2 - u)], CW, q(5)); }; lg(-12, 1); lg(8, 0); E([[-8, -14, 11, 7, CG], [3, -14, 9, 7, CG]]); lg(-8, 0); lg(5, 1); ell(K, X(8), Y(-13), q(4), q(5), CW); H = [12, -25 + hy];
    }
    /* the head is the same in both */
    { const hX = (a) => Math.round(x + d * H[0] * s + hd * a * s), hY = (b) => Math.round(f + (H[1] + b) * s); [[-12, -4, -9, -17, -2, -9], [3, -9, 10, -17, 13, -4]].forEach(([a, b, c, e, g, h]) => { poly(K, [[hX(a), hY(b)], [hX(c), hY(e)], [hX(g), hY(h)]], CG); poly(K, [[hX(a + (c - a) * 0.35 + 1.6), hY(b - 1)], [hX(c), hY(e + 4.5)], [hX(g - 2), hY(h + 1.5)]], "#F6D3DE", null); });
      ell(K, hX(0), hY(0), q(13) + 1, q(9.5) + 1, OUTL); ell(K, hX(0), hY(0), q(13), q(9.5), CG); poly(K, [[hX(0), hY(-7)], [hX(5), hY(-7)], [hX(7), hY(3)], [hX(-2), hY(3)]], CW, null); ell(K, hX(3), hY(4), q(8), q(4.6), CW);
      [-5, 9].forEach((a) => { const cx = hX(a), cy = hY(-1), r = Math.max(2, q(3)); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, "#E6F0A6"); const pw = Math.max(2, q(1.7)), ph = Math.max(3, q(4.2)), ox = Math.round(hd * px * s * 0.9), oy = Math.round(py * s * 0.9); K.R(cx - Math.floor(pw / 2) + ox, cy - Math.floor(ph / 2) + oy, pw, ph, OUTL); K.R(cx - Math.floor(pw / 2) + ox, cy - Math.floor(ph / 2) + oy, 1, 1, "#FFFFFF"); if (lid) { K.R(cx - r - 1, cy - r - 1, r * 2 + 3, Math.round((r * 2 + 1) * lid) + 1, CG); K.R(cx - r - 1, cy - r + Math.round((r * 2 + 1) * lid), r * 2 + 3, Math.max(1, q(0.8)), OUTL); } if (sad) seg1(K, [cx - hd * (a < 0 ? r + 1 : -r - 1), cy - r - 1], [cx + hd * (a < 0 ? r + 1 : -r - 1), cy - r - 3], OUTL, 1); });
      { const nx = hX(3), ny = hY(2); K.R(nx - Math.max(1, q(1.2)), ny, Math.max(3, q(2.6)), Math.max(1, q(1.6)), "#E79DB4"); const my = hY(5.4) + (munch ? 1 : 0), mw = Math.max(2, q(2.6)); K.R(nx, ny + Math.max(1, q(1.6)), Math.max(1, q(0.6)), Math.max(1, my - ny - q(1.6)), OUTL); if (sad) { K.R(nx - mw, my, mw * 2 + 1, Math.max(1, q(0.7)), OUTL); K.R(nx - mw - 1, my + 1, 1, 1, OUTL); K.R(nx + mw + 1, my + 1, 1, 1, OUTL); } else { K.R(nx - mw, my, mw * 2 + 1, Math.max(1, q(0.7)), OUTL); K.R(nx - mw - 1, my - 1, Math.max(1, q(0.7)), Math.max(1, q(0.7)), OUTL); K.R(nx + mw + 1, my - 1, Math.max(1, q(0.7)), Math.max(1, q(0.7)), OUTL); } } }
    if (paw) { const p = spline(paw); p.forEach((c) => pxDisc(K, Math.round(c[0]), Math.round(c[1]), Math.max(2, q(2.6)) + 1, OUTL)); p.forEach((c, i) => pxDisc(K, Math.round(c[0]), Math.round(c[1]), Math.max(2, q(2.6)), i > p.length - 7 ? CW : CG)); }
  };
  const R0 = (K, a, b, c, d, col) => seg1(K, [a, b], [c, d], col, 1);
  /* a small computer terminal on two legs: cx its middle, foot the floor, s its size; d and up its eyes, aL and aR its hands, step a lifted foot */
  const termy = (K, cx, foot, s, o = {}) => {
    const { d = 0, up = 0, aL, aR, step = 0, happy = 0, shut = 0, t = 0, leg = 14 } = o, q = (n) => Math.round(n * s), Y = (b) => Math.round(foot + (b + 14 - leg) * s); cx = Math.round(cx); foot = Math.round(foot); const limb = (k, to) => { const a = [cx + k * q(16), Y(-24)], b = to || [cx + k * q(20), Y(-15)]; seg1(K, a, b, OUTL, q(3) + 2); seg1(K, a, b, "#A7B4CC", q(3)); pxDisc(K, Math.round(b[0]), Math.round(b[1]), q(2) + 1, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), q(2), "#FFFFFF"); };
    [-8, 8].forEach((a, i) => { const l = step === i + 1 ? q(3) : 0; seg1(K, [cx + q(a), Y(-14)], [cx + q(a), foot - q(3) - l], OUTL, q(3) + 2); seg1(K, [cx + q(a), Y(-14)], [cx + q(a), foot - q(3) - l], "#A7B4CC", q(3)); K.rbox(cx + q(a) - q(4), foot - q(4) - l, q(9), q(4), "#6C8EF5"); }); const hi = (h) => h && h[1] < Y(-40); if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    const w = q(34), h = q(29), x0 = cx - q(17), y0 = Y(-42); K.rbox(x0 + q(3), y0 + h - 1, w - q(6), q(3), "#A7B4CC"); K.rbox(x0, y0, w, h, "#EEF2F9"); K.R(x0 + 1, y0 + 1, w - 2, q(1), "#FFFFFF"); K.R(x0 + w - 1 - q(2), y0 + 1, q(2), h - 2, "#D5DDEA"); K.rbox(x0 + q(3), y0 + q(3), w - q(6), q(19), "#3A4570"); K.R(x0 + q(4), y0 + q(4), w - q(8), q(1), "#56639A");
    /* the lines on its screen, a blinking block, its eyes and its mouth */
    K.R(x0 + q(6), y0 + q(6), q(7), q(1), "#7FD8AE"); K.R(x0 + q(14), y0 + q(6), q(4), q(1), "#8FC3F7"); if (Math.floor(t * 2) % 2 === 0) K.R(x0 + q(20), y0 + q(5), q(2), q(3), "#BFF0D8");
    [-6, 5].forEach((a) => { const ex = cx + q(a + d), ey = Y(-30 - up); if (happy) { K.R(ex - q(1), ey + q(1), q(1), q(1), "#D3F6E5"); K.R(ex, ey, q(2), q(1), "#D3F6E5"); K.R(ex + q(2), ey + q(1), q(1), q(1), "#D3F6E5"); } else if (shut) K.R(ex - 1, ey + q(2), q(4), q(1), "#D3F6E5"); else K.R(ex, ey - q(1), q(2.4), q(5), "#D3F6E5"); }); { const m = cx + q(0.6 + d); K.R(m - q(2), Y(-23.4 - up * 0.5), q(4), q(1), "#D3F6E5"); K.R(m - q(3), Y(-24.4 - up * 0.5), q(1), q(1), "#D3F6E5"); K.R(m + q(2), Y(-24.4 - up * 0.5), q(1), q(1), "#D3F6E5"); }
    K.R(x0 + q(4), y0 + q(24), q(12), q(1.4), "#B4BFD2"); K.R(x0 + w - q(8), y0 + q(24), q(2), q(2), "#5FC296"); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  /* a badge on a blue ribbon: a and b where the ribbon starts, c the middle of the badge */
  const badge = (K, a, b, c, w = 30, h = 18) => { [a, b].forEach((p) => { seg1(K, p, [c[0], c[1] - h / 2 - 3], OUTL, 5); }); [a, b].forEach((p) => { seg1(K, p, [c[0], c[1] - h / 2 - 3], BLU, 3); }); K.rbox(c[0] - 3, Math.round(c[1] - h / 2 - 5), 7, 6, "#C9CFDC"); K.rbox(Math.round(c[0] - w / 2), Math.round(c[1] - h / 2), w, h, "#FFFFFF"); K.R(Math.round(c[0] - w / 2) + 1, Math.round(c[1] - h / 2) + 1, w - 2, 3, "#8FC3F7"); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Mistral Vibe: one name, two tools", (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, br = Math.sin(w4), DT = 122; hall(K, AW, AH, 140, "#FFF6DE", "#FFFDF6", "#F6E8C6"); pane(K, 10, 10, 34, 52); R(7, 62, 40, 3, "#DDB98D"); pane(K, 128, 6, 64, 40); R(125, 46, 70, 3, "#DDB98D"); pane(K, 282, 10, 32, 52); R(279, 62, 38, 3, "#DDB98D");
        /* the receptionist, who looks from one to the other */
        { const n = "phyllis", x = 136, y = 56, side = t < 2 ? -1 : 1; fig(K, n, x, y, side, 0); const e = t < 2 ? 0 : 0; armW(K, n, [x + 5, y + 45], [x + 2, DT - 3]); const h = [x + 48, y + 34 + Math.round(br)]; [[-5, 9], [5, 9]].forEach(([a, b]) => { seg1(K, [h[0], h[1] + 1], [h[0] + a, h[1] + b], OUTL, 4); }); [[-5, 9], [5, 9]].forEach(([a, b]) => { seg1(K, [h[0], h[1] + 1], [h[0] + a, h[1] + b], BLU, 2); seg1(K, [h[0] + a, h[1] + b], [h[0], h[1] + 15], BLU, 2); }); rbox(h[0] - 9, h[1] + 15, 19, 13, "#FFFFFF"); R(h[0] - 8, h[1] + 16, 17, 2, "#8FC3F7"); [[20, 11], [23, 8]].forEach(([b, w]) => R(h[0] - 5, h[1] + b, w, 1, "#C3CBD8")); arm2(K, n, [x + 31, y + 45], [x + 42, y + 47 + e], h); }
        /* the sunny desk */
        box(4, DT, 312, 7, "#DDB98D"); R(5, DT + 1, 310, 2, "#F2DDBD"); box(10, DT + 6, 300, 60, "#EBCFA3"); for (let x = 40; x < 300; x += 30) R(x, DT + 8, 1, 50, "#D9B988"); { const x = 296, f = DT; pxDisc(K, x, f - 21, 8, OUTL); pxDisc(K, x, f - 21, 7, "#6FCB9A"); pxDisc(K, x - 5, f - 16, 5, "#6FCB9A"); pxDisc(K, x + 5, f - 15, 5, "#8FDDB8"); rbox(x - 6, f - 10, 13, 10, "#B69CFF"); R(x - 4, f - 9, 9, 1, "#E6DEFF"); } { const x = 127, f = DT + 4; ell(K, x, f - 2, 8, 1, OUTL); pxDisc(K, x, f - 5, 5, OUTL); pxDisc(K, x, f - 5, 4, "#FFCA54"); R(x - 6, f - 4, 13, 3, "#FFCA54"); R(x - 7, f - 1, 15, 2, OUTL); R(x, f - 11, 1, 2, OUTL); P(x - 2, f - 7, "#FFF3CC"); }
        /* two very different colleagues */
        ell(K, 84, DT + 3, 44, 2, SHD); puss(K, 82, DT + 1, 2.15, { d: 1, px: 1.6, lid: t > 3.3 && t < 3.45 ? 0.9 : 0.34, wag: w4 }); badge(K, [74, 78], [106, 78], [91, 103], 40, 24);
        const st = Math.round(br * 0.5 + 0.5); ell(K, 242, DT + 3, 34, 2, SHD); termy(K, 242, DT + 1, 2.05, { d: -3.4, up: 0.5, t, leg: 20, shut: t > 1.75 && t < 1.9 ? 1 : 0, aL: [202, 92 - st], aR: [283, 92 - st] }); badge(K, [214, 73], [270, 73], [242, 92], 40, 24);
      }, (g) => { [[91, 103], [242, 92]].forEach(([x, y]) => txt(g, x * 3, (y + 6.2) * 3, "Vibe", { "text-anchor": "middle", "font-size": 40, "font-weight": 700, fill: OUTL })); });
    },
  };
  /* a tall glass jar: x its middle, f its foot, n how many cookies, cr crumbs */
  const tjar = (K, x, f, n, cr) => { const { R, rbox } = K; rbox(x - 17, f - 52, 35, 52, "#EAF6FF"); const Q = clip(K, x - 16, f - 51, x + 16, f - 1); for (let i = 0; i < n; i++) { const r = Math.floor(i / 3); cookie(Q, x - 10 + (i % 3) * 10 + (r % 2 ? 1 : 0), f - 6 - r * 7); } if (cr) [[-12, 2], [-7, 3], [-3, 2], [2, 3], [6, 2], [11, 3], [-9, 5], [4, 5]].forEach(([a, b], i) => R(x + a, f - b, i % 3 ? 2 : 3, 1, i % 2 ? "#D3A067" : "#A37853")); R(x - 15, f - 48, 2, 44, "#FFFFFF"); R(x - 12, f - 48, 1, 26, "#FFFFFF"); R(x + 14, f - 46, 1, 38, "#D3E8F7"); rbox(x - 18, f - 55, 37, 5, "#CFE6F7"); R(x - 16, f - 54, 32, 1, "#FFFFFF"); };
  SC.jars = {
    dur: 15, still: 14.4,
    build(svg, api) {
      const L = { vibe: "Vibe usage", api: "API usage", two: "two separate allowances" };
      const CT = 124, C0 = 27, C1 = 105, JL = 62, JR = 156, G = [[1.3, 17], [2.2, 15], [2.95, 13], [3.55, 10], [4.05, 7], [4.45, 4], [4.8, 2], [5.1, 0]], ED = 5.5, WA = 6, WB = 6.9, RE = 7.1, RF = 7.6, AE = 5.8, AF = 6.7, LD = 7.7, LE = 8.2, BK = 8.5, PT = 8.9, WC = 10, WD = 11, LK = 11.4;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, CT, "#FFF6DE", "#FFFDF6", 7); for (let x = 8; x < SW; x += 14) R(x, 0, 1, CT, "#F6E8C6"); pane(K, 88, 8, 40, 36); R(85, 44, 46, 3, "#DDB98D"); box(162, 26, 34, 4, "#DDB98D"); [[165, "#8FC3F7"], [175, "#FFE08C"], [185, "#CDB8FF"]].forEach(([x, c]) => { rbox(x, 17, 8, 9, c); R(x + 1, 18, 1, 6, "#FFFFFF"); });
        /* the wall calendar; its last row is still to come */
        { const x = 6, y = 14; box(x, y, 31, 32, "#FFFFFF"); R(x + 1, y + 1, 29, 7, BLU); [8, 22].forEach((d) => { R(x + d - 1, y - 2, 3, 5, OUTL); R(x + d, y - 1, 1, 3, "#D9DCE4"); }); for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { const n = j * 5 + i, now = n === 11, fr = n === 19; R(x + 3 + i * 5, y + 11 + j * 5, 4, 3, now ? "#B69CFF" : fr ? "#5FC296" : n < 11 ? "#C3CBD8" : "#E4EAF4"); } }
        /* the counter */
        box(-2, CT, 204, 6, "#DDB98D"); R(0, CT + 1, SW, 1, "#F2DDBD"); box(-2, CT + 5, 204, 30, "#F6E2C2"); [40, 80, 120, 160].forEach((x) => R(x, CT + 7, 1, 20, "#E0C79C")); [20, 60, 100, 140, 180].forEach((x) => R(x - 4, CT + 11, 9, 2, "#C29468"));
        /* how full the left jar is */
        let n = 18; G.forEach(([a, k]) => { if (t > a + 0.12) n = k; }); 
        /* the agent and the lid */
        const ax = lerp(222, 183, mov(t, AE, AF)), aw = t > AE && t < AF, pt = mov(t, PT, PT + 0.35), lx = lerp(192, JR, mov(t, LD, LE)), hold = t > AF && t < LE + 0.25;
        tjar(K, JL, CT, n, n < 5); tjar(K, JR, CT, 18, 0);
        const lid = (x, y) => { x = Math.round(x); y = Math.round(y); rbox(x - 19, y - 3, 39, 6, MNT); R(x - 17, y - 2, 35, 1, "#D3F6E5"); rbox(x - 3, y - 7, 7, 5, "#FFCA54"); }, ly = t < AF ? CT - 63 : lerp(CT - 63, CT - 55, mov(t, LE - 0.05, LE + 0.1)), lX = t < LD ? ax + 8 : lx;
        const hp = [lerp(170, 163, pt), lerp(CT - 12, CT - 26, pt)];
        if (t > AE) { const hL = t < AF ? [ax - 4, CT - 60] : hold ? [Math.min(ax - 6, lX + 12), CT - 60] : t < PT ? [170, CT - 12] : hp; ell(K, Math.round(ax), CT, 12, 1, SHD); robo(K, ax, CT, SK, { d: t > PT + 0.2 ? (t < WC ? -3 : -2) : -3, up: t > LD && t < LE ? 2 : 0, happy: t > LE + 0.2 && t < PT + 1.4 ? 1 : 0, step: ft(t, aw), aL: hL, aR: [ax + 11, CT - 9] }); if (t > PT) { const b = [lerp(hp[0] - 3, 133, pt), lerp(hp[1] - 8, 67, pt)]; seg1(K, hp, b, OUTL, 3); seg1(K, hp, b, "#EBC797", 1); pxDisc(K, Math.round(hp[0]), Math.round(hp[1]), 3, OUTL); pxDisc(K, Math.round(hp[0]), Math.round(hp[1]), 2, SK.l); } if (t < LD) lid(Math.min(lX, 184), ly); }
        /* the cat: eats, walks over, stretches a paw, walks back, waits */
        const eat = G.findIndex(([a], i) => t >= a - (i ? (a - G[i - 1][0]) * 0.55 : 0.6) && t < a + (i + 1 < G.length ? (G[i + 1][0] - a) * 0.45 : 0.35)), go1 = t > WA && t < WB, go2 = t > WC && t < WD, cx = t < WA ? C0 : t < WC ? lerp(C0, C1, mov(t, WA, WB)) : lerp(C1, C0, mov(t, WC, WD)); let o = { d: 1, px: 1.3, wag: t * 2 };
        let ck = null; if (go1) o = { d: 1, px: 1.6, walk: t * 13, wag: t * 4 }; else if (go2) o = { d: -1, px: 1, walk: t * 13, wag: t * 4 }; else if (t < WA) { if (eat >= 0) { const [a] = G[eat], a0 = a - (eat ? (a - G[eat - 1][0]) * 0.55 : 0.6), a1 = a + (eat + 1 < G.length ? (G[eat + 1][0] - a) * 0.45 : 0.35), k = t < a ? io(cl((t - a0) / (a - a0))) : 1 - io(cl((t - a) / (a1 - a))), sh = [C0 + 9, CT - 15], e = [lerp(C0 + 17, JL - 7, k), lerp(CT - 18, CT - 49, k)]; o.paw = [sh, [lerp(C0 + 13, C0 + 20, k), lerp(CT - 13, CT - 21, k)], [lerp(C0 + 16, C0 + 24, k), lerp(CT - 16, CT - 38, k)], e]; if (t > a) ck = [e[0] + 4, e[1] - 3]; o.munch = Math.floor(t * 12) % 2; o.px = 1.6; o.py = k > 0.5 ? -1 : 0; } else if (t > ED) { o.sad = t > ED + 0.1 ? 1 : 0; o.px = 1.6; o.py = 1; } else if (t > G[0][0]) o.munch = Math.floor(t * 12) % 2; else o.lid = 0.25; } else if (t < WC) { const k = mov(t, RE, RF) * (1 - mov(t, BK, BK + 0.4)); o.px = 1.7; o.py = k > 0.4 ? -0.8 : 0; if (k > 0.02) o.paw = [[C1 + 9, CT - 15], [lerp(C1 + 12, C1 + 21, k), lerp(CT - 12, CT - 22, k)], [lerp(C1 + 13, C1 + 25, k), lerp(CT - 11, CT - 40, k)], [lerp(C1 + 14, JR - 21, k), lerp(CT - 10, CT - 58, k)]]; if (t > PT + 0.4) { o.px = 0.6; o.py = -1.6; } } else { o.d = 1; o.hd = t > LK ? -1 : 1; o.px = t > LK ? 1.4 : 1.6; o.py = t > LK ? -1.8 : 1; o.lid = t > 13.2 && t < 13.35 ? 0.9 : 0; }
        ell(K, Math.round(cx), CT + 1, 17, 1, SHD); puss(K, cx, CT + 1, 1, o); if (ck) cookie(K, ck[0], ck[1]);
        if (t >= LD) lid(lX, ly); if (t >= LD && t < LE + 0.25) { const h = [Math.round(Math.min(ax - 6, lX + 12)), CT - 60]; pxDisc(K, h[0], h[1], 3, OUTL); pxDisc(K, h[0], h[1], 2, SK.l); }
        if (t > ED && t < WA + 0.3) [[C0 + 14, 0], [C0 + 17, 1]].forEach(([x, i]) => { const q = (t - ED) * 1.2 - i * 0.2; if (q > 0 && q < 0.7) R(x, Math.round(CT - 26 + q * 34), 2, 1, "#D3A067"); });
        /* the cords of the sign */
        const sk = cl((t - PT) / 0.3); if (sk > 0) [86, 130].forEach((x) => R(x, 0, 1, Math.round(57 * sk), "#A7AEBB"));
      }, (g) => {
        const A = mpl(g, L.vibe, { size: 20, fill: MNL }).g, B = mpl(g, L.api, { size: 20, fill: "#DCE5FF" }).g, C = mpl(g, L.two, { size: 16, fill: PYL }).g; return (t) => { popPut(A, t, 0.3, JL * 4, 198); popPut(B, t, 0.5, JR * 4 + 2, 198); popPut(C, t, PT + 0.15, 436, 240); };
      });
    },
  };
  SC.painter = {
    dur: 14.6, still: 14,
    build(svg, api) {
      const L = { edit: "file edits: goes ahead", shell: "shell commands: asks first" };
      const FL = 131, N = "kevin", PX = 106, PY = 67, LX = 79, LT = 86, COL = 5, CW2 = 12.6, P0 = 0.5, PD = 0.95, DN = 5.5, D1 = 6.1, WK = 6.2, W1 = 7.6, RC = 7.7, R1 = 8.1, CUP = 8.8, C1 = 9.3, TH = 9.4, ND = 10.5, GO = 11.4, ON = 11.65, TX = 161, SW2 = 182, Y0 = 0, Y1 = 113;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 114, "#FFF6DE", "#FFFDF6", "#F6E8C6"); 
        /* the wall, painted column after column */
        const done = cl((t - P0) / PD, 0, COL), ci = Math.min(COL - 1, Math.floor(done)), fr = done >= COL ? 1 : io(done - ci), xs = (i) => 2 + Math.round(i * CW2); for (let i = 0; i < COL; i++) { const k = i < ci ? 1 : i === ci ? fr : 0, h = Math.round((Y1 - Y0) * k), y = i % 2 ? Y1 - h : Y0; if (h > 0) { R(xs(i), y, xs(i + 1) - xs(i) + (k >= 1 ? 0 : 1), h, MNL); if (i % 2) R(xs(i) + 5, y + 6, 1, Math.max(0, h - 30), "#CDF4E1"); else R(xs(i) + 8, y + 20, 1, Math.max(0, h - 34), "#CDF4E1"); } }
        /* the fan on the ceiling: one blade towards us, one away, as it turns */
        const fx = 150, spd = t > ON ? Math.min(1, (t - ON) / 0.7) : 0, an = 0.35 + (t > ON ? (t - ON) * 9 * spd : 0); R(fx - 1, 0, 3, 13, OUTL); R(fx, 0, 1, 13, "#C9CFDC"); for (let b = 0; b < 4; b++) { const a = an + (b * Math.PI) / 2, x = Math.cos(a) * 34, y = Math.sin(a) * 5, w = 2 + Math.abs(Math.sin(a)) * 3; poly(K, [[fx + x * 0.2, 16 + y * 0.2 - 1], [fx + x, 16 + y - w / 2], [fx + x, 16 + y + w / 2], [fx + x * 0.2, 16 + y * 0.2 + 1]], "#EBCFA3"); } rbox(fx - 6, 12, 13, 7, "#8FC3F7"); R(fx - 4, 13, 9, 1, "#DCEEFF"); pxDisc(K, fx, 20, 3, OUTL); pxDisc(K, fx, 20, 2, t > ON ? "#FFE08C" : "#F4F6FA");
        /* the big switch */
        const pr = t > GO + 0.2 ? 1 : 0; rbox(SW2, 84, 16, 30, "#FFFFFF"); R(SW2 + 1, 85, 14, 1, "#EAF4FF"); rbox(SW2 + 3, 88, 10, 22, "#D5DDEA"); rbox(SW2 + 3, pr ? 98 : 88, 10, 12, pr ? MNT : "#FFE08C"); R(SW2 + 5, pr ? 100 : 90, 6, 1, "#FFFFFF");
        /* a small shelf for the cup */
        box(95, 105, 13, 3, "#DDB98D"); R(100, 108, 3, 5, "#C29468");
        /* the paint bucket and the ladder */
        ell(K, LX, 139, 20, 2, SHD); [[-8, -15], [8, 15]].forEach(([a, b]) => { seg1(K, [LX + a, LT + 2], [LX + b, 139], OUTL, 4); seg1(K, [LX + a, LT + 2], [LX + b, 139], "#C29468", 2); }); for (let i = 0; i < 4; i++) { const y = LT + 12 + i * 11, w = 9 + (y - LT) * 0.13; R(Math.round(LX - w), y, Math.round(w * 2), 4, OUTL); R(Math.round(LX - w), y + 1, Math.round(w * 2), 2, "#EBCFA3"); } rbox(LX - 12, LT, 25, 5, "#EBCFA3");
        /* the person with the coffee */
        const nk = t > ND && t < ND + 0.9 ? Math.round(Math.abs(Math.sin(((t - ND) / 0.9) * Math.PI * 2)) * 3) : 0, think = t > TH && t < ND, sip = t < DN && t % 2.4 > 1.5 ? Math.sin(((t % 2.4) - 1.5) / 0.9 * Math.PI) : 0, py = PY + nk; ell(K, PX + 18, FL, 17, 2, SHD); fig(K, N, PX, py, t < W1 - 0.4 ? -1 : 1, think ? 1 : 0); smile(K, N, PX, py); 
        const mug = (x, y) => { x = Math.round(x); y = Math.round(y); rbox(x - 4, y - 9, 9, 9, "#6C8EF5"); R(x - 3, y - 8, 7, 1, "#DCE5FF"); R(x - 6, y - 7, 2, 1, OUTL); R(x - 7, y - 6, 1, 4, OUTL); R(x - 6, y - 3, 2, 1, OUTL); };
        { const k = mov(t, CUP, C1), h = t < CUP ? [PX - 4, lerp(PY + 41, PY + 34, sip)] : [lerp(PX - 4, PX - 6, k), lerp(PY + 41, 101, k)], back = mov(t, C1, C1 + 0.4), hh = [lerp(h[0], PX + 2, back), lerp(h[1], PY + 55, back)]; if (t < C1) { mug(h[0] - 3, h[1] + 3); if (t < CUP) [0, 1].forEach((i) => { const s = (t * 0.6 + i * 0.5) % 1; R(Math.round(h[0] - 5 + i * 4 + Math.sin(s * 6)), Math.round(h[1] - 9 - s * 9), 1, 3, "#B9C6DA"); }); } else mug(100, 105); armW(K, N, [PX + 5, PY + 45], hh); armW(K, N, [PX + 31, PY + 45], [PX + 33, PY + 55]); }
        if (think) [0, 1, 2].forEach((i) => { if (t > TH + 0.15 + i * 0.2) { const c = [[PX + 38, PY + 6, 1], [PX + 43, PY + 3, 2], [PX + 50, PY + 1, 3]][i]; pxDisc(K, c[0], c[1], c[2] + 1, OUTL); pxDisc(K, c[0], c[1], c[2], "#FFFFFF"); } });
        /* the roller waits in its bucket when the wall is done */
        box(45, 126, 17, 14, "#8FC3F7"); R(46, 127, 15, 2, MNT); R(46, 130, 15, 1, "#DCEEFF"); if (t > DN) { seg1(K, [55, 126], [63, 104], OUTL, 3); seg1(K, [55, 126], [63, 104], "#C29468", 1); }
        /* the terminal: on the ladder, down, across the room, to the switch */
        const pnt = t < DN, dwn = mov(t, DN, D1), wk = t > WK && t < W1, x = t < WK ? LX : lerp(LX, TX, io(cl((t - WK) / (W1 - WK)))), f = Math.round(lerp(LT, 147, dwn) + (wk && Math.floor(t * 9) % 2 ? -1 : 0)), rc = mov(t, RC, R1), go = mov(t, GO, GO + 0.2) * (1 - mov(t, GO + 0.7, GO + 1.1));
        ell(K, Math.round(x), pnt ? -9 : 147, 15, 1, SHD);
        if (pnt) { const cx = (xs(ci) + xs(ci + 1)) / 2, ry = (ci % 2 ? lerp(Y1 - 3, Y0 + 3, fr) : lerp(Y0 + 3, Y1 - 3, fr)), h = [LX - 21, 66 + Math.round((ry - 57) * 0.07)], e = [cx, ry]; termy(K, LX, LT, 1, { d: -3, up: ry < 50 ? 1.5 : -0.5, t, aL: h, aR: [LX + 20, 74] }); const hx = Math.min(cx + 9, h[0] - 1); seg1(K, h, [hx, ry + (ry > h[1] ? -3 : 3)], OUTL, 3); seg1(K, h, [hx, ry + (ry > h[1] ? -3 : 3)], "#C29468", 1); seg1(K, [hx, ry + (ry > h[1] ? -3 : 3)], [cx, ry], OUTL, 1); rbox(Math.round(e[0]) - 7, Math.round(e[1]) - 3, 14, 6, MNT); R(Math.round(e[0]) - 5, Math.round(e[1]) - 2, 10, 1, "#D3F6E5"); pxDisc(K, h[0], h[1], 3, OUTL); pxDisc(K, h[0], h[1], 2, "#FFFFFF"); }
        else { const near = t > RC, aR = near ? [lerp(x + 20, SW2 - 6 + go * 6, rc), lerp(f - 15, 99, rc)] : undefined, ask = near && t < GO ? mov(t, R1, R1 + 0.3) : near ? 1 - mov(t, GO, GO + 0.3) : 0, aL = near ? [lerp(x - 20, x - 20, ask), lerp(f - 15, f - 37, ask)] : undefined; termy(K, x, f, 1, { d: near ? (t > R1 && t < GO ? -3.5 : 3) : wk ? 3 : 1, up: near && t > R1 && t < GO ? 1.5 : t > ON + 0.3 ? 2 : 0, t, step: ft(t, wk || (t > DN && t < D1), 9), happy: t > ON + 0.5 ? 1 : 0, aL, aR }); }
        if (t > ON) [[fx - 26, 34], [fx + 2, 38], [fx + 26, 34]].forEach(([a, y], i) => { const s = (t * 1.4 + i * 0.33) % 1; for (let j = 0; j < 7; j++) P(Math.round(a + j + s * 5), Math.round(y + Math.sin(j * 0.9 + s * 6) * 1.2), "#B9D3EC"); });
      }, (g) => {
        const A = mpl(g, L.edit, { size: 18, fill: "#FFFFFF" }).g, B = mpl(g, L.shell, { size: 18, fill: PYL }).g; return (t) => { popPut(A, t, P0 + PD * 1.6, 142, 92); popPut(B, t, R1 + 0.1, 638, 236); };
      });
    },
  };
  /* an office copier: x its middle, f its foot; k folded 0 to 1; run the light moves */
  const copy2 = (K, x, f, k, run, t, one) => {
    const { R, rbox } = K, H = Math.round(lerp(40, 13, k)), y = f - H, W = 38; [[-1, x - 19], [1, x + 19]].forEach(([d, a]) => { const l = Math.round(12 * (1 - k)); if (l > 1 && !one) poly(K, [[a, y + 10], [a + d * l, y + 7], [a + d * l, y + 9], [a, y + 13]], "#C9CFDC"); }); [x - 15, x + 11].forEach((a) => R(a, f - 1, 5, 3, OUTL));
    rbox(x - 19, y, W + 1, H, "#FFFFFF"); if (k < 0.5) { R(x - 18, y + 8, W - 1, 6, "#6E7FA8"); R(x - 16, y + 10, W - 5, 2, "#4B5880"); [20, 29].forEach((b) => { if (b + 7 > H) return; R(x - 16, y + b, W - 5, 1, "#D5DEEC"); R(x - 4, y + b + 3, 9, 2, "#A7B4CC"); }); } else for (let j = 3; j < H - 1; j += 3) R(x - 17, y + j, W - 3, 1, "#D5DEEC");
    const lg = run ? Math.round((Math.sin(t * 4) * 0.5 + 0.5) * 24) : 0; if (run) { R(x - 16, y - 1, 33, 2, "#FFF3CC"); R(x - 15 + lg, y - 2, 7, 3, "#FFE08C"); } rbox(x - 20, y - 6 - (run ? 1 : 0), 41, 6, "#8FC3F7"); R(x - 18, y - 5 - (run ? 1 : 0), 37, 1, "#DCEEFF"); rbox(x + 8, y + 2, 9, 5, run ? MNT : "#C9CFDC"); 
  };
  /* a switch with a lever on the wall, on or off */
  const lever = (K, x, y, on) => { K.rbox(x, y, 13, 22, "#FFFFFF"); K.R(x + 1, y + 1, 11, 1, "#EAF4FF"); K.rbox(x + 4, y + 3, 5, 16, "#D5DDEA"); const h = on ? y + 1 : y + 13; K.rbox(x + 2, h, 9, 7, on ? MNT : "#C9CFDC"); K.R(x + 4, h + 1, 5, 1, "#FFFFFF"); };
  SC.copier = {
    dur: 14.8, still: 14.2,
    build(svg, api) {
      const L = { on: "training: on by default", off: "you can switch it off", api: "the API has its own switch" };
      const N = "kelly", X = 4, Y = 70, FL = 134, CX = 66, CF = 136, KX = 106, DT = 108, H0 = 0.7, IN = 1.3, IN2 = 2, OU = 2.5, OU2 = 3, FY0 = 2.6, FY1 = 3.5, LB = 2.7, RS = 5, FL2 = 5.5, FD = 5.7, FD1 = 6.4, P2 = 7, P3 = 8, OP = 8.9, OP1 = 9.9, LK = 10.4, S1 = [47, 66], X2 = 161;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 116, "#FFF6DE", "#FFFDF6", "#F6E8C6");
        /* the classroom behind its own small window in the wall */
        box(82, 8, 46, 42, "#C29468"); R(84, 10, 42, 38, "#EAF6FF"); R(84, 39, 42, 9, "#EBD9BC"); R(84, 39, 42, 1, "#D8C7A4"); box(89, 13, 18, 11, "#A9DEC4"); R(92, 16, 8, 1, "#FFFFFF"); R(92, 19, 11, 1, "#FFFFFF"); { const got = t > FY1; mini(K, 114, 47, LI, { d: got ? -1 : -3, up: got ? -2 : 1, happy: 0, aR: [122, 40], aL: [104, 37] }); box(95, 38, 29, 4, "#DDB98D"); box(97, 42, 3, 7, "#C29468"); box(119, 42, 3, 7, "#C29468"); if (got) { poly(K, [[99, 34], [109, 34], [108, 38], [97, 38]], "#FFFFFF"); R(100, 36, 7, 1, "#8FC3F7"); } }
        /* the hatch */
        { const op = t > FY0 && t < FY1 + 0.2 ? 1 : 0; box(79, 24, 6, 15, "#DDB98D"); R(80, 25, 4, 13, op ? "#FFFFFF" : "#EBCFA3"); if (!op) R(82, 30, 1, 2, "#83603F"); }
        /* the second machine, behind a blind until the picture opens */
        const op2 = mov(t, OP, OP1); if (op2 > 0) { ell(K, X2, CF + 2, 24, 2, SHD); const s = (t * 0.55) % 1; copy2(K, X2, CF, 0, 1, t, 1); { const k = cl(s / 0.55); if (s < 0.75) { const Q = clip(K, X2 + 20, 0, 200, 150); rr(Q, [Math.round(lerp(X2 + 11, X2 + 27, k)), CF - 33], 13, 4, 0, 1, "#FFFFFF"); } } rbox(X2 + 19, CF - 27, 17, 3, "#C9CFDC"); R(X2 + 21, CF - 30, 12, 3, "#FFFFFF"); R(X2 + 21, CF - 30, 12, 1, "#A7B4CC"); lever(K, 180, 66, 1); }
        if (op2 < 1) { const h = Math.round(lerp(CF - 8, 0, op2)); if (h > 2) { R(132, 8, 68, h, "#E6DEFF"); for (let y = 14; y < 8 + h; y += 8) R(132, y, 68, 1, "#CDB8E8"); R(131, 8, 1, h, OUTL); R(132, 8 + h - 1, 68, 3, OUTL); R(132, 8 + h, 68, 1, "#B69CFF"); } } rbox(130, 2, 72, 8, "#CDB8E8"); R(132, 3, 68, 1, "#E6DEFF");
        /* the first switch and the first machine */
        const off = t > FL2, fk = mov(t, FD, FD1), run = !off && t > IN; lever(K, S1[0], S1[1], !off); ell(K, CX, CF + 2, 24, 2, SHD);
        const sheet = (x, y, w = 13, h = 10, a = 0) => { rr(K, [Math.round(x), Math.round(y)], w, h, a, 1, "#FFFFFF"); const q = turn2([Math.round(x), Math.round(y)], a); [-2, 0, 2].forEach((d) => seg1(K, q(-3, d), q(3, d), d === -2 ? "#8FC3F7" : "#C3CBD8")); };
        /* page one goes in on the left and comes out on the right */
        const hR = [X + 36, 106]; if (t > IN && t < IN2) { const Q = clip(K, 0, 0, CX - 20, 150), k = mov(t, IN, IN2); rr(Q, [Math.round(lerp(43, 56, k)), 104], 13, 5, 0, 1, "#FFFFFF"); }
        if (t > OU && t < OU2 + 0.3) { const Q = clip(K, CX + 19, 0, 200, 150), k = mov(t, OU, OU2); rr(Q, [Math.round(lerp(76, 97, k)), Math.round(lerp(105, 106, k))], 13, 5, 0, 1, "#FFFFFF"); }
        copy2(K, CX, CF, fk, run && t < 4.4, t);
        /* the copy flies up through the hatch */
        if (t > FY0 && t < FY1) { const k = io(cl((t - FY0) / (FY1 - FY0))), x = lerp(CX + 2, 88, k), y = lerp(86, 32, k) - Math.sin(k * Math.PI) * 8; if (k < 0.92) sheet(x, y, 11, 9, 0); }
        /* the cat behind its desk */
        const has = t > OU2 + 0.1, has2 = t > P3, look2 = t < OU ? -1 : t < 3.6 ? -1 : t > P2 && t < P3 + 0.4 ? -1 : t > OP + 0.2 ? 1 : -1; ell(K, KX, CF + 1, 24, 2, SHD); puss(K, KX, DT + 12, 1, { d: -1, hd: look2, px: 1.3, py: has && t < FL2 && t > 3.2 ? 1 : has2 && t < OP ? 1 : 0, wag: t * 1.8, lid: t > 12.2 && t < 12.35 ? 0.9 : 0.15 });
        box(88, DT, 38, 5, "#DDB98D"); R(89, DT + 1, 36, 1, "#F2DDBD"); box(90, DT + 5, 34, 23, "#EBCFA3"); R(92, DT + 9, 30, 1, "#D9B988"); R(103, DT + 14, 8, 2, "#C29468"); if (has) { poly(K, [[93, DT - 3], [105, DT - 3], [103, DT + 2], [91, DT + 2]], "#FFFFFF"); R(95, DT - 1, 7, 1, "#8FC3F7"); } if (has2) { poly(K, [[96, DT - 5], [108, DT - 5], [106, DT], [94, DT]], "#FFFFFF"); R(98, DT - 3, 7, 1, "#8FC3F7"); } [98, 107].forEach((x) => { ell(K, x, DT, 4, 2, OUTL); ell(K, x, DT, 3, 1, "#FFFFFF"); });
        /* page two goes straight to the cat */
        if (t > P2 && t < P3) { const k = io(cl((t - P2) / (P3 - P2))); sheet(lerp(hR[0] + 6, 100, k), lerp(hR[1] - 2, DT - 4, k) - Math.sin(k * Math.PI) * 9); }
        /* the person */
        const lk = t < RS - 0.2 ? 1 : 1; ell(K, X + 18, FL, 17, 2, SHD); fig(K, N, X, Y, lk, t > RS - 0.2 && t < FD ? 1 : t > LK ? 1 : 0); smile(K, N, X, Y);
        { let h = [X + 34, Y + 55], pg = 0; const sw = [S1[0] + 2, off ? S1[1] + 17 : S1[1] + 7]; if (t < H0) { h = [X + 38, 108]; pg = 1; } else if (t < IN + 0.1) { const k = mov(t, H0, IN); h = [lerp(X + 38, hR[0], k), lerp(108, 106, k)]; pg = t < IN ? 1 : 0; } else if (t < RS - 0.4) { const k = mov(t, IN + 0.1, IN + 0.5); h = [lerp(hR[0], X + 34, k), lerp(106, Y + 55, k)]; } else if (t < FD) { const k = mov(t, RS - 0.4, RS); h = [lerp(X + 34, sw[0], k), lerp(Y + 55, sw[1], k)]; } else if (t < P2 - 0.5) { const k = mov(t, FD, FD + 0.4); h = [lerp(S1[0] + 2, X + 34, k), lerp(S1[1] + 17, Y + 55, k)]; } else if (t < P2 + 0.1) { const k = mov(t, P2 - 0.5, P2); h = [lerp(X + 34, hR[0], k), lerp(Y + 55, hR[1], k)]; pg = 1; } else if (t < LK) { const k = mov(t, P2 + 0.1, P2 + 0.5); h = [lerp(hR[0], X + 34, k), lerp(hR[1], Y + 55, k)]; } else { const k = mov(t, LK, LK + 0.4); h = [lerp(X + 34, X + 41, k), lerp(Y + 55, Y + 32 + Math.round(Math.sin(t * 3)), k)]; } if (pg) sheet(h[0] + 6, h[1] - 2); armW(K, N, [X + 5, Y + 45], [X + 2, Y + 55]); if (h[1] < Y + 40) arm2(K, N, [X + 31, Y + 45], [X + 40, Y + 47], h); else armW(K, N, [X + 31, Y + 45], h); }
      }, (g) => {
        const s = { size: 16 }, A = mpl(g, L.on, { ...s, fill: PYL }).g, B = mpl(g, L.off, { ...s, fill: MNL }).g, C = mpl(g, L.api, { ...s, fill: "#DCE5FF" }).g; return (t) => { if (t < FL2) popPut(A, t, LB, CX * 4, 578); else { const k = 1 - mov(t, FL2, FL2 + 0.25); see(A, k > 0.05 ? 1 : 0); put(A, CX * 4, 578, k || 0.01, k || 0.01); } popPut(B, t, FL2 + 0.15, 136, 228); popPut(C, t, OP1 + 0.1, 662, 228); };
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
