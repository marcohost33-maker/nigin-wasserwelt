// Browser-Regressionen der Wasserwelt (file://, offline). Belegt die Spiellogik, kein echtes Geraet.
//
//   node tests/regression.mjs DATEI.html [--browser chromium|firefox|webkit] [--expect-fail E1,S1,...] [--only O3,G1,...] [--headed] [--need-gl]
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
//   A2  Nach dem Auftauchen richtet sich der Blick zum Horizont auf, eigenes Umschauen hat Vorrang, und das Auge bleibt auch bei Sturm ueber den Wellen
//   S1  Jeder eigene Spielstand laedt wieder, auch ueber dem Flachwasserfeld (Raster ueber fuenf Laborexperimente)
//   O1  Bedienelemente unter der offenen Seitenleiste sind weder sichtbar noch fokussierbar
//   O2  Die Schliessen-Knoepfe verdecken keinen Live-Messwert
//   O3  Kein Bedienfeld verdeckt ein anderes oder dessen Text, keine Beschriftung laeuft aus ihrem Feld (Start, Tauchgang, Einstellungen)
//   O4  Dasselbe an jeder Umbruchgrenze der Datei, einen Pixel darunter und darueber, in zehn Varianten von Schrift, Abstand, Tastengroesse, Eingabeart und Aussparung
//   C1  Blick-Empfindlichkeit, vertauschte Achsen und einrastende Tasten wirken wie eingestellt und lassen den Spielstand der Welt unberuehrt
//   B1  Die Bedienoberflaeche steht, bevor die Grafik startet
//   D1  Ruhezone: Kleines Zittern am Joystick bewegt nichts, voller Ausschlag bleibt voll, die Stufen wirken
//   F1  Nach Neuladen und Zurueck zeigen alle Regler das, was das Spiel wirklich verwendet
//   H1  Verliert das Fenster den Fokus, enden alle gehaltenen Eingaben
//   K1  Klang: aus bis zum Klick, folgt Wetter und Tauchtiefe, Spitzen unter -1 dB, stereo, ohne hoerbare Schleife, ruht in der Pause, kommt nach Unterbrechung zurueck
//   T1  Der Geraetetest laeuft durch, nennt alle Messwerte, stellt danach alles wieder her und setzt den Fokus auf das Ergebnis
//   N1  Kuerzel von Browser und System bleiben frei, Q schwimmt schneller, vor dem Schliessen mit Strg+W kommt eine Rueckfrage, Cmd hinterlaesst keine haengende Taste
//   P1  Gamepad: Stick, Ruhezone, Auf und Ab, Sammeln, Kamera, Tempo, Abziehen
//   P2  Gamepad ausserhalb des Schwimmens: Kamera, Zoom, Ring, Stimmung, Play, Ein- und Auftauchen, Einstellungen samt Reglern und Reitern
//   U1  Tasten umbelegen: Beschriftung vor der ersten Aenderung, Tausch, Leeren, Abbruch, Standard, andere Tastaturen; Hinweise folgen; Buchstaben abschaltbar
//   U2  Alles geht nur mit der Tastatur: drehen, Hoehe, Zoom, Wasserring, Kameras; ein kurzer Druck wirkt so lange, wie er dauert; in der Pause ruckelt nichts
//   S2  Geaenderte Steuerung wandert mit dem Spielstand, alte Spielstaende lassen sie stehen, verfaelschte werden abgelehnt
//   H2  Hydro-Aufgaben: Ergebnisse gegen unabhaengige Formeln und ein feineres Gitter, richtige und falsche Vorhersagen, Spielwelt unberuehrt
//   M1  Lichtkern mit E, Wasserring per Tipp, Zoom mit zwei Fingern und Trackpad
//   L1  Faellt die Grafik mitten in Qualitaetswechsel und Groessenaenderung aus, kommt sie ohne Fehler zurueck
//   R1  Auf dem Handy legen Adressleiste, Aufloesungsregler und Szenenwechsel keine grossen Bildpuffer neu an, nichts wird weichgezeichnet,
//       nach einem Grafikverlust bleibt die Seite bedienbar, und nach dem dritten in Folge laeuft sie im Sparmodus weiter
//   J1  Die Spiegelung der Berge laeuft weich in den Himmel aus, auch unscharf: keine Kante im Wasser
//   J2  Szenen blenden vom alten Bild aus ueber, auch im Tauchgang mit Lichtstrahlen; mit reduzierter Bewegung wechseln sie sofort
//   W1  Wasserphysik: eingebaute Pruefungen und Dammbruch gegen die exakte Loesung nach Stoker, Fehler sinkt mit feinerem Raster
//   Y1  Bedienhilfe: axe-core ohne Befund, lange Meldungen bleiben lesbar lange stehen, im hohen Kontrast ist die Auswahl erkennbar, fremder Code wird blockiert
//   V1  Der Vollbildknopf erscheint nur, wo Vollbild moeglich ist
//   G1  Jede Qualitaetsstufe zeichnet ohne WebGL-Fehler, in Bildschirmaufloesung und mit fertigem Bergpanorama
//   Q1  Flusswerkstatt: Uebernommen wird nur das gezeigte Messprofil, kaputte Hoehenraster und versehentliches Entfernen aendern nichts
//   Q2  Der Wellenregler aendert das Wasser gleichmaessig, ohne Sprung beim Wechsel von der direkten Seeflaeche zum Netz
//   Q3  Kommt die Grafik nicht nach, stauen sich hoechstens zwei Bilder, Eingaben und Wasser laufen weiter, und die Anzeige haengt nie fest
//
// ALLE=1 als Umgebungsvariable zeigt bei O3 und O4 alle Befunde statt der ersten und prueft bei O4 jede Groesse in jeder Variante.
// --expect-fail dreht die genannten Pruefungen um: Damit laeuft eine bekannt fehlerhafte Fassung als Negativkontrolle.
// --headed oeffnet ein Fenster (Firefox liefert WebGL2 ohne Grafikkarte nur so, in der CI unter xvfb).
// --need-gl: Fehlt WebGL2, ist das ein Fehler und keine stille Auslassung.
// Zeit, Bilder und Ereigniszeiten von E1 bis E4 sind virtuell. Das Ergebnis haengt nicht von der Rechnerlast ab.
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const playwright = createRequire(join(process.cwd(), "noop.js"))("playwright");
const argv = process.argv.slice(2);
const opt = (name, fallback) => { const k = argv.indexOf(name); return k < 0 ? fallback : argv.splice(k, 2)[1]; };
const expected = opt("--expect-fail", "").split(",").filter(Boolean), engine = opt("--browser", "chromium"), only = opt("--only", "").split(",").filter(Boolean);
const flag = name => { const k = argv.indexOf(name); return k >= 0 && !!argv.splice(k, 1); }, headed = flag("--headed"), needGL = flag("--need-gl");
const want = (...ids) => !only.length || ids.some(id => only.includes(id));
const file = argv[0];
if (!file) { console.error("Aufruf: node tests/regression.mjs DATEI.html [--expect-fail E1,S1]"); process.exit(2); }

const results = {}, skipped = new Set(); let version;
const report = (id, pass, msg) => { results[id] = pass; console.log(`${pass ? "PASS" : "FAIL"} ${id}: ${msg}`); };
// Jede Seite bekommt einen eigenen Browser: Sonst teilen sich alle einen Grafikprozess, und der Rueckstau der einen bremst die andere.
// Chromium rechnet WebGL hier in Software. Seiten ohne 3D-Bild starten ohne diese Schalter, sonst laeuft auch ihre Oberflaeche darueber (O3 brauchte in der CI so 265 s, in WebKit 36 s).
const launch = flat => playwright[engine].launch({ headless: !headed, ...(engine === "chromium" && !flat ? { args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] } : {}) });
// Auch gemeldete, aber abgefangene Fehler zaehlen, dazu jeder Verstoss gegen die Sicherheitsregel der Seite.
const listen = (page, errors) => { page.on("pageerror", e => errors.push(String(e))); page.on("console", m => m.type() === "error" && errors.push("Konsole: " + m.text().slice(0, 300))); };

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
// VIRTUAL merkt sich nur den letzten Wunsch nach einem Bild, damit startet die Grafik nie. Wer sie braucht, bekommt hier alle Wuensche bedient.
const WITH_GL = `${VIRTUAL}\n${NODRAW}\n(() => { let list = []; window.requestAnimationFrame = f => list.push(f); window.__v.frame = t => { window.__v.to(t); const run = list; list = []; for (const f of run) f(t); }; })();`;
// Layoutpruefungen brauchen kein 3D-Bild: Ohne WebGL2 zeigt das Spiel seine 2D-Ansicht mit derselben Bedienoberflaeche.
const FLAT = `(() => { const get = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (kind, ...rest) { return /webgl/.test(kind) ? null : get.call(this, kind, ...rest); }; })();`;

async function open(viewport, virtual, { flat, init, ...options } = {}) {
  const browser = await launch(flat), page = await (await browser.newContext({ viewport, deviceScaleFactor: 1, ...options })).newPage(), errors = [];
  if (!version) console.log(version = `${engine} ${browser.version()}`);
  listen(page, errors);
  if (virtual) await page.addInitScript(VIRTUAL + "\n" + NODRAW);
  if (flat) await page.addInitScript(FLAT);
  if (init) await page.addInitScript(init);
  await page.goto(pathToFileURL(resolve(file)).href);
  await page.waitForFunction(() => !!window.NiginWaterStudio, null, { polling: 50 });
  await page.evaluate(() => { window.NiginWaterStudio.pause(); window.NiginWaterStudio.setQuality("eco"); });
  return { browser, page, errors };
}

// Das Spiel startet die Grafik erst nach dem ersten gezeichneten Bild. Auf einem ausgelasteten Rechner kommt das spaet; wer nur einmal
// nachsieht, haelt WebGL2 dann fuer nicht vorhanden. Hier wird gewartet, bis sich das Spiel fuer WebGL2 oder den 2D-Modus entschieden hat.
const graphics = async page => {
  const state = () => page.evaluate(() => [window.NiginWaterStudio.getMetrics().webgl, document.getElementById("gpuStatus")?.textContent ?? "unbekannt"]);
  await page.waitForFunction(() => window.NiginWaterStudio.getMetrics().webgl || document.getElementById("gpuStatus")?.textContent !== "GRAFIK WIRD VORBEREITET", null, { polling: 50, timeout: 60000 }).catch(() => {});
  const [webgl, text] = await state(); return { webgl, text };
};

// Wartet, bis der Taucher nach echtem Tastendruck steigt, statt auf eine feste Zeit. Je Bild rechnet das Spiel nur einen kleinen Schritt: Bei
// 400 ms je Bild (WebKit in der CI) sind es kurz nach dem Loslassen erst 0,30 m. Kommt die Taste nicht an, bleibt es bei rund 0,01 m.
const rises = (page, from) => page.waitForFunction(y => window.NiginWaterStudio.getSwim().position[1] > y + .15, from, { polling: 50, timeout: 5000 }).catch(() => {});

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
      // Seit 5.1.0 beginnt der Weg des Joysticks erst hinter der Ruhezone (Standard 12 %), davor zaehlte der rohe Ausschlag.
      const share = await page.evaluate(() => window.NiginWaterStudio.radialDead?.(.5, 0, .12)[0] ?? .5);
      const full = await steps(kind, frameMs, [[300, "down"], [1300, "up"]], 1300 + settle(frameMs)), part = await steps(kind, frameMs, [[300, "down"], [1300, "up"]], 1300 + settle(frameMs), .5);
      if (Math.abs(part / full - share) > .03) bad++;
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
    window.__log = []; window.__frames = 0; let frame = 0;
    for (const type of ["keydown", "keyup"]) document.addEventListener(type, e => window.__log.push({ age: performance.now() - e.timeStamp, late: frame - e.timeStamp }), true);
    const loop = t => { frame = t; window.__frames++; const end = performance.now() + 60; while (performance.now() < end); window.__raf = performance.now() - t; requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  });
  for (let i = 0; i < 12; i++) { await page.keyboard.press("ShiftLeft", { delay: 10 + 7 * i }); await page.waitForTimeout(13); }
  // Uhr statt Bildtakt zum Warten, und eine Mindestzahl Bilder: Steht das Bild, sagt der Lauf nichts aus und darf nicht bestehen.
  await page.waitForFunction(() => window.__log.length >= 24 && window.__frames >= 5, null, { polling: 50 }).catch(() => {});
  const { log, raf, frames } = await page.evaluate(() => ({ log: window.__log, raf: window.__raf ?? NaN, frames: window.__frames }));
  const ages = log.map(x => x.age), late = Math.max(...log.map(x => x.late));
  // Prueft nur die Zeitbasis. Wie spaet zugestellt wird, haengt vom Rechner ab; die Folgen pruefen E7 und E8.
  report("E5", log.length === 24 && frames >= 5 && [...ages, raf].every(x => x > -20 && x < 60000),
    `${log.length} Ereignisse in ${frames} Bildern, Alter bei Zustellung ${Math.min(...ages).toFixed(1)} bis ${Math.max(...ages).toFixed(1)} ms, Bild ${raf.toFixed(1)} ms; spaetestens ${late.toFixed(1)} ms nach dem Bildbeginn`);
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
// Laengste Texte, die das Spiel in diese Felder schreibt. Beide Funktionen laufen in der Seite.
const FILL = () => { const long = { statFPS: "144 FPS", time: "10080:00", depthNumber: "12,8", oxygenValue: "100 %", heading: "NW 315°", targetDistance: "AURORA · 48 m · 11 m tiefer" };
  for (const id in long) document.getElementById(id).textContent = long[id]; document.getElementById("toast").classList.remove("show"); };
// Was ueberdeckt sich, laeuft aus seinem Feld oder ragt aus dem Bild?
const CLASH = () => {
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
  return { n: texts.length + controls.length + fields.length, out: [...new Set(out)] };
};

const LAYOUT = `window.__fill = ${FILL}; window.__clash = ${CLASH};`;

async function layout() {
  const bad = []; let seen = 0;
  const states = ["Start", "Start+Einstellungen", "Tauchgang", "Tauchgang+Einstellungen", "Start+Einstellungen+gross", "Tauchgang+gross"];
  const sizes = [[1280, 800], [1024, 768], [1100, 700], [860, 640], [820, 1180, 1], [390, 844, 1], [360, 740, 1], [320, 568, 1], [740, 360, 1], [640, 360, 1], [568, 320, 1], [360, 240, 1],
    [1280, 600], [1000, 520], [900, 560], [480, 560, 1]];   // niedrige Desktopfenster und schmale Hochformate dazwischen
  // Jede Groesse auch mit einer breiten, leicht gesperrten Schrift: Die Systemschrift ist je Geraet und Browser verschieden (bypassCSP nur, um sie hier zu erzwingen).
  const one = async ([width, height, touch, font]) => {
    const { browser, page, errors } = await open({ width, height }, false, { flat: true, hasTouch: !!touch, bypassCSP: !!font, init: LAYOUT });
    if (font) await page.addStyleTag({ content: `*{font-family:${font}!important;letter-spacing:.05em!important}` });
    for (const state of states) {
      const r = await page.evaluate(async ([state, touch]) => {
        const A = window.NiginWaterStudio, $ = id => document.getElementById(id);
        if (!$("sidebar").classList.contains("closed")) $("hidePanel").click();
        const big = $("bigText"); if (big && big.checked !== state.endsWith("gross")) big.click();
        if (state.startsWith("Tauchgang")) { A.enterDive(); A.pause(); if (touch) A.toggleWindow("joystick", true); }
        if (state.includes("Einstellungen")) $("togglePanel").click();
        await new Promise(f => setTimeout(f, 700));
        window.__fill(); window.dispatchEvent(new Event("resize"));
        const r = window.__clash();
        if (state === "Tauchgang+Einstellungen" || state === "Tauchgang+gross") { if (!$("sidebar").classList.contains("closed")) $("hidePanel").click(); A.leaveDive(); A.pause(); }
        return r;
      }, [state, touch]);
      seen += r.n;
      if (r.out.length) bad.push(`${width}x${height}${font ? " breite Schrift" : ""} ${state}: ${r.out.join(", ")}`);
    }
    // Innen: Kein Reiter der Einstellungen laeuft seitlich ueber, auch mit grosser Schrift, offenem Tastenfeld und geloester Aufgabe
    if (width <= 390 || width === 1280) for (const large of [false, true]) {
      const r = await page.evaluate(async large => { const A = window.NiginWaterStudio, $ = id => document.getElementById(id), out = []; let n = 0; const big = $("bigText"); if (big && big.checked !== large) big.click(); if ($("sidebar").classList.contains("closed")) $("togglePanel").click();
        for (const tab of document.querySelectorAll(".tabs [data-tab]")) { tab.click(); if (tab.dataset.tab === "camera") document.querySelector(".keybtn[data-act=up]")?.click(); if (tab.dataset.tab === "hydro" && A.openTask) { A.openTask("danger"); $("taskResult").hidden = false; $("taskRows").innerHTML = "<tr><th scope=row>A · 0,14 m tief, 0,61 m/s</th><td>0,73 m²/s · gefährlich</td></tr>"; }
          await new Promise(f => setTimeout(f, 60)); const pane = $("pane-" + tab.dataset.tab); n++; if (!pane?.checkVisibility()) { out.push(`${tab.dataset.tab} nicht sichtbar`); continue; }
          const q = pane.getBoundingClientRect(), far = [...pane.querySelectorAll("button,input,label,p,td,th,canvas,summary,output")].filter(e => e.getClientRects().length && e.getBoundingClientRect().right > q.right + 1); if (pane.scrollWidth > pane.clientWidth + 1 || far.length) out.push(`${tab.dataset.tab} laeuft seitlich ueber${far.length ? ` (${far[0].id || far[0].className || far[0].tagName})` : ""}`);
          for (const b of pane.querySelectorAll(".keybtn")) if (b.scrollWidth > b.clientWidth + 1 || /^\S+$/.test(b.textContent) && b.firstChild && (() => { const g = document.createRange(); g.selectNodeContents(b); return new Set([...g.getClientRects()].map(c => Math.round(c.top))).size > 1; })()) { out.push(`Taste ${b.textContent} bricht um`); break; } }
        $("hidePanel").click(); return { n, out }; }, large);
      seen += r.n; if (r.out.length) bad.push(`${width}x${height}${font ? " breite Schrift" : ""} Reiter${large ? " gross" : ""}: ${r.out.join(", ")}`);
    }
    if (errors.length) bad.push(errors[0]);
    await browser.close();
  };
  const runs = sizes.flatMap(([w, h, touch]) => [[w, h, touch], [w, h, touch, '"DejaVu Sans",Verdana']]);
  for (let i = 0; i < runs.length; i += 3) await Promise.all(runs.slice(i, i + 3).map(one));
  report("O3", seen > 400 && !bad.length, `${seen} Texte und Bedienelemente in ${sizes.length} Fenstergroessen, ${states.length} Zustaenden und 2 Schriften${bad.length ? `; ${bad.length} Befunde, z. B. ` + bad.slice(0, process.env.ALLE ? 99 : 2).join(" | ") : ", nichts verdeckt"}`);
}

// Feste Stichproben uebersehen, was genau an einer Umbruchgrenze bricht. Diese Pruefung liest alle Grenzen aus der Datei und prueft jede mit einem Pixel darunter und darueber,
// dazu Schriftabstaende nach WCAG 1.4.12, groesste Tasten, getauschte Seiten, grosse Schrift und die Aussparung am Bildschirmrand (die Werte ersetzen env(), das kein Browser hier liefert).
// Das Spiel laeuft in einem Rahmen, dessen Groesse sich ohne Neuladen aendert. Jede Groesse kommt in einem Viertel der Varianten dran, mit ALLE=1 in jeder.
async function edges() {
  const raw = readFileSync(resolve(file), "utf8"), css = raw.match(/<style>([\s\S]*?)<\/style>/)[1], bad = new Map(), all = !!process.env.ALLE; let seen = 0, sizes = 0;
  const list = (kind, ...extra) => [...new Set([...[...css.matchAll(new RegExp(`\\((?:max|min)-${kind}:\\s*(\\d+)px\\)`, "g"))].flatMap(m => [+m[1] - 1, +m[1], +m[1] + 1]), ...extra])].filter(v => v >= Math.min(...extra)).sort((a, b) => a - b);
  const W = list("width", 320, 1280, 1920), H = list("height", 240, 320, 360, 390, 430, 560, 600, 700, 844, 1080);
  const wide = '*{font-family:"DejaVu Sans",Verdana!important;letter-spacing:.05em!important}', spaced = "*{letter-spacing:.12em!important;word-spacing:.16em!important;line-height:1.5!important}";
  const variants = { normal: {}, "breite Schrift": { css: wide }, "WCAG-Abstaende": { css: spaced }, "WCAG-Abstaende, breite Schrift": { css: spaced + '*{font-family:"DejaVu Sans",Verdana!important}' }, "grosse Tasten": { big: 1 }, "grosse Tasten getauscht": { big: 1, swap: 1, css: wide }, "grosse Schrift": { text: 1 }, "Tastatur": { keys: 1, css: wide },
    "Aussparung quer": { safe: { left: 59, right: 59, bottom: 21 } }, "Aussparung hoch": { safe: { top: 59, bottom: 34 } } };
  const jobs = Object.entries(variants).flatMap(([name, v], k) => ["Start", "Tauchgang", "Start+Einstellungen", "Tauchgang+Einstellungen"].map(state => [name, v, state, k]));
  const note = (what, at) => bad.set(what, [...(bad.get(what) || []), at]);
  const browser = await launch(true);
  const start = async v => {
    const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, hasTouch: true, bypassCSP: true }), page = await context.newPage(), errors = []; listen(page, errors);
    await page.addInitScript(FLAT + LAYOUT);
    const game = raw.replace(/env\(safe-area-inset-(\w+)\)/g, (_, side) => (v.safe?.[side] || 0) + "px");
    await page.route("**/*", route => route.fulfill({ contentType: "text/html; charset=utf-8", body: route.request().url().endsWith("/spiel") ? game : '<!doctype html><body style="margin:0"><iframe style="border:0;width:1280px;height:800px" src="/spiel"></iframe>' }));
    await page.goto("http://wasserwelt.test/"); const frame = page.frames().find(f => f.url().endsWith("/spiel")); await frame.waitForFunction(() => !!window.NiginWaterStudio);
    return { context, frame, errors };
  };
  const worker = async () => {
    for (let job; (job = jobs.shift());) {
      const [name, v, state, k] = job, { context, frame, errors } = await start(v);
      await frame.addStyleTag({ content: (v.css || "") + "*{transition:none!important;animation:none!important}" });
      await frame.evaluate(([state, v]) => { const A = window.NiginWaterStudio, $ = id => document.getElementById(id), size = $("ctlSize");
        if (v.text) $("bigText")?.click(); if (v.swap) $("swapSides")?.click(); if (v.big && size) { size.value = size.max; size.dispatchEvent(new Event("input", { bubbles: true })); }
        if (state.startsWith("Tauchgang")) { A.enterDive(); A.toggleWindow("joystick", true); } A.pause(); if (state.includes("Einstellungen")) $("togglePanel").click();
        if (v.keys) for (const type of ["keydown", "keyup"]) document.body.dispatchEvent(new KeyboardEvent(type, { code: "KeyW", key: "w", bubbles: true })); }, [state, v]);
      // Querformat mit Aussparung gibt es erst ab gut 560 px Breite, hier mit Reserve ab 480
      const some = W.flatMap((w, a) => H.map((h, b) => [w, h, a + b])).filter(([w, h, n]) => (all || n % 4 === k % 4) && !(v.safe?.left && (w < h || w < 480)) && !(v.safe?.top && w > h)); sizes += some.length;
      const found = await frame.evaluate(async ([some, state]) => {
        const host = window.frameElement, $ = id => document.getElementById(id), out = []; let n = 0;
        const need = state === "Start" ? ["play", "startDive", "togglePanel", "windowToggle"] : state === "Tauchgang" ? ["play", "togglePanel", "windowToggle", "depthNumber", "joy", "swimUp", "swimDown", "swimCollect", "swimView", "swimSurface", "swimReturn"] : ["togglePanel", "hidePanel"];
        for (const [w, h] of some) {
          host.style.width = w + "px"; host.style.height = h + "px";
          for (let k = 0; k < 20 && !matchMedia(`(width:${w}px) and (height:${h}px)`).matches; k++) await new Promise(f => setTimeout(f, 20));
          if (innerWidth !== w || innerHeight !== h) throw Error(`Rahmen ${innerWidth}x${innerHeight} statt ${w}x${h}`);
          window.__fill(); window.dispatchEvent(new Event("resize"));
          const r = window.__clash(); n += r.n;
          for (const id of need) { const e = $(id), q = e?.getBoundingClientRect(); if (!e?.checkVisibility({ visibilityProperty: true, opacityProperty: true })) r.out.push(`${id} fehlt`); else if (e.tagName === "BUTTON" && Math.min(q.width, q.height) < 24) r.out.push(`${id} kleiner als 24 px`);
            if (id === "play" && e) { const signs = [...e.querySelectorAll("svg")].filter(i => i.getClientRects().length).length, word = $("playText").getClientRects().length; if (signs > 1 || !signs && !word) r.out.push(`Play zeigt ${signs} Symbole${word ? "" : " und keinen Text"}`); } }
          const say = $("toast"), was = say.textContent, text = document.createRange(); say.textContent = "Der Browser gibt noch keinen Ton aus: einmal tippen oder Lautsprecher prüfen"; text.selectNodeContents(say);
          const q = text.getBoundingClientRect(), c = say.getBoundingClientRect(); say.textContent = was;
          if (q.left < Math.max(0, c.left) - 1 || q.right > Math.min(w, c.right) + 1 || q.bottom > Math.min(h, c.bottom) + 1 || c.width < Math.min(150, w / 2)) r.out.push("Meldung laeuft aus ihrem Feld");
          if (r.out.length) out.push([w, h, r.out]);
        }
        return { n, out };
      }, [some, state]);
      seen += found.n; for (const [w, h, out] of found.out) for (const what of out) note(what, `${w}x${h} ${name} ${state}`);
      if (errors.length) note(errors[0], `${name} ${state}`); await context.close();
    }
  };
  await Promise.all(Array.from({ length: 3 }, worker));
  // Die Schrift kann sich auch im laufenden Spiel aendern, ohne dass sich das Fenster aendert. Danach muss die Oberflaeche so aussehen wie nach
  // frischem Nachmessen. Eng und weit sind hier fest vorgegeben, sonst haengt es von der Systemschrift ab, ob der Wechsel ueberhaupt etwas aendert.
  const { context, frame, errors } = await start({}); let moved = 0;
  for (const [w, h, state] of [[480, 560, "Tauchgang"], [900, 480, "Tauchgang"], [431, 844, "Start"], [1000, 700, "Start"]]) {
    const r = await frame.evaluate(async ([w, h, state]) => { const A = window.NiginWaterStudio, host = window.frameElement, wait = () => new Promise(f => setTimeout(f, 400)), look = () => [...document.getElementById("app").classList].filter(c => c.startsWith("f-")).join(" ");
      // Change a live CSS rule. Replacing style text would also trigger the fallback MutationObserver.
      let css = document.getElementById("fontswap");
      if (!css) {
        css = document.createElement("style"); css.id = "fontswap";
        css.textContent = '*{transition:none!important;animation:none!important;font-family:"DejaVu Sans",Verdana!important}';
        document.head.appendChild(css);
      }
      const font = gap => css.sheet.cssRules[0].style.setProperty("letter-spacing", gap, "important");
      const probe = () => document.getElementById("fitProbe")?.getBoundingClientRect().width ?? 0;
      A.leaveDive(); font("-.05em"); host.style.width = w + "px"; host.style.height = h + "px"; if (state === "Tauchgang") { A.enterDive(); A.toggleWindow("joystick", true); } A.pause(); await wait();
      await document.fonts.ready;
      const narrow = look(), before = probe(); font(".12em"); await wait();
      const live = look(), after = probe(); window.__fill(); const out = window.__clash().out; window.dispatchEvent(new Event("resize")); await wait(); return { narrow, live, fresh: look(), out, before, after }; }, [w, h, state]);
    const at = `${w}x${h} nach Schriftwechsel ${state}`; if (!(r.after > r.before + 1)) note("Schriftprobe ohne Breitenwechsel", at);
    else if (r.narrow !== r.fresh) moved++;
    if (r.live !== r.fresh) note(`Schriftwechsel im laufenden Spiel bleibt unbemerkt (${r.live || "nichts"} statt ${r.fresh || "nichts"})`, at); for (const what of r.out) note(what, at);
  }
  for (const err of errors) note(err, "Schriftwechsel");
  if (moved < 2) note("Schriftwechsel aendert die Oberflaeche nicht, die Probe sagt nichts aus", `${moved} von 4 Fenstern`);
  await context.close(); await browser.close();
  const top = [...bad].sort((a, b) => b[1].length - a[1].length).slice(0, all ? 99 : 3).map(([what, at]) => `${what} (${at.length}x, z. B. ${at[0]})`);
  report("O4", seen > 1e5 && !bad.size, `${seen} Texte und Bedienelemente in ${sizes} Ansichten an ${W.length} x ${H.length} Umbruchgrenzen, ${Object.keys(variants).length} Varianten${bad.size ? `; ${bad.size} Befundarten: ` + top.join(" | ") : ", nichts verdeckt, abgeschnitten oder verschwunden"}`);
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
  const gpu = await graphics(page);
  if (!gpu.webgl) { if (needGL) report("G1", false, `WebGL2 fehlt, das Spiel meldet: ${gpu.text}`); else { console.log("INFO G1: kein WebGL2 in diesem Browser, nicht geprueft"); skipped.add("G1"); } await browser.close(); return; }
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

// ---------------------------------------------------------------- B, F, V: Start, Formularwerte, Vollbild
async function boot() {
  const browser = await launch(), page = await (await browser.newContext({ viewport: { width: 480, height: 320 } })).newPage(), errors = [];
  listen(page, errors);
  // Reihenfolge statt Stoppuhr: Was stand schon, als das Spiel zum ersten Mal WebGL2 verlangt?
  await page.addInitScript(`(() => { const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...rest) { if (kind === "webgl2") window.__first ??= { api: !!window.NiginWaterStudio, state: document.readyState }; return get.call(this, kind, ...rest); };
    // Jeder Vorbereitungsschritt endet mit fenceSync. Dann darf nichts mehr eingestellt sein, was den naechsten Befehl stoert.
    const P = window.WebGL2RenderingContext?.prototype, fence = P?.fenceSync; window.__steps = [];
    if (fence) P.fenceSync = function (...a) { window.__steps.push([this.getParameter(this.FRAMEBUFFER_BINDING) && "Bildpuffer", this.getParameter(this.VERTEX_ARRAY_BINDING) && "Geometrie", this.isEnabled(this.DEPTH_TEST) && "Tiefentest", this.isEnabled(this.BLEND) && "Mischung"].filter(Boolean).join("+")); return fence.apply(this, a); }; })();`);
  await page.goto(pathToFileURL(resolve(file)).href);
  await page.waitForFunction(() => !!window.NiginWaterStudio && !!window.__first, null, { polling: 50 });
  const first = await page.evaluate(() => window.__first), gpu = first.api && await page.evaluate(() => !!document.createElement("canvas").getContext("webgl2"));
  if (gpu) await page.waitForFunction(() => window.__steps.length >= 7, null, { polling: 50, timeout: 60000 }).catch(() => {});
  const steps = await page.evaluate(() => window.__steps), left = steps.flatMap((x, i) => x ? [`${i + 1}: ${x}`] : []), gl = gpu ? await page.evaluate(() => window.NiginWaterStudio.getError()) : 0;
  report("B1", first.api && !errors.length && !left.length && !gl && (!gpu || steps.length === 7), `beim ersten Griff zur Grafik war die Oberflaeche ${first.api ? "fertig" : "noch nicht fertig"} (${first.state}); ${gpu ? steps.length + " Vorbereitungsschritte" : "ohne WebGL2 keine Vorbereitung"}${left.length ? ", danach noch eingestellt: " + left.join(", ") : ""}${gl ? "; WebGL-Fehler " + gl : ""}${errors.length ? "; " + errors[0] : ""}`);
  await browser.close();
}

async function fields() {
  const { browser, page, errors } = await open({ width: 900, height: 600 }, false, { flat: true }), bad = [];
  // Das Attribut, nicht die Eigenschaft: Firefox meldet element.autocomplete bei Kontrollkaestchen immer leer.
  const unmarked = await page.evaluate(() => [...document.querySelectorAll("#app input, #app select, #app textarea")].filter(e => e.getAttribute("autocomplete") !== "off").map(e => e.id));
  if (unmarked.length) bad.push(`${unmarked.length} Felder merkt sich der Browser, z. B. ${unmarked.slice(0, 3).join(", ")}`);
  const read = () => page.evaluate(() => { const x = JSON.parse(window.NiginWaterStudio.exportSave()).state; return ["wave", "wind", "rain", "clarity"].filter(k => Math.abs(document.getElementById(k).value / 100 - x[k]) > .011)
    // Frisch geladen ist das Bergpanorama an. Kommt die Seite unveraendert aus dem Speicher (window.__left), gilt weiter der letzte Stand.
    .concat(!window.__left && !document.getElementById("landscape").checked ? ["landscape"] : []); });
  const spoil = () => page.evaluate(() => { for (const [k, v] of [["wave", 88], ["wind", 77], ["rain", 66], ["clarity", 11]]) { const e = document.getElementById(k); e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); }
    document.getElementById("landscape").click(); window.__left = true; });
  const ready = () => page.waitForFunction(() => !!window.NiginWaterStudio, null, { polling: 50 });
  await spoil(); await page.reload(); await ready(); await page.waitForTimeout(300); const a = await read(); if (a.length) bad.push("nach Neuladen falsch: " + a.join(", "));
  await spoil(); await page.goto("about:blank"); await page.goBack(); await ready(); await page.waitForTimeout(300); const b = await read(); if (b.length) bad.push("nach Zurueck falsch: " + b.join(", "));
  report("F1", !bad.length && !errors.length, bad.join("; ") || errors[0] || "Regler und Spiel stimmen nach Neuladen und Zurueck ueberein");
  await browser.close();
}

async function fullscreen() {
  const seen = [];
  for (const able of [true, false]) {
    const browser = await launch(true), page = await (await browser.newContext({ viewport: { width: 844, height: 390 } })).newPage();
    await page.addInitScript(FLAT + `Object.defineProperty(Document.prototype, "fullscreenEnabled", { configurable: true, get: () => ${able} });` + (able ? "Element.prototype.requestFullscreen ??= async () => {};" : "Element.prototype.requestFullscreen = undefined;"));
    await page.goto(pathToFileURL(resolve(file)).href); await page.waitForFunction(() => !!window.NiginWaterStudio, null, { polling: 50 });
    await page.click("#windowToggle");
    seen.push(await page.evaluate(() => { const on = e => !!e && getComputedStyle(e).display !== "none"; return [on(document.getElementById("fullscreen")), on(document.getElementById("win-row-fullscreen"))].join(); }));
    await browser.close();
  }
  report("V1", seen.join("|") === "true,true|false,false", `Knopf und Menuezeile mit Vollbild: ${seen[0]}, ohne: ${seen[1]}`);
}

// ---------------------------------------------------------------- D, H: Ruhezone und Fensterwechsel
async function rest() {
  const { browser, page, errors } = await open({ width: 320, height: 240 }, true);
  const r = await page.evaluate(() => {
    const A = window.NiginWaterStudio, v = window.__v, joy = document.getElementById("joy"), out = {};
    A.toggleWindow("joystick", true); joy.setPointerCapture = () => {};
    // Weg nach rechts nach einer Sekunde Halten; blur: Nach 200 ms verliert das Fenster den Fokus.
    const go = (tilt, blur, kind = "joy") => {
      A.pause(); A.enterDive(); A.pause(); const save = JSON.parse(A.exportSave());
      Object.assign(save.state, { explore: true, player: [0, -4.1, 0], yaw: 0, flow: 0, wave: 0, wind: 0, rain: 0, oxygen: 100, t: 10 }); A.importSave(save); document.activeElement?.blur();
      const q = joy.getBoundingClientRect(), at = { pointerId: 7, button: 0, clientX: q.left + q.width / 2 + q.width * .35 * tilt, clientY: q.top + q.height / 2 }, start = v.now() + 1000;
      v.to(start); A.play(); v.frame(start + 10);
      if (tilt) kind === "joy" ? v.fire(joy, "pointerdown", at, start + 20) : v.fire(document.body, "keydown", { code: "KeyD" }, start + 20);
      for (let t = 30; t <= 1000; t += 16) { if (blur && t > 220) { window.dispatchEvent(new Event("blur")); blur = false; } v.frame(start + t); }
      const x = A.getSwim().position[0]; v.fire(joy, "pointerup", at, start + 1010); v.fire(document.body, "keyup", { code: "KeyD" }, start + 1010); A.pause(); return x;
    };
    const idle = go(0), full = go(1) - idle;
    out.normal = [.05, .10, .2, 1].map(t => (go(t) - idle) / full);
    const pick = k => { const b = document.querySelector(`[data-dead=${k}]`); if (!b) return false; b.click(); return true; };
    if (pick("calm")) out.calm = [.2, 1].map(t => (go(t) - idle) / full);
    if (pick("fine")) out.fine = [.1, 1].map(t => (go(t) - idle) / full);
    pick("normal"); out.blur = ["joy", "key"].map(k => (go(1, true, k) - idle) / (go(1, false, k) - idle)); return out;
  });
  const f = a => a ? a.map(x => x.toFixed(2)).join(" / ") : "fehlt", zero = x => Math.abs(x) < .005, one = x => Math.abs(x - 1) < .01;
  report("D1", !errors.length && zero(r.normal[0]) && zero(r.normal[1]) && r.normal[2] > .03 && r.normal[2] < .2 && one(r.normal[3]) && !!r.calm && zero(r.calm[0]) && one(r.calm[1]) && !!r.fine && r.fine[0] > .02 && one(r.fine[1]),
    `Weg bei 5, 10, 20 und 100 % Ausschlag: ${f(r.normal)}; Ruhig bei 20 und 100 %: ${f(r.calm)}; Fein bei 10 und 100 %: ${f(r.fine)}${errors.length ? "; " + errors[0] : ""}`);
  report("H1", !errors.length && r.blur.every(x => x > .05 && x < .6), `Weg mit Fokusverlust nach 0,2 von 1 s, Joystick und Taste: ${f(r.blur)} des vollen Weges`);
  await browser.close();
}

// ---------------------------------------------------------------- K: Klang
async function sound() {
  const browser = await launch(true), page = await (await browser.newContext({ viewport: { width: 900, height: 600 } })).newPage(), errors = [], bad = [];
  listen(page, errors);
  await page.addInitScript(FLAT + `window.__audio = 0; for (const k of ["AudioContext", "webkitAudioContext"]) if (window[k]) window[k] = new Proxy(window[k], { construct(C, a) { window.__audio++; return window.__ctx = new C(...a); } });`);
  await page.goto(pathToFileURL(resolve(file)).href); await page.waitForFunction(() => !!window.NiginWaterStudio, null, { polling: 50 });
  if (!await page.evaluate(() => !!window.NiginWaterStudio.sound)) { report("K1", false, "kein Klang vorhanden"); return browser.close(); }
  const offline = await page.evaluate(() => !!(window.OfflineAudioContext || window.webkitOfflineAudioContext)), log = [];
  if (await page.evaluate(() => { window.NiginWaterStudio.play(); return window.__audio; })) bad.push("Tonausgabe ohne Klick geoeffnet");
  if (offline) {
    const cases = { pause: { playing: false, wave: 1, wind: 1, rain: 1, flow: 1, foam: 1, speed: 3, under: .5 }, brise: { wave: .3, wind: .3 }, regen: { wave: .3, wind: .3, rain: .8 }, sturm: { wave: 1, wind: 1, rain: 1, flow: 1, foam: 1, lap: 1, gust: 1 }, taucht: { wave: .3, wind: .3, under: 1 } }, m = {};
    for (const [k, o] of Object.entries(cases)) m[k] = await page.evaluate(async o => {
      const x = await window.NiginWaterStudio.sound.render(1, o, undefined, 1); let e = 0, d = 0, peak = 0, nan = false;
      // Helligkeit ohne Fourier: Energie der Differenz zweier Nachbarwerte gegen die Energie des Signals
      for (let i = 1; i < x.length; i++) { const v = x[i]; nan ||= !Number.isFinite(v); e += v * v; d += (v - x[i - 1]) ** 2; peak = Math.max(peak, Math.abs(v)); }
      return { rms: Math.sqrt(e / x.length), bright: e ? Math.sqrt(d / e) : 0, peak, nan };
    }, o);
    for (const [k, q] of Object.entries(m)) { if (q.nan) bad.push(`${k}: ungueltige Werte`); if (q.peak > .89) bad.push(`${k}: uebersteuert (${q.peak.toFixed(2)})`); if (k !== "pause" && !(q.rms > .008)) bad.push(`${k}: stumm`); log.push(`${k} ${q.rms.toFixed(3)}/${q.bright.toFixed(2)}`); }
    if (m.pause.rms > 1e-6) bad.push("Pause ist nicht still");
    if (!(m.regen.rms > m.brise.rms && m.regen.bright > m.brise.bright)) bad.push("Regen klingt nicht heller und lauter als Brise");
    if (!(m.sturm.rms > 2 * m.brise.rms)) bad.push("Sturm klingt nicht lauter als Brise");
    if (!(m.taucht.bright < .2 * m.brise.bright)) bad.push("unter Wasser nicht dumpfer");
    // Lautester Fall: Sturm, volle Lautstaerke, viele Geraeusche zugleich. Spitze zwischen den Abtastwerten vierfach interpoliert (nach ITU-R BS.1770)
    const peak = await page.evaluate(async () => {
      const ch = await window.NiginWaterStudio.sound.render(2, { wave: 1, wind: 1, rain: 1, flow: 1, foam: 1, lap: 1, gust: 1 }, ["splash", "splash", "exhale", "chime", "drop", "drop"], 1, true), T = 12; let top = 0; if (!Array.isArray(ch)) return null;
      for (const c of ch) for (let i = T; i < c.length - T; i++) { if (Math.abs(c[i]) > top) top = Math.abs(c[i]); if (Math.abs(c[i]) + Math.abs(c[i + 1]) > .9) for (const f of [.25, .5, .75]) { let s = 0; for (let k = 1 - T; k <= T; k++) { const u = k - f; s += c[i + k] * Math.sin(Math.PI * u) / (Math.PI * u) * (.5 + .5 * Math.cos(Math.PI * u / T)); } top = Math.max(top, Math.abs(s)); } }
      return 20 * Math.log10(top); });
    if (!(peak < -1)) bad.push(`Spitzenpegel ${peak?.toFixed(2)} dB statt unter -1`);
    // Wiederholt sich der Klang? Aehnlichkeit mit sich selbst fuer jeden Versatz von 1 bis 12 s (ueber die Fouriertransformation), eine Schleife ergaebe fast 1.
    const loop = await page.evaluate(async () => {
      const N = 1 << 21, cos = new Float64Array(N / 2), sin = new Float64Array(N / 2); for (let i = 0; i < N / 2; i++) { cos[i] = Math.cos(2 * Math.PI * i / N); sin[i] = Math.sin(2 * Math.PI * i / N); }
      const fft = (re, im) => { for (let i = 1, j = 0; i < N; i++) { let b = N >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let q = re[i]; re[i] = re[j]; re[j] = q; q = im[i]; im[i] = im[j]; im[j] = q; } }
        for (let len = 2; len <= N; len <<= 1) { const h = len >> 1, step = N / len; for (let i = 0; i < N; i += len) for (let k = 0; k < h; k++) { const a = i + k, b = a + h, c = cos[k * step], d = -sin[k * step], x = re[b] * c - im[b] * d, y = re[b] * d + im[b] * c; re[b] = re[a] - x; im[b] = im[a] - y; re[a] += x; im[a] += y; } } };
      const out = {}; for (const [k, o] of [["Regen", { rain: .8 }], ["Bach", { flow: 1 }], ["Brise", { wave: .3, wind: .3 }]]) {
        const ch = await window.NiginWaterStudio.sound.render(20, o, undefined, 1, true); if (!Array.isArray(ch)) return null; const a = ch[0].subarray(44100), n = a.length, re = new Float64Array(N), im = new Float64Array(N); re.set(a); fft(re, im);
        for (let i = 0; i < N; i++) { re[i] = re[i] ** 2 + im[i] ** 2; im[i] = 0; } fft(re, im); let top = 0, at = 0; for (let d = 44100; d < 44100 * 12; d++) { const q = Math.abs(re[d] / re[0]) * n / (n - d); if (q > top) { top = q; at = d; } }
        let ab = 0, aa = 0, bb = 0; for (let i = 0; i < n; i++) { const l = a[i], w = ch[1][i + 44100]; ab += l * w; aa += l * l; bb += w * w; } out[k] = [top, ab / Math.sqrt(aa * bb), at / 44100]; }
      return out; });
    if (!loop) bad.push("nur ein Kanal"); else for (const [k, [again, sides, at]] of Object.entries(loop)) { if (again > .2) bad.push(`${k} wiederholt sich nach ${at.toFixed(2)} s (${again.toFixed(2)})`); if (sides > .8) bad.push(`${k}: links und rechts gleich (${sides.toFixed(2)})`); }
    log.push(`Spitze ${peak?.toFixed(1)} dB, Wiederholung ${loop ? Object.values(loop).map(x => x[0].toFixed(2)).join("/") : "-"}`);
  } else log.push("dieser Browser kann Klang nicht ohne Ausgabe rechnen");
  const usable = await page.evaluate(() => !window.NiginWaterStudio.sound.state().fault);
  if (usable) {
    const pressed = () => page.getAttribute("#soundToggle", "aria-pressed"), both = async () => `${await pressed()},${await page.evaluate(() => document.getElementById("soundOn").checked + "," + window.NiginWaterStudio.sound.state().wanted)}`;
    const steps = [await both()]; await page.click("#soundToggle"); steps.push(await both()); await page.keyboard.press("t"); steps.push(await both()); await page.keyboard.press("t"); steps.push(await both());
    if (steps.join("|") !== "false,false,false|true,true,true|false,false,false|true,true,true") bad.push("Schalter uneinig: " + steps.join(" | "));
    if (await page.evaluate(() => window.__audio) !== 1) bad.push("mehr als eine Tonausgabe");
    // Pause: Die Tonausgabe ruht nach kurzer Zeit. Danach und nach einer Unterbrechung von aussen (Anruf auf dem iPhone) laeuft sie weiter.
    const state = () => page.evaluate(() => window.__ctx?.state), until = want => page.waitForFunction(want => window.__ctx?.state === want, want, { polling: 50, timeout: 9000 }).then(() => true, () => false);
    if (await until("running")) {
      const A = f => page.evaluate(f => window.NiginWaterStudio[f](), f), seen = [];
      await A("pause"); seen.push(await until("suspended")); await A("play"); seen.push(await until("running"));
      // Wie auf dem iPhone: Fortsetzen gelingt nur aus dem genannten Ereignis heraus. Sonst verdeckte der regelmaessige Versuch des Spiels, dass die Beruehrung nichts bewirkt.
      const only = types => page.evaluate(types => { const c = window.__ctx, real = (window.AudioContext || window.webkitAudioContext).prototype.resume; c.resume = () => types.includes(window.event?.type) ? real.call(c) : Promise.reject(Error("nicht aus einer Beruehrung")); }, types);
      await only(["pointerup", "touchend", "keydown"]); await page.evaluate(() => window.__ctx.suspend()); await page.waitForTimeout(300); const still = await state(); await page.mouse.click(450, 300); seen.push(still !== "running", await until("running"));
      await only(["visibilitychange"]); const hide = hidden => page.evaluate(hidden => { Object.defineProperty(document, "hidden", { configurable: true, get: () => hidden }); document.dispatchEvent(new Event("visibilitychange")); }, hidden);
      await hide(true); seen.push(await until("suspended")); await hide(false); seen.push(await until("running"));
      if (seen.includes(false)) bad.push(`Ruhe in der Pause, Weiterspielen, Unterbrechung, Rueckkehr nach Tippen, Ruhe und Rueckkehr beim Tab-Wechsel: ${seen.join(", ")}`); else log.push("ruht in der Pause");
    } else log.push(`ohne Tongeraet (${await state()})`);
  } else log.push("keine Tonausgabe, Knopf " + (await page.isVisible("#soundToggle") ? (bad.push("Tonknopf ohne Wirkung sichtbar"), "sichtbar") : "verborgen"));
  report("K1", !bad.length && !errors.length, `Lautheit/Helligkeit ${log.join(", ")}${bad.length ? "; " + bad.join(" | ") : ""}${errors.length ? "; " + errors[0] : ""}`);
  await browser.close();
}

// ---------------------------------------------------------------- T: Geraetetest
async function device() {
  const bad = [], log = [];
  for (const flat of [true, false]) {
    const { browser, page, errors } = await open({ width: 480, height: 320 }, false, { flat });
    if (!await page.evaluate(() => !!window.NiginWaterStudio.deviceTest)) { report("T1", false, "kein Geraetetest vorhanden"); return browser.close(); }
    const r = await page.evaluate(async flat => {
      const A = window.NiginWaterStudio, set = (id, v) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); };
      set("wave", 73); set("rain", 9); const now = () => { const x = JSON.parse(A.exportSave()); delete x.savedAt; delete x.created; return JSON.stringify(x.state) + document.getElementById("wave").value + document.getElementById("playText").textContent; };
      const before = now(), q = await A.deviceTest({ settle: 100, measure: flat ? 900 : 500 }), focus = document.activeElement?.id;
      const early = await (async () => { const p = A.deviceTest({ settle: 100, measure: 9000 }); await new Promise(f => setTimeout(f, 250)); document.getElementById("deviceCancel").click(); return await p; })();
      return { q, same: before === now(), focus, early, closed: document.getElementById("deviceCard").hidden, shown: document.getElementById("deviceText").value };
    }, flat);
    const name = flat ? "2D" : r.q?.renderer === "webgl2" ? "WebGL2" : "2D statt WebGL2", t = r.q?.text ?? "";
    if (!r.q) bad.push(`${name}: kein Ergebnis`);
    else {
      if (r.q.runs.length !== 4 || !["Brise", "Regen", "Sturm", "Tauchgang"].every(k => t.includes(k + ": "))) bad.push(`${name}: Szenen fehlen`);
      if (/NaN|undefined|null|Infinity/.test(t)) bad.push(`${name}: Luecke im Text`);
      if (!r.q.runs.every(x => x.median > 0 && x.median <= x.p95 && x.p95 <= x.max && x.real > 0)) bad.push(`${name}: Messwerte unstimmig`);
      if (r.q.runs.some(x => x.colours < 12)) bad.push(`${name}: leeres Bild gemeldet`);
      if (!flat && needGL && r.q.renderer !== "webgl2") bad.push("WebGL2 fehlt");
      if (!flat && r.q.renderer === "webgl2" && !(r.q.contextMs > 0)) bad.push(`Grafik kam nicht zurueck (${r.q.contextNote})`);
      const c = r.q.caps; if (!flat && r.q.renderer === "webgl2" && (!c.linked || !c.framebuffer || c.glError)) bad.push(`Grafikfehler gemeldet: ${JSON.stringify(c)}`);
      if (r.shown !== t) bad.push(`${name}: Textfeld zeigt etwas anderes`);
      log.push(`${name} ${r.q.runs.map(x => x.median.toFixed(0)).join("/")} ms (Durchsatz ${r.q.runs.map(x => x.real.toFixed(0)).join("/")})${r.q.contextMs ? `, Grafik nach ${(r.q.contextMs / 1000).toFixed(1)} s zurueck` : ""}`);
    }
    if (!r.same) bad.push(`${name}: Zustand danach veraendert`);
    if (r.focus !== "deviceCopy") bad.push(`${name}: Fokus nach dem Test auf ${r.focus || "nichts"}`);
    if (r.early !== null || !r.closed) bad.push(`${name}: Abbrechen wirkt nicht`);
    if (errors.length) bad.push(errors[0]);
    await browser.close();
  }
  // Gegenprobe: Der Browser taktet ungebremst mit 16 ms, die Software-Grafik kommt nicht nach. Das darf nicht als fluessig gelten.
  const { browser, page } = await open({ width: 640, height: 400 }, false, { init: `{ let at = 0; window.requestAnimationFrame = f => { const n = performance.now(); at = Math.max(at + 16, n); return setTimeout(() => f(performance.now()), at - n); }; }` });
  const slow = await page.evaluate(async () => { const A = window.NiginWaterStudio; A.setQuality("high"); const q = await A.deviceTest({ settle: 100, measure: 500, context: false, scenes: 1 }); return q ? { gl: q.renderer === "webgl2", ...q.runs[0], text: q.text } : { why: document.getElementById("deviceStatus").textContent || "ohne Meldung" }; });
  if (slow.why) bad.push(`Geraetetest mit Rueckstand abgebrochen: ${slow.why}`);
  else if (slow.gl && (["flüssig", "gut spielbar"].includes(slow.rating) || !(slow.real > 35))) bad.push(`Rueckstand der Grafik nicht erkannt: ${slow.rating}, ${slow.real?.toFixed(0)} ms je Bild`);
  else log.push(slow.gl ? `Rueckstand erkannt: Takt ${slow.median.toFixed(0)} ms, wirklich ${slow.real.toFixed(0)} ms je Bild, ${slow.rating}` : "kein WebGL2, Rueckstand nicht geprueft");
  await browser.close();
  // Nachgebildete Grafik, deren Tempo feststeht: 60 ms je Bild. Sie meldet jeden Zaun sofort oder erst, wenn nichts mehr ansteht; im dritten Fall stockt dazu der Rechner bei einzelnen Bildern.
  // Sollwert ist die wirklich vergangene Zeit vom freien Beginn bis zum letzten fertigen Bild. Feste 60 ms waeren falsch, sobald der Rechner stockt: Dann ist die Grafik zwischendurch arbeitslos.
  // Zaeune und Bilder der Grafikvorbereitung laufen zur gleichen Zeit. Der Aufrufer unterscheidet sie, nicht der Zeitpunkt.
  if (slow?.gl) for (const [late, stalls] of [[false, []], [true, []], [true, [20, 20, 180, 20, 20, 20, 200]]]) {
    const { browser, page, errors } = await open({ width: 480, height: 320 });
    const x = await page.evaluate(async ([late, stalls]) => {
      const G = WebGL2RenderingContext.prototype, cost = 60, now = () => performance.now(), from = name => new Error().stack.includes(name), frames = [], fences = []; let busy = 0, drawn = false; await window.NiginWaterStudio.deviceTest({ settle: 50, measure: 50, context: false, scenes: 1 });
      for (const f of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"]) G[f] = () => {
        if (drawn) return; drawn = true; Promise.resolve().then(() => { drawn = false; });
        const t = now(), rest = stalls[frames.length % stalls.length] ?? 0; busy = Math.max(busy, t) + cost; frames.push({ t, warm: from("warmPaint") }); while (now() - t < rest);
      };
      const signal = G.SIGNALED, wait = G.UNSIGNALED; G.fenceSync = () => { const f = { at: busy, made: now() }; if (from("gpuLag")) fences.push(f); return f; }; G.deleteSync = () => {};
      G.getSyncParameter = f => { const t = now(); if (t < (late ? busy : f.at)) return wait; f.free ??= t; f.left ??= Math.max(0, busy - t); return signal; };
      const q = await window.NiginWaterStudio.deviceTest({ settle: 400, measure: 400, context: false, scenes: 1 }); if (!q) return null;
      const r = q.runs[0], [begin, end] = fences; if (fences.length !== 2) return { ...r, bad: `${fences.length} statt 2 Zaeune` };
      if (!(Math.max(begin.left, end.left) <= cost)) return { ...r, bad: "Grafik war vor oder nach der Messung nicht fertig" };
      const inside = frames.filter(f => f.t > begin.free && f.t < end.made), shown = inside.filter(f => !f.warm).length, n = r.count + 1, want = (end.free - begin.free) / n;
      return { ...r, want, bad: Math.abs(shown - n) > 1 ? `${shown} Bilder gezeichnet` : r.real * n < inside.length * cost * .95 ? "schneller als die Grafik" : Math.abs(r.real / want - 1) > .1 ? "falsche Dauer" : "" };
    }, [late, stalls]);
    const name = `Grafik mit 60 ms je Bild${late ? ", spaet gemeldet" : ""}${stalls.length ? ", Rechner stockt" : ""}`, seen = x && `gemessen ${x.real.toFixed(0)} ms${x.want ? `, wirklich ${x.want.toFixed(0)} ms` : ""} (${x.count} Bilder)`;
    if (!x || x.bad) bad.push(`${name}: ${x ? `${x.bad}, ${seen}` : "kein Ergebnis"}`); else log.push(`${name}: ${seen}`);
    if (errors.length) bad.push(errors[0]); await browser.close(); if (!x || x.bad) break;   // die weiteren Faelle bauen darauf auf und koennten je 40 s warten
  }
  // Haelt langsame Grafik die ganze Seite laenger als drei Sekunden an, ist das eine sehr langsame Messung und kein Abbruch. Bleiben die Bilder dagegen
  // aus, waehrend die Seite frei ist, muss der Test enden. Das naechste Bild kommt hier erst vier Zeitschritte nach dem Halt, damit die Ueberwachung sicher vorher nachsieht.
  // Eine feste Wartezeit genuegt dafuer nicht: Mit 150 ms blieb der eingebaute Fehler einmal unentdeckt.
  if (slow.gl) {
    const { browser, page, errors } = await open({ width: 480, height: 320 }, false, { init: `{ const next = window.requestAnimationFrame.bind(window); window.__from = 0; const wait = f => next(t => performance.now() < window.__from ? wait(f) : f(t)); window.requestAnimationFrame = wait; }` });
    const x = await page.evaluate(async () => {
      const A = window.NiginWaterStudio, G = WebGL2RenderingContext.prototype, get = G.getSyncParameter, make = G.fenceSync, out = []; await A.deviceTest({ settle: 50, measure: 50, context: false, scenes: 1 });
      for (const f of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"]) G[f] = () => {};
      for (const halt of [true, false]) {
        let armed = true, first = null; window.__from = 0;   // der erste Zaun des Geraetetests gibt die Messung frei, sobald er fertig ist
        G.fenceSync = function (...a) { const f = make.apply(this, a); if (!first && new Error().stack.includes("gpuLag")) first = f; return f; };
        G.getSyncParameter = function (...a) { const v = get.apply(this, a); if (armed && a[0] === first && v === this.SIGNALED) { armed = false; setTimeout(() => {
          window.__from = Infinity; if (!halt) return; const t = performance.now(); while (performance.now() - t < 3500);
          let k = 0; const id = setInterval(() => { if (++k >= 4) { clearInterval(id); window.__from = 0; } }, 80); }, 200); } return v; };
        const t0 = performance.now(), run = A.deviceTest({ settle: 50, measure: 1000, context: false, scenes: 1 }), q = await Promise.race([run, new Promise(f => setTimeout(f, 30000, "haengt"))]);
        out.push({ armed, q: q && (q.runs ? q.runs[0] : q), ms: performance.now() - t0, why: document.getElementById("deviceStatus").textContent });
      }
      return out;
    }), [held, gone] = x;
    if (held.armed || gone.armed) bad.push("Halt der Seite nicht nachgestellt");
    else if (!held.q) bad.push(`Halt der Seite bricht den Geraetetest ab: ${held.why}`);
    // Gesamtzeit nach der Uhr. Der laengste Bildabstand taugt hier nicht: Nach dem Halt nennt der Browser fuer ein Bild zuweilen einen aelteren Zeitpunkt (gemessen 2950 ms).
    else if (!(held.q.real * held.q.drawn >= 3500) || held.q.rating !== "zu langsam") bad.push(`Halt der Seite fehlt in der Messung: ${(held.q.real * held.q.drawn).toFixed(0)} ms fuer ${held.q.drawn} Bilder, ${held.q.rating}`);
    else if (gone.q !== null || !gone.why.includes("Keine neuen Bilder")) bad.push(`ausbleibende Bilder nicht erkannt: ${gone.q === "haengt" ? "Geraetetest endet nicht" : gone.why}`);
    else log.push(`Halt von 3.5 s mitgemessen (${(held.q.real * held.q.drawn / 1000).toFixed(1)} s fuer ${held.q.drawn} Bilder), ausbleibende Bilder nach ${(gone.ms / 1000).toFixed(1)} s erkannt`);
    if (errors.length) bad.push(errors[0]); await browser.close();
  }
  // Der Ausfall meldet sich erst nach der Frist des Geraetetests. Die Grafik muss trotzdem zurueckkommen.
  if (slow?.gl) {
    const { browser, page, errors } = await open({ width: 480, height: 320 });
    const x = await page.evaluate(async () => {
      const A = window.NiginWaterStudio, G = WebGL2RenderingContext.prototype, get = G.getExtension, wait = ms => new Promise(f => setTimeout(f, ms)); let later = null;
      G.getExtension = function (name) { const e = get.call(this, name); return name === "WEBGL_lose_context" ? { loseContext: () => { later = () => e.loseContext(); }, restoreContext: () => e.restoreContext() } : e; };
      const q = await A.deviceTest({ settle: 50, measure: 50, scenes: 1 }); const early = !!later && q?.contextMs === null, c = document.getElementById("gl");
      let gone = false, again = false; c.addEventListener("webglcontextlost", () => { gone = true; }); c.addEventListener("webglcontextrestored", () => { again = true; }); later?.(); for (let k = 0; !again && k < 400; k++) await wait(50); const n = A.getMetrics().renderedFrames; A.play(); for (let k = 0; A.getMetrics().renderedFrames < n + 2 && k < 600; k++) await wait(50);
      return { early: early && gone, note: q?.contextNote, back: again && A.getMetrics().webgl && A.getMetrics().renderedFrames >= n + 2 };
    });
    if (!x.early || !x.back) bad.push(`verspaeteter Ausfall: ${x.early ? "" : "nicht nachgestellt, "}Grafik ${x.back ? "zurueck" : "kommt nicht zurueck"} (${x.note})`); else log.push("verspaeteter Ausfall wird aufgefangen");
    if (errors.length) bad.push(errors[0]); await browser.close();
  }
  report("T1", !bad.length, `${log.join("; ")}${bad.length ? "; " + bad.join(" | ") : ", Zustand danach unveraendert, Abbrechen wirkt"}`);
}

// ---------------------------------------------------------------- N, P, M: Kuerzel, Gamepad, Gesten
// Ein Schwimmweg mit virtueller Uhr: play(Schritte) mit [Zeit, Funktion], Rueckgabe ist die Lage nach 1 s.
const SWIM = `window.__swim = (todo, end = 1000) => { const A = window.NiginWaterStudio, v = window.__v;
  A.pause(); if (A.getSwim().active) { A.leaveDive(); v.frame(v.now() + 300); } A.enterDive(); A.pause(); const save = JSON.parse(A.exportSave());
  Object.assign(save.state, { explore: true, player: [0, -4.1, 0], yaw: 0, pitch: 0, flow: 0, wave: 0, wind: 0, rain: 0, oxygen: 100, t: 10, collected: 0 }); if (!A.importSave(save)) throw Error("Vorzustand abgelehnt");
  document.activeElement?.blur(); const start = v.now() + 1000; v.to(start); A.play(); v.frame(start + 10); todo = [...todo];
  for (let t = 26; t <= end; t += 16) { while (todo.length && todo[0][0] < t) { const [at, f] = todo.shift(); v.to(start + at); f(start + at); } v.frame(start + t); }
  const s = A.getSwim(), r = { x: s.position[0], y: s.position[1], z: s.position[2], yaw: A.getState().yaw, view: s.view, collected: s.collected }; A.pause(); return r; };`;

async function shortcuts() {
  const { browser, page, errors } = await open({ width: 900, height: 600 }, true, { init: SWIM }), bad = [];
  const r = await page.evaluate(() => {
    const A = window.NiginWaterStudio, v = window.__v, out = { free: [] };
    const press = init => { const e = new KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...init }); document.body.dispatchEvent(e); return e.defaultPrevented; };
    const look = () => [A.getSwim().active, A.getSwim().autoSurface, document.getElementById("sidebar").classList.contains("closed"), A.getMenuOpen(), A.getState().camera, A.getState().playing].join();
    const quiet = (where, list) => { for (const [name, init] of list) { const before = look(), stopped = press(init); if (stopped || look() !== before) out.free.push(`${where} ${name}${stopped ? " abgefangen" : " wirkt im Spiel"}`); document.body.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true, code: init.code, key: init.key })); } };
    const ctrl = (code, key) => ({ code, key, ctrlKey: true }), cmd = (code, key) => ({ code, key, metaKey: true });
    if (A.getSwim().active) A.leaveDive(); A.pause();
    quiet("Studio", [["Strg+F", ctrl("KeyF", "f")], ["Cmd+F", cmd("KeyF", "f")], ["Strg+H", ctrl("KeyH", "h")], ["Strg+1", ctrl("Digit1", "1")], ["Cmd+3", cmd("Digit3", "3")], ["Strg+Leertaste", ctrl("Space", " ")], ["Strg+V", ctrl("KeyV", "v")]]);
    A.enterDive(); A.pause();
    quiet("Tauchgang", [["Strg+F", ctrl("KeyF", "f")], ["Cmd+S", cmd("KeyS", "s")], ["Cmd+R", cmd("KeyR", "r")], ["Strg+R", ctrl("KeyR", "r")]]);
    const down = code => t => v.fire(document.body, "keydown", { code }, t), up = code => t => v.fire(document.body, "keyup", { code }, t), meta = type => t => v.fire(document.body, "key" + type, { code: "MetaLeft", key: "Meta", metaKey: type === "down" }, t);
    const way = todo => -window.__swim([...todo, [990, up("KeyW")], [992, up("KeyQ")]]).z;
    const plain = way([[20, down("KeyW")]]); out.fast = way([[20, down("KeyW")], [21, down("KeyQ")]]) / plain;
    // Cmd gedrueckt, W losgelassen: Das Loslassen meldet macOS nicht. Mit dem Loslassen von Cmd muss Schluss sein.
    out.cmd = way([[20, down("KeyW")], [150, meta("down")], [250, meta("up")]]) / plain;
    const asks = () => { const e = new Event("beforeunload", { cancelable: true }); window.dispatchEvent(e); return e.defaultPrevented; };
    const note = () => out.asks.push(asks()); out.asks = [];
    window.__swim([[20, note], [40, down("KeyW")], [60, note], [80, up("KeyW")], [100, note], [120, () => window.dispatchEvent(new Event("blur"))], [140, note]]);
    // Der Browser muss den Zuhoerer schon beim Eintauchen kennen. Erst beim ersten Tastendruck angemeldet, kommt er bei langsamen Bildern zu spaet.
    const seen = []; for (const f of ["addEventListener", "removeEventListener"]) { const old = window[f]; window[f] = function (type, ...a) { if (type === "beforeunload") seen.push(f[0]); return old.call(this, type, ...a); }; }
    const tick = () => v.frame(v.now() + 300);   // in der Pause zeichnet das Spiel nur alle 250 ms
    if (A.getSwim().active) A.leaveDive(); tick(); A.enterDive(); tick(); out.fresh = seen.join(""); down("KeyW")(v.now()); up("KeyW")(v.now()); A.leaveDive(); tick(); note(); out.seen = seen.join("");
    return out;
  });
  if (r.free.length) bad.push(r.free.join(", ")); if (!(r.fast > 1.5 && r.fast < 1.8)) bad.push(`Q schwimmt ${r.fast.toFixed(2)}-mal so weit`);
  if (!(r.cmd > .05 && r.cmd < .6)) bad.push("nach Cmd schwimmt es weiter"); if (r.asks.join() !== "false,true,true,true,false") bad.push(`Rueckfrage im Tauchgang vor, waehrend und nach dem Tastendruck, nach Fensterwechsel, im Studio: ${r.asks.join(", ")}`);
  if (r.fresh !== "ra" || r.seen !== "rar") bad.push(`Zuhoerer nicht ab dem Eintauchen (${r.seen})`);
  // Mit echten Eingaben: Nach dem Klick auf „Eintauchen" oder „Studio" gehoert die Leertaste sofort dem Spiel, nicht einem anderen Knopf.
  { const q = await open({ width: 1000, height: 700 }, false, { flat: true }), look = () => q.page.evaluate(() => ({ y: window.NiginWaterStudio.getSwim().position[1], menu: window.NiginWaterStudio.getMenuOpen(), run: window.NiginWaterStudio.getState().playing }));
    await q.page.click("#startDive"); await q.page.waitForTimeout(250); const before = await look(); await q.page.keyboard.press("Space", { delay: 600 });
    await rises(q.page, before.y); const after = await look();
    if (after.menu || !(after.y > before.y + .15)) bad.push(`Leertaste nach dem Eintauchen: ${(after.y - before.y).toFixed(2)} m${after.menu ? ", Fenster-Menue offen" : ""}`);
    await q.page.evaluate(() => { if (window.NiginWaterStudio.getMenuOpen()) document.getElementById("windowClose").click(); }); await q.page.click("#swimReturn"); await q.page.waitForTimeout(250); const top = await look(); await q.page.keyboard.press("Space"); await q.page.waitForTimeout(150); const end = await look();
    if (end.menu || end.run === top.run) bad.push("Leertaste nach dem Auftauchen schaltet Play nicht um"); errors.push(...q.errors); await q.browser.close(); }
  report("N1", !bad.length && !errors.length, `Q ${r.fast.toFixed(2)}-facher Weg, mit Cmd ${r.cmd.toFixed(2)} des Weges${bad.length ? "; " + bad.join(" | ") : ", 11 Kuerzel bleiben beim Browser, Rueckfrage nur, wer mit Tasten taucht, Leertaste gehoert nach dem Klick dem Spiel"}${errors.length ? "; " + errors[0] : ""}`);
  await browser.close();
}

async function gamepad() {
  const init = SWIM + `window.__pad = null; navigator.getGamepads = () => [null, window.__pad]; document.hasFocus = () => true;
    window.__mk = (axes, on = []) => ({ connected: true, mapping: "standard", index: 1, id: "Test", axes: Object.assign([0, 0, 0, 0], axes), buttons: Array.from({ length: 17 }, (_, i) => ({ pressed: on.includes(i), value: +on.includes(i), touched: false })) });`;
  const { browser, page, errors } = await open({ width: 320, height: 240 }, true, { init }), bad = [];
  const r = await page.evaluate(() => { const put = (...a) => () => { window.__pad = a.length ? window.__mk(...a) : null; }, go = (...todo) => { window.__pad = null; const q = window.__swim(todo); window.__pad = null; return q; };
    return { idle: go([12, put([0, 0])]), right: go([12, put([1, 0])]), fwd: go([12, put([0, -1])]), small: go([12, put([.08, .05, .08, .05])]), fast: go([12, put([1, 0], [4])]), look: go([12, put([0, 0, 1, 0])]), up: go([12, put([0, 0], [0])]), down: go([12, put([0, 0], [1])]),
      cam: go([12, put([0, 0])], [200, put([0, 0], [3])]), held: go([12, put([0, 0], [3])]), pulled: go([12, put([1, 0])], [200, put()]) }; });
  const { idle, right } = r, ok = (c, text) => c || bad.push(text), dx = q => q.x - idle.x;
  ok(dx(right) > 2 && Math.abs(right.z - idle.z) < .01, "Stick nach rechts"); ok(r.fwd.z - idle.z < -2, "Stick nach vorn"); ok(Math.hypot(dx(r.small), r.small.z - idle.z) < .001 && r.small.yaw === idle.yaw, "Ruhezone"); ok(dx(r.fast) > 1.4 * dx(right), "Schneller mit LB");
  ok(Math.abs(r.look.yaw - idle.yaw) > 1, "rechter Stick dreht den Blick"); ok(r.up.y > idle.y + 1, "A steigt"); ok(r.down.y < idle.y - 1, "B sinkt"); ok(r.cam.view !== idle.view, "Y wechselt die Kamera"); ok(r.held.view === idle.view, "beim Verbinden gehaltene Taste loest aus"); ok(dx(r.pulled) > .1 && dx(r.pulled) < .6 * dx(right), "nach dem Abziehen Stillstand");
  report("P1", !bad.length && !errors.length, bad.length || errors.length ? `stimmt nicht: ${[...bad, ...errors.slice(0, 1)].join(", ")}` : `Weg nach rechts ${dx(right).toFixed(2)} m, mit LB ${dx(r.fast).toFixed(2)} m, abgezogen ${dx(r.pulled).toFixed(2)} m, Ruhezone still`);
  await browser.close();
}

async function padEverywhere() {
  const init = `window.__pad = { connected: true, mapping: "standard", index: 0, id: "Test", axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, touched: false, value: 0 })) }; navigator.getGamepads = () => [window.__pad]; document.hasFocus = () => true;`;
  const { browser, page, errors } = await open({ width: 1100, height: 800 }, true, { init }), bad = [], ok = (c, text) => c || bad.push(text);
  const r = await page.evaluate(() => {
    const A = window.NiginWaterStudio, v = window.__v, $ = id => document.getElementById(id), run = (ms, step = 16) => { for (let t = 0; t < ms; t += step) v.frame(v.now() + step); };
    const look = () => { const s = A.getState(), a = document.activeElement; return { yaw: s.yaw, pitch: s.pitch, r: s.radius, cam: s.camera, scene: s.scene, play: s.playing, dive: A.getSwim().active, y: A.getSwim().position[1], open: !$("sidebar").classList.contains("closed"), menu: A.getMenuOpen(), id: a.id, tab: a.dataset?.tab, value: a.type === "range" ? +a.value : null, range: a.type === "range", wave: s.wave, ring: A.rippleAPI.energy() }; };
    const press = (i, ms = 64) => { window.__pad.buttons[i] = { pressed: true, touched: true, value: 1 }; run(ms); window.__pad.buttons[i] = { pressed: false, touched: false, value: 0 }; run(64); return look(); };
    const stick = (i, x, ms = 400) => { window.__pad.axes[i] = x; run(ms); window.__pad.axes[i] = 0; run(32); return look(); };
    run(64); const o = { start: look(), left: stick(0, 1), right: stick(3, -1), near: press(7, 400), far: press(6, 800), cam: press(3), ring: press(2), next: press(5), prev: press(4), play: press(0), stop: press(0), open: press(9) };
    for (let i = 0; i < 40 && !look().range; i++) press(13); o.slider = look(); o.more = press(15); o.less = press(14); o.held = (() => { let n = 0; const count = () => n++; document.addEventListener("focusin", count); press(13, 1200); document.removeEventListener("focusin", count); return n; })();
    o.tab = press(5); o.close = press(1); o.dive = press(8); o.still = [look().y, press(9), press(0, 400)]; o.shut = press(9); o.rise = press(0, 400); o.turn = press(15, 400); o.hint = document.querySelector("#swimCollect kbd").dataset.k; o.back = press(8); o.win = press(11); o.pick = press(13); o.gone = press(1);
    return o; });
  ok(Math.abs(r.left.yaw - r.start.yaw) > .3, "linker Stick dreht nicht"); ok(r.right.pitch > r.left.pitch + .2, "rechter Stick hebt die Kamera nicht"); ok(r.near.r < r.right.r * .75 && r.far.r > r.near.r * 1.5, "Zoom mit den Schultertasten"); ok(r.cam.cam === "cinema", "Y waehlt keine Kamera"); ok(r.ring.ring > r.cam.ring, "X setzt keinen Ring");
  ok(r.next.scene !== r.start.scene && r.prev.scene === r.start.scene, "LB und RB wechseln die Stimmung nicht"); ok(r.play.play && !r.stop.play, "A schaltet Play nicht um"); ok(r.open.open && r.open.tab, "Start oeffnet die Einstellungen nicht oder ohne Fokus");
  ok(r.slider.range && r.more.value > r.slider.value && r.less.value === r.slider.value, "Regler lassen sich nicht verstellen"); ok(r.held >= 5 && r.held <= 10, `gehaltenes Steuerkreuz geht in 1,2 s ${r.held} Schritte weit`); ok(r.tab.tab && r.tab.tab !== r.open.tab, "RB wechselt den Reiter nicht"); ok(!r.close.open, "B schliesst die Einstellungen nicht");
  ok(r.dive.dive && !r.back.dive, "Ansicht-Knopf taucht nicht ein und auf"); ok(r.still[1].open && Math.abs(r.still[2].y - r.still[1].y) < .3 && !r.shut.open, "A schwimmt bei offenen Einstellungen"); ok(r.rise.y > r.shut.y + .5, "A steigt nicht"); ok(Math.abs(r.turn.yaw - r.rise.yaw) > .3, "Steuerkreuz dreht den Blick nicht"); ok(r.win.menu && r.pick.menu && r.pick.id !== r.win.id && !r.gone.menu, "Fenster-Menue mit dem Gamepad"); ok(r.hint === "X", `Hinweis am Knopf zeigt ${r.hint} statt X`);
  report("P2", !bad.length && !errors.length, bad.length || errors.length ? `stimmt nicht: ${[...bad, ...errors.slice(0, 1)].join(", ")}` : `Kamera, Zoom, Ring, Stimmung, Play, Tauchen und Einstellungen gehen mit dem Gamepad, Regler ${r.slider.id} ${r.slider.value} auf ${r.more.value}`);
  await browser.close();
}

async function padMap() {
  const init = `window.__pad = { connected: true, mapping: "standard", index: 0, id: "Xbox Wireless Controller (STANDARD GAMEPAD Vendor: 045e Product: 0b13)", axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, touched: false, value: 0 })) }; navigator.getGamepads = () => [window.__pad]; document.hasFocus = () => true;`;
  const { browser, page, errors } = await open({ width: 1100, height: 800 }, true, { init }), bad = [], ok = (c, text) => c || bad.push(text);
  const r = await page.evaluate(() => {
    const A = window.NiginWaterStudio, v = window.__v, $ = id => document.getElementById(id), run = (ms, step = 16) => { for (let t = 0; t < ms; t += step) v.frame(v.now() + step); }, set = (i, on) => { window.__pad.buttons[i] = { pressed: on, touched: on, value: +on }; };
    const press = (i, ms = 32) => { set(i, true); run(ms); set(i, false); run(32); }, pads = () => A.getControls().pads, btn = a => document.querySelector(`[data-pad=${a}]`), key = (code, k) => document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { code, key: k, bubbles: true, cancelable: true })), open = () => !$("sidebar").classList.contains("closed");
    const bind = (a, i) => { btn(a).click(); press(i); return $("padNote").textContent; }, look = () => { const s = A.getState(), w = A.getSwim(); return { play: s.playing, dive: w.active, p: w.position, yaw: s.yaw, pitch: s.pitch, ring: A.rippleAPI.energy(), scene: s.scene }; };
    run(64); $("togglePanel").click(); document.querySelector("[data-tab=camera]").click(); run(64); const o = { start: pads(), label: btn("dive").textContent };
    // Alle Aktionen auf alle Knoepfe, immer vom Standard aus: nichts doppelt am selben Ort, nichts verloren
    const place = { up: "t", down: "t", fast: "t", lookLeft: "t", lookRight: "t", lookUp: "t", lookDown: "t", rise: "t", near: "o", far: "o", play: "o", prev: "o", next: "o", view: "b", act: "b", dive: "b", panel: "b", windows: "b" }, names = Object.keys(place), same = (a, b) => place[a] === "b" || place[b] === "b" || place[a] === place[b];
    const clash = q => names.some((a, i) => names.some((b, j) => j > i && q[a] >= 0 && q[a] === q[b] && same(a, b))); o.names = names.sort().join() === Object.keys(o.start).sort().join(); o.wrong = []; o.tried = 0;
    for (const a of names) for (let i = 0; i < 16; i++) { $("padReset").click(); bind(a, i); const q = pads(), none = names.filter(k => q[k] < 0).length; empty = o.start[a] >= 0 ? 2 : 1; o.tried++; if (q[a] !== i || clash(q) || none !== empty) o.wrong.push(a + i); }
    $("padReset").click(); o.reset = JSON.stringify(pads()) === JSON.stringify(o.start);
    o.note = bind("up", 2); o.moved = pads(); btn("down").click(); key("Escape", "Escape"); o.esc = [JSON.stringify(pads()) === JSON.stringify(o.moved), open(), $("padNote").textContent]; btn("windows").click(); key("Delete", "Delete"); o.empty = [pads().windows, btn("windows").textContent];
    // Mit dem Gamepad selbst: A waehlt den Platz, das noch gehaltene A zaehlt nicht als neuer Knopf
    btn("next").focus(); set(0, true); run(200); o.held = [pads().next, btn("next").classList.contains("asking")]; set(0, false); run(32); press(10); o.byPad = [pads().next, open()];
    bind("panel", 0); btn("near").focus(); press(0); o.safe = [open(), btn("near").classList.contains("asking")]; press(6); press(1); o.closed = !open(); btn("next").click(); press(3); o.shutAsk = pads().next; $("togglePanel").click(); run(32); bind("panel", 9);
    // Wer nur mit Gamepad spielt, behaelt immer einen Weg in die Einstellungen, auch wenn schon alle Knoepfe belegt sind
    $("padReset").click(); bind("lookUp", 9); bind("lookDown", 11); o.kept = [pads().panel, pads().windows]; $("padReset").click(); bind("up", 10); bind("fast", 13); bind("lookUp", 9); const full = pads(); o.no = [full.panel, bind("lookDown", 11), JSON.stringify(pads()) === JSON.stringify(full)]; btn("windows").click(); key("Delete", "Delete"); o.no2 = pads().windows;
    // Knoepfe des Menues wirken nicht zugleich im Spiel, auch nicht nach dem Schliessen, bis sie losgelassen sind
    const dist = () => A.getState().radius; $("padReset").click(); bind("near", 0); bind("far", 1); $("swapSticks").focus(); const z0 = dist(); set(0, true); run(400); const z1 = dist(); set(0, false); run(32); if ($("swapSticks").checked) $("swapSticks").click(); set(1, true); run(400); const z2 = dist(), shut = !open(); set(1, false); run(32); press(1, 300); o.zoom = [z1 - z0, z2 - z1, shut, dist() - z2]; $("togglePanel").click(); run(32); $("padReset").click(); bind("up", 2); bind("next", 10); $("togglePanel").click(); run(32);
    A.pause(); const w0 = look(); press(2); const w1 = look(); press(2); o.over = [w0.play, w1.play]; const w2 = look(); press(pads().act); o.ring = look().ring > w2.ring; press(10); o.scene = look().scene !== w2.scene;
    press(8); run(400); $("togglePanel").click(); run(64); const m0 = look(); set(2, true); run(400); o.menuUp = look().p[1] - m0.p[1]; set(2, false); run(64); const s0 = look(); set(1, true); run(400); const s1 = look(); o.sink = [!open(), s0.p[1] - s1.p[1]]; set(1, false); run(32); const d0 = look(); press(2, 500); const d1 = look(); o.dive = [d0.dive, d1.p[1] - d0.p[1]]; o.hint = document.querySelector("#swimUp kbd").dataset.k; $("swapSticks").click(); const go = i => { const a = look(); window.__pad.axes[i] = 1; run(500); window.__pad.axes[i] = 0; const b = look(); run(300); return [Math.hypot(b.p[0] - a.p[0], b.p[2] - a.p[2]), Math.abs(b.yaw - a.yaw)]; }; o.sticks = [go(2), go(0), $("hintSwim").textContent];
    $("togglePanel").click(); run(32); bind("lookUp", 13); $("togglePanel").click(); run(32); const e0 = look(); press(13, 300); o.lift = look().pitch - e0.pitch;
    window.__pad.id = "DualSense Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 0ce6)"; run(32); o.sony = [btn("act").textContent, btn("dive").textContent, $("padOk").textContent]; window.__pad.id = "057e-2009-Pro Controller"; run(32); o.nin = [$("padOk").textContent, $("padBack").textContent]; o.aria = btn("up").getAttribute("aria-label"); return o; });
  ok(r.names, "Aktionen"); ok(r.tried === 288 && !r.wrong.length, `falsch belegt: ${r.wrong.slice(0, 6)} (${r.wrong.length} von ${r.tried})`); ok(r.reset, "Standard kommt nicht zurueck"); ok(r.moved.up === 2 && r.moved.act === 0 && r.moved.play === 2 && /Mitgetauscht.*sammeln.*Play/.test(r.note), `Tausch: ${JSON.stringify(r.moved)} ${r.note}`);
  ok(r.esc[0] && r.esc[1] && /Nichts/.test(r.esc[2]), `Esc: ${r.esc}`); ok(r.empty[0] === -1 && r.empty[1] === "–", "Entf leert nicht"); ok(r.held[0] === 5 && r.held[1], "gehaltenes A wird gleich vergeben"); ok(r.byPad[0] === 10 && r.byPad[1], "Belegen mit dem Gamepad"); ok(r.safe[0] && r.safe[1] && r.closed, "Einstellungen auf A: Menue nicht mehr bedienbar");
  ok(r.shutAsk === 10, `bei geschlossenen Einstellungen belegt: ${r.shutAsk}`); ok(r.kept.join() === "10,13" && r.no[0] === -1 && /geht nicht/.test(r.no[1]) && r.no[2] && r.no2 === 11, `Weg in die Einstellungen: ${JSON.stringify([r.kept, r.no, r.no2])}`); ok(r.zoom[0] === 0 && r.zoom[1] === 0 && r.zoom[2] && r.zoom[3] > .5, `Zoom auf A und B: ${r.zoom}`); ok(r.sink[0] && Math.abs(r.sink[1]) < .02, `B schliesst und sinkt: ${r.sink}`); ok(Math.abs(r.menuUp) < .02, `Aufwaerts auf X wirkt bei offenen Einstellungen: ${r.menuUp}`);
  ok(!r.over[0] && r.over[1] && r.ring && r.scene, `ueber Wasser: ${JSON.stringify([r.over, r.ring, r.scene])}`); ok(r.dive[0] && r.dive[1] > .5 && r.hint === "X", `im Tauchgang: ${r.dive} ${r.hint}`); ok(r.sticks[0][0] > .3 && r.sticks[0][1] < .01 && r.sticks[1][1] > .3 && r.sticks[1][0] < r.sticks[0][0] && /R-Stick/.test(r.sticks[2]), `Sticks: ${JSON.stringify(r.sticks)}`); ok(r.lift > .15, `Blick nach oben: ${r.lift}`);
  ok(r.label === "Ansicht ⧉" && r.sony.join() === "Kreuz ✕,Create,Kreuz ✕" && r.nin.join() === "B,A" && /^Aufwärts: Y\. Ändern$/.test(r.aria), `Aufdruck: ${r.label} ${r.sony} ${r.nin} ${r.aria}`);
  report("P3", !bad.length && !errors.length, bad.length || errors.length ? `stimmt nicht: ${[...bad, ...errors.slice(0, 1)].join(" | ")}` : `${r.tried} Belegungen ohne Doppelung, Tausch ueber drei Aktionen, Menue bleibt erreichbar und bedienbar, Sticks tauschen, Aufdruck fuer drei Hersteller`);
  await browser.close();
}

async function keymap() {
  const { browser, page, errors } = await open({ width: 1000, height: 760 }, false, { flat: true }), bad = [], ok = (c, text) => c || bad.push(text), key = page.keyboard;
  const field = (a, slot = 0) => page.locator(`.keybtn[data-act="${a}"][data-slot="${slot}"]`), note = () => page.textContent("#keyNote"), binds = () => page.evaluate(() => window.NiginWaterStudio.getControls().binds), text = (a, slot) => field(a, slot).textContent();
  const set = async (a, k, slot = 0) => { await field(a, slot).click(); await key.press(k); await page.waitForTimeout(60); };
  await page.click("#togglePanel"); await page.click("[data-tab=camera]"); const before = await page.$$eval(".keybtn[data-act]", list => list.map(b => [b.textContent.trim(), b.getAttribute("aria-label")]));
  // Vorher stand hier in einem Schwesterprojekt nichts, bis jemand die erste Taste aenderte.
  ok(before.length >= 44 && before.every(([t, l]) => t && /Taste: .+ Ändern$/.test(l)), "leere Beschriftung vor der ersten Aenderung"); ok(await text("up") === "Leertaste" && await text("forward") === "W" && await text("dive", 1) === "–", "falsche Beschriftung im Auslieferungszustand");
  await set("act", "g"); ok((await binds()).act[0] === "KeyG" && await text("act") === "G" && /liegt jetzt auf G/.test(await note()), "neue Taste nicht uebernommen");
  await set("act", "Space"); let b = await binds(); ok(b.act[0] === "Space" && b.up[0] === "KeyG" && b.play[0] === "KeyG" && /Getauscht/.test(await note()), `Tausch: ${b.act} ${b.up} ${b.play}`); ok(await page.evaluate(() => document.activeElement.dataset.act === "act" && !document.querySelector(".asking")), "die neue Leertaste loest den Knopf gleich wieder aus");
  await set("fast", "Escape"); ok((await binds()).fast[0] === "KeyQ" && await page.isVisible("#keyMap"), "Esc bricht nicht ab oder schliesst die Einstellungen"); await set("fast", "F5"); ok((await binds()).fast[0] === "KeyQ" && /Browser/.test(await note()), "F5 angenommen"); await key.press("Delete"); ok((await binds()).fast[0] === "" && await text("fast") === "–", "Entf leert nicht");
  await field("sound").click(); await key.press("Tab"); ok((await binds()).sound[0] === "KeyT" && await page.evaluate(() => document.activeElement.dataset.act === "sound" && document.activeElement.dataset.slot === "1" && !document.querySelector(".asking")), "Tab haelt im Feld fest");
  // Hinweise im Spiel folgen, und die Taste tut, was dort steht
  await page.click("#hidePanel"); await page.click("#startDive"); await page.waitForTimeout(200); const y0 = await page.evaluate(() => window.NiginWaterStudio.getSwim().position[1]); await key.press("g", { delay: 500 }); await rises(page, y0);
  const dive = await page.evaluate(() => ({ y: window.NiginWaterStudio.getSwim().position[1], kbd: [...document.querySelectorAll(".action kbd")].map(k => k.dataset.k).join(), aria: document.getElementById("swimUp").getAttribute("aria-keyshortcuts"), toast: document.getElementById("toast").textContent }));
  ok(dive.y > y0 + .15, "umbelegte Taste steigt nicht"); ok(dive.kbd.startsWith("G,") && dive.kbd.includes("Leertaste") && dive.aria === "G", `Hinweise auf den Knoepfen: ${dive.kbd}`); await key.press("Space"); await page.waitForTimeout(80); ok(/entfernt|Lichtkern/.test(await page.textContent("#toast")), "umbelegte Leertaste sammelt nicht");
  await page.click("#swimReturn"); await page.click("#togglePanel"); await page.click("#keyReset"); b = await binds(); ok(b.act[0] === "KeyE" && b.up[0] === "Space" && b.fast[0] === "KeyQ", "Standard kommt nicht zurueck");
  // Franzoesische Tastatur: Wo in Deutschland W liegt, liegt dort Z. Es zaehlt die Lage, angezeigt wird das Zeichen.
  await page.evaluate(() => { document.activeElement.blur(); for (const type of ["keydown", "keyup"]) document.body.dispatchEvent(new KeyboardEvent(type, { code: "KeyW", key: "z", bubbles: true, cancelable: true })); }); ok(await text("forward") === "Z", "Beschriftung lernt die Tastatur nicht");
  // Ohne Buchstabenkuerzel (WCAG 2.1.4) bleiben Pfeile, Leertaste und Esc
  await page.uncheck("#keyLetters"); await page.click("#hidePanel"); const state = () => page.evaluate(() => { const s = window.NiginWaterStudio.getState(); return [s.camera, s.playing, window.NiginWaterStudio.getMenuOpen(), window.NiginWaterStudio.getSwim().active, s.radius.toFixed(3), document.getElementById("sidebar").classList.contains("closed")].join(); });
  await page.evaluate(() => document.activeElement.blur()); const was = await state(); for (const k of ["v", "h", "c", "2", "w", "e", "t", "f"]) await key.press(k, { delay: 40 }); ok(await state() === was, "Buchstaben wirken trotz Schalter"); const yaw = () => page.evaluate(() => window.NiginWaterStudio.getState().yaw), a = await yaw(); await key.press("ArrowRight", { delay: 150 }); await page.waitForTimeout(60); ok(await yaw() < a - .05, "Pfeile wirken ohne Buchstabenkuerzel nicht"); await key.press("Space"); ok(await state() !== was, "Leertaste wirkt ohne Buchstabenkuerzel nicht");
  report("U1", !bad.length && !errors.length, bad.length || errors.length ? `stimmt nicht: ${[...bad, ...errors.slice(0, 1)].join(" | ")}` : `${before.length} Tastenfelder beschriftet, Tausch, Leeren, Abbruch und Standard richtig, Hinweise folgen, Buchstaben abschaltbar`);
  await browser.close();
}

async function keyboardOnly() {
  const bad = [], ok = (c, text) => c || bad.push(text);
  { const { browser, page, errors } = await open({ width: 640, height: 480 }, true);
    // Virtuelle Uhr: 40 ms Druck muessen bei jedem Bildabstand und jeder Lage gleich weit drehen
    const r = await page.evaluate(() => { const A = window.NiginWaterStudio, v = window.__v, out = [], el = document.body, turn = (code, ms, gap, at) => { const t0 = v.now() + 1000; v.frame(t0); const a = A.getState(); v.fire(el, "keydown", { code, key: "x" }, t0 + at); let t = t0; for (; t + gap <= t0 + at + ms; ) v.frame(t += gap); v.fire(el, "keyup", { code, key: "x" }, t0 + at + ms); for (let k = 0; k < 3; k++) v.frame(t += gap); const b = A.getState(); return [b.yaw - a.yaw, b.pitch - a.pitch, Math.log(b.radius / a.radius), b.camera]; };
      A.pause(); for (const gap of [16, 50, 100]) for (const at of [1, 20, 45]) out.push(turn("ArrowLeft", 40, gap, at)[0]);
      return { out, right: turn("ArrowRight", 200, 16, 1), up: turn("PageUp", 200, 16, 1), down: turn("PageDown", 100, 16, 1), near: turn("KeyW", 300, 16, 1), far: turn("ArrowDown", 300, 16, 1) }; });
    const spread = Math.max(...r.out) / Math.min(...r.out) - 1; ok(r.out.every(d => d > 0) && spread < .001, `kurzer Druck dreht je nach Bildlage verschieden weit (${(spread * 100).toFixed(0)} %)`);
    ok(Math.abs(r.right[0] + .3) < .01 && r.right[3] === "", `Pfeil rechts dreht ${r.right[0].toFixed(2)}`); ok(r.up[1] > .2 && r.down[1] < -.08, "Kamerahoehe"); ok(Math.abs(r.near[2] + .27) < .01 && Math.abs(r.far[2] - .27) < .01, `Zoom ${r.near[2].toFixed(2)} ${r.far[2].toFixed(2)}`); if (errors.length) bad.push(errors[0]); await browser.close(); }
  const { browser, page, errors } = await open({ width: 1000, height: 700 }, false, { flat: true }), key = page.keyboard, get = () => page.evaluate(() => { const s = window.NiginWaterStudio.getState(), a = document.activeElement; return { cam: s.camera, ring: window.NiginWaterStudio.rippleAPI.energy(), dive: window.NiginWaterStudio.getSwim().active, menu: window.NiginWaterStudio.getMenuOpen(), open: !document.getElementById("sidebar").classList.contains("closed"), tab: a.getAttribute("role") === "tab", body: a === document.body }; });
  const cams = []; for (const k of ["2", "3", "4", "1", "c", "c"]) { await key.press(k); cams.push((await get()).cam); } ok(cams.join() === "surface,bird,top,cinema,surface,bird", `Kameras: ${cams}`);
  const e0 = (await get()).ring; await key.press("e"); ok((await get()).ring > e0, "E setzt keinen Ring"); await key.press("h"); ok((q => q.open && q.tab)(await get()), "H oeffnet die Einstellungen nicht mit Fokus"); await key.press("h"); ok((q => !q.open && q.body)(await get()), "H schliesst nicht"); await key.press("v"); ok((await get()).menu, "V oeffnet das Menue nicht"); await key.press("v"); ok(!(await get()).menu, "V schliesst das Menue nicht");
  await key.press("h"); await key.press("ArrowRight"); await page.waitForTimeout(60); const c0 = await page.evaluate(() => window.NiginWaterStudio.getState().yaw); await key.press("ArrowRight", { delay: 80 }); await page.waitForTimeout(60); ok(await page.evaluate(() => window.NiginWaterStudio.getState().yaw) === c0, "Pfeile in den Reitern drehen auch die Kamera"); await key.press("h"); await key.press("f"); await page.waitForTimeout(100); ok((await get()).dive, "F taucht nicht ein"); await key.press("f"); await page.waitForTimeout(100); ok(!(await get()).dive, "F taucht nicht auf");
  // In der Pause: Ruht das Bild, wird sparsam gezeichnet, beim Drehen in voller Rate. Voll heisst: fast jedes Bild, das der Browser
  // in dieser Zeit anbietet. Eine feste Zahl je Sekunde haenge vom Rechner ab (WebKit in der CI: 11 bis 14).
  const rate = await page.evaluate(async () => { let ticks = 0; const count = () => { ticks++; requestAnimationFrame(count); }; requestAnimationFrame(count); const A = window.NiginWaterStudio, wait = ms => new Promise(f => setTimeout(f, ms)), n = () => A.getMetrics().renderedFrames; A.pause(); await wait(300); const a = n(); await wait(1000); const b = n(), t0 = ticks; document.body.dispatchEvent(new KeyboardEvent("keydown", { code: "ArrowLeft", key: "ArrowLeft", bubbles: true })); await wait(1000); document.body.dispatchEvent(new KeyboardEvent("keyup", { code: "ArrowLeft", key: "ArrowLeft", bubbles: true })); return [b - a, n() - b, ticks - t0]; });
  ok(rate[0] <= 6 && rate[2] > 0 && rate[1] >= .7 * rate[2], `Bilder in der Pause: ruhig ${rate[0]}, beim Drehen ${rate[1]} von ${rate[2]} je Sekunde`); if (errors.length) bad.push(errors[0]);
  report("U2", !bad.length, bad.length ? `stimmt nicht: ${bad.join(" | ")}` : `Drehen, Hoehe, Zoom, Ring, vier Kameras, Menues und Tauchen nur mit Tasten; kurzer Druck auf 0,1 % genau, Pause ${rate[0]} und beim Drehen ${rate[1]} von ${rate[2]} moeglichen Bildern je Sekunde`);
  await browser.close();
}

async function controlSave() {
  const { browser, page, errors } = await open({ width: 900, height: 600 }, false, { flat: true }), bad = [], ok = (c, text) => c || bad.push(text);
  const r = await page.evaluate(() => { const A = window.NiginWaterStudio, $ = id => document.getElementById(id), put = (id, v) => { const e = $(id); if (typeof v === "boolean") e.checked = v; else e.value = v; e.dispatchEvent(new Event(typeof v === "boolean" ? "change" : "input", { bubbles: true })); };
    const key = (a, slot, code, k) => { document.querySelector(`.keybtn[data-act=${a}][data-slot="${slot}"]`).click(); document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { code, key: k, bubbles: true, cancelable: true })); };
    const now = () => JSON.stringify([A.getControls().binds, A.getControls().pads, A.getControls().swapSticks, ["lookX", "lookY", "ctlSize"].map(id => +$(id).value), ["invertX", "invertY", "latchKeys", "swapSides", "keyLetters", "bigText"].map(id => $(id).checked), document.querySelector("[data-dead].active")?.dataset.dead]);
    const plain = JSON.parse(A.exportSave()), start = now(); key("act", 0, "KeyG", "g"); key("up", 1, "Enter", "Enter"); put("lookX", 150); put("invertY", true); put("latchKeys", true); put("ctlSize", 115); put("keyLetters", false); document.querySelector("[data-dead=calm]")?.click(); const own = now(), save = A.exportSave(), data = JSON.parse(save);
    const old = A.importSave(plain), kept = now(); $("keyReset").click(); for (const [id, v] of [["lookX", 100], ["invertY", false], ["latchKeys", false], ["ctlSize", 100], ["keyLetters", true]]) put(id, v); document.querySelector("[data-dead=normal]").click(); const again = JSON.parse(A.exportSave()), reset = now(); const loaded = A.importSave(save), back = now();
    const forged = [], T = (name, f) => { const q = structuredClone(data); f(q, q.controls); const was = now(); if (A.importSave(q)) forged.push(name); else if (now() !== was) forged.push(name + " halb uebernommen"); };
    T("Taste doppelt", (q, c) => { c.keys.sound = ["KeyG", ""]; }); T("fremde Aktion", (q, c) => { c.keys.hack = ["KeyX", ""]; }); T("fremde Taste", (q, c) => { c.keys.act = ["Escape", ""]; }); T("Tab", (q, c) => { c.keys.act = ["Tab", ""]; }); T("drei Plaetze", (q, c) => { c.keys.act = ["KeyG", "", ""]; }); T("Zahl als Taste", (q, c) => { c.keys.act = [71, ""]; }); T("__proto__", (q, c) => { c.keys = JSON.parse('{"__proto__":["KeyG",""],"constructor":["KeyX",""]}'); });
    T("Empfindlichkeit 5000", (q, c) => { c.lookX = 5000; }); T("Empfindlichkeit als Text", (q, c) => { c.lookX = "150"; }); T("Schalter als Zahl", (q, c) => { c.invertY = 1; }); T("Ruhezone", (q, c) => { c.dead = "toString"; }); T("Feld zu viel", (q, c) => { c.extra = 1; }); T("Feld fehlt", (q, c) => { delete c.swapSides; }); T("ohne Steuerung", q => { delete q.controls; }); T("Fassung 1 mit Steuerung", q => { q.version = 1; }); T("Fassung 3", q => { q.version = 3; }); T("Welt ungueltig", q => { q.state.wave = 9; });
    // Gamepad geaendert: Fassung 3, sonst nichts
    const pad = q => ({ kind: data.kind, version: 3, controls: { ...data.controls, keys: {}, pads: { up: 5, ...q }, swapSticks: true }, state: data.state }), padBad = [["Knopf doppelt", { down: 5 }], ["Knopf doppelt ueber beide Orte", { act: 0 }], ["Knopf 16", { up: 16 }], ["Knopf als Text", { up: "5" }], ["fremde Aktion am Gamepad", { hack: 3 }], ["halber Knopf", { up: 1.5 }], ["kein Weg in die Einstellungen", { panel: -1, windows: -1 }]].filter(([, q]) => { const was = now(); return A.importSave(pad(q)) || now() !== was; }).map(([n]) => n);
    const padIn = A.importSave(pad({})), c3 = A.getControls(), s3 = JSON.parse(A.exportSave()), was3 = now(), v2 = A.importSave(save), after2 = A.getControls(), in3 = A.importSave(s3) && now() === was3, lone = structuredClone(s3); delete lone.controls.swapSticks; if (A.importSave(lone)) padBad.push("ohne Sticks"); if (A.importSave({ ...s3, version: 2 })) padBad.push("Fassung 2 mit Gamepad");
    return { pad: { padBad, padIn, got: [c3.pads?.up, c3.pads?.down, c3.swapSticks], v3: [s3.version, JSON.stringify(s3.controls.pads)], v2, clean: [after2.pads?.up, after2.swapSticks], in3 }, v: [plain.version, data.version, again.version], none: !("controls" in plain) && !("controls" in again), changed: own !== start, old, kept: kept === own, reset: reset === start, loaded, back: back === own, forged, size: save.length, diff: Object.keys(data.controls?.keys ?? {}) }; });
  ok(r.v.join() === "1,2,1" && r.none, `Fassungen ${r.v}`); ok(r.changed && r.diff.sort().join() === "act,up", `gesichert: ${r.diff}`); ok(r.old && r.kept, "alter Spielstand aendert die Steuerung"); ok(r.reset, "Standard nicht erreicht"); ok(r.loaded && r.back, "Steuerung kommt nicht vollstaendig zurueck"); ok(!r.forged.length, `angenommen: ${r.forged.join(", ")}`); ok(r.size < 16000, `Datei zu gross: ${r.size}`); const g = r.pad; ok(!g.padBad.length && g.padIn && g.got.join() === "5,1,true" && g.v3.join() === '3,{"up":5}' && g.v2 && g.clean.join() === "0,false" && g.in3, `Gamepad im Spielstand: ${JSON.stringify(g)}`);
  report("S2", !bad.length && !errors.length, bad.length || errors.length ? `stimmt nicht: ${[...bad, ...errors.slice(0, 1)].join(" | ")}` : `Steuerung vollstaendig zurueck (${r.size} Zeichen), ohne Aenderung weiter Fassung 1, Gamepad in Fassung 3, 26 Faelschungen abgelehnt`);
  await browser.close();
}

async function tasks() {
  // Eigene Bildschleife: Aufgabe und Spiel laufen nebeneinander, beide an der virtuellen Uhr
  const init = `{ const wait = new Map(); let id = 0; window.requestAnimationFrame = f => { wait.set(++id, f); return id; }; window.cancelAnimationFrame = k => wait.delete(k); window.__v.frame = t => { window.__v.to(t); const list = [...wait.values()]; wait.clear(); for (const f of list) f(t); }; }`;
  const { browser, page, errors } = await open({ width: 1100, height: 800 }, true, { init }), bad = [], ok = (c, text) => c || bad.push(text);
  const r = await page.evaluate(() => { const A = window.NiginWaterStudio, v = window.__v, $ = id => document.getElementById(id), out = { waves: [], rings: [] }, world = () => JSON.stringify([A.exportSave(), A.getShallow?.().mass]);
    document.getElementById("hydroQuick").click(); A.pause(); const was = world();
    const go = (id, nr, guess) => { A.openTask(id, nr); if (typeof guess === "number") { const g = $("taskGuess"); g.value = guess; g.dispatchEvent(new Event("input", { bubbles: true })); } else { const c = document.querySelector(`#taskChoice input[value=${guess}]`); c.checked = true; c.dispatchEvent(new Event("change", { bubbles: true })); }
      $("taskRun").click(); for (let i = 0; i < 4000 && A.getTask().phase !== "done"; i++) v.frame(v.now() + 40); return { ...A.getTask(), head: $("taskNote").textContent, rows: [...document.querySelectorAll("#taskRows tr")].map(t => t.textContent).join(" | "), why: $("taskWhy").textContent }; };
    A.openTask("wave", 0); $("taskRun").click(); out.first = [A.getTask().phase, $("taskNote").textContent, document.activeElement.id];
    for (const nr of [0, 1, 2]) out.waves.push([go("wave", nr, 14), go("wave", nr, .5)]); out.hit = go("wave", 0, Math.round(out.waves[0][0].values.hit * 10) / 10);
    out.rock = ["A", "B", "C"].map(k => go("rock", 0, k)); for (const [nr, a, b] of [[0, 3.5, -4], [1, 0, -8], [2, 11, 6]]) out.rings.push([go("ring", nr, a), go("ring", nr, b)]); out.again = go("ring", 0, -4); out.danger = ["A", "B", "C", "D"].map(k => go("danger", 0, k)); out.weir = [[0, 2], [1, 1.5], [2, 3]].map(([nr, g]) => [go("weir", nr, g), go("weir", nr, [2.8, 1.8, 5.2][nr])]); out.stau = [[0, 40], [1, 80], [2, 60]].map(([nr, g]) => [go("stau", nr, g), go("stau", nr, [80, 40, 133][nr])]); A.openTask("rock", 0); out.back = go("rock", 0, "B"); out.same = world() === was;
    // Gegenrechnung auf feinerem Gitter (48 statt 32 Felder) mit eigener Verfolgung der Ringe
    const f = new window.NiginShallowFlow({ grid: 48 }); f.setManning(.027); f.configureTerrain("river"); f.resetBoundaries(); f.setBoundary("west", "stage", .35); f.setBoundary("east", "outflow"); f.seedCurrent(.35, 0); const at = (x, z) => { const q = f.sample(x, z); return q && !q.solid ? [q.vx, q.vz] : [0, 0]; }, mean = { A: 0, B: 0, C: 0 }, spot = { A: [4.5, -9], B: [11, -2.5], C: [18, -9] };
    const paths = [[-4, 3.7], [-8, -.1], [6, 10.8]].map(([z, goal]) => ({ x: -4, z, goal, near: 99 })); for (let i = 0; i < 2700; i++) { f.step(1 / 60); if (i >= 600 && i < 1200) for (const k in spot) mean[k] += Math.hypot(...at(...spot[k])) / 600; if (i >= 1200) for (const p of paths) { const [a, b] = at(p.x, p.z); p.x += a / 60; p.z += b / 60; p.near = Math.min(p.near, Math.hypot(p.x - 11, p.z - p.goal)); } } out.fine = { mean, near: paths.map(p => p.near) }; return out; });
  // Unabhaengig vom Spiel: Dammbruch ueber die Rankine-Hugoniot-Beziehung, geloest nach der Wellengeschwindigkeit S statt nach der Tiefe
  const front = (hl, hr, g = 9.81) => { const c = Math.sqrt(g * hr); let lo = c, hi = 3 * Math.sqrt(g * hl); for (let i = 0; i < 80; i++) { const S = (lo + hi) / 2, h = hr / 2 * (Math.sqrt(1 + 8 * S * S / (c * c)) - 1), u = S * (1 - hr / h); u + 2 * Math.sqrt(g * h) < 2 * Math.sqrt(g * hl) ? lo = S : hi = S; } return lo; };
  const waves = [[2.78, 1.62, 15.75], [1.4, .6, 15.75], [2.78, 1.62, 9.75]], off = waves.map(([a, b, x], i) => r.waves[i][0].values.hit / (x / front(a, b)) - 1); ok(r.first[0] !== "run" && /Erst vorhersagen/.test(r.first[1]) && r.first[2] === "taskGuess", "Beobachten ohne Vorhersage"); ok(off.every(d => Math.abs(d) < .02), `Welle kommt zur falschen Zeit: ${off.map(d => (d * 100).toFixed(1) + " %")}`);
  ok(r.waves.every(([a, b]) => !a.ok && !b.ok && /schneller/.test(a.head) && /So schnell/.test(b.head)) && r.hit.ok, "Bewertung der Wellenvorhersage"); ok(/Welle eilt/.test(r.waves[0][0].why) && !/Welle eilt/.test(r.hit.why), "Hinweis auf die Verwechslung mit der Fliessgeschwindigkeit"); ok(new RegExp(front(2.78, 1.62).toFixed(1).replace(".", ",") + " m/s").test(r.hit.why), "Geschwindigkeit im Text");
  const m = q => ["A", "B", "C"].map(k => q.values[k] / q.values.n), c = m(r.rock[0]), fine = Object.values(r.fine.mean); ok(r.rock.map(q => q.ok).join() === "false,true,false" && c[1] > 2 * c[0] && c[1] > 2 * c[2] && fine[1] > 2 * fine[0] && fine[1] > 2 * fine[2] && Math.abs(c[1] / fine[1] - 1) < .15, `Fels: ${c.map(x => x.toFixed(2))}, fein ${fine.map(x => x.toFixed(2))}`);
  ok(r.rings.every(([a, b]) => !a.ok && b.ok) && r.fine.near.every(d => d < 1.5), `Ring: ${r.rings.map(q => q.map(x => x.ok + " " + x.values.best.toFixed(1)))}, fein ${r.fine.near.map(d => d.toFixed(1))}`); ok(r.again.values.best === r.rings[0][1].values.best, "zweiter Versuch mit demselben Startpunkt endet woanders"); ok(/unten/.test(r.rings[0][0].head), "Richtung des Fehlwurfs");
  // Furt: Fliessformel von Manning, v = h^(2/3) * Wurzel(Gefaelle) / n; belegte Grenzen 0,4 und 0,6 m2/s (Cox u. a. 2010)
  const ford = [20, 12, 4, -12].map(z => { const h = .05 + 1.15 * (.5 - z / 48); return h * h ** (2 / 3) * Math.sqrt(.003) / .027; }), got = ["A", "B", "C", "D"].map(k => r.danger[0].values[k].reduce((a, b) => a * b) / r.danger[0].values.n ** 2); ok(got.every((q, i) => Math.abs(q / ford[i] - 1) < .15) && got[1] < .4 && got[2] > .6 && ford[1] < .4 && ford[2] > .6, `Furt: ${got.map(q => q.toFixed(2))}, Formel ${ford.map(q => q.toFixed(2))}`); ok(r.danger.map(q => q.ok).join() === "false,false,true,false" && /nie in Hochwasser/.test(r.danger[2].why), "Bewertung der Furt");
  // Wehr: Abfluss waechst mit der Hoehe hoch 1,5; je Meter Breite Wurzel(g) * (2/3 * Hoehe)^1,5 (Grenztiefe auf der Krone)
  const ideal = h => Math.sqrt(9.81) * (2 / 3 * h) ** 1.5, heads = [[.2, .4], [.4, .6], [.2, .6]], w = r.weir.map(([a]) => [a.values.a / a.values.n, a.values.b / a.values.m]);
  ok(w.every(([a, b], i) => Math.abs(b / a / (heads[i][1] / heads[i][0]) ** 1.5 - 1) < .04 && Math.abs(a / ideal(heads[i][0]) - 1) < .04 && Math.abs(b / ideal(heads[i][1]) - 1) < .04), `Wehr: ${w.map(([a, b]) => (b / a).toFixed(2))}, Abfluss ${w.flat().map(q => q.toFixed(3))}`); ok(r.weir.every(([a, b]) => !a.ok && b.ok) && r.weir.every(([a, b]) => /nur die Höhe gerechnet/.test(a.why) && !/nur die Höhe gerechnet/.test(b.why)) && !/Getroffen|Nah dran/.test(r.weir[0][0].head), `Bewertung am Wehr: ${r.weir.map(q => q.map(x => x.head))}`);
  // Rueckstau: Energiegleichung abschnittsweise geloest (Schritt in der Tiefe), im Spiel dagegen Schritt im Weg
  const reach = S => { const n = .04, q = .5 ** (5 / 3) * Math.sqrt(S) / n, E = h => h + q * q / (19.62 * h * h), If = h => n * n * q * q / h ** (10 / 3); let x = 0; for (let h = .9; h > .6 + 1e-9; h -= .0005) x += (E(h) - E(h - .0005)) / (S - (If(h) + If(h - .0005)) / 2); return x; }, L = [.005, .01, .003].map(reach), got2 = r.stau.map(([a]) => a.values.reach);
  ok(got2.every((x, i) => Math.abs(x / L[i] - 1) < .02), `Stau: ${got2.map(x => x.toFixed(1))}, Formel ${L.map(x => x.toFixed(1))}`); ok(r.stau.every(([a, b], i) => !a.ok && b.ok && b.rows.includes(`Staulinie${Math.round(L[i])}`)), `Bewertung am Stau: ${r.stau.map(q => q.map(x => x.head + x.rows))}`); ok(r.back.ok && r.back.values.B === r.rock[1].values.B, "Aufgabe auf der Karte nach einem Laengsschnitt anders als vorher");
  ok(r.same, "Spielwelt veraendert"); report("H2", !bad.length && !errors.length, bad.length || errors.length ? `stimmt nicht: ${[...bad, ...errors.slice(0, 1)].join(" | ")}` : `Welle auf ${(Math.max(...off.map(Math.abs)) * 100).toFixed(1)} % genau, neben dem Fels ${(c[1] / c[0]).toFixed(1)}-mal so schnell, drei Ringe treffen auch auf feinerem Gitter, Furt ${got.map(q => q.toFixed(2)).join(" / ")} m2/s, Wehr ${w.map(([a, b]) => (b / a).toFixed(2)).join(" / ")}-mal, Stau ${got2.map(x => x.toFixed(0)).join(" / ")} m, Spielwelt unberuehrt`);
  await browser.close();
}

// Rechenkern fuer Laengsschnitte gegen Loesungen, die es ohne ihn gibt
async function channel() {
  const { browser, page, errors } = await open({ width: 900, height: 600 }, false, { flat: true }), bad = [], ok = (c, text) => c || bad.push(text);
  const r = await page.evaluate(() => { const C = window.NiginChannel, o = {}, run = (f, s) => { for (let i = 0; i < s * 60; i++) f.step(1 / 60); return f; };
    // Ruhendes Wasser mit trockener Insel und Stufe bleibt in Ruhe
    const lake = new C({ cells: 200 }); lake.reset(x => (x > 12 ? -.4 : -1) + 1.6 * Math.exp(-(x * x) / 20), (x, b) => -b); run(lake, 10); o.rest = Math.max(...lake.q.map(Math.abs)); o.dry = Math.min(...lake.h);
    const dam = new C({ cells: 240, manning: 0 }); dam.reset(() => 0, x => x < 0 ? 2.78 : 1.62); run(dam, 2.5); let k = 239; const half = 1.62 + (dam.sample(5).depth - 1.62) / 2; while (dam.h[k] < half) k--; o.dam = [dam.sample(5).depth, dam.sample(5).vx, dam.at(k) + dam.dx / 2]; o.mass = Math.abs(dam.massError());
    // Buckel: Zufluss 1,53 m2/s, davor stroemend, dahinter schiessend, ohne Reibung
    const hump = new C({ cells: 200, extent: 25, manning: 0 }); hump.reset(x => Math.max(0, .2 - .05 * (x + 2.5) ** 2), (x, b) => .66 - b); hump.west = { kind: "flow", value: 1.53 }; hump.east = { kind: "stage", value: .3 }; run(hump, 60); o.hump = Array.from({ length: 200 }, (_, i) => [hump.at(i), hump.bed[i], hump.h[i], hump.q[i]]); o.net = Math.abs(hump.massError());
    // Gleichmaessiger Abfluss: Fliesstiefe nach Manning
    const river = new C({ cells: 120, extent: 240, manning: .04 }); river.reset(x => -.005 * (x + 120), () => .4); river.west = { kind: "flow", value: .5568 }; river.east = { kind: "stage", value: -.7 }; run(river, 240); o.normal = [river.h[20], river.h[60], river.h[100]];
    o.refused = [{ cells: 4 }, { cells: 100, extent: NaN }, { manning: 1 }].filter(q => { try { new C(q); return false; } catch { return true; } }).length; return o; });
  ok(r.rest < 1e-10 && r.dry === 0, `Ruhe: Fluss ${r.rest}`); ok(r.mass < 1e-12 && r.net < 1e-12, `Bilanz ${r.mass} ${r.net}`);
  { const g = 9.81, hl = 2.78, hr = 1.62, c = Math.sqrt(g * hr); let lo = c, hi = 12; for (let i = 0; i < 80; i++) { const S = (lo + hi) / 2, h = hr / 2 * (Math.sqrt(1 + 8 * S * S / (c * c)) - 1); S * (1 - hr / h) + 2 * Math.sqrt(g * h) < 2 * Math.sqrt(g * hl) ? lo = S : hi = S; } const h = hr / 2 * (Math.sqrt(1 + 8 * lo * lo / (c * c)) - 1); ok(Math.abs(r.dam[0] - h) < .002 && Math.abs(r.dam[1] - lo * (1 - hr / h)) < .003 && Math.abs(r.dam[2] - lo * 2.5) < .25, `Dammbruch: ${r.dam.map(x => x.toFixed(3))}, exakt ${h.toFixed(3)} ${(lo * (1 - hr / h)).toFixed(3)} ${(lo * 2.5).toFixed(2)}`); }
  const hc = (1.53 ** 2 / 9.81) ** (1 / 3), E = 1.5 * hc + .2, off = r.hump.map(([x, b, h]) => { let lo = x < -2.5 ? hc : 1e-3, hi = x < -2.5 ? 5 : hc; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; (m + b + 1.53 ** 2 / (19.62 * m * m) > E) === (x < -2.5) ? hi = m : lo = m; } return Math.abs(h - (lo + hi) / 2); }), mean = off.reduce((a, b) => a + b) / 200;
  ok(mean < .001 && Math.max(...off) < .02 && r.hump.every(q => Math.abs(q[3] / 1.53 - 1) < .01), `Buckel: Tiefe im Mittel ${(mean * 1000).toFixed(2)} mm daneben, hoechstens ${(Math.max(...off) * 1000).toFixed(1)}`); ok(r.normal.every(h => Math.abs(h - .5) < .003), `Fliesstiefe ${r.normal.map(h => h.toFixed(4))} statt 0.5`); ok(r.refused === 3, "unsinnige Masse angenommen");
  report("H3", !bad.length && !errors.length, bad.length || errors.length ? `stimmt nicht: ${[...bad, ...errors.slice(0, 1)].join(" | ")}` : `Ruhe ${r.rest.toExponential(0)} m2/s, Dammbruch auf ${(Math.abs(r.dam[0] - 2.1588) * 1000).toFixed(1)} mm, Buckel im Mittel auf ${(mean * 1000).toFixed(2)} mm, Fliesstiefe auf ${(Math.max(...r.normal.map(h => Math.abs(h - .5))) * 1000).toFixed(1)} mm`);
  await browser.close();
}

async function gestures() {
  const { browser, page, errors } = await open({ width: 900, height: 600 }, false, { flat: true, hasTouch: true }), bad = [];
  const r = await page.evaluate(async () => {
    const A = window.NiginWaterStudio, el = [...document.querySelectorAll("canvas")].find(c => c.id !== "overlay" && c.checkVisibility() && c.clientWidth > 800), out = {}; el.setPointerCapture = () => {};
    const p = (type, id, x, y) => el.dispatchEvent(new PointerEvent("pointer" + type, { bubbles: true, cancelable: true, pointerId: id, pointerType: "touch", button: 0, clientX: x, clientY: y }));
    A.pause(); const e0 = A.rippleAPI.energy(); p("down", 1, 450, 430); p("up", 1, 450, 430); out.ring = [e0, A.rippleAPI.energy()];
    const radius = f => { const a = A.getState().radius; f(); return A.getState().radius / a; };
    out.pinch = radius(() => { p("down", 1, 400, 400); p("down", 2, 500, 400); p("move", 2, 501, 400); p("move", 2, 600, 400); p("up", 1, 400, 400); p("up", 2, 600, 400); });
    const wheel = init => radius(() => el.dispatchEvent(new WheelEvent("wheel", { bubbles: true, cancelable: true, deltaY: 10, ...init }))); out.wheel = [wheel({ deltaY: 100 }), wheel({ ctrlKey: true }), wheel({ ctrlKey: true, deltaY: 100 })];
    const near = (d, key) => { if (!A.getSwim().active) A.enterDive(); A.pause(); const save = JSON.parse(A.exportSave()); Object.assign(save.state, { explore: true, player: [-5, -6.8 + d, -17], collected: 0, t: 10 }); if (!A.importSave(save)) return "abgelehnt"; document.activeElement?.blur(); document.body.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...key })); return A.getSwim().collected; };
    out.collect = [near(1, { code: "KeyE", key: "e" }), near(1, { code: "KeyE", key: "e", ctrlKey: true }), near(3.5, { code: "KeyE", key: "e" })]; return out;
  });
  if (!(r.ring[1] > r.ring[0])) bad.push("Tippen erzeugt keinen Wasserring"); if (!(r.pinch > .4 && r.pinch < .62)) bad.push(`Zwei-Finger-Zoom ${r.pinch.toFixed(2)}`); if (!(r.wheel[0] > 1.05 && r.wheel[0] < 1.12 && r.wheel[1] > 1.08 && r.wheel[1] < 1.13 && r.wheel[2] > 1.1 && r.wheel[2] < 1.4)) bad.push(`Mausrad, Trackpad, Mausrad mit Strg ${r.wheel.map(x => x.toFixed(3)).join(", ")}`);
  if (r.collect.join() !== "1,1,0") bad.push(`Lichtkern nah, nah mit Strg, fern: ${r.collect.join(", ")}`);
  report("M1", !bad.length && !errors.length, `Ring, Zoom ${r.pinch.toFixed(2)}, Rad ${r.wheel.map(x => x.toFixed(3)).join("/")}, Sammeln ${r.collect.join("/")}${bad.length ? "; " + bad.join(" | ") : ""}${errors.length ? "; " + errors[0] : ""}`);
  await browser.close();
}

// ---------------------------------------------------------------- L: Grafikverlust zur Unzeit
async function loss() {
  const { browser, page, errors } = await open({ width: 480, height: 300 }), bad = [];
  const gpu = await graphics(page);
  if (!gpu.webgl) { if (needGL) report("L1", false, `WebGL2 fehlt, das Spiel meldet: ${gpu.text}`); else { console.log("INFO L1: kein WebGL2 in diesem Browser, nicht geprueft"); skipped.add("L1"); } return browser.close(); }
  const log = await page.evaluate(async () => {
    const A = window.NiginWaterStudio, c = document.getElementById("gl"), wait = ms => new Promise(f => setTimeout(f, ms)),
      // Gewartet wird in Schritten statt nach der Uhr: loseContext haelt die Seite an, bis die Grafik fertig ist, ohne Grafikkarte viele Sekunden. Eine Frist nach der Uhr liefe derweil ab.
      once = (type, ms) => { let seen = false; c.addEventListener(type, () => { seen = true; }, { once: true }); return async () => { for (let k = 0; !seen && k < ms / 50; k++) await wait(50); await wait(0); return seen; }; }, out = [];
    for (const [now, then, dive] of [["eco", "high", false], ["high", "eco", true]]) {
      A.setQuality(now); if (dive) A.enterDive(); const first = A.getMetrics().renderedFrames; A.play(); for (let k = 0; A.getMetrics().renderedFrames < first + 3 && k < 1200; k++) await wait(50);
      const x = c.getContext("webgl2").getExtension("WEBGL_lose_context"), lost = once("webglcontextlost", 60000), back = once("webglcontextrestored", 60000);
      x.loseContext(); A.setQuality(then); window.dispatchEvent(new Event("resize")); if (!await lost()) return [...out, "kein Verlust gemeldet"]; await wait(150); x.restoreContext(); const ok = await back();
      const n = A.getMetrics().renderedFrames; for (let k = 0; A.getMetrics().renderedFrames < n + 2 && k < 600; k++) await wait(50);
      out.push(!ok ? "kommt nicht zurueck" : A.getMetrics().renderedFrames < n + 2 ? "zeichnet nicht" : !A.getMetrics().webgl ? "bleibt in 2D" : A.getState().quality !== then ? "falsche Qualitaet" : A.getError() ? "WebGL-Fehler" : "gut");
    }
    A.pause(); return out;
  });
  if (log.some(x => x !== "gut")) bad.push(log.join(", "));
  report("L1", !bad.length && !errors.length, bad.length || errors.length ? [...bad, ...errors.slice(0, 1)].join(" | ") : "zweimal Verlust samt Qualitaetswechsel, Bild kommt ohne Fehlermeldung zurueck");
  await browser.close();
}

// ---------------------------------------------------------------- W: Wasserphysik
async function physics() {
  const { browser, page, errors } = await open({ width: 320, height: 240 }, false, { flat: true }), bad = [];
  const r = await page.evaluate(() => { const A = window.NiginWaterStudio, own = A.runHydroBenchmarks(), rot = A.runMetamorphic420(), mirror = A.runMetamorphic421();
    // Dammbruch auf nassem Grund: links 1 m, rechts 0,2 m Wasser. Nach 4 s steht das Profil frei von den Waenden.
    const run = (grid, t = 4) => { const L = 48, f = new window.NiginShallowFlow({ grid, extent: L, manning: 0 }); f.setTerrain(new Float64Array(grid * grid), null, 0);
      for (let i = 0; i < grid * grid; i++) { f.h[i] = i % grid < grid / 2 ? 1 : .2; f.mx[i] = f.mz[i] = 0; } for (let k = 0; k < t * 60; k++) f.step(1 / 60);
      const row = [], z = grid >> 1; for (let x = 0; x < grid; x++) row.push([f.h[z * grid + x], f.mx[z * grid + x]]); return { g: f.g, row, dropped: f.droppedSeconds }; };
    return { own: own.results.filter(x => !x.pass).map(x => x.id), total: own.total, rot: rot.pass, mirror: mirror.pass, runs: { 24: run(24), 48: run(48), 96: run(96) } }; });
  if (r.own.length || r.total < 12) bad.push(`eingebaute Pruefungen: ${r.own.join(", ") || r.total}`); if (!r.rot || !r.mirror) bad.push("Drehung oder Spiegelung aendert das Ergebnis");
  // Exakte Loesung (Stoker 1957), hier unabhaengig vom Spiel berechnet: Verduennung, Plateau und Stosswelle.
  const g = 9.81, hl = 1, hr = .2, speed = h => 2 * (Math.sqrt(g * hl) - Math.sqrt(g * h)); let lo = hr, hi = hl;
  for (let k = 0; k < 80; k++) { const h = (lo + hi) / 2; speed(h) > (h - hr) * Math.sqrt(g / 2 * (1 / h + 1 / hr)) ? lo = h : hi = h; }
  const hm = lo, um = speed(hm), shock = hm * um / (hm - hr), exact = s => s < -Math.sqrt(g * hl) ? hl : s < um - Math.sqrt(g * hm) ? (2 * Math.sqrt(g * hl) - s) ** 2 / (9 * g) : s < shock ? hm : hr;
  const miss = Object.entries(r.runs).map(([n, q]) => { let sum = 0; q.row.forEach(([h], i) => { let mean = 0; for (let k = 0; k < 20; k++) mean += exact(((i + (k + .5) / 20) / n - .5) * 48 / 4) / 20; sum += Math.abs(h - mean); }); return sum / n; });
  // Ein getrennt geschriebenes Verfahren gleicher Ordnung kommt auf 44,8 / 29,8 / 18,4 mm. Mehr als 20 mm bei 96 Feldern waere also ein Fehler im Spiel.
  const mid = r.runs[96].row[Math.floor(96 * (.5 + 1.95 * 4 / 48))];   // Feld im Plateau zwischen Verduennung und Stosswelle
  if (!(miss[1] < .75 * miss[0] && miss[2] < .75 * miss[1] && miss[2] < .02)) bad.push("Naeherung wird mit feinerem Raster nicht genau genug"); if (Math.abs(mid[0] - hm) > .01 || Math.abs(mid[1] / mid[0] - um) > .04) bad.push(`Plateau ${mid[0].toFixed(3)} m und ${(mid[1] / mid[0]).toFixed(2)} m/s statt ${hm.toFixed(3)} und ${um.toFixed(2)}`);
  report("W1", !bad.length && !errors.length, `${r.total - r.own.length} von ${r.total} eingebauten Pruefungen, Dammbruch: Abweichung ${miss.map(x => (x * 1000).toFixed(1)).join(" / ")} mm bei 24, 48, 96 Feldern${bad.length ? "; " + bad.join(" | ") : ""}${errors.length ? "; " + errors[0] : ""}`);
  await browser.close();
}

// ---------------------------------------------------------------- Y: Bedienhilfe, hoher Kontrast, Sicherheitsregel
async function access() {
  const axe = readFileSync(createRequire(join(process.cwd(), "noop.js")).resolve("axe-core/axe.min.js"), "utf8"), bad = []; let states = 0, rules = 0;
  for (const [name, viewport, options] of [["Rechner", { width: 1280, height: 800 }, {}], ["Telefon", { width: 390, height: 844 }, { hasTouch: true }]]) {
    const { browser, page, errors } = await open(viewport, false, { flat: true, ...options }); await page.evaluate(axe + ";0");
    for (const [state, go] of [["Start", () => {}], ["Einstellungen", () => document.getElementById("togglePanel").click()], ...["camera", "quality", "info", "hydro"].map(tab => [`Reiter ${tab}`, `document.querySelector("[data-tab=${tab}]").click()`]),
      ["Aufgabe", async () => { const A = window.NiginWaterStudio, g = document.getElementById("taskGuess"); A.openTask?.("wave"); if (!g) return; g.value = 4; g.dispatchEvent(new Event("input", { bubbles: true })); document.getElementById("taskRun").click(); for (let i = 0; i < 200 && A.getTask().phase !== "done"; i++) await new Promise(f => setTimeout(f, 100)); }], ["Tauchgang", () => { window.NiginWaterStudio.enterDive(); window.NiginWaterStudio.pause(); }]]) {
      await page.evaluate(go); await page.waitForTimeout(350);
      const r = await page.evaluate(async () => { const q = await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"], resultTypes: ["violations"] }); return { hits: q.violations.map(v => `${v.id} (${v.nodes[0].target})`), rules: q.passes.length }; });
      states++; rules = Math.max(rules, r.rules); if (r.hits.length) bad.push(`${name}, ${state}: ${r.hits.join(", ")}`);
    }
    // Schrift und Hintergrund wechseln zusammen. Kaeme der Hintergrund erst nach einem Uebergang, stuende auf langsamen Geraeten sekundenlang helle Schrift auf hellem Grund.
    const late = name !== "Rechner" ? [] : await page.evaluate(() => [["togglePanel", b => b.click()], ["focusToggle", b => b.setAttribute("aria-pressed", "true"), b => b.setAttribute("aria-pressed", "false")], ["swimUp", b => b.classList.add("hold"), b => b.classList.remove("hold")]].filter(([id, on, off = on]) => { const b = document.getElementById(id), s = getComputedStyle(b), look = () => `${s.color} ${s.backgroundColor}`, was = look(); if (!s.transitionProperty) return false; on(b); const now = look(); b.getAnimations().forEach(a => a.finish()); const end = look(); off(b); return now !== end || was === end; }).map(([id]) => id));
    if (late.length) bad.push(`Hintergrund kommt spaeter als die Schrift: ${late}`);
    // Eine lange Meldung (50 Zeichen) muss laenger stehen als eine kurze, sonst ist sie nicht zu Ende gelesen.
    if (name === "Rechner" && !await page.evaluate(async () => { const el = document.getElementById("toast"); window.NiginWaterStudio.ascend(); const text = el.textContent; await new Promise(f => setTimeout(f, 2700)); window.NiginWaterStudio.pause(); return text.length > 40 && el.textContent === text && el.classList.contains("show"); })) bad.push("lange Meldung verschwindet zu frueh");
    if (name === "Rechner") { const own = errors.length, hacked = await page.evaluate(async () => { const seen = []; document.addEventListener("securitypolicyviolation", e => seen.push(e.effectiveDirective)); const s = document.createElement("script"); s.textContent = "window.__fremd = 1"; document.head.append(s); const i = document.createElement("div"); i.innerHTML = "<img src=x onerror='window.__fremd = 2'>"; document.body.append(i); await fetch("https://example.invalid/").catch(() => {}); await new Promise(f => setTimeout(f, 200)); return [window.__fremd ?? 0, seen.some(d => d.startsWith("script-src")), seen.includes("connect-src")].join(); }); if (hacked !== "0,true,true") bad.push(`fremder Code oder Netz moeglich (${hacked})`); errors.length = own; }
    if (errors.length) bad.push(errors[0]); await browser.close();
  }
  const { browser, page } = await open({ width: 900, height: 600 }, false, { flat: true, forcedColors: "active" });
  const c = await page.evaluate(() => { // Die Auswahl muss die Auswahlfarbe des Systems tragen, alle anderen nicht
    const probe = document.body.appendChild(document.createElement("i")); probe.style.setProperty("background-color", "Highlight"); probe.style.setProperty("forced-color-adjust", "none");
    const marked = getComputedStyle(probe).backgroundColor, list = (window.NiginWaterStudio.openTask?.("rock"), [...document.querySelectorAll("[data-quality],[role=tab],[data-scene],[data-task]")]), is = b => getComputedStyle(b).backgroundColor === marked, on = b => b.classList.contains("active") || b.getAttribute("aria-selected") === "true" || b.getAttribute("aria-pressed") === "true";
    return { forced: matchMedia("(forced-colors: active)").matches, same: list.length < 8 || !list.some(on) || list.some(b => on(b) !== is(b)), text: list.map(b => `${on(b) ? 1 : 0}${is(b) ? 1 : 0}`).join(" ") }; });
  if (c.forced && c.same) bad.push(`hoher Kontrast: Auswahl nicht erkennbar (${c.text})`); await browser.close();
  report("Y1", !bad.length, bad.length ? bad.join(" | ") : `axe-core ${states} Ansichten ohne Befund, bis ${rules} Regeln erfuellt, Schrift und Hintergrund wechseln zusammen, lange Meldung bleibt stehen, fremder Code und Netz blockiert${c.forced ? ", hoher Kontrast unterscheidbar" : ", hoher Kontrast hier nicht pruefbar"}`);
}

// ---------------------------------------------------------------- A2: Auftauchen
async function surfaced() {
  const bad = [], low = [], errors = [], r = {};
  for (const reducedMotion of ["no-preference", "reduce"]) { const one = await open({ width: 320, height: 240 }, true, { reducedMotion });
  Object.assign(r, await one.page.evaluate(still => { const A = window.NiginWaterStudio, v = window.__v, out = {};
    const gl = document.getElementById("gl"), finger = (type, y, t) => v.fire(gl, type, { pointerId: 5, pointerType: "touch", button: 0, clientX: 160, clientY: y }, t); gl.setPointerCapture = () => {};
    const run = (scene, seconds, { pitch = -.9, start = -4.1, look = 0, rise = true } = {}) => {
      A.usePreset(scene); A.enterDive(); A.pause(); const save = JSON.parse(A.exportSave()); Object.assign(save.state, { explore: true, player: [0, start, 0], pitch, flow: 0, t: 30 });
      if (!A.importSave(save)) throw Error("Vorzustand abgelehnt"); document.activeElement?.blur();
      let t = v.now() + 1000, up = false, dips = 0, low = 9, first = null; v.to(t); A.play(); v.frame(t); if (rise) A.ascend();
      for (let k = 0; k < seconds * 60; k++) { t += 1000 / 60; if (look && k === look * 60) { finger("pointerdown", 60, t); finger("pointermove", 100, t + 1); finger("pointermove", 180, t + 2); finger("pointerup", 180, t + 3); } v.frame(t);
        const q = A.getState(), eye = q.player[1] + .22 - A.getWaterHeight(q.player[0], q.player[2], q.t); if (!up && eye > .2) { up = true; first = k / 60; } if (up) { low = Math.min(low, eye); if (eye < 0) dips++; } }
      const q = A.getState(); A.pause(); return { pitch: q.pitch, up, first, dips, low }; };
    if (still) return { reduced: run("breeze", 6), quiet: A.getVisualOptions().reducedMotion };
    for (const scene of ["calm", "breeze", "rain", "storm"]) out[scene] = run(scene, scene === "storm" ? 25 : 12);
    out.look = run("breeze", 12, { look: 4 });
    out.stay = run("breeze", 3, { rise: false });
    return out; }, reducedMotion === "reduce")); errors.push(...one.errors); await one.browser.close(); }
  if (!r.quiet) bad.push("reduzierte Bewegung nicht erkannt");
  for (const id of ["calm", "breeze", "rain", "storm", "reduced"]) { const q = r[id]; low.push(q.low); if (!q.up) bad.push(`${id}: kommt nicht hoch`); if (Math.abs(q.pitch) > .12) bad.push(`${id}: Blick bleibt bei ${q.pitch.toFixed(2)}`); if (q.dips) bad.push(`${id}: Auge ${q.dips} Bilder unter Wasser`); }
  if (Math.abs(r.look.pitch) < .15) bad.push(`eigenes Umschauen wird ueberstimmt (${r.look.pitch.toFixed(2)})`); if (Math.abs(r.stay.pitch + .9) > 1e-6) bad.push("Blick aendert sich ohne Auftauchen");
  report("A2", !bad.length && !errors.length, bad.length || errors.length ? [...bad, ...errors.slice(0, 1)].join(" | ") : `Blick am Horizont in vier Wetterlagen, Auge mindestens ${Math.min(...low).toFixed(2)} m ueber den Wellen, eigenes Umschauen bleibt`);
}

// ---------------------------------------------------------------- R1: Speicher und Grafikverlust auf dem Handy
// Zaehlt, was die Seite an grossen Bildpuffern anlegt, und gibt sich als Geraet mit Grafikkarte aus: Ohne sie ruht der Aufloesungsregler.
const COUNT = `(() => { const G = WebGL2RenderingContext.prototype, big = window.__big = [], wrap = (n, f) => { const o = G[n]; G[n] = function (...a) { f(a); return o.apply(this, a); }; };
  wrap("texImage2D", a => { if (typeof a[3] === "number" && a[3] * a[4] >= 60000) big.push(a[3] + "x" + a[4]); }); wrap("renderbufferStorageMultisample", a => { if (a[3] * a[4] >= 60000) big.push(a[3] + "x" + a[4]); });
  const get = G.getParameter; G.getParameter = function (k) { return k === 0x9246 || k === 0x1F01 ? "Testgrafik" : get.call(this, k); }; })();`;
async function memory() {
  const { browser, page, errors } = await open({ width: 390, height: 700 }, false, { init: WITH_GL + COUNT, hasTouch: true, ...(engine === "firefox" ? {} : { isMobile: true }) }), bad = [];
  // Mit angehaltener Uhr startet die Grafik erst, wenn die Pruefung Bilder weiterschaltet.
  if (!await page.evaluate(async () => { for (let k = 0; !window.NiginWaterStudio.getMetrics().webgl && k < 1500; k++) { window.__v.frame(window.__v.now() + 16); await new Promise(f => setTimeout(f, 20)); } return !!window.NiginWaterStudio.getMetrics().webgl; })) { if (needGL) report("R1", false, "WebGL2 fehlt"); else { console.log("INFO R1: kein WebGL2 in diesem Browser, nicht geprueft"); skipped.add("R1"); } return browser.close(); }
  await page.evaluate(() => { const A = window.NiginWaterStudio, v = window.__v; window.__run = (n, ms) => { for (let k = 0; k < n; k++) v.frame(v.now() + ms); }; window.__new = f => { const n = window.__big.length; f(); return window.__big.slice(n); }; A.setQuality("auto"); });
  const coarse = await page.evaluate(() => matchMedia("(pointer:coarse)").matches);
  await page.waitForFunction(() => { const m = () => window.NiginWaterStudio.getMetrics(), n = m().renderedFrames; window.__run(1, 300); return m().panorama > 0 && m().renderedFrames > n; }, null, { polling: 50, timeout: 60000 });
  const gov = await page.evaluate(() => { const A = window.NiginWaterStudio, size = () => A.getMetrics().sceneSize, points = () => size()[0] * size()[1]; A.play(); window.__run(5, 16);
    // Eine langsame Grafik: Die Zeit je Bild folgt der Zahl der gerechneten Punkte. Bliebe sie gleich, naehme der Regler das Senken zurueck.
    const from = size().join("x"), full = points(), made = window.__new(() => { for (let k = 0; k < 400; k++) window.__run(1, 6 + 32 * points() / full); }), to = size().join("x"); return { from, to, made }; });
  if (gov.from === gov.to) bad.push(`Aufloesung bleibt trotz langsamer Grafik auf ${gov.to}`); if (gov.made.length) bad.push(`Aufloesungsregler legt ${gov.made.length} Puffer an`);
  if (coarse) { const before = await page.evaluate(() => window.__big.length);
    for (const h of [652, 640, 700]) { await page.setViewportSize({ width: 390, height: h }); await page.evaluate(() => window.__run(3, 16)); await page.waitForTimeout(220); } await page.evaluate(() => window.__run(3, 16));
    const made = await page.evaluate(n => window.__big.slice(n), before); if (made.length) bad.push(`Adressleiste legt ${made.length} Puffer an`); }
  const scenes = await page.evaluate(() => { const A = window.NiginWaterStudio, go = n => { for (let k = 0; k < n; k++) for (const b of document.querySelectorAll("[data-quick]")) { b.click(); window.__run(12, 16); } }; const first = window.__new(() => go(1)).length, later = window.__new(() => go(4)).length; return { first, later, scene: A.getState().scene }; });
  if (scenes.first > 1 || scenes.later) bad.push(`Szenenwechsel legen ${scenes.first} und danach ${scenes.later} Puffer an`);
  const blur = await page.evaluate(() => { document.getElementById("windowToggle").click(); const hit = [...document.querySelectorAll("body *")].filter(e => (getComputedStyle(e).backdropFilter || "none") !== "none").map(e => e.id || e.className); document.getElementById("windowToggle").click(); return hit; });
  if (blur.length) bad.push(`Weichzeichner ueber dem laufenden Bild: ${blur.slice(0, 3).join(", ")}`);
  const loss = await page.evaluate(async () => { const A = window.NiginWaterStudio, c = document.getElementById("gl"), wait = ms => new Promise(f => setTimeout(f, ms)), out = []; let atOnce = null; c.addEventListener("webglcontextrestored", () => { atOnce = !!A.getMetrics().webgl; });
    for (let n = 0; n < 3; n++) { const x = c.getContext("webgl2").getExtension("WEBGL_lose_context"); let gone = false; atOnce = null; c.addEventListener("webglcontextlost", () => { gone = true; }, { once: true }); x.loseContext(); for (let k = 0; !gone && k < 200; k++) await wait(20); await wait(30); x.restoreContext();
      const seen = A.getMetrics().renderedFrames; for (let k = 0; (atOnce === null || A.getMetrics().renderedFrames < seen + 2) && k < 1500; k++) { await wait(20); window.__run(1, 16); } out.push([atOnce, !!A.getMetrics().webgl, A.getState().quality].join()); } return out; });
  if (loss.join(" ") !== "false,true,auto false,true,auto false,true,eco") bad.push(`Grafikverlust (sofort fertig, zurueck, Stufe): ${loss.join(" ")}`);
  report("R1", !bad.length && !errors.length, bad.length || errors.length ? [...bad, ...errors.slice(0, 1)].join(" | ") : `Regler ${gov.from} auf ${gov.to} ohne neuen Puffer${coarse ? ", Adressleiste ebenso" : ""}, 30 Szenenwechsel mit ${scenes.first} Puffer, dreimal Grafikverlust, danach Sparmodus`);
  await browser.close();
}

// ---------------------------------------------------------------- J1: Kante in der Spiegelung
// Rechnet mit dem Shader aus dem Spiel, aber mit eigenen Bildern: Berge bis fast zum oberen Rand des Panoramas, darueber einfarbiger Himmel.
async function mirror() {
  const { browser, page, errors } = await open({ width: 320, height: 240 }, false, { init: `window.__draw = WebGL2RenderingContext.prototype.drawArrays;${WITH_GL}(() => { const o = WebGL2RenderingContext.prototype.shaderSource; window.__src = []; WebGL2RenderingContext.prototype.shaderSource = function (s, t) { window.__src.push(t); return o.call(this, s, t); }; })();` });
  const r = await page.evaluate(async () => {
    for (let k = 0; !window.__src.some(t => t.includes("vec3 landMix(")) && k < 400; k++) { window.__v.frame(window.__v.now() + 16); await new Promise(f => setTimeout(f, 25)); }
    const text = window.__src.find(t => t.includes("vec3 landMix(")); if (!text) return document.createElement("canvas").getContext("webgl2") ? null : { skip: true };
    const c = Object.assign(document.createElement("canvas"), { width: 6, height: 600 }), g = c.getContext("webgl2", { antialias: false }), P = g.createProgram(), add = (kind, t) => { const s = g.createShader(kind); g.shaderSource(s, t); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(s)); g.attachShader(P, s); };
    const out = /out\s+vec4\s+(\w+)\s*;/.exec(text)[1];
    add(g.VERTEX_SHADER, "#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}");
    add(g.FRAGMENT_SHADER, text.slice(0, text.lastIndexOf("void main")).replace(/^\s*(flat\s+)?in\s+[^;]+;/gm, "") + `void main(){float e=mix(.12,.42,gl_FragCoord.y/600.);vec3 c=landMix(normalize(vec3(1.,e,.2)),vec3(.5),floor(gl_FragCoord.x)+1.);${out}=vec4(c.g,c.g,c.g,1.);}`);
    g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(P)); g.useProgram(P);
    const W = 64, H = 256, tex = (unit, name, w, h, f) => { g.activeTexture(g.TEXTURE0 + unit); g.bindTexture(g.TEXTURE_2D, g.createTexture()); const d = new Uint8Array(w * h * 4); for (let i = 0; i < w * h; i++) d.set(f(Math.floor(i / w)), i * 4); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, d); g.generateMipmap(g.TEXTURE_2D);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); const u = g.getUniformLocation(P, name); if (u) g.uniform1i(u, unit); };
    tex(0, "uSky", 4, 4, () => [128, 128, 128, 255]); tex(1, "uPanoA", W, H, y => [128, 128, 85, y < H * .97 ? 255 : 0]); tex(2, "uPanoB", W, H, () => [10, 128, 0, 255]); tex(3, "uNoise", 4, 4, () => [128, 128, 128, 128]);
    g.uniform1f(g.getUniformLocation(P, "uLandscape"), 1); g.uniform3f(g.getUniformLocation(P, "uSunDir"), .4, .5, .7); g.uniform3f(g.getUniformLocation(P, "uSunCol"), .2, .2, .2); g.uniform3f(g.getUniformLocation(P, "uAmbCol"), .02, .02, .02);
    g.bindVertexArray(g.createVertexArray()); g.viewport(0, 0, 6, 600); window.__draw.call(g, g.TRIANGLES, 0, 3); const d = new Uint8Array(6 * 600 * 4); g.readPixels(0, 0, 6, 600, g.RGBA, g.UNSIGNED_BYTE, d);
    return { error: g.getError(), rows: [3, 4, 5].map(x => { let jump = 0, lo = 255, hi = 0; for (let y = 0; y < 600; y++) { const v = d[(y * 6 + x) * 4]; lo = Math.min(lo, v); hi = Math.max(hi, v); if (y) jump = Math.max(jump, Math.abs(v - d[((y - 1) * 6 + x) * 4])); } return [jump, hi - lo]; }) };
  }).catch(e => ({ fail: String(e).slice(0, 300) }));
  if (r?.skip && !needGL) { console.log("INFO J1: kein WebGL2 in diesem Browser, nicht geprueft"); skipped.add("J1"); return browser.close(); }
  // Weich ausgelaufen verteilt sich der Uebergang auf viele Zeilen. Die harte Umschaltung brachte rund ein Drittel davon in einer einzigen.
  const bad = !r || r.skip ? [r ? "WebGL2 fehlt" : "Shader nicht gefunden"] : r.fail ? [r.fail] : [...r.rows.filter(([jump, range]) => range < 40 || jump > .12 * range).map(([jump, range]) => `Kante: ${jump} von ${range} Stufen zwischen zwei Zeilen`), ...(r.error ? [`WebGL-Fehler ${r.error}`] : [])];
  report("J1", !bad.length && !errors.length, bad.length || errors.length ? [...bad, ...errors.slice(0, 1)].join(" | ") : `Berge laufen in den Himmel aus, groesster Schritt ${r.rows.map(([j, q]) => `${j} von ${q}`).join(", ")} Stufen bei drei Unschaerfen`);
  await browser.close();
}

// ---------------------------------------------------------------- J2: Ueberblenden
// Hier wird wirklich gezeichnet, nur die Uhr steht still. Der erfundene Name der Grafik haelt den Automatikmodus in voller Darstellung.
const DRAWN = `(() => { const G = WebGL2RenderingContext.prototype, keep = [G.drawElements, G.drawArrays, G.drawArraysInstanced, G.drawElementsInstanced]; ${WITH_GL}
  ["drawElements", "drawArrays", "drawArraysInstanced", "drawElementsInstanced"].forEach((n, i) => { G[n] = keep[i]; });
  const get = G.getParameter; G.getParameter = function (k) { return k === 0x9246 || k === 0x1F01 ? "Testgrafik" : get.call(this, k); }; })();`;
async function dissolve() {
  const bad = [], errors = [], r = {};
  for (const reducedMotion of ["no-preference", "reduce"]) { const one = await open({ width: 200, height: 300 }, false, { init: DRAWN, reducedMotion });
  const q = await one.page.evaluate(async still => { const A = window.NiginWaterStudio, v = window.__v, g = document.getElementById("gl"), x = Object.assign(document.createElement("canvas"), { width: 20, height: 30 }).getContext("2d", { willReadFrequently: true });
    const run = n => { for (let k = 0; k < n; k++) v.frame(v.now() + 16); }, pic = () => { x.drawImage(g, 0, 0, 20, 30); return x.getImageData(0, 0, 20, 30).data; }, off = (a, b) => a.reduce((s, q, i) => s + Math.abs(q - b[i]), 0) / a.length, wait = () => new Promise(f => setTimeout(f, 20));
    A.setQuality("auto"); // fertig, sobald nach dem Start der Grafik wieder Bilder dazukommen
    for (let k = 0, ready = false; !ready && k < 1500; k++) { const m = A.getMetrics(), n = m.renderedFrames; v.frame(v.now() + 300); ready = m.webgl && m.panorama > 0 && A.getMetrics().renderedFrames > n; await wait(); }
    if (!A.getMetrics().webgl) return null; const out = {};
    for (const [name, dive] of still ? [["reduziert", false]] : [["oben", false], ["Tauchgang", true]]) { A.usePreset("breeze"); if (dive) A.enterDive(); A.play(); run(14); const old = pic();
      document.querySelector("[data-preset=sunset]").click(); run(1); const first = pic(); run(still ? 12 : 34); const mid = pic(); run(60); const last = pic(); out[name] = [off(old, first), off(old, mid), off(mid, last), off(old, last)]; A.pause(); if (dive) A.leaveDive(); }
    return out; }, reducedMotion === "reduce"); errors.push(...one.errors); await one.browser.close();
  if (q) { Object.assign(r, q); continue; } if (needGL) report("J2", false, "WebGL2 fehlt"); else { console.log("INFO J2: kein WebGL2 in diesem Browser, nicht geprueft"); skipped.add("J2"); } return; }
  for (const id of ["oben", "Tauchgang"]) { const [first, mid, rest, all] = r[id]; if (all < 8) bad.push(`${id}: Szene aendert sich kaum`); if (first > .15 * all) bad.push(`${id}: springt im ersten Bild um ${first.toFixed(1)} von ${all.toFixed(1)}`); if (mid < .1 * all || rest < .1 * all) bad.push(`${id}: kein Uebergang`); }
  if (r.reduziert[0] < .6 * r.reduziert[3]) bad.push("reduzierte Bewegung blendet trotzdem");
  report("J2", !bad.length && !errors.length, bad.length || errors.length ? [...bad, ...errors.slice(0, 1)].join(" | ") : `erstes Bild nur ${r.oben[0].toFixed(1)} und ${r.Tauchgang[0].toFixed(1)} Stufen neben dem alten, Wechsel ${r.oben[3].toFixed(0)} und ${r.Tauchgang[3].toFixed(0)}; mit reduzierter Bewegung sofort`);
}

// ---------------------------------------------------------------- Q: Flusswerkstatt, Wellenregler, Rueckstau (aus den Lieferungen 5.12.3 bis 5.15.0)
async function workshop() {
  const { browser, page, errors } = await open({ width: 390, height: 740 }, false, { flat: true }), bad = [];
  const state = () => page.evaluate(() => { const { meta, volume_m3 } = window.NiginWaterStudio.workshop.state(); return JSON.stringify([meta.source, volume_m3]); });
  const pick = (id, value, tell = true) => page.evaluate(([id, value, tell]) => { const e = document.getElementById(id); e.value = value; if (tell) e.dispatchEvent(new Event("change", { bubbles: true })); }, [id, value, tell]);
  const press = (...ids) => page.evaluate(ids => ids.forEach(id => document.getElementById(id).click()), ids);
  await page.evaluate(() => { document.getElementById("hydroQuick").click(); document.getElementById("wwOpen").click(); document.getElementById("wwSurvey").open = true; });
  await page.waitForFunction(() => document.getElementById("wwInsight").textContent.length > 0, null, { polling: 50, timeout: 10000 });
  const start = await state(), save = await page.evaluate(() => JSON.stringify(JSON.parse(window.NiginWaterStudio.exportSave()).state));
  // Eine Vorschau gehoert zu der Auswahl, die man sieht. Sonst zeigt die Werkstatt den Mai und uebernimmt den Juli.
  await press("wwSectionTry"); await pick("wwReach", "1"); await press("wwApply"); if (await state() !== start) bad.push(`nach Wechsel des Messtags uebernommen: ${await state()}`);
  await press("wwSectionTry"); await pick("wwStep", "4", false); await press("wwApply"); if (await state() !== start) bad.push(`nach stiller Aenderung des Abstands uebernommen: ${await state()}`);
  // Positivkontrolle: Ohne Wechsel dazwischen wird uebernommen, und zwar genau das gezeigte Profil
  await press("wwSectionTry", "wwApply"); const taken = await state(); if (!taken.includes("USGS-S3-1974-05-29")) bad.push(`gezeigtes Profil nicht uebernommen: ${taken}`);
  // Hoehenraster: Beispiel laedt, eine kaputte Datei laesst den Entwurf stehen
  const loaded = () => page.waitForFunction(() => { const t = document.getElementById("wwLoad").textContent; return t && !t.includes("wird"); }, null, { polling: 50, timeout: 10000 }).then(() => page.evaluate(() => [document.getElementById("wwLoad").textContent, document.getElementById("wwAccept").disabled, document.getElementById("wwDraft").hidden]));
  await page.evaluate(() => { document.getElementById("wwGeo").open = true; }); await press("wwDemo"); const demo = await loaded(); if (demo[1] || demo[2]) bad.push(`Beispielraster nicht bereit: ${demo[0]}`);
  await page.setInputFiles("#wwTerrain", { name: "ort.tif", mimeType: "image/tiff", buffer: Buffer.concat([Buffer.from("II*\0", "latin1"), Buffer.alloc(200, 255)]) });
  await page.waitForFunction(() => document.getElementById("wwLoad").textContent.includes("unver"), null, { polling: 50, timeout: 10000 }).catch(() => bad.push("kaputtes Hoehenraster nicht abgelehnt"));
  if (await state() !== taken) bad.push("kaputtes Hoehenraster veraendert den Entwurf");
  // Entfernen braucht zwei Schritte, dazwischen darf der Fokus nicht weg sein
  await press("wwErase"); if (await state() !== taken) bad.push("Entwurf ohne Rueckfrage entfernt"); await press("wwErase"); if (await state() !== start) bad.push("Entwurf bleibt nach der Rueckfrage stehen");
  await press("wwClose"); if (await page.evaluate(() => JSON.stringify(JSON.parse(window.NiginWaterStudio.exportSave()).state)) !== save) bad.push("Werkstatt veraendert die Spielwelt");
  // Der Knopf Schliessen bleibt auch in niedrigen Fenstern am Rand stehen, ganz unten im Inhalt und mit breiterer oder groesserer Schrift.
  for (const [width, height] of [[568, 320], [740, 360], [320, 568]]) for (const css of ["", "#ww12 *{letter-spacing:.12em!important}", "#ww12 :is(button,h2,p,summary){font-size:130%!important}"]) {
    await page.setViewportSize({ width, height });
    const r = await page.evaluate(css => { const sheet = new CSSStyleSheet(); sheet.replaceSync(css); document.adoptedStyleSheets = [sheet]; const w = document.getElementById("ww12"), b = document.getElementById("wwClose"); if (!w.open) document.getElementById("wwOpen").click(); w.scrollTop = 1e6;
      const q = b.getBoundingClientRect(), o = w.getBoundingClientRect(), hit = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2), head = b.closest("header").getBoundingClientRect(); const out = [];
      if (w.scrollTop < 100) out.push("Inhalt rollt nicht"); if (hit !== b || q.top < o.top - 1 || q.bottom > o.bottom + 1 || q.right > o.right + 1) out.push(`Schliessen nicht erreichbar (${Math.round(q.top)} bis ${Math.round(q.bottom)})`); if (head.height > innerHeight * .3) out.push(`Kopf ist ${Math.round(head.height)} hoch`);
      if (w.scrollWidth > w.clientWidth + 1 && !css) out.push("laeuft seitlich ueber"); document.adoptedStyleSheets = []; return out; }, css);
    if (r.length) bad.push(`${width}x${height}${css ? " " + css.match(/[a-z-]+(?=:[.1])/)[0] : ""}: ${r.join(", ")}`);
  }
  report("Q1", !bad.length && !errors.length, bad.length || errors.length ? [...bad, ...errors.slice(0, 1)].join(" | ") : "veraltete Vorschau nie uebernommen, gezeigtes Profil schon, kaputtes Raster abgelehnt, Entfernen mit Rueckfrage, Spielwelt unveraendert, Schliessen in 3 niedrigen und schmalen Fenstern immer erreichbar");
  await browser.close();
}
// Ein Schritt am Regler darf das Wasser nirgends viel staerker aendern als die Schritte daneben. Uhr, Kamera und Licht stehen still.
async function swell() {
  const { browser, page, errors } = await open({ width: 240, height: 420 }, false, { init: DRAWN }), bad = [];
  const steps = await page.evaluate(async () => { const A = window.NiginWaterStudio, v = window.__v, W = 60, H = 105, g = document.getElementById("gl"), x = Object.assign(document.createElement("canvas"), { width: W, height: H }).getContext("2d", { willReadFrequently: true }), wait = () => new Promise(f => setTimeout(f, 20));
    A.setQuality("auto"); for (let k = 0, ready = false; !ready && k < 1500; k++) { const n = A.getMetrics().renderedFrames; v.frame(v.now() + 300); const m = A.getMetrics(); ready = m.webgl && m.panorama > 0 && m.renderedFrames > n; await wait(); }
    if (!A.getMetrics().webgl) return null;
    A.usePreset("breeze"); A.pause(); const save = JSON.parse(A.exportSave()); Object.assign(save.state, { t: 9, pitch: .115, yaw: .8 }); if (!A.importSave(save)) throw Error("Vorzustand abgelehnt"); A.pause();
    const slider = document.getElementById("wave"), pic = p => { slider.value = p; slider.dispatchEvent(new Event("input", { bubbles: true })); for (let k = 0; k < 3; k++) v.frame(v.now() + 300); x.drawImage(g, 0, 0, W, H); const d = x.getImageData(0, 0, W, H).data, y = []; for (let k = Math.round(.42 * H) * W * 4; k < d.length; k += 4) y.push(.299 * d[k] + .587 * d[k + 1] + .114 * d[k + 2]); return y; };
    pic(42); const out = []; let old = pic(43); for (let p = 44; p <= 67; p++) { const now = pic(p); out.push([p, now.reduce((s, q, i) => s + Math.abs(q - old[i]), 0) / now.length]); old = now; } return out; });
  await browser.close();
  if (!steps) { if (needGL) report("Q2", false, "WebGL2 fehlt"); else { console.log("INFO Q2: kein WebGL2 in diesem Browser, nicht geprueft"); skipped.add("Q2"); } return; }
  const middle = [...steps].sort((a, b) => a[1] - b[1])[steps.length >> 1][1], worst = steps.reduce((a, b) => b[1] > a[1] ? b : a);
  if (middle < .5) bad.push(`Regler aendert das Bild kaum (${middle.toFixed(2)} Stufen)`); if (worst[1] > 2 * middle) bad.push(`Sprung bei ${worst[0] - 1} auf ${worst[0]} %: ${worst[1].toFixed(1)} Stufen, ueblich sind ${middle.toFixed(1)}`);
  report("Q2", !bad.length && !errors.length, bad.length || errors.length ? [...bad, ...errors.slice(0, 1)].join(" | ") : `Wellenhoehe 43 bis 67 %: groesster Schritt ${worst[1].toFixed(1)} Stufen bei ${worst[0]} %, ueblich ${middle.toFixed(1)}`);
}
// Eine Grafik ohne Beschleunigung, die nicht fertig wird: Es stauen sich hoechstens zwei Bilder, das Wasser laeuft weiter, und nach acht Sekunden wird wieder gezeichnet.
const SLOW = `${WITH_GL}\n(() => { const G = WebGL2RenderingContext.prototype, get = G.getParameter; G.getParameter = function (k) { return k === 0x9246 || k === 0x1F01 ? "SwiftShader" : get.call(this, k); }; })();`;
async function backlog() {
  const { browser, page, errors } = await open({ width: 200, height: 300 }, false, { init: SLOW }), bad = [];
  const r = await page.evaluate(async () => { const A = window.NiginWaterStudio, v = window.__v, G = WebGL2RenderingContext.prototype, seen = () => A.getMetrics().renderedFrames, run = n => { for (let k = 0; k < n; k++) v.frame(v.now() + 1000 / 60); };
    A.setQuality("auto"); for (let k = 0, ready = false; !ready && k < 1500; k++) { const n = seen(); v.frame(v.now() + 300); ready = A.getMetrics().webgl && seen() > n; await new Promise(f => setTimeout(f, 20)); }
    if (!A.getMetrics().webgl) return null;
    A.usePreset("breeze"); A.play(); run(1); A.pause(); const keep = G.clientWaitSync, blocked = []; G.clientWaitSync = function (s, flags, ms) { if (flags || ms) blocked.push([flags, ms]); return this.TIMEOUT_EXPIRED; };
    A.play(); let n = seen(), t = A.getState().t; run(10); const drawn = seen() - n, ran = A.getState().t - t;
    // Eine neue Fenstergroesse loescht die Zeichenflaeche. Das naechste Bild muss trotz Rueckstau kommen, sonst bliebe sie leer.
    const app = document.getElementById("app"), canvas = document.getElementById("gl"), was = canvas.width; app.style.width = "180px"; window.dispatchEvent(new Event("resize")); for (let k = 0; canvas.width === was && k < 40; k++) await new Promise(f => setTimeout(f, 50));
    n = seen(); run(1); const fresh = [canvas.width !== was, seen() - n]; n = seen(); run(540); const later = seen() - n;
    G.clientWaitSync = keep; A.pause(); return { drawn, ran, later, fresh, blocked: blocked.length, pending: A.getFramePacing?.().pending }; });
  await browser.close();
  if (!r) { if (needGL) report("Q3", false, "WebGL2 fehlt"); else { console.log("INFO Q3: kein WebGL2 in diesem Browser, nicht geprueft"); skipped.add("Q3"); } return; }
  if (!r.fresh[0]) bad.push("Fenstergroesse nicht gewechselt"); else if (r.fresh[1] !== 1) bad.push("nach neuer Fenstergroesse bleibt das Bild leer");
  if (r.drawn !== 2) bad.push(`${r.drawn} statt 2 Bilder bei stehender Grafik`); if (Math.abs(r.ran - 10 / 60) > .02) bad.push(`Wasser lief ${r.ran.toFixed(3)} s statt 0.167 s`); if (r.later < 5) bad.push(`Anzeige bleibt haengen (${r.later} Bilder in 9 s)`); if (r.blocked) bad.push("Spiel wartet auf die Grafik"); if (r.pending) bad.push(`${r.pending} offene Marken in der Pause`);
  report("Q3", !bad.length && !errors.length, bad.length || errors.length ? [...bad, ...errors.slice(0, 1)].join(" | ") : `bei stehender Grafik 2 von 10 Bildern, Wasser laeuft ${r.ran.toFixed(3)} s weiter, nach acht Sekunden wieder ${r.later} Bilder`);
}

// E8, E5 und U2 laufen allein. Sie brauchen echte Bilder, und die bekommt in Firefox nur das oberste Fenster: Verdeckte Fenster
// zeichnen dort nach 1, 2, 4, 8 ... Sekunden, also fast nicht mehr. Ausserdem bremsen andere Pruefungen die Bilder zusaetzlich.
if (want("E8")) await live();
if (want("E5")) await clock();
await Promise.all([want("E1", "E2", "E3", "E4", "E6", "E7") && inputs(), want("A1") && ascent(), want("S1") && saves(),
  want("O1") && covered(), want("O2") && stats(), want("C1") && controls()]);
await Promise.all([want("B1") && boot(), want("F1") && fields(), want("V1") && fullscreen(), want("D1", "H1") && rest(), want("K1") && sound()]);
await Promise.all([want("N1") && shortcuts(), want("P1") && gamepad(), want("M1") && gestures(), want("W1") && physics(), want("Y1") && access()]);
// Einer frueheren Fassung fehlen hier ganze Bedienelemente. Das ist ein Befund und kein Abbruch.
const safely = (id, f) => want(id) && f().catch(e => report(id, false, `abgebrochen: ${String(e).split("\n")[0].slice(0, 200)}`));
await Promise.all([safely("P2", padEverywhere), safely("P3", padMap), safely("S2", controlSave), safely("H3", channel)]);
await safely("U1", keymap);
await safely("U2", keyboardOnly);
await safely("H2", tasks);
await Promise.all([safely("A2", surfaced), safely("J1", mirror), safely("J2", dissolve)]);
await safely("R1", memory);
await Promise.all([safely("Q1", workshop), safely("Q3", backlog)]);
await safely("Q2", swell);
if (want("L1")) await loss();
if (want("T1")) await device();       // allein: misst Bildabstaende
if (want("O3")) await layout();
if (want("O4")) await edges();
if (want("G1")) await renderer();     // allein: Ultra lastet einen Rechner ohne Grafikkarte aus
const wrong = Object.entries(results).filter(([id, pass]) => pass === expected.includes(id)).map(([id]) => id);
const missing = expected.filter(id => !(id in results) && !skipped.has(id));
console.log(wrong.length || missing.length ? `NICHT WIE ERWARTET: ${[...wrong, ...missing].join(", ")}` : `WIE ERWARTET: ${Object.keys(results).length} Pruefungen`);
process.exit(wrong.length || missing.length ? 1 : 0);
