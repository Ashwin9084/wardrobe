{
const $ = id => document.getElementById(id), items = window.CLOSET, byId = Object.fromEntries(items.map(i => [i.id, i]));
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter(k => k != null)); return n; };
const src = n => `img/${n}.webp`;
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

function choices(box, options, get, set) {
  const draw = () => box.replaceChildren(...options.map(([value, label]) => {
    const b = el("button", { textContent: label }); b.setAttribute("aria-pressed", get() === value);
    b.onclick = () => { const i = options.findIndex(o => o[0] === value); set(value); draw(); box.children[i].focus(); }; return b;
  }));
  draw(); return draw;
}

/* Clothes */
let filter = "All";
const sections = window.SECTIONS.filter(s => items.some(i => i.section === s));
function rails() {
  $("rails").replaceChildren(...sections.filter(s => filter === "All" || s === filter).map(s => {
    const list = items.filter(i => i.section === s);
    return el("section", { className: "rail" + (s === "Trousers" ? " long" : "") },
      el("h2", { textContent: s }, el("span", { textContent: list.length })),
      el("div", { className: "hang" }, ...list.map(i => {
        const b = el("button", {}, el("span", { className: "pic" }, el("img", { src: src(i.img), alt: "", loading: "lazy" })), el("span", { className: "label", textContent: i.name }));
        b.onclick = () => detail(i, b.querySelector("img")); return b;
      })));
  }));
}
choices($("filters"), [["All", `Everything`], ...sections.map(s => [s, s])], () => filter, v => { filter = v; rails(); });
rails();

/* One item */
const DRESS = ["", "At home, gym", "Casual", "Smart casual", "Smart"], WARM = ["", "Light", "Medium", "Heavy"], cap = s => s[0].toUpperCase() + s.slice(1);
let current;
const calm = matchMedia("(prefers-reduced-motion:reduce)");
/* the piece you tapped grows into the sheet */
function morph(from, to, change) {
  if (!document.startViewTransition || calm.matches || !from) return change();
  from.style.viewTransitionName = "piece";
  const t = document.startViewTransition(() => { from.style.viewTransitionName = ""; to.style.viewTransitionName = "piece"; change(); });
  t.finished.finally(() => { to.style.viewTransitionName = ""; });
}
function detail(i, from) {
  current = i; let side = "Front";
  const pic = () => { $("d-img").src = src(side === "Front" ? i.img : i.back); $("d-img").alt = `${i.name}, ${side.toLowerCase()}`; };
  $("d-name").textContent = i.name; $("d-note").textContent = i.note || ""; $("d-note").hidden = !i.note;
  $("d-sides").hidden = !i.back; if (i.back) choices($("d-sides"), [["Front", "Front"], ["Back", "Back"]], () => side, v => { side = v; pic(); });
  pic();
  const facts = [["Colour", i.colour], ["Cut", cap(i.cut)], i.rise && ["Waist", cap(i.rise)], ["Weight", WARM[i.warm]], ["Good for", DRESS[i.dress]]].filter(Boolean);
  $("d-facts").replaceChildren(...facts.map(([a, b]) => el("div", {}, el("dt", { textContent: a }), el("dd", { textContent: b }))));
  morph(from, $("d-img"), () => $("detail").showModal());
}
$("d-close").onclick = () => $("detail").close();
$("detail").onclick = e => { if (e.target === $("detail")) $("detail").close(); };
$("d-style").onclick = () => { $("detail").close(); const i = current; look = null; next({ [i.slot]: i }); location.hash = "outfits"; };

/* Outfits */
const pref = store.get("ask", {});
let occasion = pref.occasion in Stylist.OCCASIONS ? pref.occasion : "Everyday", weather = pref.weather in Stylist.WEATHER ? pref.weather : "hot";
let look = null, keep = {}, seen = new Set(), saved = store.get("saved", []);
const pool = Stylist.pieces(items);

function next(k) {
  if (k) { keep = k; seen = new Set(); }
  // Clothes that only make sense as a layer need weather that calls for one
  if (keep.layer && weather === "hot") { weather = "mild"; drawWeather(); }
  let l = Stylist.suggest(items, { occasion, weather, keep, seen });
  if (!l) { seen = new Set(); l = Stylist.suggest(items, { occasion, weather, keep, seen }); }
  look = l; seen.add(Stylist.key(look)); drawLook();
}
function step(slot, by) {
  const list = pool[slot].filter(i => slot === "top" ? i !== look.layer : slot === "layer" ? i !== look.top : true);
  look = { ...look, [slot]: list[(list.indexOf(look[slot]) + by + list.length) % list.length] }; drawLook(slot, by);
}
function drawLook(slot, by) {
  const order = ["layer", "top", "bottom"].filter(s => look[s]);
  $("look").replaceChildren(...order.map(s => {
    const i = look[s], open = el("button", {}, el("img", { src: src(i.img), alt: i.name })); open.setAttribute("aria-label", `See ${i.name}`); open.onclick = () => detail(i, open.firstChild);
    const arrow = (d, t) => { const b = el("button", { textContent: d < 0 ? "‹" : "›" }); b.setAttribute("aria-label", `${t} ${s}`); b.onclick = () => step(s, d); if (s === slot && d === by) queueMicrotask(() => b.focus({ preventScroll: true })); return b; };
    const off = s === "layer" ? el("button", { className: "off", textContent: "Remove" }) : s === "top" && !look.layer ? el("button", { className: "off", textContent: "Add a layer" }) : null;
    if (off) off.onclick = () => { if (s === "layer") look = { ...look, layer: null }; else look = Stylist.suggest(items, { occasion, weather: "cool", keep: { top: look.top, bottom: look.bottom } }) || look; drawLook(); };
    return el("div", { className: "piece" }, el("div", { className: "pic" }, open), el("div", { className: "swap" }, arrow(-1, "Previous"), el("span", { textContent: i.name }), arrow(1, "Next")), off);
  }));
  $("why").textContent = Stylist.score(look, occasion, weather).why;
  $("save").textContent = saved.includes(Stylist.key(look)) ? "Saved" : "Save"; $("share").textContent = "Copy link";
}
const parse = k => { const [t, b, l] = k.split("+").map(x => byId[x]); return t && b && t.slot === "top" && b.slot === "bottom" ? { top: t, bottom: b, layer: l || null } : null; };
function drawSaved() {
  const good = saved.filter(parse); $("saved-wrap").hidden = !good.length;
  $("saved").replaceChildren(...good.map(k => {
    const l = parse(k), open = el("button", { className: "set" }, ...["layer", "top", "bottom"].filter(s => l[s]).map(s => el("img", { src: src(l[s].img), alt: l[s].name, loading: "lazy" })));
    open.onclick = () => { look = l; keep = {}; drawLook(); scrollTo({ top: 0 }); };
    const rm = el("button", { className: "rm", textContent: "Remove" }); rm.onclick = () => { saved = saved.filter(x => x !== k); store.set("saved", saved); drawSaved(); drawLook(); };
    return el("div", {}, open, rm);
  }));
}
const ask = () => { store.set("ask", { occasion, weather }); seen = new Set(); next(); };
choices($("occasion"), Object.keys(Stylist.OCCASIONS).map(o => [o, o]), () => occasion, v => { occasion = v; ask(); });
const drawWeather = choices($("weather"), Object.keys(Stylist.WEATHER).map(o => [o, cap(o)]), () => weather, v => { weather = v; if (v === "hot") delete keep.layer; ask(); });
$("another").onclick = () => next();
$("save").onclick = () => { const k = Stylist.key(look); if (!saved.includes(k)) saved.unshift(k); store.set("saved", saved); drawSaved(); drawLook(); };
$("share").onclick = async () => {
  const url = location.href.split("#")[0] + "#wear-" + Stylist.key(look).replaceAll("+", "--");
  try { await navigator.clipboard.writeText(url); $("share").textContent = "Copied"; } catch { location.hash = "wear-" + Stylist.key(look).replaceAll("+", "--"); $("share").textContent = "Link is in the address bar"; }
};

/* Views */
function route() {
  const h = location.hash.slice(1), wear = h.startsWith("wear-") && parse(h.slice(5).replaceAll("--", "+")), outfits = h === "outfits" || !!wear;
  $("clothes-view").hidden = outfits; $("outfits-view").hidden = !outfits;
  $("nav-clothes").toggleAttribute("aria-current", !outfits); $("nav-outfits").toggleAttribute("aria-current", outfits);
  if (wear) { look = wear; keep = {}; }
  if (outfits) { look ? drawLook() : next(); drawSaved(); }
  scrollTo(0, 0);
}
addEventListener("hashchange", route); route();
}
