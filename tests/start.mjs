// Startprobe: Besucht die Seite wie ein Mensch. Startseite, "Jetzt spielen", Play, Eintauchen, Schwimmen, Herunterladen.
// Der Vergleich der Pruefsummen (live.py) zeigt, dass die richtigen Dateien ausgeliefert werden, erst dieser Lauf, dass sie dort auch funktionieren.
//
//   node tests/start.mjs ADRESSE [--browser chromium|firefox|webkit] [--warten SEKUNDEN] [--bild DATEI.png]
//   node tests/start.mjs lokal [...]        liefert das Repository selbst aus, unter demselben Unterpfad wie GitHub Pages
//   node tests/start.mjs --selbsttest [...] baut Fehler in die Auslieferung ein, jeder muss mit dem passenden Grund auffallen
//
// Ende mit 0: laeuft. 1: erreichbar, aber etwas stimmt nicht. 3: nicht erreichbar, ueber das Spiel sagt der Lauf dann nichts.
import { createRequire } from "node:module";
import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { dirname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const playwright = createRequire(join(process.cwd(), "noop.js"))("playwright");
const argv = process.argv.slice(2), opt = (name, fallback) => { const k = argv.indexOf(name); return k < 0 ? fallback : argv.splice(k, 2)[1]; };
const engine = opt("--browser", "chromium"), patience = +opt("--warten", "0") * 1000, trial = argv.includes("--selbsttest"), picture = opt("--bild", ""), root = dirname(dirname(fileURLToPath(import.meta.url)));
const sums = Object.fromEntries(readFileSync(join(root, "SHA256SUMS.txt"), "utf8").trim().split("\n").map(l => l.split("  ").reverse()));
const parts = name => name.match(/_v(\d+)_(\d+)_(\d+)\.html$/).slice(1).map(Number), game = Object.keys(sums).sort((a, b) => { const x = parts(a), y = parts(b); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; }).pop(), version = parts(game).join(".");
class Unreachable extends Error {}
class Old extends Error {}
const wait = ms => new Promise(done => setTimeout(done, ms));
const must = (ok, text) => { if (!ok) throw Error(text); };

// Firefox fragt von sich aus nach /favicon.ico. Die Seiten verlangen keins und verbieten jedes Bild, also meldet die Konsole eine Sperre.
// Das ist die Sicherheitsregel bei der Arbeit und kein Fehler der Seite. Ausgenommen ist genau dieser Abruf vom eigenen Server.
const askedByBrowser = (text, address) => { const at = text.match(/Content-Security-Policy: .*\(img-src\) at (https?:\/\/\S+)/)?.[1]; return at === new URL("/favicon.ico", address).href; };

async function visit(address) {
  const browser = await playwright[engine].launch(engine === "chromium" ? { args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] } : {});
  const page = await (await browser.newContext({ viewport: { width: 640, height: 480 }, acceptDownloads: true })).newPage(), trouble = [], asked = [];
  page.setDefaultTimeout(trial ? 12000 : 60000); page.on("pageerror", e => trouble.push(String(e))); page.on("console", m => m.type() === "error" && !askedByBrowser(m.text(), address) && trouble.push("Konsole: " + m.text().slice(0, 400)));
  page.on("request", r => asked.push(r.url()));
  try {
    const go = async (what, step) => { let answer; try { answer = await step(); } catch (e) { throw new Unreachable(`${what}: ${String(e.message).split("\n")[0]}`); }
      if (answer.status() >= 500 || answer.status() === 429) throw new Unreachable(`${what}: Antwort ${answer.status()}`); must(answer.status() < 400, `${what}: Antwort ${answer.status()}`); };
    await go("Startseite", () => page.goto(address, { waitUntil: "load" }));
    const link = await page.getByRole("link", { name: /Jetzt spielen/ }).getAttribute("href");
    if (link !== game) throw new Old(`Startseite verweist auf ${link} statt ${game}`);
    // Herunterladen: Was auf dem Rechner ankommt, ist die gepruefte Datei
    const [file] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name: /Herunterladen/ }).click()]);
    const broken = await file.failure(); must(!broken, `Download scheitert (${broken})`);
    must(file.suggestedFilename() === game, `Download heisst ${file.suggestedFilename()}`);
    must(createHash("sha256").update(readFileSync(await file.path())).digest("hex") === sums[game], "heruntergeladene Datei weicht von der Pruefsumme ab");
    await go("Spiel", () => Promise.all([page.waitForNavigation({ waitUntil: "load" }), page.getByRole("link", { name: /Jetzt spielen/ }).click()]).then(([answer]) => answer));
    try { await page.waitForFunction(() => window.NiginWaterStudio && !/VORBEREITET|INITIALISIERUNG/.test(document.getElementById("gpuStatus").textContent), null, { polling: 100 }); } catch { throw Error(`Spiel startet nicht${trouble.length ? ": " + trouble[0] : ""}`); }
    must((await page.locator(".logo small").textContent()).endsWith(" " + version), "Spiel nennt eine andere Version");
    if (!(await page.locator("#app.running").count())) await page.locator("#play").click();
    const drawn = await page.evaluate(() => window.NiginWaterStudio.getMetrics().renderedFrames);
    await page.waitForFunction(n => window.NiginWaterStudio.getMetrics().renderedFrames >= n + 3, drawn, { polling: 100 }).catch(() => { throw Error("Nach Play kommen keine neuen Bilder"); });
    await page.locator("#startDive").click(); await page.locator("#app.exploring").waitFor();
    // Vorwaerts heisst naeher ans Ziel, der Lichtkern liegt beim Eintauchen voraus
    await page.keyboard.down("w");
    await page.waitForFunction(() => { const [, m] = document.getElementById("targetDistance").textContent.match(/· (\d+) m/) || []; window.__from ??= +m; return +m <= window.__from - 2; }, null, { polling: 100, timeout: 30000 }).catch(() => { throw Error("Schwimmen mit W bringt das Ziel nicht naeher"); });
    await page.keyboard.up("w");
    // Vor dem Bildschirmfoto auswerten: Playwright setzt dafuer in WebKit selbst eine leere Formatvorlage in die Seite, die deren Sicherheitsregel sperrt
    await page.waitForTimeout(200); must(!trouble.length, trouble.slice(0, 5).join(" | "));
    // Das Bild ist nicht einfarbig: Streuung der Helligkeit in der Bildmitte, gemessen am Bildschirmfoto
    const shot = await page.screenshot({ timeout: 60000, ...(picture ? { path: picture } : {}) }), blank = await browser.newPage();
    const spread = await blank.evaluate(async data => { const i = new Image(); i.src = "data:image/png;base64," + data; await i.decode(); const c = document.createElement("canvas"); c.width = 320; c.height = 120; const x = c.getContext("2d"); x.drawImage(i, 160, 180, 320, 120, 0, 0, 320, 120);
      const d = x.getImageData(0, 0, 320, 120).data, v = []; for (let k = 0; k < d.length; k += 4) v.push(d[k] * .3 + d[k + 1] * .59 + d[k + 2] * .11); const m = v.reduce((s, q) => s + q) / v.length; return Math.sqrt(v.reduce((s, q) => s + (q - m) ** 2, 0) / v.length); }, shot.toString("base64"));
    must(spread > 1, `Bild ist einfarbig (Streuung ${spread.toFixed(2)})`);
    const foreign = asked.filter(u => /^https?:/.test(u) && new URL(u).origin !== new URL(address).origin); must(!foreign.length, `fremde Adresse abgerufen: ${foreign[0]}`);
    const status = await page.locator("#gpuStatus").textContent();
    return `${engine} ${browser.version()}: ${game} startet, spielt und taucht (${status}, Streuung ${spread.toFixed(1)}), Download stimmt mit der Pruefsumme ueberein, ${asked.length} Abrufe, alle vom eigenen Server`;
  } catch (e) { if (picture) await page.screenshot({ path: picture, timeout: 60000 }).catch(() => {}); throw e; } finally { await browser.close(); }
}

const base = "/nigin-wasserwelt/";
function serve(change = (name, body) => body) {
  return new Promise(ready => { const server = createServer((ask, answer) => {
    const path = decodeURIComponent(new URL(ask.url, "http://x").pathname), name = path === base ? "index.html" : normalize(path.slice(base.length));
    let body = null; if (path === base || /^[\w.-]+\.html$/.test(name) && path.startsWith(base)) try { body = change(name, readFileSync(join(root, name))); } catch {}
    if (typeof body === "number") { answer.writeHead(body).end(); return; }
    answer.writeHead(body === null ? 404 : 200, { "content-type": "text/html; charset=utf-8" }).end(body ?? "nicht gefunden"); });
    server.listen(0, "127.0.0.1", () => ready({ address: `http://127.0.0.1:${server.address().port}${base}`, stop: () => new Promise(done => { server.closeAllConnections(); server.close(done); }) })); });
}
const kind = e => e instanceof Unreachable ? "NICHT ERREICHBAR" : e instanceof Old ? "ALTER STAND" : "FEHLER";

if (trial) {
  const swap = (from, to) => (name, body) => name === game ? Buffer.from(body.toString().replace(from, to)) : body;
  const faults = [["Spiel fehlt", (name, body) => name === game ? null : body, "Download scheitert"], ["Spiel abgeschnitten", (name, body) => name === game ? body.subarray(0, body.length >> 1) : body, "Pruefsumme"],
    ["Startseite verweist auf eine andere Fassung", (name, body) => name === "index.html" ? Buffer.from(body.toString().replaceAll(game, "NIGIN_Wasserwelt_v4_27_1.html")) : body, "ALTER STAND"],
    ["Server antwortet mit 503", () => 503, "NICHT ERREICHBAR"], ["Sicherheitsregel passt nicht zum Programm", null, "startet nicht"]];
  let missed = 0;
  // Die Ausnahme fuer das Seitensymbol muss eng bleiben: anderer Pfad, fremder Server und andere Sperren zaehlen weiter als Fehler
  const note = (kind, at) => `[JavaScript Error: "Content-Security-Policy: The page\u2019s settings blocked the loading of a resource (${kind}) at ${at} because it violates the following directive: \u201cdefault-src 'none'\u201d"]`, here = "http://127.0.0.1:4711" + base;
  const narrow = [["img-src", "http://127.0.0.1:4711/favicon.ico", true], ["img-src", "http://127.0.0.1:4711/bild.png", false], ["img-src", "https://example.com/favicon.ico", false], ["script-src", "http://127.0.0.1:4711/favicon.ico", false]].every(([kind, at, want]) => askedByBrowser(note(kind, at), here) === want);
  missed += !narrow; console.log(`${narrow ? "PASS" : "FAIL"} nur der eigene Abruf des Seitensymbols ist ausgenommen`);
  for (const [name, change, reason] of faults) {
    // Beim letzten Fehler stimmt der Download, nur die im Browser geoeffnete Fassung ist kaputt: Der erste Abruf bekommt die richtige Datei
    let n = 0; const site = await serve(change ?? ((file, body) => file === game && n++ ? swap(/script-src 'sha256-[^']+'/, "script-src 'none'")(file, body) : body)); let text = "kein Fehler gemeldet";
    try { await visit(site.address); } catch (e) { text = `${kind(e)}: ${e.message}`; } await site.stop();
    const ok = text.includes(reason); missed += !ok; console.log(`${ok ? "PASS" : "FAIL"} erkennt: ${name} (${text.slice(0, 160)})`);
  }
  process.exit(missed ? 1 : 0);
}
if (!argv[0]) { console.error("Aufruf: node tests/start.mjs ADRESSE|lokal|--selbsttest"); process.exit(2); }
const site = argv[0] === "lokal" ? await serve() : { address: argv[0].replace(/\/*$/, "/"), stop() {} }, end = Date.now() + patience;
for (;;) {
  try { console.log("PASS " + await visit(site.address)); await site.stop(); process.exit(0); } catch (e) {
    // Gewartet wird nur auf die Auslieferung. Ein Spiel, das ankommt und nicht laeuft, wird durch Warten nicht richtig.
    if (!(e instanceof Unreachable || e instanceof Old) || Date.now() >= end) { console.log(`${kind(e)}: ${e.message}`); await site.stop(); process.exit(e instanceof Unreachable ? 3 : 1); }
    console.log(`warte: ${e.message}`); await wait(Math.min(20000, Math.max(0, end - Date.now())));
  }
}
