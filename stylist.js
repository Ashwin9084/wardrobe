// The outfit helper. No server and no AI: every combination is scored by the rules below.
window.Stylist = (() => {
  const neutral = new Set(["Black","White","Cream","Grey","Charcoal","Indigo","Blue","Light blue"]);
  const light = { Black:0, Charcoal:1, Indigo:1, Plum:1, Brown:1, Green:1, Red:2, Blue:2, Grey:2, "Light blue":3, Cream:4, White:4 };
  const family = c => c === "Light blue" || c === "Indigo" ? "Blue" : c === "Charcoal" ? "Grey" : c === "Cream" ? "White" : c;
  const clash = [["Green","Red"],["Green","Plum"],["Red","Plum"],["Red","Brown"]];

  const OCCASIONS = { Everyday:2, Work:3, Dinner:3.5, Festive:3, "Lazy day":1 };
  const WEATHER = { hot:1, mild:2, cool:3 };

  function pieces(items) {
    return {
      top: items.filter(i => i.slot === "top"),
      bottom: items.filter(i => i.slot === "bottom"),
      layer: items.filter(i => i.slot === "layer" || i.layer)
    };
  }

  function score({ top, bottom, layer }, occasion, weather) {
    let s = 0; const all = [top, bottom, layer].filter(Boolean), want = OCCASIONS[occasion], heat = WEATHER[weather];
    const say = [];
    // How dressed up it is
    for (const i of all) s -= Math.abs(i.dress - want) * (i === layer ? 1 : 2);
    if (occasion === "Festive") s += (top.festive ? 7 : 0) + (layer && layer.festive ? 2 : 0);
    if (occasion === "Work" && bottom.section === "Shorts") s -= 8;
    if (occasion === "Work" && top.loud === 2) s -= 3;
    if (occasion === "Dinner" && (bottom.section === "Shorts" || (top.section === "Sleeveless" && !layer))) s -= 6;
    if ((occasion === "Dinner" || occasion === "Work") && top.loud && top.dress < 3) s -= 4;
    // Weather
    const warmth = top.warm + (layer ? layer.warm : 0);
    if (heat === 1) s -= (warmth - 1) * 3 + (bottom.warm - 1) * .8;
    if (heat === 2) s -= Math.abs(warmth - 2) * 1.5;
    if (heat === 3) s -= Math.max(0, 4 - warmth) * 3 + (bottom.section === "Shorts" ? 6 : 0);
    // One pattern at a time
    const loud = all.reduce((n, i) => n + i.loud, 0);
    if (all.filter(i => i.loud).length > 1) s -= 5;
    if (loud === 0) s -= .5;
    // Colour
    const fam = [...new Set(all.map(i => family(i.colour)))], bright = fam.filter(c => !neutral.has(c));
    if (bright.length > 1) s -= 3;
    if (clash.some(([a, b]) => fam.includes(a) && fam.includes(b))) s -= 5;
    if (bright.length === 1) s += 1.5;
    if (family(top.colour) === "Blue" && family(bottom.colour) === "Blue" && Math.abs(light[top.colour] - light[bottom.colour]) < 2) s -= 3;
    const gap = Math.abs(light[top.colour] - light[bottom.colour]);
    s += gap >= 2 ? 1.5 : 0;
    const black = all.every(i => i.colour === "Black");
    // Shape
    const crop = top.cut === "cropped" || (layer && layer.cut === "cropped");
    if (crop && bottom.rise === "high") s += 3;
    if (top.cut === "slim" && bottom.cut === "relaxed") s += 1.5;
    if (top.cut === "relaxed" && bottom.cut === "relaxed" && bottom.rise !== "high") s -= .5;
    if (layer && layer.layer && top.section !== "Sleeveless" && top.section !== "T-shirts") s -= 20;
    if (layer && (top.section === "Shirts and knits" || top.section === "Kurtas") && layer.cut === "relaxed") s -= 4;
    if (layer && top.section === "Sleeveless") s += 2;

    // The sentence under the outfit
    const n = i => i.name.replace(/^(?!AISaMD|Om|ViLab|True|Twilight|Mustang|Dur)./, c => c.toLowerCase());
    const show = all.find(i => i.loud === 2) || all.find(i => i.loud === 1) || all.find(i => bright.includes(family(i.colour)));
    if (black && !loud) say.push("All black, so the difference in fabric and shape does the work.");
    else if (all.filter(i => i.loud).length > 1) say.push("Two patterns at once. It's a bold one, so keep everything else plain.");
    else if (show && show.loud) say.push(`The ${n(show)} is the one busy piece and the rest stays plain.`);
    else if (show) say.push(`The ${n(show)} brings the colour and the rest stays neutral.`);
    else if (gap >= 2) say.push(light[top.colour] > light[bottom.colour] ? "Light on top, dark below. Simple and hard to get wrong." : "Dark on top, lighter below. Simple and hard to get wrong.");
    else say.push("Quiet, close colours that sit well together.");
    if (layer && layer.layer) say.push(`Wear the ${n(layer)} open, like a light jacket.`);
    else if (layer && layer.id === "kimono") say.push("Leave the kimono open so its length shows.");
    else if (crop && bottom.rise === "high") say.push("The short top meets the high waist, which makes your legs look longer.");
    else if (bottom.rise === "high" && top.cut !== "cropped" && top.section !== "Kurtas") say.push("Tuck the front in so the high waist shows.");
    else if (top.cut === "slim" && bottom.cut === "relaxed") say.push("Slim on top balances the wide leg.");
    return { s, why: say.join(" ") };
  }

  function suggest(items, { occasion, weather, keep = {}, seen = new Set() }) {
    const p = pieces(items), tops = keep.top ? [keep.top] : p.top, bottoms = keep.bottom ? [keep.bottom] : p.bottom;
    const layers = keep.layer ? [keep.layer] : weather === "hot" ? [null] : weather === "cool" ? p.layer : [null, ...p.layer];
    const list = [];
    for (const top of tops) for (const bottom of bottoms) for (const layer of layers) {
      if (layer === top) continue;
      const look = { top, bottom, layer };
      if (seen.has(key(look))) continue;
      list.push({ look, s: score(look, occasion, weather).s });
    }
    if (!list.length) return null;
    list.sort((a, b) => b.s - a.s);
    // Pick from the best few, so it isn't the same answer every time
    const close = list.filter(x => x.s >= list[0].s - 2.5).slice(0, 14);
    return close[Math.floor(Math.random() * close.length)].look;
  }
  const key = l => [l.top, l.bottom, l.layer].filter(Boolean).map(i => i.id).join("+");
  return { OCCASIONS, WEATHER, pieces, score, suggest, key };
})();
