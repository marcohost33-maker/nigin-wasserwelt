<h1 align="center">NIGIN · Wasserwelt</h1>

<p align="center"><b><a href="https://marcohost33-maker.github.io/nigin-wasserwelt/NIGIN_Wasserwelt_v4_27_3.html">▶ Im Browser spielen</a></b> &nbsp;·&nbsp; <b><a href="https://marcohost33-maker.github.io/nigin-wasserwelt/">⬇ HTML herunterladen</a></b> &nbsp;·&nbsp; Version 4.27.3</p>
<p align="center"><sub>Eine Datei · läuft offline · ohne Konto · die Welt sendet keine Daten</sub></p>

<p align="center"><img src="docs/screenshot.png" width="720" alt="Bildschirmfoto aus der Wasserwelt beim Start: eine weite, leicht gekräuselte türkisblaue Wasserfläche unter Nebel, am Horizont bewaldete Ufer. Links der Titel „Wasser. Erleben.“ mit kurzer Einleitung, darunter die Stimmungen Spiegelstille, Brise, Aare, Abendlicht, Regen und Sturm sowie ein Play-Knopf, rechts unten der Knopf „Eintauchen und erkunden“."></p>

Ein interaktives 3D-Wasserlabor. Du erkundest die **Wasseroberfläche**, tauchst in eine **Unterwasserwelt** ab, schwimmst frei und suchst verborgene Lichtkerne. Sechs Stimmungen von Spiegelstille bis Sturm, Wellenhöhe, Wind und Regen lassen sich selbst einstellen. Ein Fingertipp setzt Wasserringe.

*English summary:* An interactive 3D water lab: explore the water surface, dive into an underwater world, swim freely and look for hidden light cores. Six moods from mirror-calm to storm, wave height, wind and rain are yours to set. A single HTML file that runs offline, needs no account and sends no data; the texts are in German.

## So startest du

1. **Direkt im Browser:** oben auf *Im Browser spielen* klicken. Fertig.
2. **Offline:** *HTML herunterladen* führt zur Startseite. Dort auf *Herunterladen* klicken, dann die Datei mit Chrome, Edge, Firefox oder Safari öffnen. Es ist keine Installation nötig, nur JavaScript muss aktiv sein.
   - Auf iPhone und iPad zeigt die Vorschau der Dateien-App kein JavaScript. Die Datei dort über *Teilen* in einem Browser öffnen.

## Bedienung

Stimmungen und Kräfte stellst du im **Wasserstudio** ein.

**An der Oberfläche**

| Aktion | Tastatur | Maus / Touch |
|---|---|---|
| Kamera drehen · Zoom | – | ziehen · Mausrad bzw. zwei Finger |
| Wasserring setzen | – | tippen bzw. klicken |
| Kamerablick wählen | **1 / 2 / 3 / 4** | – |
| Wellen abspielen und anhalten | **Leertaste** | Knopf *Play* |
| Seitenleiste ein/aus | **H** | – |
| Fenster-Menü | **V**, schliessen mit **Esc** | Knopf *Fenster* |
| Fokusansicht verlassen | **Esc** | Knopf *Fokus* |
| Abtauchen | **F** | Knopf *Eintauchen & Erkunden* |
| Vollbild | – | Knopf *Vollbild* (am Desktop) |

**Unter Wasser**

| Aktion | Tastatur | Maus / Touch | Gamepad |
|---|---|---|---|
| Schwimmen | **W A S D**, **↑ / ↓** | Joystick | linker Stick |
| Blick | – | ziehen | rechter Stick |
| Steigen · Sinken | **Leertaste** · **Shift** | Knöpfe *Auf* · *Ab* | A (untere Taste) · B (rechte Taste) |
| Schneller | **Strg** (links) | – | LB (linke Schultertaste) |
| Lichtkern sammeln | **E** | Knopf *Sammeln* | X (linke Taste) |
| Kamera wechseln | **C** | Knopf *Kamera* | Y (obere Taste) |
| Auftauchen | **R** | Knopf *Auftauchen* | – |
| Zurück an die Oberfläche | **F** | Knopf *Studio* | – |

Das Gamepad wirkt unter Wasser, wenn der Browser es mit der Standardbelegung meldet.

## Barrierefreiheit

- **Reduzierte Bewegung:** Meldet das System „Bewegung reduzieren“, schaltet die Oberfläche Übergänge ab, blendet die Wetterüberlagerung aus und hält einzelne bewegte Bildeffekte an.
- **Sichtbarer Fokus:** Knöpfe zeigen beim Bedienen mit der Tastatur einen deutlichen Fokusrahmen; im Fenster-Menü bleibt der Tastaturfokus im Menü.
- **Zielgrössen:** Mehrere Touch-Knöpfe sind im Code auf mindestens 44 px angelegt; auf echten Geräten ist das noch nicht nachgemessen.
- **Pause bei Tab-Wechsel:** Ist der Tab verborgen, zeichnet die Welt keine Bilder, und gedrückte Steuerknöpfe werden losgelassen.
- **Noch nicht:** Tasten umbelegen, Textgrösse einstellen, Gamepad an der Oberfläche.

## Was es ist und was (noch) nicht

- Prozedurale Darstellung, keine hydraulisch validierte Strömungsberechnung.
- Für die volle Darstellung ist WebGL2 nötig; auf Mobilgeräten noch nicht systematisch getestet.

## Datenschutz

- Die Welt läuft vollständig lokal; die Datei lädt nichts nach und baut von sich aus keine Netzwerkverbindungen auf.
- Beim Spielen über *Im Browser spielen* liefert GitHub Pages die Datei aus und verarbeitet dabei, wie jeder Webserver, Zugriffsdaten (etwa die IP-Adresse). Mit der heruntergeladenen Datei entfällt auch das.
- Es wird nichts im Browser gespeichert.
- Keine Konten, keine Cookies, keine Analyse oder Werbung.

## Prüfsumme

SHA-256 der aktuellen Fassung. `SHA256SUMS.txt` führt auch die frühere Fassung 4.27.1. Sie bleibt unverändert im Repository, damit alte Links weiter funktionieren.

```
6b9934c9df06eb8f6d623758207e83871d697b273b8f42df910b18866bbfa96a  NIGIN_Wasserwelt_v4_27_3.html
```

Was sich je Version geändert hat, steht in [CHANGELOG.md](CHANGELOG.md).

## Prüfungen

Bei jeder Änderung prüft GitHub Actions Prüfsummen, Versionsangaben, Links und die Sicherheitsrichtlinie (CSP) der Seiten. Dazu kommen Browser-Tests in Chromium, Firefox und WebKit (der Technik hinter Safari). Sie laufen auch gegen die frühere Fassung 4.27.1 und müssen dort die behobenen Fehler finden. Selbst ausführen:

```
python3 tests/check.py
cd tests && npm ci --ignore-scripts && npx playwright install chromium
node regression.mjs ../NIGIN_Wasserwelt_v4_27_3.html
```

## Lizenz

Kostenlos spielen und unverändert nicht-kommerziell weitergeben ist erlaubt, mit Herkunftsangabe. Alles Weitere regelt die [NIGIN Spielnutzungs-Lizenz](LICENSE.md).

## Die NIGIN-Welten

Nigin ist ein Füchslein, das mit Tierwesen durch verschiedene Welten zieht. Jede Welt ist eine eigene, offline spielbare Datei:

- [Drei Wesen](https://github.com/marcohost33-maker/nigin-drei-wesen), Fuchs, Rabe und Geist in einer kleinen 3D-Welt · [▶ spielen](https://marcohost33-maker.github.io/nigin-drei-wesen/)
- [Hauswelt](https://github.com/marcohost33-maker/nigin-hauswelt), Atelierhaus und Aarewelt zum Erkunden in 3D · [▶ spielen](https://marcohost33-maker.github.io/nigin-hauswelt/)
- **Wasserwelt**, interaktive 3D-Wasserwelt mit Wetter und Unterwasser *(du bist hier)*
- [Weltengenerator](https://github.com/marcohost33-maker/nigin-weltengenerator-studio), Landschaften aus Parametern und Hex-Baukasten · [▶ spielen](https://marcohost33-maker.github.io/nigin-weltengenerator-studio/)
- [Städtegenerator](https://github.com/marcohost33-maker/nigin-staedtegenerator), Stadtgenerator mit Comic-Studio und Missionen · [▶ spielen](https://marcohost33-maker.github.io/nigin-staedtegenerator/)
- [Vegetation Lab](https://github.com/marcohost33-maker/nigin-vegetation-lab), Wiese und Kornfeld auf Hexfeldern, mit Wind · [▶ spielen](https://marcohost33-maker.github.io/nigin-vegetation-lab/)

<sub>Coworker Research / Coworkerz · gebaut als Mensch-plus-KI-Zusammenarbeit</sub>
