// Browser-Regressionen der Wasserwelt (Chromium, file://, offline). Belegt die Spiellogik, kein echtes Geraet.
//
//   node tests/regression.mjs DATEI.html [--expect-fail E1,S1,...]
//
//   E1  Taste: Ein Druck von 100 ms wirkt gleich lang, egal bei welcher Bildrate und wo er zwischen zwei Bildern liegt
//   E2  Dasselbe fuer die Bildschirmknoepfe Auf und Ab
//   E3  Kein Nachlauf: Langes Halten endet mit dem Loslassen, eine Pause verwirft offene Eingaben
//   S1  Jeder eigene Spielstand laedt wieder, auch ueber dem Flachwasserfeld (Raster ueber fuenf Laborexperimente)
//   O1  Bedienelemente unter der offenen Seitenleiste sind weder sichtbar noch fokussierbar
//
// --expect-fail dreht die genannten Pruefungen um: Damit laeuft eine bekannt fehlerhafte Fassung als Negativkontrolle.
// Zeit, Bilder und Ereigniszeiten der E-Pruefungen sind virtuell. Das Ergebnis haengt nicht von der Rechnerlast ab.
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const { chromium } = createRequire(join(process.cwd(), "noop.js"))("playwright");
const argv = process.argv.slice(2), k = argv.indexOf("--expect-fail");
const expected = k < 0 ? [] : argv.splice(k, 2)[1].split(",");
const file = argv[0];
if (!file) { console.error("Aufruf: node tests/regression.mjs DATEI.html [--expect-fail E1,S1]"); process.exit(2); }

const results = {};
const report = (id, pass, msg) => { results[id] = pass; console.log(`${pass ? "PASS" : "FAIL"} ${id}: ${msg}`); };
const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

const VIRTUAL = `(() => { let now = 1000, cb = null;
  performance.now = () => now;
  for (const f of ["drawElements", "drawArrays"]) WebGL2RenderingContext.prototype[f] = () => {};   // Logik, kein Bild: spart das Rendern
  window.requestAnimationFrame = f => { cb = f; return 1; };
  window.__v = { now: () => now, to: t => { now = t; }, frame: t => { now = t; const f = cb; cb = null; f && f(t); },
    fire: (el, type, init, t) => { now = t; const C = type.startsWith("pointer") ? PointerEvent : KeyboardEvent;
      const e = new C(type, { bubbles: true, cancelable: true, ...init }); Object.defineProperty(e, "timeStamp", { value: t }); el.dispatchEvent(e); } };
})();`;

async function open(viewport, virtual) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await ctx.newPage(), errors = [];
  page.on("pageerror", e => errors.push(String(e)));
  if (virtual) await page.addInitScript(VIRTUAL);
  await page.goto(pathToFileURL(resolve(file)).href);
  await page.waitForFunction(() => !!window.NiginWaterStudio, null, { polling: 50 });
  await page.evaluate(() => { window.NiginWaterStudio.pause(); window.NiginWaterStudio.setQuality("eco"); });
  return { ctx, page, errors };
}

// ---------------------------------------------------------------- E: kurze Eingaben
async function inputs() {
  const { ctx, page, errors } = await open({ width: 320, height: 240 }, true);
  // Liefert die Zahl der wirksamen Rechenschritte (1/60 s): Der Regler ist linear, also Weg = 2,8 m/s * Schritte / 60.
  const run = o => page.evaluate(({ frameMs, downAt, heldMs, button, pauseAt }) => {
    const A = window.NiginWaterStudio, v = window.__v;
    const go = press => {
      A.pause(); A.enterDive(); A.pause();
      const save = JSON.parse(A.exportSave());
      Object.assign(save.state, { explore: true, player: [0, -4.1, 0], flow: 0, wave: 0, wind: 0, rain: 0, oxygen: 100, t: 10 });
      if (!A.importSave(save)) throw Error("Vorzustand abgelehnt");
      document.activeElement?.blur();
      const el = button ? document.getElementById("swimDown") : document.body;
      if (button) el.setPointerCapture = () => {};
      const init = button ? { pointerId: 7, button: 0 } : { code: "ShiftLeft", key: "Shift" };
      const start = v.now() + 1000; v.to(start); A.play();
      const ev = press ? [[downAt, button ? "pointerdown" : "keydown"], [downAt + heldMs, button ? "pointerup" : "keyup"]] : [];
      if (pauseAt) ev.push([pauseAt, "pause"], [pauseAt + 1, "play"]);
      ev.sort((a, b) => a[0] - b[0]);
      const end = downAt + heldMs + 1500;
      for (let t = frameMs; t <= end; t += frameMs) {
        while (ev.length && ev[0][0] < t) { const [at, type] = ev.shift(); if (type === "pause" || type === "play") { v.to(start + at); A[type](); } else v.fire(el, type, init, start + at); }
        v.frame(start + t);
      }
      A.pause(); return A.getSwim().position[1];
    };
    window.__rest ??= {};
    const key = [frameMs, downAt + heldMs, pauseAt].join();
    return ((window.__rest[key] ??= go(false)) - go(true)) * 60 / 2.8;
  }, o);

  for (const [id, button] of [["E1", false], ["E2", true]]) {
    const seen = [];
    for (const frameMs of [1000 / 60, 1000 / 30, 100, 150, 250]) for (const phase of [.05, .35, .6, .95])
      seen.push({ frameMs, phase, n: await run({ frameMs, downAt: frameMs * (4 + phase), heldMs: 100, button }) });
    const bad = seen.filter(x => x.n < 5 || x.n > 7.5), ns = seen.map(x => x.n);
    report(id, !bad.length, `${button ? "Knopf Ab" : "Shift"} 100 ms, erwartet 6 Schritte: ${Math.min(...ns).toFixed(1)} bis ${Math.max(...ns).toFixed(1)} in ${seen.length} Lagen` +
      (bad.length ? `; daneben ${bad.length}, z. B. Bildabstand ${bad[0].frameMs.toFixed(0)} ms: ${bad[0].n.toFixed(1)}` : ""));
  }
  const long = await run({ frameMs: 1000 / 60, downAt: 70, heldMs: 500, button: false });
  const paused = await run({ frameMs: 250, downAt: 1010, heldMs: 100, button: false, pauseAt: 1150 });
  report("E3", Math.abs(long - 30) <= 1.5 && Math.abs(paused) < .5, `500 ms halten: ${long.toFixed(1)} Schritte (30 erwartet); nach Pause: ${paused.toFixed(1)} (0 erwartet)`);
  if (errors.length) report("E.seitenfehler", false, errors[0]);
  await ctx.close();
}

// ---------------------------------------------------------------- S: Spielstand
async function saves() {
  const { ctx, page, errors } = await open({ width: 640, height: 400 }, false);
  const r = await page.evaluate(() => {
    const A = window.NiginWaterStudio, out = { set: 0, ok: 0, bad: [] };
    for (const exp of ["lake", "river", "wetdry", "dam", "open"]) {
      A.enterDive(); A.pause(); A.setLabExperiment(exp);
      for (let x = -22; x <= 22; x += 5.5) for (let z = -22; z <= 22; z += 5.5) {
        if (!A.setPlayer([x, A.getWaterHeight(x, z) + .9495, z])) continue;
        out.set++;
        if (A.importSave(A.exportSave())) out.ok++; else out.bad.push(`${exp}@${x},${z}`);
        A.enterDive(); A.pause();
      }
    }
    return out;
  });
  report("S1", r.set >= 300 && r.ok === r.set, `${r.ok}/${r.set} eigene Spielstaende laden wieder${r.bad.length ? ", abgelehnt z. B. " + r.bad[0] : ""}`);
  if (errors.length) report("S.seitenfehler", false, errors[0]);
  await ctx.close();
}

// ---------------------------------------------------------------- O: verdeckte Bedienelemente
async function covered() {
  const bad = []; let seen = 0;
  for (const [width, height] of [[390, 844], [768, 1024], [800, 500], [844, 390]]) {
    const { ctx, page, errors } = await open({ width, height }, false);
    const r = await page.evaluate(() => {
      document.getElementById("togglePanel").click();
      const inert = [...document.querySelectorAll("#app > [inert]")];
      return { n: inert.length, shown: inert.filter(e => !e.closest(".side") && e.checkVisibility({ visibilityProperty: true })).map(e => e.id || e.className) };
    });
    seen += r.n;
    if (r.shown.length) bad.push(`${width}x${height}: ${r.shown.join(" ")}`);
    if (errors.length) bad.push(errors[0]);
    await ctx.close();
  }
  report("O1", seen > 0 && !bad.length, `${seen} gesperrte Elemente in 4 Fenstergroessen${bad.length ? "; sichtbar trotz Sperre: " + bad.join(" | ") : ", keines sichtbar"}`);
}

await Promise.all([inputs(), saves(), covered()]);
await browser.close();
const wrong = Object.entries(results).filter(([id, pass]) => pass === expected.includes(id)).map(([id]) => id);
const missing = expected.filter(id => !(id in results));
console.log(wrong.length || missing.length ? `NICHT WIE ERWARTET: ${[...wrong, ...missing].join(", ")}` : `WIE ERWARTET: ${Object.keys(results).length} Pruefungen`);
process.exit(wrong.length || missing.length ? 1 : 0);
