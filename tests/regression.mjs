// Browser-Regressionen der Wasserwelt (file://, offline). Belegt die Spiellogik, kein echtes Geraet.
//
//   node tests/regression.mjs DATEI.html [--browser chromium|firefox|webkit] [--expect-fail E1,S1,...] [--only O3,G1,...]
//
//   E1  Taste: Ein Druck wirkt so lange, wie er dauert (30 bis 200 ms), egal bei welcher Bildrate und Lage zwischen zwei Bildern
//   E2  Dasselbe fuer die Bildschirmknoepfe Auf und Ab
//   E3  Dasselbe fuer den Joystick; halber Ausschlag bleibt auch bei langsamen Bildern halbe Geschwindigkeit
//   E4  Langes Halten endet mit dem Loslassen, eine Pause verwirft offene Eingaben, Auftauchen gilt trotz Druck davor
//   E5  Echte Tastendruecke unter Last: gleiche Zeitbasis wie die Bildzeit
//   E6  Kombinationen (W+D, Strg+W) legen den richtigen Weg zurueck; Eingaben nach Auftauchen (R) gehen nicht verloren
//   E7  Ereignisse, die der Browser erst nach ihrem Bild zustellt (WebKit), wirken trotzdem gleich lang
//   E8  Echte Tastendruecke im laufenden Spiel bei langsamen Bildern: Weg = wirkliche Haltezeit
//   A1  Auftauchen (R) ignoriert vorher gehaltene Tasten, ein neuer Druck auf Auf oder Ab bricht es ab
//   S1  Jeder eigene Spielstand laedt wieder, auch ueber dem Flachwasserfeld (Raster ueber fuenf Laborexperimente)
//   O1  Bedienelemente unter der offenen Seitenleiste sind weder sichtbar noch fokussierbar
//   O2  Die Schliessen-Knoepfe verdecken keinen Live-Messwert
//   O3  Kein Bedienfeld verdeckt ein anderes oder dessen Text, keine Beschriftung laeuft aus ihrem Feld (Start, Tauchgang, Einstellungen)
//   C1  Blick-Empfindlichkeit, vertauschte Achsen und einrastende Tasten wirken wie eingestellt und stehen nicht im Spielstand
//   G1  Jede Qualitaetsstufe zeichnet ohne WebGL-Fehler, in Bildschirmaufloesung und mit fertigem Bergpanorama
//
// ALLE=1 als Umgebungsvariable zeigt bei O3 alle Befunde statt der ersten zwei.
// --expect-fail dreht die genannten Pruefungen um: Damit laeuft eine bekannt fehlerhafte Fassung als Negativkontrolle.
// Zeit, Bilder und Ereigniszeiten von E1 bis E4 sind virtuell. Das Ergebnis haengt nicht von der Rechnerlast ab.
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const playwright = createRequire(join(process.cwd(), "noop.js"))("playwright");
const argv = process.argv.slice(2);
const opt = (name, fallback) => { const k = argv.indexOf(name); return k < 0 ? fallback : argv.splice(k, 2)[1]; };
const expected = opt("--expect-fail", "").split(",").filter(Boolean), engine = opt("--browser", "chromium"), only = opt("--only", "").split(",").filter(Boolean);
const want = (...ids) => !only.length || ids.some(id => only.includes(id));
const file = argv[0];
if (!file) { console.error("Aufruf: node tests/regression.mjs DATEI.html [--expect-fail E1,S1]"); process.exit(2); }

const results = {}, skipped = new Set(); let version;
const report = (id, pass, msg) => { results[id] = pass; console.log(`${pass ? "PASS" : "FAIL"} ${id}: ${msg}`); };
// Jede Seite bekommt einen eigenen Browser: Sonst teilen sich alle einen Grafikprozess, und der Rueckstau der einen bremst die andere.
// Chromium rechnet WebGL hier in Software. Seiten ohne 3D-Bild starten ohne diese Schalter, sonst laeuft auch ihre Oberflaeche darueber (O3 brauchte in der CI so 265 s, in WebKit 36 s).
const launch = flat => playwright[engine].launch(engine === "chromium" && !flat ? { args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] } : {});

const VIRTUAL = `(() => { let now = 1000, cb = null;
  performance.now = () => now;
  if (window.WebGL2RenderingContext) for (const f of ["drawElements", "drawArrays"]) WebGL2RenderingContext.prototype[f] = () => {};   // Logik, kein Bild: spart das Rendern
  window.requestAnimationFrame = f => { cb = f; return 1; };
  window.__v = { now: () => now, to: t => { now = t; }, frame: t => { now = t; const f = cb; cb = null; f && f(t); },
    fire: (el, type, init, t) => { now = t; const C = type.startsWith("pointer") ? PointerEvent : KeyboardEvent;
      const e = new C(type, { bubbles: true, cancelable: true, ...init }); Object.defineProperty(e, "timeStamp", { value: t }); el.dispatchEvent(e); } };
})();`;

// Mit virtueller Uhr zaehlt nur die Spiellogik: Die WebGL-Zeichenbefehle entfallen, alles andere laeuft wie im Spiel.
const NODRAW = `for (const k of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"]) WebGL2RenderingContext.prototype[k] = () => {};`;
// Layoutpruefungen brauchen kein 3D-Bild: Ohne WebGL2 zeigt das Spiel seine 2D-Ansicht mit derselben Bedienoberflaeche.
const FLAT = `(() => { const get = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (kind, ...rest) { return /webgl/.test(kind) ? null : get.call(this, kind, ...rest); }; })();`;

async function open(viewport, virtual, { flat, ...options } = {}) {
  const browser = await launch(flat), page = await (await browser.newContext({ viewport, deviceScaleFactor: 1, ...options })).newPage(), errors = [];
  if (!version) console.log(version = `${engine} ${browser.version()}`);
  page.on("pageerror", e => errors.push(String(e)));
  if (virtual) await page.addInitScript(VIRTUAL + "\n" + NODRAW);
  if (flat) await page.addInitScript(FLAT);
  await page.goto(pathToFileURL(resolve(file)).href);
  await page.waitForFunction(() => !!window.NiginWaterStudio, null, { polling: 50 });
  await page.evaluate(() => { window.NiginWaterStudio.pause(); window.NiginWaterStudio.setQuality("eco"); });
  return { browser, page, errors };
}

// ---------------------------------------------------------------- E: Eingaben
async function inputs() {
  const { browser, page, errors } = await open({ width: 320, height: 240 }, true);
  await page.evaluate(() => {
    const A = window.NiginWaterStudio, v = window.__v, rest = {};
    A.toggleWindow("joystick", true);   // seit 5.0.1 zeigt ihn das Spiel nur bei Touch-Bedienung von selbst
    // Ein Lauf mit Ereignissen [Zeit, Art]; Rueckgabe ist die Lage danach.
    const go = (kind, frameMs, events, end, tilt) => {
      A.pause(); A.enterDive(); A.pause();
      const save = JSON.parse(A.exportSave());
      Object.assign(save.state, { explore: true, player: [0, -4.1, 0], yaw: 0, flow: 0, wave: 0, wind: 0, rain: 0, oxygen: 100, t: 10 });
      if (!A.importSave(save)) throw Error("Vorzustand abgelehnt");
      document.activeElement?.blur();
      const el = kind === "key" ? document.body : document.getElementById(kind === "joy" ? "joy" : "swimDown");
      el.setPointerCapture = () => {};
      const q = el.getBoundingClientRect();
      const init = kind === "key" ? { code: "ShiftLeft", key: "Shift" } : { pointerId: 7, button: 0, clientX: q.left + q.width / 2 + q.width * .35 * tilt, clientY: q.top + q.height / 2 };
      const start = v.now() + 1000, todo = [...events]; v.to(start); A.play();
      for (let t = frameMs; t <= end; t += frameMs) {
        while (todo.length && (todo[0][2] ?? todo[0][0]) < t) {
          const [at, what] = todo.shift();
          if (what in A) { v.to(start + at); A[what](); }
          else if (what.startsWith("move:")) v.fire(el, "pointermove", { ...init, clientX: q.left + q.width / 2 + q.width * .35 * what.slice(5) }, start + at);
          else if (what.includes(":")) { const [type, code] = what.split(":"); v.fire(document.body, "key" + type, { code }, start + at); }
          else v.fire(el, kind === "key" ? "key" + what : "pointer" + what, init, start + at);
        }
        v.frame(start + t);
      }
      A.pause(); return A.getSwim();
    };
    // Zahl der wirksamen Rechenschritte (1/60 s): Der Regler ist linear, also Weg = Tempo * Schritte / 60.
    window.__steps = (kind, frameMs, events, end, tilt = 1) => {
      const axis = kind === "joy" ? 0 : 1, speed = kind === "joy" ? 3.2 : -2.8, id = [kind, frameMs, end].join();
      rest[id] ??= go(kind, frameMs, [], end, tilt).position[axis];
      return (go(kind, frameMs, events, end, tilt).position[axis] - rest[id]) * 60 / speed;
    };
    window.__go = go;
  });
  const steps = (...a) => page.evaluate(a => window.__steps(...a), a);
  // Soll: gehaltene Zeit je Bild. Ein Bild rechnet hoechstens 100 ms Spielzeit, mehr kann darin auch kein Druck bewirken.
  // Auslauf nach dem Druck in Spielzeit, damit die Bewegung auch bei langsamen Bildern abgeklungen ist.
  const settle = frameMs => frameMs * Math.ceil(1500 / Math.min(100, frameMs));
  const wanted = (frameMs, down, held) => {
    let ms = 0;
    for (let t = 0; t < down + held; t += frameMs) ms += Math.min(100, Math.max(0, Math.min(down + held, t + frameMs) - Math.max(down, t)));
    return ms * .06;
  };
  for (const [id, kind, name] of [["E1", "key", "Shift"], ["E2", "button", "Knopf Ab"], ["E3", "joy", "Joystick"]]) {
    let worst = { off: -1 }, n = 0, bad = 0;
    for (const held of [30, 50, 100, 200]) for (const frameMs of [1000 / 60, 1000 / 30, 100, 150, 250]) for (const phase of [.05, .35, .6, .95]) {
      const down = frameMs * (4 + phase), want = wanted(frameMs, down, held);
      const got = await steps(kind, frameMs, [[down, "down"], [down + held, "up"]], frameMs * 5 + held + settle(frameMs));
      const off = Math.abs(got - want); n++; bad += off > .5;
      if (off > worst.off) worst = { off, held, frameMs, got, want };
    }
    let half = "";
    if (kind === "joy") for (const frameMs of [1000 / 60, 250]) {
      const full = await steps(kind, frameMs, [[300, "down"], [1300, "up"]], 1300 + settle(frameMs)), part = await steps(kind, frameMs, [[300, "down"], [1300, "up"]], 1300 + settle(frameMs), .5);
      if (Math.abs(part / full - .5) > .03) bad++;
      half += ` ${(part / full).toFixed(2)}`;
    }
    report(id, !bad, `${name}: ${n} Lagen, ${bad} daneben; groesste Abweichung ${worst.off.toFixed(1)} Schritte (${worst.held} ms, Bildabstand ${worst.frameMs.toFixed(0)} ms: ${worst.got.toFixed(1)} statt ${worst.want.toFixed(1)})${half && "; halber Ausschlag:" + half}`);
  }
  const long = await steps("key", 1000 / 60, [[70, "down"], [570, "up"]], 2100);
  const paused = await steps("key", 250, [[1010, "down"], [1110, "up"], [1150, "pause"], [1151, "play"]], 5000);
  const ascend = await page.evaluate(() => window.__go("key", 250, [[1010, "down"], [1060, "up"], [1100, "down:KeyR"]], 1500, 1).autoSurface);
  const late = await page.evaluate(() => [1000 / 60, 100, 250].every(f => window.__go("key", f, [[610, "down"], [1501, "down:KeyR"], [1506, "up"]], 1750, 1).autoSurface));
  report("E4", Math.abs(long - 30) <= .5 && Math.abs(paused) < .5 && ascend && late, `500 ms halten: ${long.toFixed(1)} Schritte (30 erwartet); nach Pause: ${paused.toFixed(1)} (0 erwartet); Auftauchen bleibt aktiv: ${ascend}, auch bei spaetem Loslassen: ${late}`);
  // [Druck, Loslassen, Verspaetung beider Ereignisse]; 50 ms und 300 ms Druck, danach ein puenktlicher Druck von 100 ms.
  let lateBad = 0, lateWorst = { off: -1 }, lateCount = 0;
  for (const kind of ["key", "joy"]) for (const frameMs of [1000 / 60, 1000 / 30, 100]) for (const held of [50, 300]) for (const [lateDown, lateUp] of [[20, 20], [42, 42], [42, 0], [90, 90]]) {
    const d = frameMs * 4.6 + 400, u = d + held;
    const got = await steps(kind, frameMs, [[d, "down", d + lateDown], [u, "up", Math.max(u + lateUp, d + lateDown + .1)], [u + 700, "down"], [u + 800, "up"]], u + 800 + settle(frameMs));
    // Was schon gezeigt ist, bevor das Loslassen ankommt, laesst sich nicht zuruecknehmen; der verspaetete Beginn wird damit verrechnet.
    const shown = (at, delivered) => Math.max(0, Math.floor(delivered / frameMs + 1e-9) * frameMs - at);
    const over = Math.max(0, shown(u, Math.max(u + lateUp, d + lateDown + .1)) - shown(d, d + lateDown));
    const want = (held + over + 100) * .06, off = Math.abs(got - want); lateCount++; lateBad += off > .5;
    if (off > lateWorst.off) lateWorst = { off, kind, frameMs, held, lateDown, lateUp, got, want };
  }
  const f60 = 1000 / 60, edge = await page.evaluate(f => {
    const x = (events, end) => window.__go("key", f, events, end, 1).position;
    // Weg in den 100 ms nach dem Umschalten von D auf A: Nachgeholtes darf nicht gegen die neue Richtung laufen.
    const turn = late => { const ev = [[400, "down:KeyD", 400 + late], [1000, "up:KeyD"], [1000, "down:KeyA"]]; return x(ev, 1100)[0] - x(ev, 1000)[0]; };
    const tap = x([[400, "down:KeyD", 570], [460, "up:KeyD", 570]], 2000)[0];
    const sprint = late => -x([[400, "down:KeyW", 400 + late], [700, "down:ControlLeft"], [760, "up:ControlLeft"], [1000, "up:KeyW"]], 2500)[2];
    const paused = x([[300, "pause"], [330, "down:KeyD", 410], [395, "up:KeyD", 410], [400, "play"]].sort((a, b) => (a[2] ?? a[0]) - (b[2] ?? b[0])), 1800)[0];
    // Schraeg: verspaetetes W, waehrenddessen puenktlich D; und ein spaetes Loslassen darf den Taucher nicht zurueckziehen.
    const slant = late => x([[110, "down:KeyW", 110 + late], [500, "down:KeyD"], [900, "up:KeyD"], [1000, "up:KeyW"]], 2500);
    const s0 = slant(0), s1 = slant(90), skew = Math.hypot(s1[0] - s0[0], s1[2] - s0[2]);
    const back = late => { const ev = [[300, "down:KeyD"], [600, "up:KeyD", 600 + late], [701, "down:KeyA"], [706, "up:KeyA"]]; return x(ev, 700)[0] - x(ev, 2500)[0]; };
    // Alle Ereignisse gleich spaet: Der Weg muss gleich bleiben, auch bei wechselndem Ausschlag, kurzem Neudruck und Seitenwechsel.
    const same = (kind, frameMs, ev) => { const run = l => window.__go(kind, frameMs, ev.map(([t, w]) => [t, w, t + l]), 4000 * Math.max(1, frameMs / 100), 1).position[0]; const p = run(0); return Math.max(Math.abs(run(45) - p), Math.abs(run(90) - p)); };
    const wiggle = [[300, "down"], ...Array.from({ length: 60 }, (_, k) => [320 + 20 * k, "move:" + (k % 2 ? .6 : .4)]), [1520, "up"]];
    const taps = Array.from({ length: 8 }, (_, k) => [[300 + 133 * k, "down:KeyD"], [360 + 133 * k, "up:KeyD"]]).flat();
    const evenly = Math.max(same("joy", f, wiggle), same("key", f, [[300, "down:KeyD"], [600, "up:KeyD"], [640, "down:KeyD"], [900, "up:KeyD"]]));
    // Acht Tipps: je Tipp darf hoechstens ein halbes Bild zu viel schon gezeigt sein.
    const tapping = same("key", f, taps) / 8;
    // Nach einem Richtungswechsel darf kein altes Guthaben mehr in die fruehere Richtung schieben.
    const push = late => { const ev = [[300, "down:KeyD", 300 + late], [600, "up:KeyD"], [600, "down:KeyA"], [1500, "up:KeyA"]]; return x(ev, 1600)[0] - x(ev, 1500)[0]; };
    const flip = late => x([[300, "down:ShiftLeft", 300 + late], [400, "up:ShiftLeft"], [400, "down:Space"], [900, "up:Space"]], 2500)[1];
    return { push: Math.max(Math.abs(push(80) - push(0)), Math.abs(flip(40) - flip(0)) - .06), evenly, tapping, skew, back: back(100) - back(0), turn: turn(80) - turn(0), tap, sprint: sprint(80) / sprint(0), paused };
  }, f60);
  const edgeOk = edge.turn < .01 && Math.abs(edge.tap - .192) < .02 && Math.abs(edge.sprint - 1) < .02 && Math.abs(edge.paused) < .005 && edge.push < .02 && edge.evenly < .03 && edge.tapping < .027 && edge.skew < .06 && edge.back < .02;
  report("E7", !lateBad && edgeOk, `Richtungswechsel ${edge.turn.toFixed(3)} m zu weit, 60 ms Druck 110 ms verspaetet ${edge.tap.toFixed(3)} m (0.192), mit Strg ${(100 * edge.sprint).toFixed(0)} %, aus der Pause ${edge.paused.toFixed(3)} m, gleich spaet ${edge.evenly.toFixed(3)} m und je Tipp ${edge.tapping.toFixed(3)} m daneben, Nachschub ${edge.push.toFixed(3)} m, schraeg ${edge.skew.toFixed(3)} m daneben, zurueckgezogen ${edge.back.toFixed(3)} m; ${lateCount} Faelle, ${lateBad} daneben; groesste Abweichung ${lateWorst.off.toFixed(1)} Schritte (${lateWorst.kind}, ${lateWorst.held} ms, ${lateWorst.lateDown}/${lateWorst.lateUp} ms verspaetet, Bildabstand ${lateWorst.frameMs.toFixed(0)} ms: ${lateWorst.got.toFixed(1)} statt ${lateWorst.want.toFixed(1)})`);
  const combo = await page.evaluate(() => {
    const out = [], settle = f => f * Math.ceil(1500 / Math.min(100, f));
    const dist = (f, ev) => { const p = window.__go("key", f, ev, f * 5 + 50 + settle(f), 1).position; return [p[0], -p[2]]; };
    for (const f of [1000 / 60, 100, 250]) for (const phase of [.05, .35, .7]) {
      const d = f * (4 + phase), tap = (...codes) => [...codes.map(c => [d, "down:" + c]), ...codes.map(c => [d + 50, "up:" + c])];
      const wd = dist(f, tap("KeyW", "KeyD")), fast = dist(f, tap("ControlLeft", "KeyW"));
      const after = dist(f, [[d - 1, "down:KeyR"], ...tap("KeyD")]);
      out.push({ f, name: "W+D", got: Math.hypot(...wd), want: .16 }, { f, name: "Strg+W", got: fast[1], want: .27 }, { f, name: "D nach R", got: after[0], want: .16 });
    }
    return out;
  });
  const off = combo.map(c => ({ ...c, off: Math.abs(c.got / c.want - 1) })).sort((a, b) => b.off - a.off);
  report("E6", off[0].off < .05, `${off.length} Faelle; groesste Abweichung ${(100 * off[0].off).toFixed(0)} % (${off[0].name}, Bildabstand ${off[0].f.toFixed(0)} ms: ${off[0].got.toFixed(3)} statt ${off[0].want.toFixed(3)} m)`);
  if (errors.length) report("E.seitenfehler", false, errors[0]);
  await browser.close();
}

async function clock() {
  const { browser, page } = await open({ width: 320, height: 240 }, false);
  await page.evaluate(() => {
    window.__log = []; let frame = 0;
    for (const type of ["keydown", "keyup"]) document.addEventListener(type, e => window.__log.push({ age: performance.now() - e.timeStamp, late: frame - e.timeStamp }), true);
    const loop = t => { frame = t; const end = performance.now() + 60; while (performance.now() < end); window.__raf = performance.now() - t; requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  });
  for (let i = 0; i < 12; i++) { await page.keyboard.press("ShiftLeft", { delay: 10 + 7 * i }); await page.waitForTimeout(13); }
  await page.waitForFunction(() => window.__log.length === 24 && window.__raf !== undefined);
  const { log, raf } = await page.evaluate(() => ({ log: window.__log, raf: window.__raf }));
  const ages = log.map(x => x.age), late = Math.max(...log.map(x => x.late));
  // Prueft nur die Zeitbasis. Wie spaet zugestellt wird, haengt vom Rechner ab; die Folgen pruefen E7 und E8.
  report("E5", [...ages, raf].every(x => x > -20 && x < 60000),
    `24 Ereignisse, Alter bei Zustellung ${Math.min(...ages).toFixed(1)} bis ${Math.max(...ages).toFixed(1)} ms, Bild ${raf.toFixed(1)} ms; spaetestens ${late.toFixed(1)} ms nach dem Bildbeginn`);
  await browser.close();
}

async function live() {
  const { browser, page } = await open({ width: 320, height: 240 }, false);
  await page.evaluate(() => {
    if (window.WebGL2RenderingContext) for (const f of ["drawElements", "drawArrays"]) WebGL2RenderingContext.prototype[f] = () => {};
    const A = window.NiginWaterStudio;
    A.enterDive(); A.pause();
    const save = JSON.parse(A.exportSave());
    Object.assign(save.state, { explore: true, player: [0, -4.1, 0], yaw: 0, flow: 0, wave: 0, wind: 0, rain: 0, oxygen: 100, t: 10 });
    if (!A.importSave(save)) throw Error("Vorzustand abgelehnt");
    document.activeElement?.blur();
    window.__t = { ups: 0, frames: [] };
    for (const type of ["keydown", "keyup"]) document.addEventListener(type, e => { window.__t[type] = e.timeStamp; if (type === "keyup") window.__t.ups++; }, true);
    // Langsame Bilder: Das Spiel bekommt nur jedes fuenfte, und 35 ms davon ist der Rechner belegt. Dauerlast taugt nicht: Firefox
    // stempelt Tasten erst, wenn er frei ist, und dann dauert jeder Druck ganze Bilder, was auch die alte Fassung richtig rechnet.
    const real = window.__raf = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = f => { let n = 0; const tick = now => {
      if (++n < 5) return real(tick);
      window.__t.frames.push(now); const end = performance.now() + 35; while (performance.now() < end); f(now); }; return real(tick); };
    A.play();
  });
  // Wartet, bis so viele Drucke angekommen sind und der Taucher seitlich steht. Gezaehlt werden Bilder, nicht Millisekunden:
  // Auf einem ausgelasteten Rechner steht das Bild still, obwohl die Bewegung noch laeuft.
  const still = ups => page.evaluate(async ups => {
    const x = () => window.NiginWaterStudio.getSwim().position[0], { frames } = window.__t;
    const next = async () => { const n = frames.length; while (frames.length === n) await new Promise(f => window.__raf(f)); };
    while (window.__t.ups < ups) await next();
    for (let k = 0, calm = 0, last = x(); k < 300; k++) { await next(); const now = x(); calm = Math.abs(now - last) < .0002 ? calm + 1 : 0; last = now; if (k > 8 && calm > 3) return now; }
    throw Error("Taucher kommt nicht zur Ruhe");
  }, ups);
  const off = []; let from = await still(0);
  for (let i = 0; i < 15; i++) {
    await page.waitForTimeout(17 * i % 60);
    // A und D im Wechsel, damit der Taucher in der Mitte bleibt.
    await page.keyboard.press(i % 2 ? "KeyA" : "KeyD", { delay: 40 });
    const to = await still(i + 1);
    // Soll wie oben: gehaltene Zeit, hoechstens 100 ms je Bild.
    const want = await page.evaluate(() => { const { keydown, keyup, frames } = window.__t; let ms = 0;
      for (let k = 1; k < frames.length; k++) ms += Math.min(100, Math.max(0, Math.min(keyup, frames[k]) - Math.max(keydown, frames[k - 1]))); return ms; });
    off.push(Math.abs(Math.abs(to - from) / 3.2 * 1000 - want)); from = to;
  }
  off.sort((a, b) => a - b);
  // Mittlerer Fehler: ein einzelner Aussetzer des Rechners soll nicht entscheiden.
  report("E8", off[7] < 10, `15 echte Tastendruecke; Abweichung von der Haltezeit (Median) ${off[7].toFixed(1)} ms, hoechstens ${off[14].toFixed(1)} ms`);
  await browser.close();
}

// ---------------------------------------------------------------- A: Auftauchen
async function ascent() {
  const { browser, page } = await open({ width: 320, height: 240 }, true);
  // Je Fall: Ereignisse [Zeit, Art, Taste oder Knopf] und ob der Aufstieg am Ende noch laeuft.
  const wrong = await page.evaluate(() => {
    const A = window.NiginWaterStudio, v = window.__v, bad = [];
    const cases = {
      "Shift und Leertaste gehalten, R, beide spaet los": [[["down", "ShiftLeft", 300], ["down", "Space", 301], ["down", "KeyR", 1001], ["up", "Space", 1006], ["up", "ShiftLeft", 1011]], true],
      "Shift gehalten, R, Leertaste tippen": [[["down", "ShiftLeft", 300], ["down", "KeyR", 1001], ["down", "Space", 1100], ["up", "Space", 1160]], false],
      "Shift gehalten, R": [[["down", "ShiftLeft", 300], ["down", "KeyR", 1001]], true],
      "Shift gehalten, R, Shift neu": [[["down", "ShiftLeft", 300], ["down", "KeyR", 1001], ["up", "ShiftLeft", 1100], ["down", "ShiftLeft", 1140], ["up", "ShiftLeft", 1200]], false],
      "Klick Ab, R, nochmals Klick Ab": [[["click", "swimDown", 700], ["down", "KeyR", 900], ["click", "swimDown", 1000]], false],
    };
    for (const [name, [events, want]] of Object.entries(cases)) for (const frame of [1000 / 60, 100]) {
      A.pause(); A.enterDive(); A.pause();
      const save = JSON.parse(A.exportSave());
      Object.assign(save.state, { explore: true, player: [0, -6, 0], flow: 0, wave: 0, wind: 0, rain: 0, oxygen: 100, t: 10 });
      if (!A.importSave(save)) throw Error("Vorzustand abgelehnt");
      document.activeElement?.blur();
      const start = v.now() + 1000, todo = [...events]; v.to(start); A.play();
      for (let t = frame; t < 1350; t += frame) {
        while (todo.length && todo[0][2] < t) { const [type, what, at] = todo.shift(); if (type === "click") { v.to(start + at); document.getElementById(what).click(); } else v.fire(document.body, "key" + type, { code: what }, start + at); }
        v.frame(start + t);
      }
      if (A.getSwim().autoSurface !== want) bad.push(`${name} (${frame.toFixed(0)} ms)`);
      A.pause();
    }
    return bad;
  });
  report("A1", !wrong.length, wrong.length ? `falsch: ${wrong.join("; ")}` : "Auftauchen in 10 Faellen richtig fortgesetzt oder abgebrochen");
  await browser.close();
}

// ---------------------------------------------------------------- S: Spielstand
async function saves() {
  const { browser, page, errors } = await open({ width: 640, height: 400 }, false);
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
  await browser.close();
}

// ---------------------------------------------------------------- O: verdeckte Bedienelemente
async function covered() {
  const bad = []; let seen = 0;
  for (const [width, height] of [[390, 844], [768, 1024], [800, 500], [844, 390]]) {
    const { browser, page, errors } = await open({ width, height }, false, { flat: true });
    const r = await page.evaluate(() => {
      document.getElementById("togglePanel").click();
      const inert = [...document.querySelectorAll("#app > [inert]")];
      return { n: inert.length, shown: inert.filter(e => !e.closest(".side") && e.checkVisibility({ visibilityProperty: true })).map(e => e.id || e.className) };
    });
    seen += r.n;
    if (r.shown.length) bad.push(`${width}x${height}: ${r.shown.join(" ")}`);
    if (errors.length) bad.push(errors[0]);
    await browser.close();
  }
  report("O1", seen > 0 && !bad.length, `${seen} gesperrte Elemente in 4 Fenstergroessen${bad.length ? "; sichtbar trotz Sperre: " + bad.join(" | ") : ", keines sichtbar"}`);
}

// ---------------------------------------------------------------- O: Messwerte
async function stats() {
  const bad = []; let seen = 0;
  for (const width of [1100, 1280, 1920]) {
    const { browser, page } = await open({ width, height: 720 }, false, { flat: true });
    const r = await page.evaluate(() => {
      document.getElementById("statFPS").textContent = "144 FPS";
      const x = document.querySelector(".now > .window-x").getBoundingClientRect();
      return [...document.querySelectorAll(".now .stat")].map(e => {
        const range = document.createRange(); range.selectNodeContents(e); const q = range.getBoundingClientRect();
        return q.width > 0 && q.right > x.left && q.left < x.right && q.bottom > x.top && q.top < x.bottom ? e.textContent : "";
      });
    });
    seen += r.length; bad.push(...r.filter(Boolean).map(s => `${width} px: ${s}`));
    await browser.close();
  }
  report("O2", seen === 12 && !bad.length, `${seen} Messwerte in 3 Fensterbreiten${bad.length ? "; verdeckt: " + bad.join(" | ") : ", keiner verdeckt"}`);
}

// ---------------------------------------------------------------- O: Ueberdeckungen
async function layout() {
  const bad = []; let seen = 0;
  const sizes = [[1280, 800], [1024, 768], [1100, 700], [860, 640], [820, 1180, 1], [390, 844, 1], [360, 740, 1], [320, 568, 1], [740, 360, 1], [640, 360, 1], [568, 320, 1], [360, 240, 1]];
  // Jede Groesse auch mit einer breiten Schrift: Die Systemschrift ist je Geraet verschieden (bypassCSP nur, um sie hier zu erzwingen).
  const one = async ([width, height, touch, font]) => {
    const { browser, page, errors } = await open({ width, height }, false, { flat: true, hasTouch: !!touch, bypassCSP: !!font });
    if (font) await page.addStyleTag({ content: `*{font-family:${font}!important}` });
    for (const state of ["Start", "Start+Einstellungen", "Tauchgang", "Tauchgang+Einstellungen"]) {
      const r = await page.evaluate(async ([state, touch]) => {
        const A = window.NiginWaterStudio, $ = id => document.getElementById(id);
        if (!$("sidebar").classList.contains("closed")) $("hidePanel").click();
        if (state.startsWith("Tauchgang")) { A.enterDive(); A.pause(); if (touch) A.toggleWindow("joystick", true); }
        if (state.endsWith("Einstellungen")) $("togglePanel").click();
        // Laengste Texte, die das Spiel in diese Felder schreibt
        $("statFPS").textContent = "144 FPS"; $("time").textContent = "168:00:00"; $("depthNumber").textContent = "12,8"; $("oxygenValue").textContent = "100 %";
        $("heading").textContent = "NW 315°"; $("targetDistance").textContent = "AURORA · 48 m · 11 m tiefer";
        $("toast").classList.remove("show");
        await new Promise(f => setTimeout(f, 700));
        const shown = e => e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && !e.closest("[inert]");
        const name = e => e.id || e.getAttribute("aria-label") || e.className || e.textContent.trim().slice(0, 20);
        const hit = (a, b) => a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1;
        const out = [];
        // Sichtbarer Textumriss jedes Textes in den Bedienfeldern, auf scrollende Eltern beschnitten
        const root = [...document.querySelectorAll(".logo,.status-row,#hero,.quick-scenes,.controls,.now,#startDive,#diveHUD,#swimLayer,#togglePanel")].filter(shown);
        const texts = [];
        for (const f of root) for (const w = document.createTreeWalker(f, NodeFilter.SHOW_TEXT); w.nextNode();) {
          const n = w.currentNode, e = n.parentElement; if (!n.data.trim() || !shown(e) || e.closest("[aria-hidden=true]")) continue;
          const g = document.createRange(); g.selectNodeContents(n); const q = g.getBoundingClientRect();
          let b = { left: q.left, top: q.top, right: q.right, bottom: q.bottom }, field = e.closest("button,.status,.controls,.now,#diveHUD,#swimCompass,#swimHint"), scroller = e.closest(".quick-scenes");
          if (scroller) { const c = scroller.getBoundingClientRect(); b.left = Math.max(b.left, c.left); b.right = Math.min(b.right, c.right); if (b.right <= b.left) continue; }
          else if (field) { const c = field.getBoundingClientRect(); if (b.left < c.left - 1 || b.right > c.right + 1 || b.top < c.top - 1 || b.bottom > c.bottom + 1) out.push(`"${n.data.trim()}" laeuft aus ${name(field)}`); }
          texts.push({ e, b, s: n.data.trim() });
        }
        const controls = [...document.querySelectorAll("#app button, #joy")].filter(e => shown(e) && !e.closest(".quick-scenes"));
        for (const c of controls) {
          const q = c.getBoundingClientRect();
          for (const t of texts) if (!c.contains(t.e) && !t.e.contains(c) && !(c.closest("#sidebar") && !t.e.closest("#sidebar") && innerWidth <= 820) && hit(q, t.b)) out.push(`${name(c)} verdeckt "${t.s}"`);
          if (!c.closest("#sidebar") && (q.left < -1 || q.top < -1 || q.right > innerWidth + 1 || q.bottom > innerHeight + 1)) out.push(`${name(c)} ragt aus dem Bild`);
        }
        const top = document.querySelector('.top'), last = Math.max(...[...top.querySelectorAll('button')].filter(shown).map(e => e.getBoundingClientRect().right));
        if (last > top.getBoundingClientRect().right + 1) out.push(`Kopfzeile laeuft ${Math.round(last - top.getBoundingClientRect().right)} px ueber`);
        // Ganze Felder: Ein Feld ueber dem anderen faellt auch ohne Text darunter auf
        const fields = [...document.querySelectorAll(".controls,#diveHUD,#swimCompass,#joy,#swimActions,#startDive,.quick-scenes,.now,.logo,#hero h1,#gameCrosshair")].filter(shown);
        for (const a of fields) for (const b of fields) if (fields.indexOf(a) < fields.indexOf(b) && !a.contains(b) && !b.contains(a) && hit(a.getBoundingClientRect(), b.getBoundingClientRect())) out.push(`${name(a)} ueberlappt ${name(b)}`);
        const n = texts.length + controls.length + fields.length;
        if (state === "Tauchgang+Einstellungen") { $("hidePanel").click(); A.leaveDive(); A.pause(); }
        return { n, out: [...new Set(out)] };
      }, [state, touch]);
      seen += r.n;
      if (r.out.length) bad.push(`${width}x${height}${font ? " breite Schrift" : ""} ${state}: ${r.out.join(", ")}`);
    }
    if (errors.length) bad.push(errors[0]);
    await browser.close();
  };
  const runs = sizes.flatMap(([w, h, touch]) => [[w, h, touch], [w, h, touch, '"DejaVu Sans",Verdana']]);
  for (let i = 0; i < runs.length; i += 3) await Promise.all(runs.slice(i, i + 3).map(one));
  report("O3", seen > 400 && !bad.length, `${seen} Texte und Bedienelemente in ${sizes.length} Fenstergroessen, 4 Zustaenden und 2 Schriften${bad.length ? `; ${bad.length} Befunde, z. B. ` + bad.slice(0, process.env.ALLE ? 99 : 2).join(" | ") : ", nichts verdeckt"}`);
}

// ---------------------------------------------------------------- C: Einstellungen der Steuerung
async function controls() {
  const { browser, page, errors } = await open({ width: 900, height: 600 }, false);
  const r = await page.evaluate(() => {
    const A = window.NiginWaterStudio, $ = id => document.getElementById(id), c = $("gl"), look = () => { const x = JSON.parse(A.exportSave()).state; return [x.yaw, x.pitch]; };
    if (!$("lookX")) return { missing: true };
    c.setPointerCapture = () => {};
    const drag = (dx, dy) => { const a = look(), ev = (type, x, y) => c.dispatchEvent(new PointerEvent(type, { pointerId: 7, clientX: x, clientY: y, bubbles: true })); ev("pointerdown", 400, 300); ev("pointermove", 400 + dx, 300 + dy); ev("pointerup", 400 + dx, 300 + dy); const b = look(); return [b[0] - a[0], b[1] - a[1]]; };
    const set = (id, v) => { const e = $(id); if (e.type === "checkbox") { e.checked = v; e.dispatchEvent(new Event("change")); } else { e.value = v; e.dispatchEvent(new Event("input")); } };
    A.enterDive(); A.pause();
    const base = drag(40, 40); drag(-40, -40);
    set("lookX", 200); set("lookY", 50); const scaled = drag(40, 40); drag(-40, -40);
    set("lookX", 100); set("lookY", 100); set("invertY", true); const inv = drag(40, 40); drag(-40, -40); set("invertY", false);
    const up = $("swimUp"), down = $("swimDown"), tap = b => { for (const type of ["pointerdown", "pointerup"]) b.dispatchEvent(new PointerEvent(type, { pointerId: 9, bubbles: true, cancelable: true })); return [up, down].map(x => x.classList.contains("hold")).join(); };
    set("latchKeys", true); const latch = [tap(up), tap(down), tap(down)]; const pressed = up.getAttribute("aria-pressed");
    // Tastatur (Enter), Sprachsteuerung (Klick ohne Zeiger) und Auftauchen
    const held = () => [up, down].map(x => x.classList.contains("hold")).join(), enter = b => { for (const type of ["keydown", "keyup"]) b.dispatchEvent(new KeyboardEvent(type, { code: "Enter", key: "Enter", bubbles: true, cancelable: true })); return held(); };
    latch.push(enter(up), (down.click(), held()), ($("swimSurface").click(), held())); A.pause(); set("latchKeys", false);
    return { base, scaled, inv, latch, pressed, keys: Object.keys(JSON.parse(A.exportSave()).state).length };
  });
  const near = (a, b) => Math.abs(a - b) < 1e-6;
  const ok = !r.missing && r.base[0] !== 0 && r.base[1] !== 0 && near(r.scaled[0], 2 * r.base[0]) && near(r.scaled[1], .5 * r.base[1]) && near(r.inv[1], -r.base[1]) && near(r.inv[0], r.base[0]) && r.latch.join("|") === "true,false|false,true|false,false|true,false|false,true|false,false" && r.pressed === "false" && r.keys === 16;
  report("C1", ok && !errors.length, r.missing ? "keine Einstellungen fuer die Steuerung vorhanden" : `doppelt so schnell ${(r.scaled[0] / r.base[0]).toFixed(2)}, halb so schnell ${(r.scaled[1] / r.base[1]).toFixed(2)}, vertauscht ${(r.inv[1] / r.base[1]).toFixed(2)}; einrasten ${r.latch.join(" | ")}; Spielstand mit ${r.keys} Feldern${errors.length ? "; " + errors[0] : ""}`);
}

// ---------------------------------------------------------------- G: Renderer
async function renderer() {
  const { browser, page, errors } = await open({ width: 480, height: 300 }, false, { deviceScaleFactor: 2 });
  if (!await page.evaluate(() => window.NiginWaterStudio.getMetrics().webgl)) { console.log("INFO G1: kein WebGL2 in diesem Browser, nicht geprueft"); skipped.add("G1"); await browser.close(); return; }
  const lines = [], bad = [];
  for (const q of ["eco", "auto", "high", "ultra"]) {
    const m = await page.evaluate(async q => {
      const A = window.NiginWaterStudio, until = async (f, ms) => { const t = Date.now(); while (!f() && Date.now() - t < ms) await new Promise(r => setTimeout(r, 60)); return f(); };
      const start = Date.now(); A.setQuality(q); const n = A.getMetrics().renderedFrames;
      const drawn = await until(() => A.getMetrics().renderedFrames >= n + 2 && A.getMetrics().panorama !== 0, 90000), built = Date.now();
      // Bild verkleinert auslesen und Farben zaehlen: Eine leere oder einfarbige Flaeche faellt auf. Der Browser leert die Leinwand
      // nach dem Anzeigen, und die Pause zeichnet nur alle 250 ms. Deshalb zaehlt nur eine Probe aus demselben Bild, in dem gezeichnet wurde.
      const small = Object.assign(document.createElement("canvas"), { width: 64, height: 40 }).getContext("2d", { willReadFrequently: true });
      let colors = 0, samples = 0, last = A.getMetrics().renderedFrames;
      for (const t = Date.now(); samples < 3 && colors < 60 && (samples || Date.now() - t < 60000);) await new Promise(r => requestAnimationFrame(() => {
        const now = A.getMetrics().renderedFrames; if (now === last) return r();
        last = now; samples++; small.drawImage(document.getElementById("gl"), 0, 0, 64, 40); const d = small.getImageData(0, 0, 64, 40).data, seen = new Set();
        for (let i = 0; i < d.length; i += 4) seen.add(d[i] >> 3 << 10 | d[i + 1] >> 3 << 5 | d[i + 2] >> 3);
        colors = Math.max(colors, seen.size); r(); }));
      return { ...A.getMetrics(), drawn, colors, samples, wait: [built - start, Date.now() - built], error: A.getError(), simple: document.getElementById("renderSize").textContent.includes("vereinfacht") };
    }, q);
    lines.push(`${q} ${m.renderSize?.join("x")}/${m.sceneSize?.join("x")} mit ${m.colors} Farben (${m.samples} Probe${m.samples === 1 ? "" : "n"}, ${m.wait.map(x => (x / 1000).toFixed(1)).join(" + ")} s)`);
    if (!m.drawn) bad.push(`${q}: kein fertiges Bild`);
    if (!m.samples) bad.push(`${q}: kein neues Bild zum Auslesen`);
    else if (m.colors < 60) bad.push(`${q}: Bild fast einfarbig (${m.colors} Farben in ${m.samples} Proben)`);
    if (m.error) bad.push(`${q}: WebGL-Fehler ${m.error}`);
    if (!(m.panorama >= 2048)) bad.push(`${q}: kein fertiges Panorama`);
    // Ohne schnelle Grafikkarte (wie in der CI) rechnet Auto absichtlich kleiner und sagt das in den Einstellungen.
    const wide = q === "eco" || q === "auto" && m.simple ? 600 : 960;
    if (m.renderSize[0] !== wide) bad.push(`${q}: Ausgabe ${m.renderSize[0]} statt ${wide} Punkte breit`);
  }
  report("G1", !bad.length && !errors.length, `${lines.join(", ")}${bad.length ? "; " + bad.join(" | ") : ""}${errors.length ? "; " + errors[0] : ""}`);
  await browser.close();
}

if (want("E8")) await live();   // allein, damit die anderen Pruefungen die Bilder nicht zusaetzlich bremsen
await Promise.all([want("E1", "E2", "E3", "E4", "E6", "E7") && inputs(), want("E5") && clock(), want("A1") && ascent(), want("S1") && saves(),
  want("O1") && covered(), want("O2") && stats(), want("C1") && controls()]);
if (want("O3")) await layout();
if (want("G1")) await renderer();     // allein: Ultra lastet einen Rechner ohne Grafikkarte aus
const wrong = Object.entries(results).filter(([id, pass]) => pass === expected.includes(id)).map(([id]) => id);
const missing = expected.filter(id => !(id in results) && !skipped.has(id));
console.log(wrong.length || missing.length ? `NICHT WIE ERWARTET: ${[...wrong, ...missing].join(", ")}` : `WIE ERWARTET: ${Object.keys(results).length} Pruefungen`);
process.exit(wrong.length || missing.length ? 1 : 0);
