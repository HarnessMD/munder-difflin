/* Bright coded scenes for "ChatGPT for Marketing". Vanilla JS, no library.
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
  /* an ellipse as points, so it can be turned; q places a point */
  const elp = (q, cx, cy, rx, ry, a0 = 0, a1 = 360) => { const o = []; for (let a = a0; a <= a1; a += 15) { const z = (a * Math.PI) / 180; o.push(q(cx + Math.cos(z) * rx, cy + Math.sin(z) * ry)); } return o; };
  /* the owner of the teapot shop, the same person in every picture */
  const OWN = "kevin";
  const owner = (K, x, y, d = 0, up = 0, grin = 1) => { fig(K, OWN, x, y, d, up); if (grin) smile(K, OWN, x, y); K.box(x + 10, y + 44, 17, 12, MNT); K.R(x + 11, y + 45, 15, 1, "#D3F6E5"); K.R(x + 11, y + 39, 2, 5, MNT); K.R(x + 24, y + 39, 2, 5, MNT); };
  /* eight hats: q places a point of the hat, 0 0 is the middle of its rim, up is minus */
  const HATS = [
    { h: 10, d: (K, q) => { poly(K, [q(-15, 1), q(15, 1), q(15, -3), q(-15, -3)], "#8E74E0"); poly(K, elp(q, 2, -7, 23, 6), "#B69CFF"); seg1(K, q(-13, -9), q(8, -11), "#E6DEFF", 2); } },
    { h: 10, d: (K, q) => { poly(K, [q(10, 0), q(28, 3), q(28, 0), q(16, -5)], "#5FC296"); poly(K, elp(q, 1, -5, 19, 7), "#9FE0C2"); [-9, 0, 9].forEach((x) => seg1(K, q(x + 1, -10), q(x * 1.3 + 1, 0), "#5FC296")); seg1(K, q(-15, -5), q(17, -5), "#5FC296"); seg1(K, q(-11, 0), q(-28, -8), OUTL, 5); seg1(K, q(-12, 0), q(-25, -6), "#6C8EF5", 3); seg1(K, q(-26, -7), q(-27, -7), "#F3E4C6", 3); } },
    { h: 13, d: (K, q) => { poly(K, [q(-9, 1), q(-28, 3), q(-28, -1), q(-13, -5)], "#EBB840"); poly(K, [q(-16, 1), ...elp(q, 0, 0, 16, 14, 180, 360), q(16, 1)], "#FFD55E"); seg1(K, q(-10, -8), q(-4, -12), "#FFF3CC", 2); poly(K, [q(-6, 1), q(9, 1), q(9, -8), q(-6, -8)], "#FFFFFF"); [-4, 1, 6].forEach((x) => seg1(K, q(x, -5), q(x + 1, -8), OUTL, 2)); seg1(K, q(-6, -4), q(9, -4), OUTL); } },
    { h: 13, d: (K, q) => { poly(K, [q(-20, -10), q(-14, -14), q(14, -14), q(20, -10), q(14, -4), q(-14, -4)], "#6C8EF5"); seg1(K, q(-14, -12), q(8, -12), "#B9CAFF", 2); poly(K, [q(-14, 0), q(14, 0), q(14, -4), q(-14, -4)], "#DCE5FF"); poly(K, [q(-13, 0), q(13, 0), q(8, 2), q(-8, 2)], "#3B3A55"); poly(K, [q(-6, -3), q(6, -3), q(6, -10), q(-6, -10)], "#FFFFFF"); seg1(K, q(-5, -9), q(0, -6), "#6E7480"); seg1(K, q(5, -9), q(0, -6), "#6E7480"); } },
    { h: 12, d: (K, q) => { poly(K, [q(-24, 3), q(-13, -4), q(13, -4), q(24, 3), q(12, 1), q(-12, 1)], "#B89468"); poly(K, [q(-14, 0), ...elp(q, 0, -1, 14, 13, 180, 360), q(14, 0)], "#DDBE92"); [-7, 0, 7].forEach((x) => seg1(K, q(x, -11 + Math.abs(x) * 0.3), q(x, -1), "#B89468")); [-9, -4].forEach((y) => seg1(K, q(-11, y), q(11, y), "#B89468")); [-1, 1].forEach((s) => poly(K, [q(s * 14, -2), q(s * 11, -11), q(s * 3, -14), q(s * 7, -3)], "#C9A878")); [[-4, -15], [4, -15]].forEach(([x, y]) => poly(K, [q(0, -14), q(x, y - 2), q(x, y + 2)], "#6C8EF5")); } },
    { h: 15, d: (K, q) => { const D = [[-9, -12, 6], [9, -12, 6], [0, -14, 7]]; D.forEach(([x, y, r]) => { const p = q(x, y).map(Math.round); pxDisc(K, p[0], p[1], r + 1, OUTL); }); D.forEach(([x, y, r]) => { const p = q(x, y).map(Math.round); pxDisc(K, p[0], p[1], r, "#FFFFFF"); }); poly(K, [q(-11, 0), q(11, 0), q(12, -7), q(-12, -7)], "#FFFFFF"); poly(K, [q(-10, -6), q(10, -6), q(8, -11), q(-8, -11)], "#FFFFFF", null); [-6, 0, 6].forEach((x) => seg1(K, q(x, -2), q(x, -8), "#CFDCEB")); } },
    { h: 16, d: (K, q) => { poly(K, [q(-10, 0), q(10, 0), q(0, -18)], "#CDB8FF"); [[-4, -3, "#FFCA54"], [4, -5, "#5FC296"], [-1, -8, "#6C8EF5"], [0, -13, "#FFCA54"]].forEach(([x, y, c]) => { const p = q(x, y).map(Math.round); K.R(p[0] - 1, p[1] - 1, 3, 3, c); }); } },
    { h: 11, d: (K, q) => { poly(K, [q(-6, -2), q(6, -2), q(7, -11), q(-7, -11)], "#3B3A55"); poly(K, [q(-6, -2), q(6, -2), q(6, -5), q(-6, -5)], "#6C8EF5", null); seg1(K, q(-4, -9), q(-3, -6), "#8783A8", 1); poly(K, [q(-10, 0), q(10, 0), q(10, -2), q(-10, -2)], "#3B3A55"); } },
  ];
  /* a wooden step ladder seen from the front: x its middle, y0 its top, f the floor, w half its width at the foot */
  const ladder = (K, x, y0, f, w = 16, st = 12) => { const { R } = K; [-1, 1].forEach((k) => { seg1(K, [x + k * (w - 5), y0], [x + k * w, f], OUTL, 5); seg1(K, [x + k * (w - 5), y0 + 1], [x + k * w, f - 1], "#DDB98D", 3); }); for (let y = f - st; y > y0 + 4; y -= st) { const h = w - 5 * ((f - y) / (f - y0)); R(x - h, y - 1, h * 2 + 1, 5, OUTL); R(x - h, y, h * 2 + 1, 3, "#EBCFA3"); } K.rbox(x - w + 2, y0 - 1, w * 2 - 3, 5, "#EBCFA3"); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "ChatGPT for Marketing", (K, t) => {
        const { R, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, br = Math.sin(w4), FL = 122; hall(K, AW, AH, FL, "#FFF6DE", "#FFFDF6", "#F6E8C6");
        /* the shop: shelves with teapots and cups, a window */
        [[14, 48], [14, 88]].forEach(([x, y], j) => { box(x, y, 84, 5, "#DDB98D"); R(x + 1, y + 1, 82, 1, "#F2DDBD"); [x + 8, x + 72].forEach((q) => box(q, y + 4, 4, 7, "#C29468")); if (j) { teapot(K, x + 60, y - 1, 0.9, -1, { Y: "#B69CFF", H: "#E6DEFF", D: "#8E74E0", M: "#CDB8FF" }); [x + 8, x + 22].forEach((q, i) => { rbox(q, y - 10, 10, 10, i ? "#FFE08C" : "#BFF0D8"); R(q + 2, y - 8, 1, 5, "#FFFFFF"); }); } else { teapot(K, x + 24, y - 1, 0.9, 1); [x + 52, x + 66].forEach((q, i) => { rbox(q, y - 10, 10, 10, i ? "#DCE5FF" : "#FFE08C"); R(q + 2, y - 8, 1, 5, "#FFFFFF"); }); } });
        pane(K, 254, 22, 50, 56); R(250, 78, 58, 4, "#DDB98D"); { box(286, 122, 16, 22, "#B69CFF"); R(287, 123, 14, 3, "#E6DEFF"); [[294, 108, 9], [287, 114, 6], [301, 114, 6]].forEach(([x, y, r]) => pxDisc(K, x, y, r + 1, OUTL)); [[294, 108, 9], [287, 114, 6], [301, 114, 6]].forEach(([x, y, r]) => pxDisc(K, x, y, r, "#6FBF5B")); pxDisc(K, 291, 104, 3, "#A3DC8E"); }
        /* the owner under the tower, arms out for balance */
        const x = 130, y = 97; ell(K, x + 18, 158, 24, 2, SHD); { const u = Math.round(br); armW(K, OWN, [x + 6, y + 44], [x - 12, y + 35 - u]); armW(K, OWN, [x + 30, y + 44], [x + 48, y + 35 + u]); } owner(K, x, y, 1, 1, 0);
        /* the tower of hats, a little more bent with every hat */
        let c = [x + 18, y + 8], a = 0.0; const P0 = []; HATS.slice(0, 7).forEach((h, i) => { P0.push([c, a]); const q = turn2(c, a); c = q(0, -h.h); a += 0.078 + br * 0.005; }); P0.forEach(([p, z], i) => HATS[i].d(K, turn2(p, z)));
        /* the ladder and the agent that takes only the top hat */
        const cx = 209, ft0 = 66; ladder(K, cx, ft0, 156, 20, 14);
        const tip = P0[6], tq = turn2(tip[0], tip[1])(0, -18), hc = [tq[0] + 2, tq[1] - 2 - Math.round(br + 1)], hq = turn2(hc, 0.3), h1 = hq(11, -1), h2 = hq(7, -9);
        robo(K, cx, ft0, SK, { d: -3, up: 1, aL: h1, aR: h2 }); R(cx - 4, ft0 - 26, 7, 1, OUTL); rbox(cx - 3, ft0 - 26, 5, 5, "#F4B6C6"); R(cx - 1, ft0 - 25, 1, 2, "#E6A6BA");
        HATS[7].d(K, hq); [h1, h2].forEach((h) => { const p = h.map(Math.round); pxDisc(K, p[0], p[1], 3, OUTL); pxDisc(K, p[0], p[1], 2, SK.l); });
      });
    },
  };
  SC.tags = {
    dur: 14.6, still: 14,
    build(svg, api) {
      const L = { draft: "draft", file: "your file", proof: "proof?" };
      const PX = 48, PY = 13, PW = 80, PH = 110, BX = 82, B1 = 64, B2 = 80, B3 = 96, B4 = 111, CX = 27, F0 = 90;
      const PS1 = 2, D1 = 2.5, G1 = 3.1, S0 = 3.7, S9 = 4.4, D2 = 5, G2 = 5.5, TA = 6.1, D3 = 6.8, G3 = 7.3, TB = 7.9, DN = 8.4, O0 = 8.1, O1 = 9.1, RD = 9.2, SK0 = 9.9, SK1 = 10.6, BK0 = 10.7, WP = 11.2, WE = 12.4, FA = 12.1, N = OWN;
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K; hall(K, SW, 150, 128, "#F1F7FF", "#FCFEFF", "#DDE9F6");
        /* a workshop inside the shop: no window, no street; tools on a board, a shelf with pots */
        box(5, 8, 36, 33, "#F3DDB5"); for (let i = 9; i < 40; i += 6) for (let j = 12; j < 40; j += 6) R(i, j, 1, 1, "#D8BB88"); { box(10, 14, 3, 13, "#C29468"); rbox(8, 26, 7, 8, "#6C8EF5"); box(21, 18, 3, 17, "#C29468"); rbox(17, 13, 11, 6, "#C9CFDC"); box(33, 14, 3, 12, "#7FD8AE"); box(33, 25, 3, 10, "#C9CFDC"); }
        box(160, 36, 36, 4, "#DDB98D"); R(161, 37, 34, 1, "#F2DDBD"); [165, 188].forEach((x) => box(x, 39, 3, 6, "#C29468")); teapot(K, 172, 35, 0.55, -1, { Y: "#B69CFF", H: "#E6DEFF", D: "#8E74E0", M: "#CDB8FF" }); teapot(K, 188, 35, 0.4, 1, { Y: "#FFD978", H: "#FFF3CC", D: "#EBB840", M: "#FFE6A3" });
        /* the poster, unrolled from the top */
        const un = mov(t, 0.3, PS1), ph = Math.round(lerp(8, PH, un)); R(PX + 2, PY + 3, PW, ph, SHD); box(PX, PY, PW, ph, "#FFFFFF"); const Q = clip(K, PX + 1, PY + 1, PX + PW - 1, PY + ph - 1);
        ell(Q, 88, 41, 32, 17, "#EAF4FF"); teapot(Q, 87, 55, 1.15, -1); [[82, 28], [88, 24], [94, 28]].forEach(([x, y]) => {}); 
        const ok1 = t > S9, wipe = cl((t - WP) / (WE - WP)), bar = (x, y, w, c, h = 6) => { if (w > 0) { Q.R(x, y, w, h, c); } };
        bar(58, B1, 62, ok1 ? "#7FD8AE" : "#8E97AA", 7); bar(BX, B2, 38, "#8E97AA"); { const x1 = lerp(120, BX - 3, wipe); bar(BX, B3, Math.round(x1 - BX), "#8E97AA"); if (wipe > 0 && wipe < 1) Q.R(Math.round(x1), B3 - 1, Math.round(120 - x1), 8, "#EAF6FF"); else if (wipe >= 1 && t < WE + 0.7) Q.R(BX, B3 - 1, 38, 8, "#F3FAFF"); } bar(58, B4, 30, "#CBD3DF", 5);
        if (un < 1) { rbox(PX - 2, PY + ph - 3, PW + 4, 6, "#EAF0F8"); R(PX, PY + ph - 2, PW, 1, "#FFFFFF"); } if (un >= 1) [[PX + 3, PY + 3], [PX + PW - 5, PY + 3]].forEach(([x, y]) => R(x, y, 2, 2, "#6C8EF5"));
        /* the ladder, the agent on it, its folder */
        ladder(K, CX, 84, 147, 17, 12);
        const foot = Math.round(t < D1 ? F0 : t < D2 ? lerp(F0, 102, mov(t, D1, G1)) : t < D3 ? lerp(102, 114, mov(t, D2, G2)) : t < DN ? lerp(114, 126, mov(t, D3, G3)) : 126), step = (t > D1 && t < G1) || (t > D2 && t < G2) || (t > D3 && t < G3);
        const empty = (t > G2 && t < TA) || (t > G3 && t < TB), pt = t < PS1 ? [54 + Math.round(Math.sin(t * 9) * 3), Math.min(foot - 6, PY + ph - 2)] : t < D1 ? undefined : t < D2 ? [54, B1 + 4] : t < TA + 0.3 ? [48, B2 + 3] : t < TB + 0.4 && t > D3 ? [48, B3 + 3] : undefined;
        const fold = t > PS1 + 0.2, fx = CX - 12, fy = foot - 15, watch = t > O0 + 0.5;
        robo(K, CX, foot, SK, { d: t < PS1 + 0.2 ? 3 : empty ? 0 : watch ? 4 : 3, up: empty ? -2 : 0, unsure: empty, happy: t > WE + 0.2 ? 1 : 0, step: ft(t, step), aR: pt, aL: fold ? [CX - 13, foot - 7] : undefined });
        if (t < PS1) { const h = pt; seg1(K, h, [h[0] + 5, h[1] - 4], OUTL, 3); seg1(K, h, [h[0] + 5, h[1] - 4], "#C29468", 1); rbox(h[0] + 4, h[1] - 8, 7, 6, "#6C8EF5"); pxDisc(K, h[0], h[1], 3, OUTL); pxDisc(K, h[0], h[1], 2, SK.l); }
        if (fold) { box(fx, fy, 25, 13, "#6C8EF5"); R(fx + 1, fy + 1, 11, 11, "#B9CAFF"); R(fx + 13, fy + 1, 11, 11, "#DCE5FF"); R(fx + 12, fy, 1, 13, OUTL); if (t < S0) { R(fx + 14, fy + 2, 9, 9, "#FFFFFF"); R(fx + 15, fy + 4, 7, 1, "#7FD8AE"); R(fx + 15, fy + 6, 5, 1, "#A7AEBB"); } pxDisc(K, fx, fy + 9, 3, OUTL); pxDisc(K, fx, fy + 9, 2, SK.l); }
        /* the sheet that proves the first line */
        if (t > S0) { const k = mov(t, S0, S9), x = Math.round(lerp(fx + 14, 134, k)), y = Math.round(lerp(fy, 50, k) - Math.sin(k * Math.PI) * 34), w = Math.round(lerp(10, 21, k)), h = Math.round(lerp(10, 25, k)); if (k >= 1) { seg1(K, [120, B1 + 3], [x, B1 + 3], OUTL, 3); seg1(K, [120, B1 + 3], [x, B1 + 3], "#7FD8AE", 1); } box(x, y, w, h, "#FFFFFF"); if (k < 1 && w > 13) [5, 9, 13].forEach((d) => { if (d < h - 2) R(x + 3, y + d, w - 6, d === 9 ? 2 : 1, d === 9 ? "#7FD8AE" : "#A7AEBB"); }); if (k >= 1) { R(x + 3, y + 12, 15, 4, "#7FD8AE"); [6, 9, 18, 21].forEach((d, i) => R(x + 3, y + d, i % 2 ? 11 : 15, 1, "#A7AEBB")); pxDisc(K, x + 10, y + 1, 2, OUTL); R(x + 9, y, 3, 3, "#FFCA54"); } }
        /* the yellow tags */
        const tag = (y, a, fall) => { const k = pop(t, a); if (k < 0.3) return; const dy = Math.round((1 - k) * -5); if (fall > 0) { const g = Math.min(1, fall * fall * 1.6), yy = lerp(y, 141, g); if (g >= 1) { poly(K, [[54, 139], [74, 139], [79, 142], [74, 145], [54, 145]], "#FFE08C"); return; } poly(K, [[53, yy - 5], [73, yy - 5], [78, yy], [73, yy + 5], [53, yy + 5]], "#FFE08C"); return; } seg1(K, [77, y + dy], [BX + 1, y], OUTL, 1); poly(K, [[52, y - 6 + dy], [73, y - 6 + dy], [79, y + dy], [73, y + 6 + dy], [52, y + 6 + dy]], "#FFCA54"); R(53, y - 5 + dy, 20, 1, "#FFE9A8"); R(75, y - 1 + dy, 2, 2, "#FFFFFF"); };
        tag(B2 + 3, TA, 0); tag(B3 + 3, TB, t - FA);
        /* a pail with water at the foot of the poster */
        rbox(114, 135, 15, 13, "#C9CFDC"); R(115, 136, 13, 3, "#BFE3FA"); R(116, 141, 1, 5, "#FFFFFF");
        /* the owner with a coffee */
        if (t > O0) { const wk = t < O1, x = Math.round(lerp(204, 133, mov(t, O0, O1)) - 11 * mov(t, WP, WE) * (1 - mov(t, WE + 0.1, WE + 0.6)) + (t > SK0 && t < SK1 ? Math.sin(((t - SK0) / (SK1 - SK0)) * Math.PI * 5) * 1.5 : 0)), y = 82 + (wk && Math.floor(t * 8) % 2 ? -1 : 0) + (t > WE + 0.3 && t < WE + 0.8 ? 1 : 0); ell(K, x + 18, 147, 17, 2, SHD); owner(K, x, y, -1, t > RD && t < BK0 ? 1 : 0, t < RD || t > WE);
          const m = [x + 41, y + 41]; arm2(K, N, [x + 31, y + 45], [x + 40, y + 52], m); rbox(m[0] - 3, m[1] - 9, 8, 9, "#FFFFFF"); R(m[0] - 2, m[1] - 8, 6, 2, "#A37853"); if (Math.floor(t * 3) % 2) R(m[0], m[1] - 13, 1, 3, "#D5DEEC"); else R(m[0] + 2, m[1] - 13, 1, 3, "#D5DEEC"); hand(K, N, m);
          const zig = Math.sin(t * 15) * 2, wx = lerp(118, 90, cl((t - WP) / (WE - WP))), rest = [x - 1, y + 53], pail = [122, 133], bar3 = [wx, B3 + 4 + zig]; let h = rest; if (t > BK0) h = t < BK0 + 0.25 ? [lerp(rest[0], pail[0], mov(t, BK0, BK0 + 0.25)), lerp(rest[1], pail[1], mov(t, BK0, BK0 + 0.25))] : t < WP ? [lerp(pail[0], 118, mov(t, BK0 + 0.25, WP)), lerp(pail[1], B3 + 4, mov(t, BK0 + 0.25, WP))] : t < WE ? bar3 : [lerp(90, rest[0], mov(t, WE, WE + 0.5)), lerp(B3 + 4, rest[1], mov(t, WE, WE + 0.5))]; const wet = t > BK0 + 0.25;
          if (wet) { rbox(Math.round(h[0]) - 8, Math.round(h[1]) - 5, 9, 10, "#7FD8AE"); R(Math.round(h[0]) - 7, Math.round(h[1]) - 4, 7, 2, "#D3F6E5"); } armW(K, N, [x + 5, y + 45], h); if (t > WP && t < WE) [0, 1].forEach((i) => R(Math.round(h[0]) - 6 + i * 4, Math.round(B3 + 11 + ((t * 9 + i * 3) % 7)), 1, 2, "#8FC3F7")); }
      }, (g) => {
        const A = mpl(g, L.draft, { size: 21, fill: "#DCE5FF" }).g, B = mpl(g, L.file, { size: 18, fill: MNL }).g, T = [mpl(g, L.proof, { size: 17.5, pad: 4, h: 34, fill: "#FFCA54" }), mpl(g, L.proof, { size: 17.5, pad: 4, h: 34, fill: "#FFCA54" })]; T.forEach((c) => { c.c.r.setAttribute("stroke", "none"); c.c.r.setAttribute("fill", "none"); });
        return (t) => { popPut(A, t, PS1 + 0.1, 352, 52); popPut(B, t, S9 + 0.1, 578, 172); popPut(T[0].g, t, TA + 0.1, 254, (B2 + 3.5) * 4); if (t < FA) popPut(T[1].g, t, TB + 0.1, 254, (B3 + 3.5) * 4); else { see(T[1].g, 0); put(T[1].g, 254, 398, 0.01, 0.01); } };
      });
    },
  };
  /* a small teapot in rows, for the shop signs; the second one is boxy */
  const POT1 = ["......##......", ".....####.....", "....######....", "##.########...", ".##########.##", "..##########.#", "..##########.#", "..############", "...########...", "....######...."], POT2 = [".....##.....", "...######...", "#.########..", "##########.#", ".##########.", ".#########.#", "..########.#", "..#########.", "..########.."];
  /* two signs of the same shop: a round blue one and a square green one, c the middle */
  const signA = (K, x, y) => { x = Math.round(x); y = Math.round(y); pxDisc(K, x, y, 13, OUTL); pxDisc(K, x, y, 12, "#6C8EF5"); pxDisc(K, x, y, 10, "#FFFFFF"); pxDisc(K, x, y, 9, "#6C8EF5"); K.rows(x - 7, y - 5, POT1, "#FFFFFF"); };
  const signB = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.box(x - 12, y - 12, 25, 25, "#5FC296"); K.R(x - 10, y - 10, 21, 21, "#BFF0D8"); K.R(x - 9, y - 9, 19, 19, "#5FC296"); K.rows(x - 6, y - 7, POT2, "#FFFFFF"); K.R(x - 6, y + 5, 13, 2, "#FFFFFF"); };
  /* the brand book: x its left side, f its foot */
  const book = (K, x, f) => { x = Math.round(x); f = Math.round(f); K.rbox(x, f - 27, 19, 27, "#B69CFF"); K.R(x + 1, f - 26, 3, 25, "#8E74E0"); K.R(x + 5, f - 26, 13, 1, "#E6DEFF"); K.R(x + 6, f - 21, 11, 9, "#FFF3CC"); [["#6C8EF5", 0], ["#7FD8AE", 4], ["#FFCA54", 8]].forEach(([c, d]) => K.R(x + 7 + d, f - 19, 2, 5, c)); K.R(x + 15, f - 1, 1, 1, "#FFFFFF"); };
  SC.signs = {
    dur: 15, still: 9.6,
    build(svg, api) {
      const L = { space: "your Space", guide: "brand guide", which: "which one counts?" };
      const F = 142, T0 = 0.1, T1 = 1.6, B0 = 1.8, B1 = 2.3, W1 = 3, P1 = 3.4, W2 = 4.2, S0 = 4.4, S1 = 5.5, O0 = 7.4, O1 = 8.4, PT = 8.8, PE = 10.2, W3 = 11, P3 = 11.4, W4 = 12.4, DR = 12.8, LC = 13.2, HX = 62, SX = 98, BX = 113, AX = 149, BD = 93, N = OWN;
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K; hall(K, SW, 150, 128, "#FFF6DE", "#FFFDF6", "#F6E8C6"); pane(K, 14, 10, 44, 38); R(10, 48, 52, 3, "#DDB98D");
        /* the open shelf */
        box(104, 48, 92, 96, "#DDB98D"); box(108, 53, 84, 40, "#F8EBD2"); box(108, 98, 84, 41, "#F1DFBE"); R(109, 54, 82, 3, "#E6CDA2"); R(109, 99, 82, 3, "#DDC39A"); R(104, 93, 92, 1, OUTL); R(105, 94, 90, 3, "#EBCFA3"); R(105, 49, 90, 2, "#F2DDBD"); 
        /* the chest in the corner, its lid behind */
        const lid = mov(t, LC, LC + 0.35), cx0 = 5, cy = 119; ell(K, 19, 143, 17, 2, SHD); if (lid < 1) { const h = Math.round(lerp(13, 2, lid)); box(cx0, cy - h, 29, h + 1, "#C29468"); R(cx0 + 2, cy - h + 2, 25, Math.max(0, h - 3), "#A37853"); }
        /* the hand truck with two boxes */
        const roll = mov(t, T0, T1), tx = Math.round(lerp(-6, 82, roll)), rolling = t < T1; ell(K, tx + 12, F + 1, 15, 2, SHD); seg1(K, [tx, F - 3], [tx - 4, F - 42], OUTL, 4); seg1(K, [tx, F - 3], [tx - 4, F - 41], "#8E949E", 2); box(tx - 1, F - 4, 25, 3, "#8E949E");
        [[F - 20, "#EBCFA3", "#7FD8AE"], [F - 36, "#E0C08F", "#FFCA54"]].forEach(([y, c, s], i) => { const open = i ? t > B0 - 0.1 : t > S0 - 0.15; box(tx + 1, y, 22, 17, c); R(tx + 10, y + 1, 4, open ? 3 : 15, s); if (open && i) { poly(K, [[tx + 1, y], [tx - 4, y - 5], [tx + 7, y - 5], [tx + 10, y]], "#F2DDBD"); poly(K, [[tx + 22, y], [tx + 27, y - 5], [tx + 17, y - 5], [tx + 14, y]], "#F2DDBD"); } }); [tx + 2, tx + 20].forEach((x) => { pxDisc(K, x, F, 3, OUTL); pxDisc(K, x, F, 1, "#C9CFDC"); });
        const topY = F - 36;
        /* where the agent is */
        const go1 = mov(t, B1, W1), bk1 = mov(t, P1, W2), go2 = mov(t, PE, W3), bk2 = mov(t, P3, W4), ax = rolling ? tx - 20 : t < P1 ? lerp(HX, SX, go1) : t < PE ? lerp(SX, HX, bk1) : t < P3 ? lerp(HX, SX + 26, go2) : lerp(SX + 26, 48, bk2), wk = rolling || (t > B1 && t < W1) || (t > P1 && t < W2) || (t > PE && t < W3) || (t > P3 && t < W4), cx = Math.round(ax);
        /* things already on the shelf */
        if (t > P1) book(K, BX, BD); if (t > P3) { signA(K, AX, BD - 13); const g = t - P3; if (g < 1.1) [[-18, 0], [18, 0], [-13, -13], [13, -13], [0, -18]].forEach(([a, b], i) => { if (g < 0.8 || i % 2) { const k = 1 + cl(g / 0.4) * 0.16; seg1(K, [AX + a * k, BD - 13 + b * k], [AX + a * k * 1.22, BD - 13 + b * k * 1.22], "#FFCA54", 2); } }); }
        /* what the agent holds */
        let aL, aR, d = 0, up = 0, uns = 0, hp = 0, draw = null, pre = null; const lift = mov(t, S0, S1), hold = t > S0 && t < PE;
        if (rolling || t < B0 - 0.2) { aR = [tx - 3, F - 34]; d = 3; }
        else if (t < P1) { const k = mov(t, B0, B1), up1 = mov(t, W1, P1), h = [lerp(cx + 27, BX + 3, up1), lerp(topY + 14 - k * 18, BD - 3, up1)]; aR = h; d = 3; draw = [() => { if (t < B1) { const Q = clip(K, 0, 0, SW, topY + 1); book(Q, h[0] - 3, h[1] + 3); } else book(K, h[0] - 3, h[1] + 3); }, [h]]; }
        else if (hold) { const rise = mov(t, S0, S0 + 0.6), over = mov(t, S0 + 0.5, S1), y = lerp(126, 92, rise), hR = [cx + 20, F - 34], gl = mov(t, S1 - 0.35, S1), hL = [lerp(cx - 13, cx - 20, gl), lerp(F - 8, F - 34, gl)]; aR = hR; aL = hL; const j = t > S1 ? Math.round(Math.sin(t * 2.6)) : 0, lk = t > S1 + 0.2 && t < O0 + 0.6 ? (Math.floor((t - S1) / 0.7) % 2 ? 3 : -3) : t > PT ? 3 : t > O0 ? 3 : t < S0 + 0.7 ? 3 : 0; d = lk; uns = t > S1 + 0.3 && t < PT + 0.5 ? 1 : 0; hp = t > PT + 0.6 ? 1 : 0; const sx = [lerp(cx + 32, cx - 28, over), lerp(cx + 32, cx + 28, over)], C2 = rise < 1 ? clip(K, 0, 0, SW, topY + 1) : K; pre = () => signB(C2, sx[0], y - j); draw = [() => signA(C2, sx[1], y + j), [hL, hR]]; }
        else if (t > PE) { const up3 = mov(t, W3, P3), dr = mov(t, W4, DR), gy = lerp(94, 128, Math.pow(cl((t - W4 - 0.15) / 0.45), 2)); d = t < P3 ? 3 : t < LC + 0.2 ? -3 : 0; hp = t > LC + 0.3 ? 1 : 0; const gx = t < W4 ? cx - 28 : lerp(12, 19, dr); if (t < P3) { const a = [lerp(cx + 28, AX, up3), lerp(92, BD - 13, up3)]; aR = [a[0] - 8, a[1] + 12]; draw = [() => signA(K, a[0], a[1]), [aR]]; } const gr = t < W4 + 0.6; aL = t < W4 ? [cx - 20, F - 34] : t < LC ? [cx - 18, F - 34 + dr * 3] : t < LC + 0.4 ? [cx - 16, F - 25] : undefined; if (gr) { const D0 = draw; draw = [() => { signB(t < W4 ? K : clip(K, 0, 0, SW, cy + 1), gx, t < W4 ? 92 : gy); if (D0) D0[0](); }, [...(D0 ? D0[1] : []), aL]]; } }
        if (t < T0 + 0.05) aR = [tx - 3, F - 34];
        const dash = () => { ell(K, cx, F + 1, 14, 2, SHD); if (pre) pre(); robo(K, cx, F, SK, { d, up, unsure: uns, happy: hp, step: ft(t, wk), aL, aR }); if (draw) { draw[0](); draw[1].forEach((h) => { if (h) { const p = h.map(Math.round); pxDisc(K, p[0], p[1], 3, OUTL); pxDisc(K, p[0], p[1], 2, SK.l); } }); } }; dash();
        /* the front of the chest hides what goes in */
        box(cx0, cy, 29, 24, "#C29468"); R(cx0 + 1, cy + 1, 27, 2, "#DDB98D"); [cx0 + 4, cx0 + 23].forEach((x) => R(x, cy + 1, 2, 22, "#8E6B49")); box(cx0 + 11, cy + 5, 7, 7, "#FFCA54"); R(cx0 + 14, cy + 7, 1, 3, OUTL); if (lid >= 1) { rbox(cx0 - 1, cy - 4, 31, 6, "#DDB98D"); R(cx0, cy - 3, 29, 1, "#F2DDBD"); }
        /* the owner comes in and points */
        if (t > O0) { const x = Math.round(lerp(204, 161, mov(t, O0, O1))), y = 79 + (t < O1 && Math.floor(t * 8) % 2 ? -1 : 0); ell(K, x + 18, F + 1, 17, 2, SHD); owner(K, x, y, -1, 0, 1); armW(K, N, [x + 31, y + 45], [x + 34, y + 54]); const k = mov(t, O1, PT) * (1 - mov(t, PE, PE + 0.4)), rest = [x - 1, y + 54], h = [lerp(rest[0], x - 23, k), lerp(rest[1], y + 27, k)]; if (k > 0.3) { seg1(K, h, [h[0] - 9, h[1] - 5], OUTL, 5); seg1(K, h, [h[0] - 8, h[1] - 4], tint(N, 8, 10), 3); } armW(K, N, [x + 5, y + 45], h); }
      }, (g) => {
        const A = mpl(g, L.space, { size: 21, fill: "#DCE5FF" }).g, B = mpl(g, L.guide, { size: 17, fill: "#E6DEFF" }).g, C = mpl(g, L.which, { size: 19, fill: PYL }).g;
        return (t) => { popPut(A, t, 0.4, 600, 170); popPut(B, t, P1 + 0.15, 504, 241); if (t < PE) popPut(C, t, S1 + 0.3, 258, 262); else { const k = 1 - mov(t, PE, PE + 0.25); see(C, k > 0.05 ? 1 : 0); put(C, 258, 262, k || 0.01, k || 0.01); } };
      });
    },
  };
  /* a big paper plane seen from the side and a little from above; the points of N nose, F far tip, A and B the fold, W near tip */
  const PL = { N: [138, 114], F: [56, 78], A: [70, 97], B: [66, 105], W: [44, 121] };
  const paper = (K, q, k) => { /* k 0 a flat sheet, 1 the plane */ const s = mov(k, 0, 0.5), u = mov(k, 0.45, 1), S0 = { N: [138, 106], N2: [118, 122], F: [62, 88], A: [54, 97], B: [54, 97], W: [44, 112] }, m = (a, b) => [lerp(S0[a][0], PL[b][0], u), lerp(S0[a][1], PL[b][1], u)], M = [[lerp(138, 138, s), lerp(106, 113, s)], [lerp(118, 136, s), lerp(122, 115, s)]], N = m("N", "N"), n1 = [lerp(M[0][0], PL.N[0], u), lerp(M[0][1], PL.N[1], u)], n2 = [lerp(M[1][0], PL.N[0], u), lerp(M[1][1], PL.N[1], u)], F = m("F", "F"), A = m("A", "A"), B = m("B", "B"), W = m("W", "W"), Z = (p) => q(p[0], p[1]);
    if (k < 1) { poly(K, [Z(F), Z(n1), Z(n2), Z(W), Z(B)], "#FFFFFF"); }
    poly(K, [Z(n1), Z(F), Z(A)], "#EAF4FF"); poly(K, [Z(n1), Z(A), Z(B), Z(n2)], "#C9D9EE"); poly(K, [Z(n2), Z(B), Z(W)], "#FFFFFF"); };
  /* a tiny plane, 7 wide; c white or yellow, d where it flies */
  const TINY = ["oo.......", "owooo....", ".owwwooo.", "..owwwwwo", ".offfooo.", "ofoo.....", "oo......."], tiny = (K, x, y, c, d = 1) => spr(K, TINY, { o: "#4A5578", w: c, f: "#C9D9EE" }, Math.round(x), Math.round(y) + 3, d);
  /* a small mailbox on a post; up lifts its flag */
  const mailb = (K, x, f, c, up) => { K.R(x - 1, f - 6, 3, 7, OUTL); K.R(x, f - 6, 1, 6, "#C29468"); if (up) { K.box(x - 2, f - 17, 5, 6, "#FFFFFF"); K.R(x - 1, f - 15, 3, 1, "#A7AEBB"); } K.rbox(x - 4, f - 13, 9, 8, c); K.R(x - 3, f - 12, 7, 1, "#FFFFFF"); K.R(x - 2, f - 9, 5, 1, OUTL); };
  SC.plane = {
    dur: 16.4, still: 7.4,
    build(svg, api) {
      const L = { draft: "draft", ask: "always ask", sent: "sent" };
      const FD = 2.6, R0 = 2.9, R1 = 3.5, KN = 3.7, O0 = 4.5, O1 = 5.7, C0 = 6, C1 = 7.7, ND = 7.8, B0 = 8.4, B1 = 9.6, PU = 9.9, OP = 10.4, GO = 10.8, BU = 12.1, FL2 = 14.1, N = OWN, GX = 144, KX = 47, KY = 127;
      const BOX = []; [70, 87, 105, 124].forEach((f, j) => { for (let i = 0; i < 5; i++) BOX.push([151 + i * 10 + (j % 2) * 2, f, ["#8FC3F7", "#7FD8AE", "#FFD978", "#CDB8FF"][(i + j * 2) % 4]]); });
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K; K.vgrad(0, 0, SW, 96, "#FFF6DE", "#FFFDF6", 6); for (let x = 8; x < GX; x += 14) R(x, 0, 1, 96, "#F6E8C6"); R(0, 96, SW, 5, "#FFFFFF"); R(0, 101, SW, 49, "#EBD9BC"); R(0, 101, SW, 1, "#D8C7A4"); [112, 124, 137].forEach((y) => R(0, y, SW, 1, "#DDC8A4")); pane(K, 14, 12, 34, 32); pane(K, 92, 12, 34, 32); [[10], [88]].forEach(([x]) => R(x, 44, 42, 3, "#DDB98D"));
        /* the open gate and the sunny street with its mailboxes */
        const Q = clip(K, GX, 20, SW, 150); Q.vgrad(GX, 20, 56, 40, "#BFE6FB", "#F3FBFF", 6); pxDisc(Q, 190, 30, 6, "#FFE9A0"); Q.R(GX, 54, 56, 96, "#CDEFD8"); ell(Q, 160, 58, 26, 6, "#CDEFD8"); ell(Q, 192, 57, 20, 8, "#BDEBCB"); Q.R(GX, 58, 56, 92, "#CDEFD8"); [75, 92, 110, 129].forEach((y) => { Q.R(GX, y - 4, 56, 4, "#F3E4C6"); Q.R(GX, y - 4, 56, 1, "#E2CFA8"); });
        const leave = (i) => BU + 0.6 + (3 - Math.floor(i / 5)) * 0.28 + (i % 5) * 0.05, land = (i) => leave(i) + 0.4; BOX.forEach(([x, f, c], i) => mailb(Q, x, f, c, t > land(i))); Q.R(GX, 134, 56, 16, "#E4E2DC"); Q.R(GX, 134, 56, 1, "#CFC5B2");
        box(GX - 5, 14, 62, 8, "#C9CFDC"); R(GX - 4, 15, 60, 2, "#EAF0F8"); [17, 19].forEach((y) => R(GX - 4, y + 1, 60, 1, "#A7AEBB")); box(GX - 5, 22, 5, 106, "#6C8EF5"); R(GX - 4, 23, 1, 104, "#B9CAFF");
        /* the owner behind the plane: in, along the wing, one correction, a nod, and back round the tail */
        const back = t > O0 && t < B1, ox = t < O1 ? lerp(-42, 86, mov(t, O0, O1)) : lerp(86, 6, mov(t, B0, B1 - 0.35)), front = t >= B1, wkO = (t > O0 && t < O1) || (t > B0 && t < B1), nod = t > ND && t < ND + 0.5 ? Math.round(Math.abs(Math.sin(((t - ND) / 0.5) * Math.PI * 2)) * 2) : 0, oy = Math.round(lerp(43, 80, mov(t, B1 - 0.4, B1))) + (wkO && Math.floor(t * 8) % 2 ? -1 : 0) + nod;
        const own = (withArm) => { const x = Math.round(ox); ell(K, x + 18, oy + 64, 17, 2, SHD); owner(K, x, oy, t < C0 ? 1 : t < B0 ? -1 : t < B1 ? -1 : t > GO ? 1 : 1, 0, t > ND || t < O1); if (withArm) armW(K, N, [x + 31, oy + 45], [x + 36, oy + 53]); };
        if (back) own(1);
        /* the ramp */
        poly(K, [[50, 112], [GX, 124], [GX, 135], [50, 135]], "#DDB98D"); seg1(K, [51, 113], [GX, 125], "#F2DDBD", 1); for (let x = 60; x < GX - 4; x += 14) R(x, 117 + Math.round((x - 50) * 0.13), 1, 135 - 118 - Math.round((x - 50) * 0.13), "#C29468");
        /* the plane, or the sheet it is folded from */
        const k = cl(t / FD), run = Math.pow(cl((t - GO) / (BU - GO)), 1.8) * 62, sh = (x, y) => [x + run, y + run * 0.1 - (run > 40 ? (run - 40) * 0.5 : 0)];
        if (t < BU) { paper(K, sh, k); if (k >= 1) { const fixed = t > C0 + 0.9; if (!fixed) { [[90, 110], [93, 114], [96, 110], [99, 114], [102, 111]].forEach((p, i, a) => { if (i) seg1(K, sh(...a[i - 1]), sh(...p), "#B69CFF", 2); }); } if (t > C0 + 0.9) { const w = Math.round(14 * cl((t - C0 - 0.9) / 0.6)); seg1(K, sh(90, 112), sh(90 + w, 113), "#5FC296", 2); } } }
        /* the thick blue rope and its fat knot */
        const ring = [KX, 135], tail = [50, 116], tl2 = [66, 103]; ell(K, ring[0], ring[1] + 1, 6, 2, SHD); rbox(ring[0] - 5, ring[1] - 1, 11, 4, "#8E949E"); R(ring[0] - 4, ring[1], 9, 1, "#C9CFDC");
        const tie = mov(t, R0, R1), loose = mov(t, OP, OP + 0.4), RC = "#6C8EF5", RL = "#B9CAFF"; const cord = (pts) => { pts.forEach((p) => R(Math.round(p[0]) - 2, Math.round(p[1]) - 2, 5, 5, OUTL)); pts.forEach((p, i) => R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 3, 3, Math.floor(i / 3) % 2 ? RL : RC)); }; if (tie > 0) cord(loose <= 0 ? spline([ring, [lerp(KX, tail[0], tie), lerp(ring[1], tail[1], tie)], [lerp(KX, tl2[0], tie), lerp(ring[1], tl2[1], tie)]]) : spline([ring, [KX + 4, lerp(KY, 139, loose)], [lerp(50, 57, loose), lerp(116, 137, loose)], [lerp(66, 66, loose), lerp(103, 140, loose)]]));
        box(ring[0] - 6, ring[1] + 1, 13, 4, "#8E949E"); R(ring[0] - 5, ring[1] + 2, 11, 1, "#C9CFDC"); for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2; R(Math.round(ring[0] + Math.cos(a) * 4), Math.round(ring[1] - 1 + Math.sin(a) * 3), 2, 2, "#6E7480"); }
        /* the knot: two loops, a fat middle and two ends, the same on both sides */
        const kn = pop(t, KN) * (1 - mov(t, PU + 0.2, OP)); if (kn > 0.25) { const q = (a, b) => [KX + a * kn, KY + b * kn], W2 = [[-1], [1]]; [[OUTL, 5], [RC, 3]].forEach(([c, w]) => W2.forEach(([m]) => { const lp = spline([q(0, 0), q(m * 5, -5), q(m * 11, -4), q(m * 11, 2), q(m * 5, 2), q(0, 0)]); lp.forEach((p) => R(Math.round(p[0]) - (w >> 1), Math.round(p[1]) - (w >> 1), w, w, c)); seg1(K, q(0, 1), q(m * 7, 8), c, w); })); W2.forEach(([m]) => { const p = q(m * 9, -5).map(Math.round); R(p[0] - 1, p[1], 3, 1, RL); }); const p = q(0, 0).map(Math.round); rbox(p[0] - 3, p[1] - 4, 7, 9, RC); R(p[0] - 2, p[1] - 2, 5, 1, RL); R(p[0] - 2, p[1] + 1, 5, 1, RL); }
        /* the correction on the wing */
        if (back) { const x = Math.round(ox), w = t > C0 && t < C1 ? 1 : 0, kA = mov(t, C0 - 0.2, C0 + 0.2) * (1 - mov(t, C1, C1 + 0.3)), q = t < C0 + 0.9 ? [96 + Math.sin(t * 20) * 5, 110] : [91 + 13 * cl((t - C0 - 0.9) / 0.6), 110], rest = [x - 1, oy + 53]; if (kA > 0.02) { const h = [lerp(rest[0], q[0] + 1, kA), lerp(rest[1], q[1] - 6, kA)]; if (w) { seg1(K, [h[0] - 1, h[1] + 2], [h[0] - 3, h[1] + 9], OUTL, 4); seg1(K, [h[0] - 1, h[1] + 2], [h[0] - 3, h[1] + 7], "#FFCA54", 2); } armW(K, N, [x + 5, oy + 45], h); } }
        /* the small agent: folds, ties the knot, sits down beside it, then watches the plane go */
        { const sit = t > KN + 0.5, a = t < FD ? lerp(116, 63, mov(t, 0.2, FD)) : 63, x = t < KN + 0.1 ? a : lerp(63, 82, mov(t, KN + 0.1, KN + 0.6)), wk = (t < FD && t > 0.2) || (t > KN + 0.1 && t < KN + 0.6), f = 148, fold = t < FD; ell(K, Math.round(x), f, 11, 1, SHD); const see2 = t > OP ? 3 : t > O0 && t < B1 ? 1 : t > B1 ? -3 : -2, rs = t > GO + 0.3 && t < 14.2;
          mini(K, x, f, SK, { d: fold ? 1 : t < KN + 0.4 ? -3 : see2, up: t > O0 && t < B1 ? 1 : 0, happy: t > FL2 ? 1 : 0, step: wk ? 1 + (Math.floor(t * 8) % 2) : 0, aL: fold ? [x - 9, f - 19 - (Math.floor(t * 6) % 2)] : t < KN + 0.2 ? [KX + 7, KY + 2] : undefined, aR: fold ? [x + 10, f - 19 - (Math.floor(t * 6 + 1) % 2)] : rs ? [x + 11, f - 21 - (Math.floor(t * 6) % 2)] : undefined }); if (sit && !rs && t < GO) { [x - 6, x + 1].forEach((q) => { rbox(Math.round(q), f - 4, 6, 5, SK.c); }); } }
        /* the owner in front of the ramp pulls the knot open */
        if (front) { own(0); const x = Math.round(ox), k2 = mov(t, B1, PU) * (1 - mov(t, OP + 0.2, OP + 0.6)), pull = t > PU && t < OP ? Math.round(((t - PU) / (OP - PU)) * 5) : t >= OP ? 5 : 0, rest = [x + 37, oy + 53], h = [lerp(rest[0], KX - 5 - pull * 0.4, k2), lerp(rest[1], KY + 1 - pull, k2)]; armW(K, N, [x + 31, oy + 45], h); armW(K, N, [x + 5, oy + 45], [x + 3, oy + 53]); }
        /* the plane breaks into one tiny plane for each mailbox */
        if (t >= BU) BOX.forEach(([x, f], i) => { const up = 1 - Math.pow(1 - cl((t - BU) / 0.45), 2), dn = cl((t - leave(i)) / 0.4), s = [148 + (i % 5) * 4, 92 + (i % 3) * 4], g = [x + 1, 30 + Math.floor(i / 5) * 9]; if (dn < 1) { const e = dn * dn; tiny(K, dn > 0 ? lerp(g[0], x, e) : lerp(s[0], g[0], up), dn > 0 ? lerp(g[1], f - 11, e) : lerp(s[1], g[1], up), i % 3 === 1 ? "#FFE08C" : "#FFFFFF", 1); } }); if (t > BU - 0.05 && t < BU + 0.3) [[126, 82], [150, 74], [176, 84], [140, 112], [182, 110]].forEach(([x, y], i) => { seg1(K, [x, y - 4], [x, y + 4], "#FFFFFF", 2); seg1(K, [x - 4, y], [x + 4, y], "#FFFFFF", 2); });
      }, (g) => {
        const A = mpl(g, L.draft, { size: 20, fill: "#DCE5FF" }).g, B = mpl(g, L.ask, { size: 18, fill: PYL }).g, C = mpl(g, L.sent, { size: 23, fill: MNL }).g, bye = (n, t, a, b, x, y) => { if (t < b) popPut(n, t, a, x, y); else { const k = 1 - mov(t, b, b + 0.2); see(n, k > 0.05 ? 1 : 0); put(n, x, y, k || 0.01, k || 0.01); } };
        return (t) => { bye(A, t, FD + 0.1, GO - 0.1, 280, 450); bye(B, t, KN + 0.35, PU + 0.2, 188, 578); popPut(C, t, BU + 1.75, 658, 142); };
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
