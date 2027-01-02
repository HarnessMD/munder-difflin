/* Bright coded scenes for "Claude Code or GitHub Copilot?". Vanilla JS, no library.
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
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, YE = { c: "#FFD978", l: "#FFF3CC" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  /* an arm with a bent elbow, so it goes round a face or a chin */
  const arm2 = (K, n, a, e, b) => { [[OUTL, 7], [tint(n, 6, 21), 5]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); hand(K, n, b); };
  /* a box with round corners, turned by a: c its middle */
  const turn2 = (c, a) => (x, y) => [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)];
  const rr = (K, c, w, h, a, r, fill, line = OUTL) => { const q = turn2(c, a), P0 = []; [[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]].forEach(([i, j, d]) => { for (let k = 0; k <= 4; k++) { const z = ((d + k * 22.5) * Math.PI) / 180; P0.push(q(i * (w / 2 - r) + Math.cos(z) * r, j * (h / 2 - r) + Math.sin(z) * r)); } }); poly(K, P0, fill, line); };
  /* a soft tube through some points */
  const tube = (K, pts, w, c, l) => { [[OUTL, w + 2], [c, w]].forEach(([k, q]) => { for (let i = 0; i + 1 < pts.length; i++) { seg1(K, pts[i], pts[i + 1], k, q); } }); if (l) for (let i = 0; i + 1 < pts.length; i++) seg1(K, [pts[i][0] - 1, pts[i][1] - Math.floor(w / 4)], [pts[i + 1][0] - 1, pts[i + 1][1] - Math.floor(w / 4)], l, Math.max(1, Math.floor(w / 5))); };
  /* a smooth line through some points */
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  /* a painter that turns the picture round a point: q quarter turns, then mirrored when m is set */
  /* a cast member at its own size, 18 wide and 32 high, with arms that reach a point */
  const small = (K, n, x, y, d = 0) => { x = Math.round(x); y = Math.round(y); K.agent(n, x, y, 32); if (d) look(K, x, y, d, 1); };
  const arm1 = (K, n, a, b) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, tint(n, 6, 21), 3); K.rbox(Math.round(b[0]) - 2, Math.round(b[1]) - 2, 5, 5, tint(n, 8, 10)); };
  /* a paper cup */
  /* the office agent of this page: 27 wide, 47 high with its aerial. aL, aR: where its hands are; four: the hands of its second pair of arms, bent outwards; feet: how far each foot is moved; mud: how much mud is on each boot, 0 to 1, no boots without it */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, step = 0, feet = [0, 0], mud, four } = o; cx = Math.round(cx); foot = Math.round(foot);
    const fist = (b) => { pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); fist(b); };
    const bent = (k, b) => { const a = [cx + k * 9, foot - 17], e = [cx + k * 19, foot - 14]; [[OUTL, 5], [C.c, 3]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); fist(b); };
    [cx - 8, cx + 2].forEach((x, i) => { const f = foot - (step === i + 1 ? 2 : 0), q = x + feet[i]; if (!mud) return rbox(q, f - 7, 7, 7, C.c); rbox(q - 1, f - 8, 9, 8, BLU); R(q, f - 7, 7, 1, "#C9D7FF"); const h = Math.round(mud[i] * 6); if (h > 0) { R(q, f - 1 - h, 7, h, "#A87B52"); for (let j = 0; j < 7; j += 2) R(q + j, f - 2 - h, 1, 1, "#A87B52"); R(q + 1, f - 3, 2, 1, "#CDA27A"); R(q + 5, f - 2, 1, 1, "#CDA27A"); R(q - 1, f - 1, 9, 1, OUTL); } });
    if (four) { bent(-1, four[0]); bent(1, four[1]); }
    const hi = (q) => q && q[1] < foot - 28; if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  /* one agent arm by itself, for hands that lie in front of the keys */
  const fist4 = (K, x, y, C) => { pxDisc(K, Math.round(x), Math.round(y), 3, OUTL); pxDisc(K, Math.round(x), Math.round(y), 2, C.l); };
  robo.arm = (K, cx, foot, C, k, b, w = 9) => { const a = [Math.round(cx) + k * w, Math.round(foot) - (w < 9 ? 11 : 15)]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); fist4(K, b[0], b[1], C); };
  /* a small office agent, 19 wide and 31 high */
  const mini = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 5, foot - 10], b = to || [cx + k * 9, foot - 6]; seg1(K, a, b, OUTL, 4); seg1(K, a, b, C.c, 2); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, OUTL); R(Math.round(b[0]) - 1, Math.round(b[1]) - 1, 3, 3, C.l); };
    [cx - 5, cx + 1].forEach((x, i) => rbox(x, foot - 5 - (step === i + 1 ? 1 : 0), 5, 5, C.c)); const hi = (q) => q && q[1] < foot - 18; if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 6, foot - 13, 13, 10, C.c); R(cx, foot - 30, 1, 4, OUTL); rbox(cx - 2, foot - 32, 5, 4, "#FFCA54"); rbox(cx - 9, foot - 26, 19, 15, C.c); R(cx - 8, foot - 25, 17, 1, C.l); R(cx - 7, foot - 24, 15, 11, "#FFFFFF");
    [cx - 4 + d, cx + 3 + d].forEach((x) => { if (happy) { P(x - 1, foot - 19, OUTL); P(x, foot - 20, OUTL); P(x + 1, foot - 20, OUTL); P(x + 2, foot - 19, OUTL); } else R(x, foot - 21 - up, 2, 3, OUTL); });
    R(cx - 1 + d, foot - 15, 3, 1, OUTL); P(cx - 2 + d, foot - 16, OUTL); P(cx + 2 + d, foot - 16, OUTL); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  /* an open mouth, for a person who cannot believe it */
  const gasp = (K, n, x, y) => { K.R(x + 10, y + 24, 16, 8, tint(n, 8, 10)); K.rbox(x + 14, y + 24, 8, 8, "#9E5650"); K.R(x + 16, y + 28, 4, 2, "#F2B7C6"); };
  /* a line of writing: grey bars like words, no letters */
  const bars = (K, y, x0, x1, c, s = 0) => { let x = x0, i = s; while (x < x1) { const w = [9, 14, 6, 11, 17, 8][i++ % 6]; K.R(Math.round(x), y, Math.round(Math.min(w, x1 - x)), 2, c); x += w + 4; } };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Claude Code or GitHub Copilot?", (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, br = Math.sin(w4), FL = 92; hall(K, AW, AH, FL, "#FFF6DE", "#FFFDF6", "#F6E8C6"); pane(K, 14, 8, 48, 46); R(11, 54, 54, 3, "#DDB98D");
        poly(K, [[150, 98], [200, 98], [180, 108], [124, 108]], "rgba(255,246,214,0.6)", null);
        /* the strong one, with a whole desk on its back */
        const st = Math.floor(t * 4) % 2, cx = 259, F = 103, by = st ? 0 : 1, T = F - 49 + by, x0 = cx - 53; ell(K, cx, F, 30, 2, SHD);
        [0, 1, 2].forEach((i) => { const s = (t * 0.75 + i / 3) % 1, a = (0.75 * (1 - s)).toFixed(2); pxDisc(K, Math.round(cx - 22 - s * 22 - i * 2), Math.round(F - 2 - s * 5), 2 + Math.round(s * 2), `rgba(205,190,160,${a})`); });
        robo(K, cx, F, YE, { d: 2, happy: 1, step: st + 1, aL: [cx - 25, T + 7], aR: [cx + 25, T + 7] });
        box(x0 + 3, T + 4, 6, 32, "#C29468"); box(x0 + 98, T + 4, 6, 32, "#C29468"); box(x0 + 9, T + 4, 16, 22, "#DDB98D"); [T + 7, T + 16].forEach((y) => { box(x0 + 11, y, 12, 8, "#EBCFA3"); R(x0 + 15, y + 3, 4, 1, "#83603F"); }); box(x0, T, 107, 6, "#EBCFA3"); R(x0 + 1, T + 1, 105, 1, "#F8E6C8");
        { /* the chair */ const x = x0 + 5; [x + 1, x + 19].forEach((q) => box(q, T - 16, 4, 16, "#6C8EF5")); box(x, T - 40, 4, 24, "#6C8EF5"); box(x + 19, T - 40, 4, 24, "#6C8EF5"); [T - 38, T - 30].forEach((y) => box(x + 2, y, 19, 6, "#8FC3F7")); rbox(x - 1, T - 20, 25, 6, "#8FC3F7"); R(x, T - 19, 23, 1, "#DCEEFF"); }
        { /* the lamp */ const x = x0 + 43; rbox(x - 7, T - 4, 15, 4, "#B69CFF"); seg1(K, [x, T - 4], [x - 5, T - 17], OUTL, 3); seg1(K, [x, T - 4], [x - 5, T - 17], "#B69CFF", 1); seg1(K, [x - 5, T - 17], [x + 3, T - 27], OUTL, 3); seg1(K, [x - 5, T - 17], [x + 3, T - 27], "#B69CFF", 1); poly(K, [[x + 1, T - 33], [x + 9, T - 30], [x + 15, T - 20], [x - 2, T - 20]], "#B69CFF"); R(x + 1, T - 21, 12, 1, "#FFF3CC"); }
        { /* the plant */ const x = x0 + 68, s = Math.round(br); [[-6, -20], [0, -28], [6, -21]].forEach(([a, b]) => seg1(K, [x, T - 9], [x + a + s, T + b + 2], "#4FAE84", 2)); [[-7, -20, 5], [1, -28, 5], [8, -20, 5], [0, -18, 5]].forEach(([a, b, r]) => { pxDisc(K, x + a + s, T + b, r, OUTL); }); [[-7, -20, 4], [1, -28, 4], [8, -20, 4], [0, -18, 4]].forEach(([a, b, r]) => { pxDisc(K, x + a + s, T + b, r, MNT); pxDisc(K, x + a + s - 1, T + b - 1, 1, "#D3F6E5"); }); poly(K, [[x - 7, T - 11], [x + 7, T - 11], [x + 5, T - 1], [x - 5, T - 1]], "#FFE08C"); }
        /* the tall pile of paper, swaying */
        for (let i = 0; i < 15; i++) { const y = T - 3 - i * 3, s = Math.round(Math.sin(w4 - 0.4) * i * 0.16 + [0, 1, -1, 0, 2, 0, -1, 1][i % 8]); box(x0 + 82 + s, y, 21, 4, i % 4 === 2 ? "#DCEEFF" : "#FFFFFF"); }
        /* the person, who has just noticed */
        const n = "jim", x = 114, y = 47; fig(K, n, x, y, 1, 0); gasp(K, n, x, y); R(x + 9, y + 13, 5, 2, tint(n, 3, 3)); R(x + 20, y + 13, 5, 2, tint(n, 3, 3));
        /* a desk and a sheet of paper as wide as the room */
        box(-2, 104, 324, 5, "#DDB98D"); box(-2, 128, 324, 60, "#EBCFA3"); R(0, 141, AW, 1, "#DDB98D"); poly(K, [[7, 107], [312, 107], [318, 129], [1, 129]], "#FFFFFF"); { const q = [[1, 129], [318, 129], [318, 138]]; for (let i = 0; i <= 20; i++) q.push([318 - i * 15.85, 138 + Math.round(Math.sin(i * 1.1) * 1.6)]); poly(K, q, "#F1F6FD"); R(2, 129, 316, 1, "#D5DEEC"); }
        bars(K, 111, 18, 304, "#C3CBD8", 0); bars(K, 117, 14, 308, "#C3CBD8", 3);
        const TP = [56 + br * 3, 125], E = [92 + br * 2, 49], on = (s) => [E[0] + (TP[0] - E[0]) * s, E[1] + (TP[1] - E[1]) * s]; bars(K, 124, 12, 34, "#8E9AB4", 2); R(38, 124, Math.max(0, Math.round(TP[0]) - 38), 2, MND);
        armW(K, n, [x + 31, y + 48], [x + 41, y + 62]);
        /* the pencil, as long as a broom */
        { const nk = on(0.88), hd = on(0.06), fe = on(0.11); seg1(K, E, nk, OUTL, 8); seg1(K, nk, on(0.95), OUTL, 6); seg1(K, on(0.94), TP, OUTL, 3); seg1(K, E, nk, "#FFCA54", 6); seg1(K, [E[0] - 1, E[1]], [nk[0] - 1, nk[1]], "#FFE9A0", 2); seg1(K, E, hd, "#F7BFD6", 6); seg1(K, hd, fe, "#C9CFDC", 6); seg1(K, nk, on(0.94), "#F6E0BC", 4); }
        /* the long arm that is also a perch, and the small agent on it */
        const hp = on(0.56); arm2(K, n, [x + 5, y + 48], [96, 101], hp); ell(K, 104, 95, 8, 1, SHD); mini(K, 103, 97, LI, { d: -2, up: -1, aL: on(0.17), aR: [116, 78] });
      });
    },
  };
  /* a note with a dark edge */
  const note = (K, x, y, c) => { x = Math.round(x); y = Math.round(y); const { R } = K; R(x - 3, y - 2, 7, 5, OUTL); R(x + 1, y - 10, 3, 10, OUTL); R(x + 3, y - 10, 4, 4, OUTL); R(x - 2, y - 1, 5, 3, c); R(x + 2, y - 9, 1, 9, c); R(x + 3, y - 9, 3, 2, c); };
  /* a low piano seen from the front, its player sits behind it: x its left side, n its white keys, dn the keys that are down */
  const piano = (K, x, n, C, dn = []) => {
    const { R, box, rbox } = K, w = n * 4, y = 104; ell(K, x + w / 2, 139, w / 2 + 5, 2, SHD); [x + 1, x + w - 8].forEach((q) => box(q, 130, 7, 9, C[2])); rbox(x - 3, y + 11, w + 6, 21, C[0]); R(x - 2, y + 12, w + 4, 1, C[1]); box(x + 3, y + 16, w - 6, 12, C[1], C[2]); rbox(x - 3, y - 3, w + 6, 15, C[0]); R(x - 2, y - 2, w + 4, 1, C[1]);
    R(x - 1, y - 1, w + 2, 11, OUTL); for (let i = 0; i < n; i++) { const d = dn.includes(i); R(x + i * 4, y + (d ? 1 : 0), 3, 9, d ? "#BFF0D8" : "#FFFFFF"); R(x + i * 4 + 3, y, 1, 9, "#A7AEBB"); } for (let i = 0; i < n - 1; i++) if (![2, 6].includes(i % 7)) R(x + i * 4 + 2, y + 5, 3, 5, OUTL);
  };
  SC.piano = {
    dur: 16.4, still: 14.6,
    build(svg, api) {
      const L = { a: "completes as you type", b: "takes the whole task", c: "you review" };
      const P = 1.1, KS = [9, 11, 10, 8, 11, 9, 10], PX = 4, QX = 84, CX = 110, IN = 2.3, AT = 3.6, PG = 3.8, TP = 4.4, BK = 5.1, SI = 5.8, KN = 6.3, PL = 7.2, EN = 11.4, UPF = 11.8, PT = 12.7, RP = 13.3, A = "phyllis", B = "kevin";
      const beat = (s) => { let u = 0, k = 0; const o = []; while (u < s) { o.push(u); u += Math.max(0.16, 0.5 - k * 0.03); k++; } return o; }, BT = beat(EN - PL - 0.2);
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K; hall(K, SW, SH, 100, "#FFF6DE", "#FFFDF6", "#F6E8C6"); pane(K, 156, 8, 36, 36); R(153, 44, 42, 3, "#DDB98D");
        /* the left piano: the next key goes down before the finger is there */
        const k = Math.floor(t / P), u = t - k * P, key = KS[k % 7], nx = KS[(k + 1) % 7], kx = (i) => PX + i * 4 + 1, nod = u > 0.5 && u < 0.72 ? 1 : 0;
        const ah = u < 0.3 ? [kx(key) + 1, 108] : u < 0.8 ? [lerp(kx(key) + 1, kx(key) + 9, mov(u, 0.3, 0.45)), lerp(108, 101, mov(u, 0.3, 0.45))] : [lerp(kx(key) + 9, kx(nx) + 1, mov(u, 0.8, 1.04)), lerp(101, 108, mov(u, 0.86, 1.08))];
        const ph = u < 0.36 ? [lerp(33, kx(key) - 2, mov(u, 0.12, 0.36)), lerp(101, 107, mov(u, 0.2, 0.38))] : u < 0.8 ? [kx(key) - 2, 107] : [lerp(kx(key) - 2, 33, mov(u, 0.8, 1)), 101];
        ell(K, 40, 101, 34, 1, SHD); fig(K, A, 2, 50 + nod, 1, -1); robo(K, 65, 112, LI, { d: -3, up: -1, aL: [57, 104], aR: [74, 106], happy: nod }); piano(K, PX, 18, ["#8FC3F7", "#DCEEFF", "#5E93D1"], u < 0.8 ? [key, 2 + (k % 3)] : [nx].slice(0, u > 1.02 ? 1 : 0));
        armW(K, A, [7, 95], [11 + (k % 3) * 2, u > 0.36 && u < 0.8 ? 107 : 103], 6); robo.arm(K, 65, 112, LI, -1, ah); armW(K, A, [33, 95], ph, 6);
        for (let i = Math.max(0, k - 6); i <= k; i++) { const g = t - i * P, x = 68 - g * 9.2; if (x > 5) note(K, x, 41 + [0, 3, 1, 4, 2, 0, 3][i % 7], g > 0.6 ? MNT : "#BCC4D2"); }
        /* the right piano: one page, then the whole piece */
        const sit = mov(t, SI, SI + 0.35), rf = lerp(106, 112, sit), pl = t > PL && t < EN, rp = t > RP, on = pl || rp, sp = pl ? BT.filter((b) => b <= t - PL).length : Math.floor((t - RP) * 4), hit = (i) => (on ? ((sp + i) % 2 ? 108 : 104) : 107), dx = (i) => (on ? [0, 2, -1, 1][(sp + i * 3) % 4] : 0), fr = mov(t, PL - 0.3, PL);
        /* the notes of the piece, one row beside its head and one that comes up from behind it */
        const nn = (b0, c, i) => { const g = t - b0; if (g < 0 || g > 1.5) return; const s = i % 2 ? 1 : -1; note(K, CX + (s < 0 ? -22 : 14) + Math.sin(g * 5 + i), 98 - g * 36, c); };
        BT.forEach((b, i) => { if (i % 2 === 0 || b < 2) nn(PL + b, [MNT, "#CDB8FF", "#8FC3F7"][i % 3], i); }); if (rp) for (let i = 0; i < 12; i++) nn(RP + i * 0.5, "#FFE08C", i);
        const kn = t > KN && t < PL - 0.3, md = kn ? mov(t, KN, KN + 0.25) - mov(t, PL - 0.55, PL - 0.3) : 0, eye = t < AT ? { d: 3 } : t < SI ? { d: 3, up: 0 } : pl ? { d: 0, up: -2 } : rp ? { d: 0, happy: 1 } : t > EN ? { d: 3 } : { d: 1 };
        robo(K, CX, rf, YE, Object.assign({ aL: [CX - 8, 100], aR: [CX + 8, 100], four: fr > 0 ? [[CX - 9 - 12 * fr + dx(0), lerp(97, hit(0), fr)], [CX + 9 + 12 * fr + dx(1), lerp(97, hit(1), fr)]] : null }, eye));
        const dn = on ? [0, 1, 2, 3].filter((i) => hit(i) > 106).map((i) => Math.floor((CX + [-21, 21, -8, 8][i] + dx(i) - QX) / 4)) : []; piano(K, QX, 13, ["#7FD8AE", "#D3F6E5", "#4FAE84"], dn);
        if (fr > 0) { [[-21, 0], [21, 1]].forEach(([a, i]) => fist4(K, CX + (a < 0 ? -9 : 9) + a * fr * 0.571 + dx(i), lerp(97, hit(i), fr), YE)); }
        robo.arm(K, CX, rf, YE, -1, [lerp(CX - 8, CX - 3, md) + dx(2), lerp(sit < 1 ? rf - 5 : hit(2), 101, md)], 6); robo.arm(K, CX, rf, YE, 1, [lerp(CX + 8, CX + 4, md) + dx(3), lerp(sit < 1 ? rf - 5 : hit(3), 101, md)], 6);
        if (kn && md > 0.8 && Math.floor(t * 8) % 2) [[-9, -5], [10, -5], [-11, 1], [12, 1]].forEach(([a, b]) => R(CX + a, 100 + b, 2, 1, OUTL));
        /* the armchair */
        const ax = 156; ell(K, ax + 20, 140, 26, 2, SHD); rbox(ax + 1, 80, 40, 46, "#CDB8FF"); R(ax + 2, 81, 38, 1, "#F0EAFF"); box(ax + 5, 134, 4, 6, "#83603F"); box(ax + 33, 134, 4, 6, "#83603F"); rbox(ax + 3, 118, 36, 17, "#E6DEFF");
        /* the person with the page */
        const wk = (t > IN && t < AT) || (t > BK && t < SI), x = t < AT ? lerp(206, 155, run1(t, IN, AT)) : t < BK ? 155 : t < SI ? lerp(155, 158, run1(t, BK, SI)) : 158, y = 74 + (wk && Math.floor(t * 8) % 2 ? -1 : 0), sd = t > SI, SY = 70, SXP = 134;
        /* the stand; the page comes to it */
        const stand = () => { R(SXP + 7, 92, 3, 46, OUTL); R(SXP + 8, 92, 1, 46, "#B8BEC6"); seg1(K, [SXP + 8, 134], [SXP + 1, 139], OUTL, 2); seg1(K, [SXP + 8, 134], [SXP + 15, 139], OUTL, 2); rbox(SXP - 1, SY + 25, 19, 4, "#B8BEC6"); };
        const page = (px, py) => { px = Math.round(px); py = Math.round(py); box(px, py, 18, 25, "#FFFFFF"); if (t > PT + 0.3) R(px + 2, py + 9, 14, 7, "#FFE08C"); [4, 12, 19].forEach((j, r) => { R(px + 2, py + j - 2, 14, 1, "#C3CBD8"); R(px + 2, py + j + 1, 14, 1, "#C3CBD8"); [0, 1, 2].forEach((i) => R(px + 3 + i * 5, py + j - 1 + ((i + r) % 2), 2, 2, OUTL)); }); };
        const pk = mov(t, PG, PG + 0.35), tap = t > TP && t < TP + 0.6 ? Math.round(Math.abs(Math.sin((t - TP) * 10.5)) * 3) : 0; stand(); const arms = () => [ax - 3, ax + 35].forEach((q) => { rbox(q, 108, 9, 27, "#CDB8FF"); R(q + 1, 109, 7, 1, "#F0EAFF"); }); if (!sd) arms();
        if (t > IN) {
          if (sd) { const X = ax + 2, Y = 74, pt = "#474A5E"; fig(clip(K, 0, 0, SW, Y + 48), B, X, Y, -1, 0); if (t > PT) smile(K, B, X, Y); [X + 5, X + 20].forEach((q) => { rbox(q, 120, 12, 9, pt); rbox(q + 1, 127, 10, 9, pt); rbox(q - 1, 134, 13, 5, "#83603F"); }); }
          else { ell(K, Math.round(x) + 18, 139, 17, 2, SHD); fig(K, B, Math.round(x), y, -1, 0); }
        }
        if (sd) arms();
        if (t > IN) {
          if (!sd) { const hx = Math.round(x), h0 = [hx - 4, 108]; if (pk < 1) { const q = [lerp(hx - 15, SXP, pk), lerp(92, SY, pk)]; page(q[0], q[1]); arm2(K, B, [hx + 5, y + 46], [hx - 4, y + 40], [q[0] + 18, q[1] + 17]); } else { page(SXP, SY); if (t < BK) arm2(K, B, [hx + 5, y + 46], [hx - 4, y + 40], [SXP + 18, SY + 17 - tap]); else armW(K, B, [hx + 5, y + 46], [hx + 1, y + 56], 7); } armW(K, B, [hx + 31, y + 46], [hx + 35, y + 56], 7); void h0; }
          else { const X = ax + 2, Y = 74; page(SXP, SY); armW(K, B, [X + 31, Y + 45], [X + 34, Y + 36 + 0], 7); const r = [X + 1, Y + 38], u1 = [X - 3, 86], p1 = [SXP + 20, SY + 14], a = mov(t, UPF, UPF + 0.3), b = mov(t, PT, PT + 0.35), h = [0, 1].map((i) => lerp(lerp(r[i], u1[i], a), p1[i], b)); if (a > 0.6 && b < 0.3) K.rbox(Math.round(h[0]) - 2, Math.round(h[1]) - 11, 4, 10, tint(B, 8, 10)); if (b > 0.7) K.rbox(Math.round(h[0]) - 10, Math.round(h[1]) - 2, 8, 4, tint(B, 8, 10)); armW(K, B, [X + 5, Y + 45], h, 7); }
        }
      }, (g) => {
        const A1 = mpl(g, L.a, { size: 20, fill: "#DCEEFF" }).g, B1 = mpl(g, L.b, { size: 20, fill: MNL }).g, C1 = mpl(g, L.c, { size: 20, fill: "#E6DEFF" }).g;
        return (t) => { popPut(A1, t, 1, 156, 88); popPut(B1, t, PL + 0.3, 440, 88); popPut(C1, t, UPF + 0.2, 704, 266); };
      });
    },
  };
  /* a kitchen timer in the shape of an egg, in its own cup: x its middle, f its foot, on: it ticks, left: how much time is still there, 0 to 1 */
  const eggTimer = (K, x, f, t, on, left) => {
    const { R, rbox } = K, j = on && Math.floor(t * 6) % 2 ? 1 : 0; for (let k = 1; k >= 0; k--) for (let i = -11; i <= 8; i++) { const h = i < 0 ? 11 : 8, w = Math.round((8 + k) * Math.sqrt(Math.max(0, 1 - (i * i) / ((h + k) * (h + k) + 0.5)))); R(x - w + (k ? 0 : 0), f - 10 + i, w * 2 + 1, 1, k ? OUTL : "#FFF3D6"); } R(x - 4, f - 19, 3, 1, "#FFFFFF");
    pxDisc(K, x, f - 11, 6, OUTL); pxDisc(K, x, f - 11, 5, "#FFFFFF"); for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { if (dx * dx + dy * dy > 18) continue; const q = ((Math.atan2(dx, -dy) / (Math.PI * 2)) + 1) % 1; if (q < left) R(x + dx, f - 11 + dy, 1, 1, "#7FD8AE"); }
    const q = left * Math.PI * 2; seg1(K, [x, f - 11], [x + Math.sin(q) * 4, f - 11 - Math.cos(q) * 4], OUTL); rbox(x - 2, f - 24 - j, 5, 4, "#FFCA54"); for (let i = 0; i < 8; i++) R(Math.round(x + Math.sin((i * Math.PI) / 4) * 4.6), Math.round(f - 11 - Math.cos((i * Math.PI) / 4) * 4.6), 1, 1, "#8E949E"); poly(K, [[x - 8, f - 5], [x + 8, f - 5], [x + 4, f], [x - 4, f]], "#8FC3F7"); R(x - 6, f - 4, 12, 1, "#DCEEFF");
    if (on && j) [[-13, -15], [-14, -10], [12, -15], [13, -10]].forEach(([p, z]) => R(x + p, f + z, 2, 1, OUTL));
  };
  SC.lift = {
    dur: 16.6, still: 15.3,
    build(svg, api) {
      const L = { a: "Copilot Pro, $10", b: "Sonnet 5.6", c: "Opus 5.6: Pro+, $39", d: "Claude Pro, $20", e: "up to your limit" };
      const TF = 56, F1 = 96, G = 144, LX = 58, RX = 108, W = 34, IN = 0.2, AT = 1, TK = 1.5, GO = 2, CB = 2.6, U0 = 2.8, U1 = 4.2, BP = 5.4, SH0 = 5.9, SG = 6.8, IN2 = 8.1, AT2 = 9, TK2 = 9.5, GO2 = 9.9, CB2 = 10.5, V0 = 10.7, V1 = 12.6, OPN = 12.7, TM = 13.1, A = "pam", B = "stanley";
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 60, "#BFE6FB", "#F7FDFF", 7); [[16, 13]].forEach(([x, y]) => { [[0, 0, 4], [6, -3, 5], [13, 0, 4]].forEach(([a, b, r]) => pxDisc(K, x + a, y + b, r, "#FFFFFF")); R(x - 3, y + 1, 19, 4, "#FFFFFF"); });
        R(0, TF, SW, SH - TF, "#FFF6DE"); 
        /* the rooms */
        const room = (x, y, h, c) => { K.vgrad(x, y, 56, h, c[0], c[1], 4); R(x, y + h - 3, 56, 3, "#EBD9BC"); R(x, y + h - 4, 56, 1, "#D8C7A4"); }; [[2, 0], [142, 0]].forEach(([x]) => { room(x, TF + 4, F1 - TF - 4, ["#EAF6FF", "#FAFDFF"]); room(x, F1 + 4, G - F1 - 4, ["#FFF1D2", "#FFFBEF"]); });
        /* first floor, left: tidy, with a small agent. right: a quiet corner */
        const here = t > U1; ell(K, 46, F1 - 1, 9, 1, SHD); mini(K, 45, F1 - 1, SK, { d: here ? 2 : 0, happy: here && t < BP ? 1 : 0, aR: null, aL: here && t < U1 + 1.2 ? [34, F1 - 21 + Math.round(Math.sin(t * 14) * 2)] : null });
        box(6, F1 - 15, 26, 4, "#DDB98D"); R(7, F1 - 14, 24, 1, "#F2DDBD"); [8, 26].forEach((x) => box(x, F1 - 11, 4, 11, "#C29468")); rbox(9, F1 - 21, 7, 6, "#FFE08C"); [[10, -24], [14, -24], [12, -26]].forEach(([a, b]) => pxDisc(K, a, F1 + b + 1, 2, MND)); [[20, 6, "#8FC3F7"], [23, 7, "#CDB8FF"], [26, 6, MNT]].forEach(([x, h, c]) => box(x, F1 - 15 - h, 4, h, c));
        pane(K, 160, 66, 22, 17); rbox(150, F1 - 14, 32, 8, "#CDB8FF"); rbox(148, F1 - 9, 36, 7, "#E6DEFF"); [146, 182].forEach((x) => rbox(x, F1 - 11, 5, 10, "#CDB8FF")); [[191, -13], [188, -10], [194, -10]].forEach(([a, b]) => { pxDisc(K, a, F1 + b, 3, MND); }); rbox(188, F1 - 7, 7, 6, "#FFE08C");
        /* ticket machines, one beside each lift, the same */
        const mach = (x, on) => { ell(K, x + 5, G, 7, 1, SHD); rbox(x, G - 27, 11, 27, "#8FC3F7"); R(x + 1, G - 26, 9, 1, "#DCEEFF"); R(x + 2, G - 20, 7, 2, OUTL); pxDisc(K, x + 5, G - 12, 2, on ? "#5FC296" : "#FFFFFF"); }; 
        /* the shafts */
        [LX, RX].forEach((x) => { R(x, TF, W, G - TF, "#DCE7F5"); R(x + 3, TF, 1, G - TF, "#B9C8DD"); R(x + W - 4, TF, 1, G - TF, "#B9C8DD"); R(x, TF, 1, G - TF, OUTL); R(x + W - 1, TF, 1, G - TF, OUTL); });
        R(LX + W, TF, RX - LX - W, G - TF, "#F6E8C6"); for (let y = TF + 8; y < G; y += 8) R(LX + W, y, RX - LX - W, 1, "#E6D4AE");
        [[2, 56], [142, 56]].forEach(([x, w]) => { [TF, F1].forEach((y) => { R(x, y, w, 4, "#DDB98D"); R(x, y, w, 1, OUTL); R(x, y + 3, w, 1, "#C29468"); }); }); R(LX + W, TF, 16, 1, OUTL); R(0, TF, 2, G - TF, OUTL); R(198, TF, 2, G - TF, OUTL); R(0, G, SW, 6, "#EDE6DA"); R(0, G, SW, 1, "#CFC5B2");
        /* the top floor: a roof in the sun, a small house round each lift door */
        [LX - 2, RX - 2].forEach((x) => { box(x, 16, W + 4, TF - 15, "#FFF1D2"); rbox(x - 2, 14, W + 8, 6, "#CDB8E8"); R(x - 1, 15, W + 6, 1, "#E6DEFF"); R(x + 2, 23, W, TF - 23, "#DCE7F5"); R(x + 1, 22, W + 2, 1, OUTL); R(x + 1, 22, 1, TF - 22, OUTL); R(x + W + 2, 22, 1, TF - 22, OUTL); });
        for (let x = 3; x < 56; x += 7) R(x, TF - 11, 1, 11, "#A9B4C6"); R(2, TF - 12, 53, 2, "#8E9AB4"); for (let x = 147; x < 199; x += 7) R(x, TF - 11, 1, 11, "#A9B4C6"); R(145, TF - 12, 55, 2, "#8E9AB4"); rbox(96, TF - 7, 8, 7, "#FFE08C"); [[100, -12, 4], [97, -9, 3], [103, -9, 3]].forEach(([a, b, r]) => pxDisc(K, a, TF + b, r, MND));
        /* the cabins, both the same */
        const cab = (x, f, c, lit) => { f = Math.round(f); R(x + W / 2 - 1, 23, 1, Math.max(0, f - 33 - 23), OUTL); const y = f - 33; rbox(x + 1, y, W - 2, 33, "#FFFFFF"); R(x + 2, y + 1, W - 4, 2, c); R(x + 2, f - 3, W - 4, 2, c); R(x + 5, y + 6, W - 10, 1, "#E3ECF7"); return y; };
        const panel = (x, f, lit) => { f = Math.round(f); rbox(x, f - 28, 8, 20, "#DCE5FF"); [0, 1, 2].forEach((i) => { const y = f - 25 + i * 6; if (i === 0 && lit) { pxDisc(K, x + 4, y, 3, OUTL); pxDisc(K, x + 4, y, 2, "#FFCA54"); } else R(x + 3, y - 1, 3, 3, i === 0 && lit === 0 ? "#FFF3CC" : "#FFFFFF"); }); };
        const shk = t > SH0 && t < SH0 + 0.6 ? (Math.floor(t * 12) % 2 ? -1 : 0) : 0, lf = t < U0 ? G : t < U1 ? lerp(G, F1, mov(t, U0, U1)) : F1 + shk, rfl = t < V0 ? G : lerp(G, TF, mov(t, V0, V1)), blink = t > BP + 0.15 && Math.floor((t - BP - 0.15) * 2.5) % 2 === 0;
        cab(LX, lf, "#CDB8FF"); cab(RX, rfl, "#CDB8FF"); panel(LX + W - 11, lf, t > BP + 0.15 ? (blink ? 1 : 0) : null); panel(RX + 3, rfl, t > CB2 && t < V1 + 0.2 ? 1 : null);
        /* the doors on the top floor. the left one never opens */
        const door = (x, k) => { const w = Math.round((W / 2 - 1) * (1 - k)); if (w < 1) return; rbox(x + 1, 23, w, TF - 23, MNL); rbox(x + W - 1 - w, 23, w, TF - 23, MNL); if (w > 6) { [x + w - 3, x + W + 1 - w].forEach((q) => R(q, 40, 2, 5, "#5FC296")); } }; door(LX, 0); door(RX, mov(t, OPN, OPN + 0.4));
        [LX, RX].forEach((x, i) => { const on = i ? t > V1 : blink; pxDisc(K, x + W / 2, 11, 3, OUTL); pxDisc(K, x + W / 2, 11, 2, on ? "#FFCA54" : "#FFFFFF"); if (on && !i) [[-6, 0], [5, 0], [0, -6]].forEach(([a, b]) => R(x + W / 2 + a, 11 + b, a ? 2 : 1, a ? 1 : 2, "#E8BC3C")); });
        /* a person with a ticket, left */
        mach(46, t > TK + 0.4); mach(143, t > TK2 + 0.4);
        const who = (n, dir, q) => { const { a0, a1, tk, go, cb, sx, ex, f, m, x0 } = q; if (t < a0) return; const w = t < a1 ? 1 : t > go && t < cb ? 1 : 0, x = t < a1 ? lerp(x0, sx, run1(t, a0, a1)) : t < go ? sx : lerp(sx, ex, run1(t, go, cb)), fy = t < cb ? G : f, y = Math.round(fy) - (t < cb ? 33 : 32) + (w && Math.floor(t * 8) % 2 ? -1 : 0), X = Math.round(x), inn = t > cb; if (!inn) ell(K, X + 9, G, 9, 1, SHD); K.agent(n, X, y, 32); return { X, y, inn }; };
        { const q = who(A, 1, { a0: IN, a1: AT, tk: TK, go: GO, cb: CB, sx: 24, ex: LX + 3, f: lf, x0: -22 }); if (q) { const { X, y, inn } = q, up = t > BP - 0.1; look(K, X, y, 1, 1, up && t > SH0 ? 1 : 0); arm1(K, A, [X + 3, y + 23], [X + 1, y + 28]); const pr = mov(t, BP - 0.35, BP - 0.05) - mov(t, SH0 + 1.6, SH0 + 1.9), tk = !inn && t > AT - 0.2 && t < TK + 0.35 ? mov(t, TK, TK + 0.3) : -1, h = inn ? [lerp(X + 17, X + 20, pr), lerp(y + 28, y + 10, pr)] : tk >= 0 ? [lerp(X + 18, X + 21, tk), lerp(y + 19, y + 14, tk)] : [X + 17, y + 28]; if (tk >= 0) { box(Math.round(h[0]) + 1, Math.round(h[1]) - 4, 9 - Math.round(tk * 4), 5, "#FFE08C"); } arm1(K, A, [X + 15, y + 23], h); } }
        { const q = who(B, -1, { a0: IN2, a1: AT2, tk: TK2, go: GO2, cb: CB2, sx: 158, ex: RX + 13, f: rfl, x0: 206 }); if (q) { const { X, y, inn } = q; if (t < V1) look(K, X, y, -1, 1, 0); else look(K, X, y, 1, 1, 0); arm1(K, B, [X + 15, y + 23], [X + 17, y + 28]); const pr = mov(t, CB2, CB2 + 0.2) - mov(t, V0 + 0.3, V0 + 0.6), tk = !inn && t > AT2 - 0.2 && t < TK2 + 0.35 ? mov(t, TK2, TK2 + 0.3) : -1, h = inn ? [lerp(X + 1, X - 5, pr), lerp(y + 28, y + 11, pr)] : tk >= 0 ? [lerp(X, X - 3, tk), lerp(y + 19, y + 14, tk)] : [X + 1, y + 28]; if (tk >= 0) box(Math.round(h[0]) - 9 + Math.round(tk * 4), Math.round(h[1]) - 4, 9 - Math.round(tk * 4), 5, "#FFE08C"); arm1(K, B, [X + 3, y + 23], h); } }
        /* the large agent on the roof, with a tray and an egg timer */
        const up = Math.round(mov(t, V1, V1 + 0.4) * 2), on = t > TM - 0.2; ell(K, 182, TF, 13, 1, SHD); robo(K, 182, TF, YE, { d: t > V0 ? -3 : 0, happy: t > OPN + 0.3 ? 1 : 0, aL: [167, TF - 13 - up], aR: [194, TF - 9] }); box(147, TF - 17 - up, 21, 3, "#C9CFDC"); R(148, TF - 16 - up, 19, 1, "#FFFFFF"); eggTimer(K, 157, TF - 17 - up, t, on, on ? Math.max(0.3, 0.92 - (t - TM + 0.2) * 0.16) : 0.92);
        /* the hinge of the sign */
        if (t > SG - 0.1) { box(LX - 4, 32, 4, 7, "#8E9AB4"); }
      }, (g) => {
        const A1 = mpl(g, L.a, { size: 17, fill: "#FFE08C" }).g, B1 = mpl(g, L.b, { size: 17, fill: "#FFFFFF" }).g, cc = mpl(g, L.c, { size: 17, fill: "#E6DEFF" }), C1 = cc.g, D1 = mpl(g, L.d, { size: 17, fill: "#FFE08C" }).g, E1 = mpl(g, L.e, { size: 18, fill: "#DCEEFF" }).g, cw = cc.c.w || 200;
        return (t) => { popPut(A1, t, AT, 134, 426); popPut(B1, t, U1 + 0.2, 72, 262); const k = pop(t, SG); see(C1, k > 0 ? 1 : 0); put(C1, 222 - (cw / 2) * k, 142, k || 0.01, 1); popPut(D1, t, AT2, 666, 426); popPut(E1, t, TM, 616, 28); };
      });
    },
  };
  SC.doormat = {
    dur: 15.6, still: 14.4,
    build(svg, api) {
      const L = { a: "CLAUDE.md", b: "same rules, two agents" };
      const RS = 0.3, UPN = 0.9, P1 = 1.3, P2 = 1.6, SB = 2, EX = 2.7, EX1 = 3.8, OP = 3.9, W0 = 4.2, W1 = 5.2, RD = 5.4, LK = 6.8, WP = 8, ST = 0.55, GO = 10.6, AR = 12.2, N = "ryan", D1 = 72, D2 = 128;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 104, "#FFF6DE", "#FFFDF6", "#F6E8C6", ["#F3E6CC", "#E6D6B6"]);
        /* the two front doors, open on a muddy garden */
        const op = mov(t, OP, OP + 0.4), DR = [[5, MNT, "#D3F6E5", "#4FAE84"], [161, "#B69CFF", "#E6DEFF", "#8E78D6"]], wp = Math.floor((t - WP) / ST), wu = (t - WP) / ST - wp, wiping = t > WP && t < WP + ST * 4, left = [0, 1].map((i) => { const a = [0, 1, 2, 3].filter((k) => k % 2 === i); return 1 - a.reduce((s, k) => s + cl((t - WP - k * ST) / ST) * 0.5, 0); });
        const gx = (i) => (t < W1 ? lerp(i ? 206 : -6, i ? 178 : 22, run1(t, W0, W1)) : t < GO ? (i ? 178 : 22) : lerp(i ? 178 : 22, i ? D2 : D1, run1(t, GO, AR))), wk = (t > W0 && t < W1) || (t > GO && t < AR);
        DR.forEach(([x, c, l, dk], i) => { box(x - 3, 47, 40, 60, "#FFFFFF"); R(x - 2, 48, 38, 1, "#F3EFE6"); const Q = clip(K, x, 50, x + 34, 106); Q.vgrad(x, 50, 34, 34, "#BFE6FB", "#F7FDFF", 5); Q.R(x, 82, 34, 24, "#C9EFD6"); pxDisc(Q, x + 8, 82, 5, "#A6E3C6"); pxDisc(Q, x + 27, 81, 6, "#A6E3C6"); poly(Q, [[x + 14, 84], [x + 19, 84], [x + 29, 106], [x + 4, 106]], "#CDA27A", null); Q.R(x + 14, 90, 4, 1, "#A87B52"); Q.R(x + 18, 96, 6, 2, "#A87B52"); Q.R(x + 9, 101, 6, 2, "#A87B52");
          R(x - 1, 49, 36, 1, OUTL); R(x - 1, 49, 1, 57, OUTL); R(x + 34, 49, 1, 57, OUTL);
          const w = Math.max(6, Math.round(34 * (1 - op))), dx = i ? x + 34 - w : x; box(dx, 50, w, 56, c); if (w > 20) { box(dx + 5, 55, w - 10, 18, l, dk); box(dx + 5, 79, w - 10, 20, l, dk); pxDisc(K, i ? dx + 4 : dx + w - 5, 77, 2, OUTL); pxDisc(K, i ? dx + 4 : dx + w - 5, 77, 1, "#FFCA54"); } else R(dx + 1, 51, 1, 54, l); });
        /* a doormat in front of each */
        [22, 178].forEach((x) => { poly(K, [[x - 17, 109], [x + 17, 109], [x + 18, 120], [x - 18, 120]], "#CDB8FF"); for (let i = -3; i <= 3; i++) seg1(K, [x + i * 5, 110], [x + i * 5, 119], "#B69CFF"); [111, 113, 115, 117, 119].forEach((y) => { R(x - 20, y, 2, 1, OUTL); R(x + 19, y, 2, 1, OUTL); }); const m = cl((t - W1) / 0.4) * 0.4 + (2 - left[0] - left[1]) * 0.3; if (t > W1) [[-9, 114], [-4, 116], [5, 114], [9, 116], [1, 115], [-12, 117], [11, 118], [-2, 118]].slice(0, Math.round(m * 8)).forEach(([a, b]) => R(x + a, b, 3, 1, "#8A6040")); });
        /* on its way in each agent is still behind the door frame */
        if (t > W0 && t < W1) DR.forEach(([x], i) => robo(clip(K, i ? x : x + 6, 50, i ? x + 28 : x + 34, 117), gx(i), lerp(105, 116, mov(t, W1 - 0.4, W1)), i ? YE : SK, { step: ft(t, 1), d: i ? -2 : 2, mud: [1, 1] }));
        /* the notice on the wall */
        const up = mov(t, RS, UPN), nx = 70, ny = Math.round(lerp(20, 8, up)), pn = (x, y) => { pxDisc(K, x, y, 2, OUTL); pxDisc(K, x, y, 1, "#5FC296"); };
        const person = t < EX1 + 0.1, dn = mov(t, SB, SB + 0.45), go = run1(t, EX, EX1), px = t < EX ? lerp(32, 3, dn) : lerp(3, -84, go), py = (t < SB ? 24 : lerp(24, 53, cl(dn * 1.3))) + (t > EX && Math.floor(t * 8) % 2 ? -1 : 0), lad = (x, f) => { x = Math.round(x); f = Math.round(f); [0, 1].forEach((i) => { const w = 38 - i * 0; void w; }); [[x, x - 4], [x + 34, x + 38]].forEach(([a, b]) => { seg1(K, [a, f - 27], [b, f - 1], OUTL, 5); seg1(K, [a, f - 27], [b, f - 1], "#C29468", 3); }); [f - 18, f - 9].forEach((y) => box(x - 1, y, 37, 4, "#EBCFA3")); rbox(x - 3, f - 30, 41, 5, "#EBCFA3"); R(x - 2, f - 29, 39, 1, "#F8E6C8"); };
        box(nx, ny, 60, 42, "#FFFFFF"); R(nx + 1, ny + 1, 58, 12, "#FFE08C"); R(nx + 1, ny + 13, 58, 1, OUTL); 
        { /* a boot, an arrow and a mat, so the rule can be read from the door */ const bx = nx + 12, b = ny + 33; rbox(bx, b - 14, 8, 14, BLU); rbox(bx, b - 6, 14, 6, BLU); R(bx + 1, b - 7, 6, 3, BLU); R(bx + 1, b - 3, 12, 2, "#A87B52"); rbox(bx - 4, b + 1, 24, 4, "#CDB8FF"); [0, 1, 2, 3].forEach((i) => R(nx + 38, ny + 19 + i * 5, [17, 14, 17, 10][i], 2, "#C3CBD8")); }
        pn(nx + 55, ny + 4); if (t > P1) pn(nx + 4, ny + 36);
        if (person) { const X = Math.round(px), c = mov(t, SB + 0.35, EX); ell(K, t < SB ? 50 : X + 18, 117, 20, 2, SHD); lad(lerp(33, X + 40, t < EX ? c * 0.35 : 1 - 0.65 * (1 - cl(go * 4))), 118 - Math.round(c * 5)); fig(K, N, X, Math.round(py), 1, 0); if (t > P1) smile(K, N, X, Math.round(py)); const Y = Math.round(py), h = t < UPN ? [nx + 2, ny + 30] : t < P1 + 0.35 ? [nx + 3, ny + 30 + Math.round(6 * mov(t, UPN, P1))] : t < SB ? [lerp(nx + 3, X + 36, mov(t, P1 + 0.35, P2 + 0.2)), lerp(ny + 36, Y + 56, mov(t, P1 + 0.35, P2 + 0.2))] : [X + 36, Y + 54]; armW(K, N, [X + 5, Y + 46], [X + 1, Y + 56], 7); armW(K, N, [X + 31, Y + 46], h, 7); }
        /* the agents: read, look down, wipe in step, walk to their desks */
        const ag = (i) => { const C = i ? YE : SK, s = i ? -1 : 1, x = gx(i), f = t < GO ? 116 : lerp(116, 120, mov(t, GO, AR)), at = t > AR, fw = wiping ? Math.round(Math.sin(wu * Math.PI * 4) * 4) : 0, feet = wiping ? (wp % 2 === 0 ? [fw, 0] : [0, fw]) : [0, 0]; const e = t < RD ? { d: 2 * s } : t < LK ? { d: 3 * s, up: 2 } : t < GO ? { d: 0, up: -3 } : t < AR ? { d: 3 * s, happy: 0 } : { d: 0, up: -1, happy: t > AR + 0.6 ? 1 : 0 }; const ty = Math.floor(t * 7 + i) % 2, tp = at ? { aL: [x - 7, 107 + ty], aR: [x + 7, 108 - ty] } : {}; if (!at) ell(K, Math.round(x), f, 12, 1, SHD); robo(K, x, f, C, Object.assign({ step: ft(t, wk), mud: [left[0], left[1]], feet }, e, tp)); };
        if (t > W1) { ag(0); ag(1); }
        /* two desks of their own */
        [[D1, "#8FC3F7", "#DCEEFF"], [D2, "#FFD978", "#FFF3CC"]].forEach(([x, c, l], i) => { ell(K, x, 142, 26, 2, SHD); [x - 21, x + 16].forEach((q) => box(q, 115, 6, 27, "#C29468")); box(x - 15, 115, 31, 12, "#DDB98D"); box(x - 24, 111, 49, 5, "#EBCFA3"); R(x - 23, 112, 47, 1, "#F8E6C8"); rbox(x - 9, 101 + (t > AR ? 5 : 5), 19, 6, c); R(x - 8, 107, 17, 1, l); if (t > AR + 0.3) { const s = Math.floor(t * 2) % 3; void s; } rbox(x + (i ? 15 : -21), 104, 6, 7, "#FFFFFF"); });
      }, (g) => {
        const T = txt(g, 0, 0, L.a, { "text-anchor": "middle", "font-size": 30, "font-weight": 700, "font-family": MONO, fill: OUTL }), B1 = mpl(g, L.b, { size: 20, fill: MNL }).g;
        return (t) => { const up = mov(t, RS, UPN), ny = Math.round(lerp(20, 8, up)); T.setAttribute("x", 400); T.setAttribute("y", ny * 4 + 38); popPut(B1, t, AR + 0.4, 400, 248); };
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
