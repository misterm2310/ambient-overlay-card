// 🧪 Browser-Test der Ambient-Karte (ganz ohne Home Assistant: hass wird nur vorgetäuscht).
// Prüft: Karte lädt ohne JavaScript-Fehler, Editor öffnet (deutsch und englisch), Effekte per ⠿ ziehen, Regen, Schnee, Zug und Feiertage erscheinen.
// Start: node tests/ui/ui.test.mjs   (OUT=<ordner> speichert zusätzlich Bildschirmfotos)
import { chromium } from "playwright";
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUT = process.env.OUT || "";
const card = fs.readFileSync(path.join(root, "ambient-overlay-card.js"), "utf8");

// Lokal liegt Chromium unter /opt/pw-browsers, in GitHub installiert "npx playwright install" ihn selbst.
const exe = fs.existsSync("/opt/pw-browsers/chromium") ? "/opt/pw-browsers/chromium" : undefined;
const browser = await chromium.launch(exe ? { executablePath: exe } : {});

// 🏠 Vorgetäuschtes Home Assistant: nur die Entitäten, die der Test braucht
const fakeHass = (weather, sun = "above_horizon") => ({
  states: {
    "weather.home": { entity_id: "weather.home", state: weather, attributes: { temperature: weather === "snowy" ? -2 : 8, wind_speed: 10 } },
    "sun.sun": { entity_id: "sun.sun", state: sun, attributes: {} },
    "sensor.season": { entity_id: "sensor.season", state: "winter", attributes: {} },
    "input_boolean.weihnachten": { entity_id: "input_boolean.weihnachten", state: "on", attributes: {} },
  },
  themes: { darkMode: false }, language: "de", locale: { language: "de" },
});

// Lädt eine frische Seite mit einer Karte und gibt Fehler + Seite zurück
async function cardPage(config, weather = "sunny", { now, advance, sun } = {}) {
  const page = await browser.newPage({ viewport: { width: 1000, height: 600 }, deviceScaleFactor: 1, locale: "de-DE" });
  const errs = [];
  page.on("pageerror", (e) => errs.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  if (now) await page.clock.install({ time: now });
  await page.setContent(`<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0;background:#dde3ea">
    <script>customElements.define("ha-card", class extends HTMLElement {});</script>
    <div id="wrap"></div></body></html>`);
  await page.addScriptTag({ content: card });
  await page.evaluate(({ config, hass }) => {
    // Funktionen lassen sich nicht in den Browser schicken, deshalb erst hier dazu
    hass.connection = { subscribeMessage: async () => () => {} };
    hass.callWS = async () => ({}); hass.callService = async () => {};
    const c = document.createElement("ambient-overlay-card");
    c.setConfig(config);
    document.getElementById("wrap").appendChild(c);
    c.hass = hass;
    window.__card = c;
  }, { config, hass: fakeHass(weather, sun) });
  await page.waitForTimeout(800);
  // ⏩ Uhr vorspulen (z. B. damit die Schneedecke wachsen kann)
  if (advance) { await page.clock.runFor(advance); await page.waitForTimeout(300); }
  return { page, errs };
}

// Wie viele Elemente passen auf den Selektor im Effekt-Bereich (hängt an document.body, eigener Shadow-Root)?
const countIn = (page, sel) => page.evaluate((sel) => {
  let n = 0;
  const walk = (r) => { n += r.querySelectorAll(sel).length; r.querySelectorAll("*").forEach((el) => el.shadowRoot && walk(el.shadowRoot)); };
  walk(document); return n;
}, sel);

const res = {}; const allErrs = [];
async function run(name, config, weather, sel, opts) {
  const { page, errs } = await cardPage(config, weather, opts);
  res[name] = await countIn(page, sel);
  if (OUT) await page.screenshot({ path: `${OUT}/${name}.png` });
  allErrs.push(...errs.map((e) => `${name}: ${e}`));
  await page.close();
}

await run("nachthimmel", { event: "night_sky" }, "sunny", ".aoc-layer, div, svg");
await run("regen", { event: "weather_auto", weather_entity: "weather.home" }, "rainy", ".rain .drop");
await run("sonne-ohne-regen", { event: "weather_auto", weather_entity: "weather.home" }, "sunny", ".rain .drop, .snowflake");
await run("schnee", { event: "weather_auto", weather_entity: "weather.home" }, "snowy", ".snowflake");
// ☃️ Schneedecke: wächst nach einer Weile Schnee, außer sie ist abgeschaltet
const snowNow = new Date("2026-12-04T12:00:00");
await run("schneedecke", { event: "weather_auto", weather_entity: "weather.home" }, "snowy", ".snow-accumulation", { now: snowNow, advance: 120000 });
await run("schneedecke-aus", { event: "weather_auto", weather_entity: "weather.home", snow_accumulation: false }, "snowy", ".snow-accumulation", { now: snowNow, advance: 120000 });
// ☀️ Sonne bei „sonnig“, außer sie ist abgeschaltet (sun: false, Issue #5)
await run("sonne", { event: "weather_auto", weather_entity: "weather.home" }, "sunny", ".sun-container");
await run("sonne-aus", { event: "weather_auto", weather_entity: "weather.home", sun: false }, "sunny", ".sun-container");
// 🌙 Mond nachts, außer er ist abgeschaltet (moon: false, Issue #5)
await run("mond", { event: "weather_auto", weather_entity: "weather.home" }, "rainy", ".moon-container", { sun: "below_horizon" });
await run("mond-aus", { event: "weather_auto", weather_entity: "weather.home", moon: false }, "rainy", ".moon-container", { sun: "below_horizon" });
await run("zug", { event: "train" }, "sunny", ".train-wheel");
// 🧊 Winter: Funkelsterne unter den Eiszapfen (Wenig 6, Viel 16), keine Glitzer-Kreuze mehr
await run("winter", { event: "seasons", season_entity: "sensor.season", count_preset: "low" }, "sunny", ".ic-star");
await run("winter-viel", { event: "seasons", season_entity: "sensor.season", count_preset: "high" }, "sunny", ".ic-star");
// 🎅 Schlitten: jeder Durchflug eigene Höhe, Richtung wechselt (Diskussion #7)
{
  const santaState = (page) => page.evaluate(() => {
    let r = null;
    const walk = (x) => { const w = x.querySelector(".santa-container"); if (w && !r) { const b = w.querySelector(".santa-sleigh-box"); r = { ltr: w.classList.contains("santa-ltr"), top: b.style.top, flight: w.dataset.flight }; } x.querySelectorAll("*").forEach((y) => y.shadowRoot && walk(y.shadowRoot)); };
    walk(document); return r;
  });
  const { page, errs } = await cardPage({ event: "holidays", santa_sensor: "input_boolean.weihnachten", _santaFlight: 0 }, "sunny", { now: new Date("2026-12-14T12:00:00") });
  const s0 = await santaState(page);
  // Ende eines Durchlaufs vorspielen
  await page.evaluate(() => {
    const walk = (x) => { const b = x.querySelector(".santa-sleigh-box"); if (b) b.dispatchEvent(new AnimationEvent("animationiteration", { animationName: "santa-fly" })); x.querySelectorAll("*").forEach((y) => y.shadowRoot && walk(y.shadowRoot)); };
    walk(document);
  });
  const s1 = await santaState(page);
  res.schlitten = { s0, s1 };
  allErrs.push(...errs.map((e) => `schlitten: ${e}`));
  await page.close();
}
// 🎉 Feiertage: Halloween am 31.10., Adventskranz am 1. Advent 2026 (29.11.), aber nicht am Montag danach
await run("halloween", { event: "holidays" }, "sunny", ".pumpkin, .ghost-box, .witch-box", { now: new Date("2026-10-31T12:00:00") });
await run("advent", { event: "holidays" }, "sunny", ".advent", { now: new Date("2026-11-29T12:00:00") });
await run("advent-montag", { event: "holidays" }, "sunny", ".advent", { now: new Date("2026-11-30T12:00:00") });
await run("advent-weihnachten", { event: "holidays" }, "sunny", ".advent", { now: new Date("2026-12-25T12:00:00") });
await run("advent-27", { event: "holidays" }, "sunny", ".advent", { now: new Date("2026-12-27T12:00:00") });
await run("nikolaus", { event: "holidays" }, "sunny", ".boot", { now: new Date("2026-12-06T12:00:00") });
await run("nikolaus-vortag", { event: "holidays" }, "sunny", ".boot", { now: new Date("2026-12-05T12:00:00") });
// 📏 Größe der Feiertags-Symbole: Breite vom Adventskranz bei klein / mittel / groß
const widthIn = (page, sel) => page.evaluate((sel) => {
  let w = 0;
  const walk = (r) => { const el = r.querySelector(sel); if (el && !w) w = el.getBoundingClientRect().width; r.querySelectorAll("*").forEach((x) => x.shadowRoot && walk(x.shadowRoot)); };
  walk(document); return Math.round(w);
}, sel);
for (const size of ["small", "medium", "large"]) {
  const { page, errs } = await cardPage({ event: "holidays", holiday_size: size }, "sunny", { now: new Date("2026-12-06T12:00:00") });
  res[`kranz-${size}`] = await widthIn(page, ".advent .wreath");
  res[`stiefel-${size}`] = await widthIn(page, ".boot");
  if (OUT) await page.screenshot({ path: `${OUT}/groesse-${size}.png` });
  allErrs.push(...errs.map((e) => `groesse-${size}: ${e}`));
  await page.close();
}

// 📐 Ecke: nur der Kranz wandert, Stiefel bleiben unten links/rechts; belegte Ecke (Eule) = unten rechts
const rectIn = (page, sel) => page.evaluate((sel) => {
  let r = null;
  const walk = (x) => { const el = x.querySelector(sel); if (el && !r) { const b = el.getBoundingClientRect(); r = { x: Math.round(b.x), y: Math.round(b.y), r: Math.round(b.right), b: Math.round(b.bottom) }; } x.querySelectorAll("*").forEach((y) => y.shadowRoot && walk(y.shadowRoot)); };
  walk(document); return r;
}, sel);
for (const [name, config] of [["oben-links", { event: "holidays", holiday_corner: "top_left" }],
  ["unten-links", { event: "holidays", holiday_corner: "bottom_left" }],
  ["eule-belegt", { effects: [{ event: "owl_birdhouse" }, { event: "holidays", holiday_corner: "top_left" }] }],
  ["wetter-belegt", { effects: [{ event: "weather_auto", weather_entity: "weather.home" }, { event: "holidays", holiday_corner: "top_right" }] }],
  ["wetter-frei", { effects: [{ event: "weather_auto", weather_entity: "weather.home", sun: false, moon: false }, { event: "holidays", holiday_corner: "top_right" }] }]]) {
  const { page, errs } = await cardPage(config, "sunny", { now: new Date("2026-12-06T12:00:00") });
  res[`ecke-${name}`] = { kranz: await rectIn(page, ".advent .wreath"), boots: await page.evaluate(() => {
    const out = []; const walk = (x) => { x.querySelectorAll(".boot").forEach((el) => { const b = el.getBoundingClientRect(); out.push(Math.round(b.x)); }); x.querySelectorAll("*").forEach((y) => y.shadowRoot && walk(y.shadowRoot)); };
    walk(document); return out; }) };
  if (OUT) await page.screenshot({ path: `${OUT}/ecke-${name}.png` });
  allErrs.push(...errs.map((e) => `ecke-${name}: ${e}`));
  await page.close();
}
// 📐 Editor: belegte Ecken werden gar nicht angeboten
{
  const page = await browser.newPage({ viewport: { width: 600, height: 900 } });
  const errs = []; page.on("pageerror", (e) => errs.push(String(e)));
  await page.setContent(`<!doctype html><html><body></body></html>`);
  await page.addScriptTag({ content: card });
  res.eckenEditor = await page.evaluate(async () => {
    const ed = await customElements.get("ambient-overlay-card").getConfigElement();
    ed.hass = { states: {}, themes: {}, language: "de" };
    const vals = () => [...ed.shadowRoot.querySelectorAll('[data-seg="holiday_corner"]')].map((b) => b.dataset.val).sort().join(",");
    ed.setConfig({ event: "holidays" });
    document.body.appendChild(ed);
    await new Promise((r) => setTimeout(r, 400));
    const alone = vals();
    ed.setConfig({ effects: [{ event: "weather_auto" }, { event: "owl_birdhouse" }, { event: "holidays" }] });
    await new Promise((r) => setTimeout(r, 300));
    // Feiertage-Eintrag öffnen (dritter Effekt)
    const row = ed.shadowRoot.querySelector('[data-act="entry"][data-i="2"]');
    row?.click();
    await new Promise((r) => setTimeout(r, 300));
    const both = vals();
    // ☀️🌙 Sonne + Mond aus: oben rechts wird frei
    ed.setConfig({ effects: [{ event: "weather_auto", sun: false, moon: false }, { event: "holidays" }] });
    await new Promise((r) => setTimeout(r, 300));
    ed.shadowRoot.querySelector('[data-act="entry"][data-i="1"]')?.click();
    await new Promise((r) => setTimeout(r, 300));
    return { alone, both, skyOff: vals() };
  });
  allErrs.push(...errs.map((e) => `ecken-editor: ${e}`));
  await page.close();
}

// 🛠️ Editor öffnet und zeigt die Effekt-Kacheln
{
  const page = await browser.newPage({ viewport: { width: 600, height: 900 } });
  const errs = []; page.on("pageerror", (e) => errs.push(String(e)));
  await page.setContent(`<!doctype html><html><body></body></html>`);
  await page.addScriptTag({ content: card });
  res.editor = await page.evaluate(async () => {
    const ed = await customElements.get("ambient-overlay-card").getConfigElement();
    ed.hass = { states: {}, themes: {}, language: "de" };
    ed.setConfig({ event: "night_sky" });
    document.body.appendChild(ed);
    await new Promise((r) => setTimeout(r, 500));
    return { tiles: ed.shadowRoot.querySelectorAll(".tile, [data-event]").length, text: ed.shadowRoot.textContent.length };
  });
  if (OUT) await page.screenshot({ path: `${OUT}/editor.png`, fullPage: true });
  allErrs.push(...errs.map((e) => `editor: ${e}`));
  await page.close();
}
// ⠿ Effekt-Liste: Reihenfolge per Ziehen (Maus/Finger) und per Pfeiltasten ändern
for (const lang of ["de", "en"]) {
  const page = await browser.newPage({ viewport: { width: 600, height: 900 } });
  const errs = []; page.on("pageerror", (e) => errs.push(String(e)));
  await page.setContent(`<!doctype html><html><body></body></html>`);
  await page.addScriptTag({ content: card });
  await page.evaluate(async (lang) => {
    const ed = await customElements.get("ambient-overlay-card").getConfigElement();
    ed.hass = { states: {}, themes: {}, language: lang, locale: { language: lang } };
    ed.setConfig({ effects: [{ event: "night_sky" }, { event: "train" }, { event: "holidays" }] });
    ed.addEventListener("config-changed", (e) => { ed.setConfig(e.detail.config); window.__order = e.detail.config.effects.map((x) => x.event).join(","); });
    document.body.appendChild(ed);
    window.__ed = ed;
    await new Promise((r) => setTimeout(r, 500));
  }, lang);
  const info = () => page.evaluate(() => {
    const r = window.__ed.shadowRoot;
    return { grips: r.querySelectorAll("[data-grip]").length, title: r.querySelector("[data-grip]")?.title || "",
      updown: [...r.querySelectorAll("button")].some((b) => /nach oben|nach unten|move up|move down/.test(b.textContent)), hint: r.querySelector(".griphint")?.textContent || "",
      focus: r.activeElement?.dataset?.grip ?? null };
  });
  const before = await info();
  // Ersten Effekt am ⠿ nach ganz unten ziehen
  const box = async (i) => page.evaluate((i) => { const b = window.__ed.shadowRoot.querySelector(`[data-grip="${i}"]`).getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; }, i);
  const g0 = await box(0), g2 = await box(2);
  if (OUT && lang === "de") await page.screenshot({ path: `${OUT}/ziehen-vorher.png` });
  await page.mouse.move(g0.x, g0.y); await page.mouse.down();
  for (let k = 1; k <= 10; k++) await page.mouse.move(g0.x, g0.y + (g2.y - g0.y + 10) * k / 10);
  if (OUT && lang === "de") await page.screenshot({ path: `${OUT}/ziehen-mittendrin.png` });
  await page.mouse.up();
  await page.waitForTimeout(200);
  const afterDrag = await page.evaluate(() => window.__order);
  // Pfeiltasten: ⠿ des letzten (night_sky) anklicken, dann ↑ = eins hoch
  const g2b = await box(2);
  await page.mouse.click(g2b.x, g2b.y);
  await page.keyboard.press("ArrowUp");
  await page.waitForTimeout(200);
  const afterKey = await page.evaluate(() => window.__order);
  const after = await info();
  if (OUT && lang === "de") await page.screenshot({ path: `${OUT}/ziehen-nachher.png` });
  res[`drag-${lang}`] = { before, afterDrag, afterKey, after };
  allErrs.push(...errs.map((e) => `drag-${lang}: ${e}`));
  await page.close();
}
// 🇬🇧 Englisch: Home Assistant auf Englisch = Editor auf Englisch, auf Deutsch = deutsch
for (const lang of ["en", "de"]) {
  const page = await browser.newPage({ viewport: { width: 600, height: 900 } });
  const errs = []; page.on("pageerror", (e) => errs.push(String(e)));
  await page.setContent(`<!doctype html><html><body></body></html>`);
  await page.addScriptTag({ content: card });
  res[`lang-${lang}`] = await page.evaluate(async (lang) => {
    const ed = await customElements.get("ambient-overlay-card").getConfigElement();
    ed.hass = { states: {}, themes: {}, language: lang, locale: { language: lang } };
    ed.setConfig({ event: "weather_auto" });
    document.body.appendChild(ed);
    await new Promise((r) => setTimeout(r, 500));
    const weather = ed.shadowRoot.textContent;
    // 📏 Feiertage: Aussehen aufklappen, Größen-Wahl muss da sein
    ed.setConfig({ event: "holidays" });
    await new Promise((r) => setTimeout(r, 300));
    [...ed.shadowRoot.querySelectorAll("[data-toggle]")].filter((b) => /Aussehen|Appearance/.test(b.textContent)).forEach((b) => b.click());
    await new Promise((r) => setTimeout(r, 300));
    return weather + "\n" + ed.shadowRoot.textContent + "\n" + ed.shadowRoot.querySelectorAll('[data-seg="holiday_size"]').length;
  }, lang);
  if (OUT) await page.screenshot({ path: `${OUT}/editor-${lang}.png`, fullPage: true });
  allErrs.push(...errs.map((e) => `editor-${lang}: ${e}`));
  await page.close();
}
await browser.close();

let fails = 0;
const check = (name, ok) => { console.log(`${ok ? "✅" : "❌"} ${name}`); if (!ok) fails++; };
check("Nachthimmel: Karte lädt und zeichnet etwas", res.nachthimmel > 0);
check("🌧️ Regen: Tropfen erscheinen", res.regen > 0);
check("☀️ Sonne: kein Regen, kein Schnee", res["sonne-ohne-regen"] === 0);
check("❄️ Schnee: Flocken erscheinen", res.schnee > 0);
check("☃️ Schneedecke wächst beim Schneien", res.schneedecke > 0);
check("☃️ Schneedecke aus: unten bleibt nichts liegen", res["schneedecke-aus"] === 0);
check("🌙 Mond nachts da", res.mond > 0);
check("🌙 Mond aus: nachts kein Mond", res["mond-aus"] === 0);
check("🚂 Zug: Räder sind da", res.zug > 0);
{ const { s0, s1 } = res.schlitten || {};
  const vh = (t) => parseFloat(t);
  check("🎅 Schlitten: 1. Flug von rechts, Höhe im oberen Drittel", s0 && !s0.ltr && vh(s0.top) >= 4 && vh(s0.top) <= 26);
  check("🎅 Schlitten: nächster Flug von links, andere Höhe", s1 && s1.ltr && s1.flight === "1" && s1.top !== s0.top && vh(s1.top) >= 4 && vh(s1.top) <= 26); }
check("🎃 Halloween am 31.10.: Kürbis, Gespenst oder Hexe da", res.halloween > 0);
check("🕯️ Adventskranz am 1. Advent da", res.advent > 0);
check("🕯️ Adventskranz am Montag danach wieder weg", res["advent-montag"] === 0);
check("🎄 Adventskranz am 1. Weihnachtstag da", res["advent-weihnachten"] > 0);
check("🎄 Adventskranz am 27.12. wieder weg", res["advent-27"] === 0);
check("👢 Nikolaus-Stiefel am 6.12. da", res.nikolaus === 2);
check("👢 Nikolaus-Stiefel am 5.12. noch nicht da", res["nikolaus-vortag"] === 0);
check("📏 Adventskranz klein < mittel (85 px) < groß", res["kranz-small"] < res["kranz-medium"] && res["kranz-medium"] === 85 && res["kranz-large"] > res["kranz-medium"]);
check("📏 Stiefel wachsen mit der Größe mit", res["stiefel-small"] < res["stiefel-medium"] && res["stiefel-medium"] < res["stiefel-large"]);
check("📏 Editor Feiertage: Größe klein/mittel/groß (DE + EN)", res["lang-de"].includes("Größe der Feiertags-Symbole") && res["lang-de"].endsWith("\n3") && res["lang-en"].includes("Size of the holiday symbols") && res["lang-en"].includes("Small") && res["lang-en"].endsWith("\n3"));
const ek = res["ecke-oben-links"], eu = res["ecke-unten-links"], eb = res["ecke-eule-belegt"];
check("📐 Ecke oben links: Kranz oben links, Stiefel bleiben unten links + rechts", ek.kranz && ek.kranz.x <= 2 && ek.kranz.y <= 2 && ek.boots.length === 2 && Math.min(...ek.boots) < 30 && Math.max(...ek.boots) > 800);
check("📐 Ecke unten links: Kranz unten links, linker Stiefel rückt daneben, rechter bleibt rechts", eu.kranz && eu.kranz.x <= 2 && eu.kranz.b >= 595 && eu.boots.length === 2 && Math.min(...eu.boots) >= 85 && Math.min(...eu.boots) < 120 && Math.max(...eu.boots) > 800);
check("📐 Eule läuft: oben links belegt → Kranz bleibt unten rechts", eb.kranz && eb.kranz.r >= 998 && eb.kranz.b >= 595);
const wb = res["ecke-wetter-belegt"], wf = res["ecke-wetter-frei"];
check("📐 Wetter mit Sonne/Mond: oben rechts belegt → Kranz bleibt unten rechts", wb.kranz && wb.kranz.r >= 998 && wb.kranz.b >= 595);
check("☀️🌙 Sonne + Mond aus: Kranz darf nach oben rechts", wf.kranz && wf.kranz.r >= 998 && wf.kranz.y <= 2);
check("📐 Editor: alle 4 Ecken ohne Sonne/Eule", res.eckenEditor.alone === "bottom_left,bottom_right,top_left,top_right");
check("📐 Editor: mit Wetter + Eule nur die unteren Ecken", res.eckenEditor.both === "bottom_left,bottom_right");
check("☀️🌙 Editor: Sonne + Mond aus → oben rechts frei", res.eckenEditor.skyOff === "bottom_left,bottom_right,top_left,top_right");
check("🧊 Winter: 6 bzw. 16 Funkelsterne", res.winter === 6 && res["winter-viel"] === 16);
check("☀️ Sonne bei sonnig da", res.sonne > 0);
check("☀️ Sonne aus: keine Sonne", res["sonne-aus"] === 0);
check("🛠️ Editor öffnet mit Effekt-Kacheln", res.editor.tiles > 0 && res.editor.text > 0);
check("🇬🇧 Editor auf Englisch (Settings, Appearance, Snow layer)", ["Settings", "Appearance", "Snow layer", "Moon", "Sun", "Weather missing!"].every((w) => res["lang-en"].includes(w)) && !/Einstellungen|Aussehen|Schneedecke|Wetter fehlt/.test(res["lang-en"]));
check("🇩🇪 Editor auf Deutsch bleibt deutsch", ["Einstellungen", "Aussehen", "Schneedecke"].every((w) => res["lang-de"].includes(w)));
const dd = res["drag-de"], de2 = res["drag-en"];
check("⠿ Anfasser an jedem Effekt, keine ↑↓-Knöpfe mehr", dd.before.grips === 3 && !dd.before.updown && dd.before.title === "Zum Verschieben ziehen" && dd.before.hint.includes("ziehen"));
check("⠿ Ziehen: erster Effekt landet ganz unten", dd.afterDrag === "train,holidays,night_sky");
check("⠿ Pfeiltaste ↑: Effekt rückt eins hoch, Anfasser bleibt im Fokus", dd.afterKey === "train,night_sky,holidays" && dd.after.focus === "1");
check("🇬🇧 ⠿ auf Englisch: „Drag to reorder“ + Ziehen klappt", de2.before.title === "Drag to reorder" && de2.before.hint.includes("drag") && de2.afterKey === "train,night_sky,holidays");
check("keine JavaScript-Fehler", allErrs.length === 0);
if (allErrs.length) console.log(allErrs.join("\n"));
console.log(fails ? `\n${fails} Fehler (${JSON.stringify({ ...res, "lang-en": undefined, "lang-de": undefined, "drag-de": res["drag-de"], "drag-en": res["drag-en"] })})` : "\nAlles ok 🎉");
process.exit(fails ? 1 : 0);
