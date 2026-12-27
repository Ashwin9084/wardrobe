/* The wardrobe you open to get in */
{
  const $ = id => document.getElementById(id), entry = $("entry"), app = $("app"), scene = entry.querySelector(".scene");
  const calm = matchMedia("(prefers-reduced-motion:reduce)"), [L, R] = entry.querySelectorAll(".door"), dark = entry.querySelector(".dark");
  let busy = false;
  const mark = v => { try { sessionStorage.setItem("open", v); } catch {} }, was = () => { try { return sessionStorage.getItem("open") === "1"; } catch { return false; } };
  const run = (n, frames, o) => n.animate(frames, { fill: "forwards", ...o });
  const swing = "cubic-bezier(.45,.05,.25,1)";
  // How far to walk in: until the inside of the wardrobe fills the screen
  function closeUp() {
    const r = dark.getBoundingClientRect(), s = scene.getBoundingClientRect(), k = Math.max(innerWidth / r.width, innerHeight / r.height) * 1.04;
    scene.style.transformOrigin = `${(r.left + r.width / 2 - s.left) / s.width * 100}% ${(r.top + r.height / 2 - s.top) / s.height * 100}%`;
    return `translate(${innerWidth / 2 - r.left - r.width / 2}px,${innerHeight / 2 - r.top - r.height / 2}px) scale(${k})`;
  }
  function moves(back) {
    const near = closeUp(), ajar = !back && matchMedia("(hover:hover)").matches && $("open").matches(":hover") ? 7 : 0, d = back ? "reverse" : "normal", T = back ? 1500 : 2100;
    const at = (start, len) => ({ duration: len, delay: back ? T - start * T / 2100 - len : start, direction: d, fill: "both", easing: swing });
    return [
      run(L, [{ transform: `rotateY(${-ajar}deg)` }, { transform: "rotateY(-118deg)" }], at(0, back ? 900 : 1250)),
      run(R, [{ transform: `rotateY(${ajar}deg)` }, { transform: "rotateY(118deg)" }], at(110, back ? 850 : 1250)),
      run(dark, [{ opacity: 1 }, { opacity: 0 }], at(0, 800)),
      ...entry.querySelectorAll("h2,p").length ? [...entry.querySelectorAll("h2,p")].map(n => run(n, [{ opacity: 1 }, { opacity: 0 }], at(0, 350))) : [],
      run(scene, [{ transform: "none" }, { transform: near }], { ...at(back ? 700 : 850, back ? 950 : 1250), easing: "cubic-bezier(.6,0,.2,1)" }),
      run(entry, [{ opacity: 1 }, { opacity: 0 }], { ...at(1650, back ? 320 : 450), easing: "ease" }),
      run(app, [{ opacity: 0, transform: "scale(.97)" }, { opacity: 1, transform: "none" }], { ...at(1650, back ? 320 : 450), easing: "ease-out" }),
    ];
  }
  const clear = list => list.forEach(a => a.cancel());
  function lock(v) { document.documentElement.classList.toggle("shut", v); app.inert = v; }
  async function open() {
    if (busy) return; busy = true; mark("1"); entry.classList.add("moving");
    if (!calm.matches) { const m = moves(false); document.documentElement.classList.remove("shut"); await Promise.all(m.map(a => a.finished)); clear(m); }
    entry.hidden = true; entry.classList.remove("moving"); lock(false); busy = false; $("shut").focus({ preventScroll: true }); $("shut").blur();
  }
  async function shut() {
    if (busy) return; busy = true; mark("0"); scrollTo(0, 0); entry.hidden = false; entry.classList.add("moving"); stand(); app.inert = true;
    if (!calm.matches) { const m = moves(true); await Promise.all(m.map(a => a.finished)); clear(m); }
    entry.classList.remove("moving"); lock(true); busy = false; $("open").focus({ preventScroll: true });
  }
  $("open").onclick = open; $("shut").onclick = shut;
  // The floor meets the wall right behind the wardrobe
  const stand = () => { const r = scene.getBoundingClientRect(); entry.style.setProperty("--floor", r.top + r.height * .915 + "px"); };
  // Shared outfit links and refreshes go straight in
  if (!was() && !/^#(outfits|wear-)/.test(location.hash)) { entry.hidden = false; lock(true); }
  stand(); addEventListener("resize", stand);
}
