// Gegenprobe zur Regression: Baut je einen gezielten Fehler in die aktuelle Fassung ein. Die genannte Pruefung muss ihn finden.
//
//   node tests/mutation.mjs DATEI.html [--browser chromium|firefox|webkit] [--only P1,K1] [--parallel 2] [--teil 1/2]
//
// Anders als die Negativkontrolle mit 4.27.1 scheitert hier keine Pruefung bloss daran, dass es eine Funktion noch nicht gab.
// Die Pruefsumme der Sicherheitsregel wird je Fehler neu berechnet. Sonst startete das Spiel gar nicht, und alles waere aus dem falschen Grund rot.
import { createHash } from "node:crypto";
import { execFile } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const argv = process.argv.slice(2), opt = (name, fallback) => { const k = argv.indexOf(name); return k < 0 ? fallback : argv.splice(k, 2)[1]; };
const engine = opt("--browser", "chromium"), only = opt("--only", "").split(",").filter(Boolean), parallel = +opt("--parallel", "2"), [part, parts] = opt("--teil", "1/1").split("/").map(Number);
if (!(part >= 1 && part <= parts)) { console.error("--teil erwartet zum Beispiel 1/2"); process.exit(2); }
if (!argv[0]) { console.error("Aufruf: node tests/mutation.mjs DATEI.html"); process.exit(2); }
const source = readFileSync(resolve(argv[0]), "utf8").replace(/\r\n/g, "\n");

// [Zeuge, eingebauter Fehler, Stelle, Ersatz]
const MUTANTS = [
  ["H1", "Fokusverlust loest keine Taste", " window.addEventListener('blur',resetActiveControls);\n", "\n"],
  ["V1", "Vollbildknopf immer sichtbar", "const canFullscreen=!!(document.fullscreenEnabled&&document.documentElement.requestFullscreen);", "const canFullscreen=true;"],
  ["C1", "Blick-Empfindlichkeit ohne Wirkung", "s.yaw-=dx*ctl.x*(ctl.invX?-1:1)", "s.yaw-=dx*(ctl.invX?-1:1)"],
  ["N1", "Q ohne Wirkung", "lift('down')?1:0),on('fast')]", "lift('down')?1:0),0]"],
  ["N1", "Browser-Kuerzel wirken im Spiel", "if(e.metaKey||e.altKey||e.ctrlKey&&!isControl&&(!s.explore||e.code==='KeyF'||e.code==='KeyR'||!SWIM_ACTIONS.includes(a)&&!TURN_ACTIONS.includes(a)&&!['act','view','mouse'].includes(a)))return;", ""],
  ["N1", "keine Rueckfrage vor dem Schliessen", "if(s.explore&&keyDive){", "if(false){"],
  ["N1", "Rueckfrage nur mit gehaltener Taste", "if(s.explore&&keyDive){", "if(s.explore&&swimKeys.size){"],
  ["N1", "Zuhoerer erst beim Tastendruck angemeldet", ["function updateSwimHUD(){guardLeave();", "SWIM_ACTIONS.includes(a)){keyDive=true;"], ["function updateSwimHUD(){if(!s.explore)guardLeave();", "SWIM_ACTIONS.includes(a)){guardLeave();keyDive=true;"]],
  ["N1", "Taste haengt nach Cmd", "if(swimKeys.size){swimInput.mark(e);swimKeys.clear()}", ""],
  ["N1", "Fokus springt beim Eintauchen auf einen Knopf", "if(switched)was.blur();else ", ""],
  ["P1", "Gamepad-Stick ohne Wirkung", "return {x:mx,z:-my,", "return {x:0,z:0,"],
  ["P1", "Gamepad ohne Ruhezone", "const deadzone=(x,y)=>radialDead(x,y,DEAD[ctl.dead][1]);", "const deadzone=(x,y)=>[x,y];"],
  ["P2", "Gamepad ruht ausserhalb des Schwimmens", "if(!deviceTest.running||!$('deviceCard').hidden)padFrame(now,dt);", ""],
  ["P2", "Knopf vom Oeffnen wirkt gleich im Menue weiter", "hit=i=>!fresh&&!!down[i]&&!was[i]", "hit=i=>!!down[i]"],
  ["P3", "umgelegter Knopf schwimmt bei offenen Einstellungen", " if(padMenuOpen())return {x:mx,z:-my,up:0,down:0,fast:false};\n", ""],
  ["P2", "Fenster-Menue mit dem Gamepad unerreichbar", "if(act('windows')){setMenu(true);return}", ""],
  ["P2", "gehaltenes Steuerkreuz laeuft nicht weiter", "pad.next=now+(pad.dir===dir?110:420)", "pad.next=1e12"],
  ["U1", "Beschriftung erst nach der ersten Aenderung", ".then(m=>{for(const [code,key] of m)learnKey(code,key)}).catch(()=>{});\n showKeys();", ".then(()=>{}).catch(()=>{});"],
  ["U1", "eine Taste auf zwei Aktionen", "binds[a][i]='';if(old&&", "if(false&&"],
  ["U1", "neue Leertaste loest den Knopf gleich aus", ["if(!keyAsk||e.key==='Tab')return;e.preventDefault();", "keySwallow=null;e.preventDefault();"], ["if(!keyAsk||e.key==='Tab')return;", "keySwallow=null;"]],
  ["U1", "Tab haelt im Feld fest", "if(!keyAsk||e.key==='Tab')return;", "if(!keyAsk)return;"],
  ["U1", "Hinweise bleiben beim Umlegen stehen", "b.querySelector('kbd').dataset.k=hintText(a);", ""],
  ["U1", "Buchstabenschalter ohne Wirkung", "if(!ctl.letters&&e.key?.length===1&&e.key!==' ')return;", ""],
  ["U2", "kurzer Druck geht zwischen zwei Bildern verloren", "if(h){this.book(h,this.stamp(e));this.held.delete(e.code)}", "if(h)this.held.delete(e.code)"],
  ["U2", "Pause zeichnet auch beim Drehen nur viermal je Sekunde", "&&seen===lastSeen&&!(", "&&!("],
  ["U2", "Pause zeichnet immer in voller Rate", "(!s.playing||gameInputBlocked())&&now-lastDraw<250&&seen===lastSeen", "false"],
  ["U2", "Pfeile in den Reitern drehen die Kamera mit", "at?.closest?.('#sidebar,#windowMenu,[role=tab],[role=slider]')", "false"],
  ["S2", "Spielstand vergisst die Tasten", "if(binds[a].join()!==base[a].join())keys[a]=[...binds[a]];", ";"],
  ["S2", "doppelte Tasten werden geladen", "return !all.some(([a,k],i)=>all.some(([b,m],j)=>j>i&&k===m&&together(a,b)))&&next}", "return next}"],
  ["S2", "Spielstand schreibt immer die neue Fassung", "Object.keys(CONTROL_FIELDS).some(id=>out[id]!==controlDefault(id))?out:null", "true?out:null"],
  ["H2", "Welle laeuft mit der Fliessgeschwindigkeit", "return {h,u,front:h*u/(h-hr)}}", "return {h,u,front:u}}"],
  ["H2", "Vorhersage zaehlt nicht", "return {ok:off<=.2,", "return {ok:true,"],
  ["H2", "Vorlauf der Stroemung entfaellt", "prep:keep?0:k.prep||0,", "prep:0,"],
  ["H2", "Furt ohne Gefaelle", "bed[i]=-FORD.depth(z)-FORD.slope*x}", "bed[i]=-FORD.depth(z)}"],
  ["H2", "Aufgabe rechnet in der Spielwelt", "lab2.grid??=new NiginShallowFlow({grid:32});", "lab2.grid??=shallowFlow;"],
  ["P3", "Tausch laesst einen Knopf doppelt stehen", "for(const f of flip)for(const a in PAD_ACTIONS)", "for(const f of [action])for(const a in PAD_ACTIONS)"],
  ["P3", "gehaltener Knopf wird gleich vergeben", "i<16&&hit(i)", "i<16&&down[i]"],
  ["P3", "Einstellungen auf A sperren das Menue", "&&!PAD_MENU.includes(pads.panel)", ""],
  ["P3", "Belegung wirkt nicht im Tauchgang", "up:pressed('up')?1:0", "up:gp.buttons[0]?.pressed?1:0"],
  ["P3", "Sticks tauschen wirkt nicht im Tauchgang", "sw=ctl.swapSticks?2:0;", "sw=0;"],
  ["P3", "beide Wege in die Einstellungen lassen sich verlieren", "if(padLocked(next))return null;", ""],
  ["P3", "verdraengte Aktion verliert ihren Knopf trotz freier Knoepfe", ":free??-1,flip", ":-1,flip"],
  ["P3", "Menueknopf wirkt nach dem Schliessen weiter", "for(const i of PAD_MENU)if(down[i])pad.held.add(i);", ""],
  ["P3", "Aufdruck immer wie bei Xbox", "kind=padMaker(String(gp.id));", "kind='xbox';"],
  ["S2", "Spielstand vergisst die Gamepad-Knoepfe", "if(moved.length||ctl.swapSticks){", "if(false){"],
  ["S2", "doppelte Gamepad-Knoepfe werden geladen", "return !all.some((a,i)=>all.some((b,j)=>j>i&&next[a]===next[b]&&padTogether(a,b)))&&!padLocked(next)&&next}", "return next}"],
  ["S2", "Spielstand ohne Gamepad laesst alte Knoepfe stehen", "pads=version===3?validPads(c.pads):defaultPads();", "if(version===3)pads=validPads(c.pads);"],
  ["H2", "am Wehr zaehlt nur die Hoehe", "b=q.b/q.m,m=b/a,", "b=q.b/q.m,m=v.b/v.a,"],
  ["H2", "Wasser vor dem Wehr steigt nicht", "(v.b-v.a)*ease((t-3)/18)", "0"],
  ["H2", "Vorlauf der falschen Aufgabenstellung", "(taskNow().make?lab2.nr:'')", "''"],
  ["H2", "Staulinie ohne Fliessgeschwindigkeit", "/(1-q*q/(g*h**3)),d=.05", ",d=.05"],
  ["H3", "Stufen in der Sohle treiben Wasser an", "left[i]=p+g*(hL+a)/2*(sill-bL)", "left[i]=p"],
  ["H3", "Laengsschnitt ohne Reibung", "m=this.g*this.manning**2;", "m=0;"],
  ["H3", "Laengsschnitt nur noch erster Ordnung", "a*c<=0?0:", "true?0:"],
  ["M1", "Sammeln ohne Wirkung", "s.collected|=1<<r.i;", ""],
  ["M1", "Tippen ohne Wasserring", "if(rippleScreen(e.clientX,e.clientY)&&soundOn)", "if(false)"],
  ["M1", "Mausrad mit Strg springt", "clamp(e.deltaY,-25,25)*.01", "e.deltaY*.01"],
  ["M1", "Zoom mit zwei Fingern ohne Wirkung", "s.radius=clamp(s.radius*s.lastPinchDist/Math.max(8,nd),2.9,70)", "0"],
  ["K1", "Pause bleibt hoerbar", "on=o.playing?1:0;", "on=1;"],
  ["K1", "Spitzen ungebremst", "limit.connect(ceil);ceil.connect(ctx.destination);", "limit.connect(ctx.destination);"],
  ["K1", "Klang als feste Schleife", ["n.playbackRate.value=rate*(1+vary*(pick()-.5));", "n.start(next,pick()*b.duration);"], ["n.playbackRate.value=rate;", "n.start(next,next*rate%b.duration);"]],
  ["K1", "Tonausgabe ruht nie", "if(now-quiet>2500&&!g.voices)", "if(false)"],
  ["K1", "Ton kehrt durch Tippen nicht zurueck", "document.addEventListener(e,()=>{if(!resting)wake()},true)", "document.addEventListener(e,()=>{},true)"],
  ["K1", "Ton kehrt nach Tab-Wechsel nicht zurueck", "else if(!resting)wake()});", "});"],
  ["T1", "Fokus geht nach dem Geraetetest verloren", "$('deviceCopy').focus({preventScroll:true});", ""],
  ["T1", "Geraetetest misst mit Rueckstand", "T.hold=true;", ""],
  ["T1", "verspaeteter Ausfall der Grafik bleibt liegen", "canvas.addEventListener('webglcontextlost',late,{once:true})", "0"],
  ["T1", "Geraetetest haelt eine angehaltene Seite fuer fehlende Bilder", ["done=false,idle=0;", "else if(++idle>=38)end('stalled')", "return end('cancel');idle=0;"], ["done=false,last=performance.now();", "else if(performance.now()-last>3000)end('stalled')", "return end('cancel');last=performance.now();"]],
  ["T1", "Geraetetest wartet endlos auf ausbleibende Bilder", "else if(++idle>=38)end('stalled')", ""],
  ["O3", "lange Werte laufen seitlich aus den Einstellungen",[".hydro-metrics{grid-template-columns:minmax(0,1fr)}", ".hydro-metrics>div,.techrow,#pane-hydro .control label{flex-wrap:wrap}"], ["", ""]],
  ["O3", "Kopf der Tauchanzeige bricht nicht um, Nachmessen aus", [" .hud-main{flex-wrap:wrap;gap:0 9px;padding-right:38px}", "syncCovered();fitLayout()}"], [" .hud-main{gap:9px;padding-right:38px}", "syncCovered()}"]],
  ["O4", "Oberflaeche misst nicht nach", "syncCovered();fitLayout()}", "syncCovered()}"],
  ["O4", "Schriftwechsel im laufenden Spiel bleibt unbemerkt", "watch.observe(app);watch.observe($('fitProbe'))", "0"],
  ["O4", "Fadenkreuz bleibt beim Messen aussen vor", "cross&&overlap(q,cross,8)", "false"],
  ["O4", "Play schrumpft ohne Symbol", "'title','hero','play']};", "'title','hero']};"],
  ["O4", "Kopfzeile bleibt beim Messen aussen vor", "const FIT={top:['status','labels','name','tight','menu','full','logo'],", "const FIT={top:[],"],
  ["A2", "Blick bleibt nach dem Auftauchen unten", ["s.autoSurface=levelView=true;", "performance.now()-lookedAt>600)levelView=true}"], ["s.autoSurface=true;", "false)levelView=true}"]],
  ["A2", "Taucher steht still, waehrend Wellen ueber ihn laufen", "if(yy===0&&p[1]>surface-.35){", "if(false){"],
  ["A2", "Aufrichten ueberstimmt eigenes Umschauen", "tookView=()=>{levelView=false;", "tookView=()=>{levelView=true;"],
  ["R1", "Aufloesungsregler legt jedes Mal neue Puffer an", "t.full[0]>=w&&t.full[1]>=h&&", "t.full[0]===w&&t.full[1]===h&&"],
  ["R1", "Adressleiste legt jedes Mal neue Puffer an", "<=fw*fh*1.6", "<=fw*fh"],
  ["R1", "Szenenwechsel laesst Puffer liegen", "z.hold||=makeTarget(...t.full)", "z.hold=makeTarget(...t.full)"],
  ["R1", "Weichzeichner ueber dem laufenden Bild", "#modalBackdrop{position:fixed;inset:0;", "#modalBackdrop{backdrop-filter:blur(2px);position:fixed;inset:0;"],
  ["R1", "Grafik kommt am Stueck zurueck und haelt die Seite an", " bootRenderer(true)});", " try{buildGL(openGL())}catch(e){startFallback()}});"],
  ["R1", "nach mehreren Ausfaellen kein Sparmodus", "if(gpuLosses.length>=3&&s.quality!=='eco'){", "if(false){"],
  ["J1", "Berge enden in der Spiegelung an einer harten Kante", ["if(uLandscape<.5||v>1.+w||v<-.02)return sky;", "a.a*=1.-smoothstep(1.-.5*w,1.+w,v);"], ["if(uLandscape<.5||v>1.02||v<-.02)return sky;", ""]],
  ["J2", "Szene springt statt zu blenden", "function sceneTo(id){startFade();", "function sceneTo(id){"],
  ["J2", "Lichtstrahlen fehlen im alten Bild", "of [[t,z.hold],[g,z.holdGlow]])", "of [[t,z.hold]])"],
  ["J2", "reduzierte Bewegung blendet trotzdem", "function startFade(ms=700){const z=r;if(s.visualReduced||", "function startFade(ms=700){const z=r;if("],
  ["L1", "Qualitaetswechsel ohne Blick auf den Grafikverlust", "s.quality=q;s.qualityScale=1;if(gl&&r&&!gl.isContextLost()){", "s.quality=q;s.qualityScale=1;if(gl&&r){"],
  ["W1", "Loeser verschmiert die Stosswelle", "const mass=.5*(sL*nL+sR*nR)-.5*amax*(sR-sL);", "const mass=.5*(sL*nL+sR*nR)-.9*amax*(sR-sL);"],
  ["Y1", "Regler ohne Beschriftung", '<label for="wave">', "<label>"],
  ["Y1", "Auswahl im hohen Kontrast unsichtbar", "@media(forced-colors:active){", "@media(forced-colors:none) and (width:1px){"],
  ["Y1", "lange Meldung verschwindet zu frueh", "Math.max(2200,900+m.length*55)", "2200"],
  ["Y1", "Hintergrund wechselt spaeter als die Schrift", "transition:border-color .15s", "transition:background .15s,border-color .15s"],
  ["Y1", "Netzzugriff erlaubt", "connect-src 'none'", "connect-src *"],
  ["Q1", "veraltete Vorschau wird uebernommen", "if(!future?.selection||future.selection===selection())return false;", "return false;"],
  ["Q1", "Entwurf verschwindet ohne Rueckfrage", "if(el('Erase').dataset.confirm!=='yes'){", "if(false){"],
  ["Q1", "Kopf der Flusswerkstatt rollt weg", "#ww12 header{padding:5px 14px;flex-wrap:nowrap}", "#ww12 header{position:static}"],
  ["Q2", "See springt bei 45 % aufs Netz", "if(!eligible||wave>=.65)return 1;", "if(!eligible||wave>.45)return 1;"],
  ["Q3", "Bilder stauen sich ohne Grenze", "if(queue.length<2)return true;", "return true;"],
  ["Q3", "Bild bleibt nach neuer Fenstergroesse leer", "if(canvasBlank)framePacer.reset();else if(", "if("],
  ["Q3", "Anzeige haengt bei stehender Grafik fest", "if(now-first.at>=8000){fail();return true}", ""],
];
const hash = text => createHash("sha256").update(text).digest("base64");
function build(find, replace) {
  let t = source; const to = [replace].flat();
  for (const [k, part] of [find].flat().entries()) { if (!t.includes(part)) throw Error(`Stelle nicht gefunden: ${part.slice(0, 80)}`); t = t.replaceAll(part, () => to[k]); }
  for (const tag of ["script", "style"]) { const body = t.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))[1]; t = t.replace(new RegExp(`${tag}-src 'sha256-[^']+'`), () => `${tag}-src 'sha256-${hash(body)}'`); }
  return t;
}
const dir = mkdtempSync(join(tmpdir(), "mutation-")), runner = fileURLToPath(new URL("regression.mjs", import.meta.url));
const run = (file, id) => new Promise(done => execFile(process.execPath, [runner, file, "--browser", engine, "--only", id], { timeout: 480000, maxBuffer: 1e7 }, (error, out, err) => done({ line: out.split("\n").find(l => l.startsWith(`PASS ${id}:`) || l.startsWith(`FAIL ${id}:`)) ?? "", tail: (out + err).trim().slice(-300) })));
const todo = MUTANTS.map((m, i) => [i, ...m]).filter(([i, id]) => (!only.length || only.includes(id)) && i % parts === part - 1), missed = []; let found = 0;
// Vorprobe: Ohne eingebauten Fehler muss jeder Zeuge gruen sein, sonst beweist sein Rot nichts.
for (const id of new Set(todo.map(m => m[1]))) todo.unshift([`ohne-${id}`, id, null]);
async function worker() {
  for (let m; (m = todo.shift());) {
    const [i, id, name, find, replace] = m, file = join(dir, `mutant-${i}.html`);
    try {
      writeFileSync(file, name ? build(find, replace) : source); const { line, tail } = await run(file, id), ok = line.startsWith(name ? "FAIL" : "PASS");
      if (ok) found += !!name; else missed.push(name ?? `${id} ohne Fehler`);
      console.log(`${ok ? "OK    " : "FEHLT "} ${id} ${name ?? "ohne eingebauten Fehler gruen"}${name || !ok ? `: ${(line || tail).slice(0, 420)}` : ""}`);
    } catch (e) { missed.push(name ?? id); console.log(`FEHLT  ${id} ${name}: ${e.message}`); }
  }
}
await Promise.all(Array.from({ length: parallel }, worker)); rmSync(dir, { recursive: true, force: true });
console.log(missed.length ? `NICHT GEFUNDEN: ${missed.join(", ")}` : `ALLE GEFUNDEN: ${found} eingebaute Fehler`);
process.exit(missed.length ? 1 : 0);
