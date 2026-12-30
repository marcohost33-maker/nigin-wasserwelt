# Änderungen · NIGIN Wasserwelt

Alle nennenswerten Änderungen an diesem Repository stehen hier. Die Form folgt [Keep a Changelog](https://keepachangelog.com/de/1.1.0/); das Datum ist das Datum des Release-Tags im Git-Verlauf.

## [Unreleased]

### Hinzugefügt

- Automatische Prüfungen in `tests/` und GitHub Actions, mit Gegenprobe durch eingebaute Fehler. Nach dem Veröffentlichen werden die Dateien der Webseite verglichen, und ein Browser startet das Spiel dort wirklich.
- README: Bildschirmfoto aus dem Spiel, englische Kurzfassung, Bedientabellen für Tastatur, Maus/Touch und Gamepad sowie ein Abschnitt Barrierefreiheit.

### Geändert

- *Herunterladen* auf der Startseite liefert die Datei direkt von der Seite, nicht mehr aus dem Release.

## [5.15.1] – 2026-12-30

Neue Datei `NIGIN_Wasserwelt_v5_15_1.html`; alle früheren Fassungen bleiben unverändert liegen. Auf echten Handys ist sie noch nicht geprüft.

### Behoben

- *Flusswerkstatt*: Auf niedrigen Bildschirmen, etwa einem quer gehaltenen Handy, bleibt der Knopf *Schliessen* am oberen Rand stehen. Bisher rollte er mit dem Inhalt weg.
- Ohne schnelle Grafikkarte konnte das Bild nach einem Wechsel der Fenstergrösse kurz leer bleiben, weil das nächste Bild wegen Rückstau ausfiel. Es wird jetzt immer gezeichnet.

## [5.15.0] – 2026-12-30

Neue Datei `NIGIN_Wasserwelt_v5_15_0.html`; alle früheren Fassungen bleiben unverändert liegen. Sie fasst die Zwischenstände 5.12.3 bis 5.14.1 zusammen, die nie in diesem Repository lagen. Auf echten Handys ist sie noch nicht geprüft.

### Hinzugefügt

- *Flusswerkstatt → Gelände aus GeoTIFF*: Ein eigenes Höhenraster in LV95 laden, einen Ausschnitt von 32 × 32 Zellen wählen und erst nach der Vorschau übernehmen. Ungeeignete Dateien werden mit Begründung abgelehnt (5.13).
- *Flusswerkstatt → Messprofile vergleichen*: Wie gut trifft man eine Flusssohle mit weniger Messpunkten? Vier Querprofile des USGS, verglichen an immer denselben acht Prüfpunkten (5.14).
- Der eigene Rasterentwurf lässt sich nach einer Rückfrage wieder entfernen (5.14).

### Geändert

- *Gleitender Seeübergang* ersetzt *See ohne Gitternetz*: Zwischen 45 und 65 % Wellenhöhe geht die direkt berechnete Seefläche stufenlos in das räumliche Netz über, statt bei 46 % zu springen (5.12.3).
- Ohne schnelle Grafikkarte sind in der Stufe *Auto* höchstens zwei Bilder gleichzeitig in Arbeit. Kommt die Grafik nicht nach, fallen Bilder aus, während Eingaben und Wasser weiterlaufen (5.15).

### Behoben

- Der Gerätetest brach mit *Keine neuen Bilder* ab, wenn sehr langsame Grafik die ganze Seite länger als drei Sekunden anhielt. Jetzt misst er zu Ende und nennt das Gerät zu langsam (5.15).

## [5.12.2]

Zwischenstand ohne Release, abgelöst durch 5.15.0. Neue Datei `NIGIN_Wasserwelt_v5_12_2.html`; 4.27.1, 5.2.1, 5.3.0, 5.4.0 und 5.5.0 bleiben unverändert liegen. Sie fasst die Zwischenstände 5.6.0 bis 5.12.1 zusammen, die nie in diesem Repository lagen. Auf echten Handys ist sie noch nicht geprüft.

### Hinzugefügt

- Hydro-Lab, neue Aufgaben: *Wann steht das Wasser 5 cm hoch?* (5.6), *Wie weit treibt die Boje?* (5.8), *Zwei Wellen* (5.9), *Zwei Pumpen* (5.10) und *Aare · Drei Wochen in Brugg* mit Tagesmitteln des BAFU (5.11). Mehrere haben eine Zeitlupe und speichern ihre Messreihe als Datei.
- *Flusswerkstatt*: Damm öffnen, Sohle bearbeiten, Wassermenge messen, Gelände als CSV und Messreihe als JSON sichern (5.12).
- *Grafikprotokoll für Menüwechsel* zum Nachstellen von Ausfällen, nur auf Wunsch und nur im Arbeitsspeicher (5.8).
- *See ohne Gitternetz* unter Grafik, von Anfang an eingeschaltet: Von oben und bis 45 % Wellenhöhe wird der See je Bildpunkt berechnet statt über ein Dreiecksnetz (5.12.2).

### Geändert

- Die feinen Wellen werden direkt berechnet statt aus einer Kachel gelesen (5.12.2).
- Ein Klick auf die schon aktive Grafikstufe baut die Grafik nicht mehr neu auf (5.6).
- Der Gerätetest überwacht ausbleibende Bilder und behält bei Abbruch das letzte vollständige Ergebnis (5.7).

### Behoben

- Handy: Gegen das Band im Wellenmuster bei *Brise* (gemeldet bei 0:09) wird das Wasser jetzt anders gezeichnet. Die Bestätigung auf dem betroffenen Gerät steht aus (5.12.2).
- Scheitert der Aufbau der Bildpuffer, zeichnet das Spiel mit kleinerer Auflösung weiter oder wechselt in die 2D-Ansicht (5.8).
- Eine ungültige Variante im Hydro-Lab verändert die gewählte Aufgabe nicht mehr (5.6).
- Fenster-Menü und verborgener Tab halten laufende Versuche an (5.9).

## [5.5.0]

Ohne Release-Tag, seit dem 28. Dezember 2026 auf der Webseite. Neue Datei `NIGIN_Wasserwelt_v5_5_0.html`; 4.27.1, 5.2.1, 5.3.0 und 5.4.0 bleiben unverändert liegen. Alle bisherigen Spielstände laden weiterhin. Anlass waren Rückmeldungen und Bildschirmfotos vom Handy zu 5.4.0.

### Hinzugefügt

- Kamerafahrten: Beim Wechsel der Ansicht, beim Eintauchen und auf dem Weg zurück gleitet das Bild, statt zu springen.
- Szenen blenden weich ineinander über.
- Beim Ein- und Auftauchen läuft kurz Wasser über die Linse.
- An der Oberfläche trägt das Wasser den Taucher: Er hebt und senkt sich mit den Wellen.

### Geändert

- Wasser: feinere Wellen in der Nähe, Sonnenglitzern aus einzelnen Lichtpunkten statt heller Flecken, weichere Spiegelung. Kein sichtbares Muster mehr, das sich wiederholt.
- Berge und Uferwald mit mehr Einzelheiten: gegliederte Felswände ohne senkrechte Schlieren, einzelne Bäume am Waldrand, eine Uferlinie.
- Grafikspeicher auf dem Handy in der Stufe *Auto* rund ein Fünftel kleiner. Adressleiste, Auflösungsregler und Szenenwechsel legen keine Bildpuffer mehr neu an.
- Die Leiste mit den Stimmungen blendet am Rand aus, wenn dort noch etwas kommt.

### Behoben

- Im Wasser zeigte sich oft mitten im Bild ein Bogen mit Treppenkanten, der sich mit den Wellen veränderte. Ursache war eine harte Grenze in der Spiegelung der Berge.
- Nach dem Auftauchen blieb der Blick nach unten gerichtet. Er richtet sich jetzt zum Horizont auf; wer selbst umherschaut, hat Vorrang.
- Bei Wellengang schaltete das Bild an der Oberfläche zwischen über und unter Wasser hin und her.
- Fällt die Grafik des Geräts aus, bleibt die Seite bedienbar, während sie neu startet. Nach dem dritten Ausfall innerhalb von 90 Sekunden geht es im Sparmodus weiter.
- Ein Szenenwechsel oder ein gezogener Sonnenregler rechnet den Himmel in Schritten statt in einem einzigen langen Bild.
- Hinter dem Fenster-Menü wurde das laufende Bild ständig weichgezeichnet, eine hohe Last für Handys.

## [5.4.0]

Ohne Release-Tag, seit dem 28. Dezember 2026 auf der Webseite. Neue Datei `NIGIN_Wasserwelt_v5_4_0.html`; 4.27.1, 5.2.1 und 5.3.0 bleiben unverändert liegen. Alle bisherigen Spielstände laden weiterhin.

### Hinzugefügt

- Gamepad-Knöpfe umbelegen: Unter *Einstellungen → Steuerung* bekommt jede Aktion einen frei wählbaren Knopf, auch vom Gamepad aus. Ist er schon vergeben, tauschen die Aktionen, und die Meldung nennt ihren neuen Platz. In Menüs bleiben die Knöpfe fest, damit man mit jeder Belegung wieder herausfindet; Einstellungen oder Fenster-Menü behalten immer einen Knopf.
- Sticks tauschen: rechts schwimmen, links umsehen.
- Knöpfe tragen die Aufschrift des angeschlossenen Gamepads (Xbox, PlayStation oder Nintendo).
- Blick nach oben und unten lässt sich beim Tauchen auf Gamepad-Knöpfe legen, für alle, die den rechten Stick nicht nutzen.
- Hydro-Lab: zwei neue Aufgaben. *Wie viel fließt über das Wehr?* zeigt, dass der Abfluss viel stärker wächst als der Wasserstand. *Wie weit reicht der Stau?* zeigt, wie weit ein geschlossenes Wehr das Wasser bachaufwärts hebt. Beide rechnen in einem Längsschnitt mit eigenem Rechenkern, geprüft gegen vier bekannte Lösungen.

### Geändert

- Ein geändertes Gamepad steht mit im Spielstand. Solche Dateien tragen die Formatnummer 3 und laden erst ab 5.4.0; ohne Änderung am Gamepad bleibt das bisherige Format.

### Behoben

- Beim Umbelegen blieb die Meldung (etwa welche Aktion mitgetauscht wurde) oben über der Liste und war weiter unten nicht zu sehen. Sie läuft jetzt am unteren Rand mit.
- Gamepad: Wer die Einstellungen im Tauchgang mit B schloss, sank weiter, solange B gedrückt blieb.
- Langsame Geräte zeigten beim Start auf dem Knopf *Einstellungen* mehrere Sekunden lang helle Schrift auf hellem Grund.

## [5.3.0]

Ohne Release-Tag, seit dem 28. Dezember 2026 auf der Webseite. Neue Datei `NIGIN_Wasserwelt_v5_3_0.html`; 4.27.1 und 5.2.1 bleiben unverändert liegen. Alle bisherigen Spielstände laden weiterhin.

### Hinzugefügt

- Tasten umbelegen: Unter *Einstellungen → Steuerung* bekommt jede Aktion bis zu zwei frei wählbare Tasten. Ist eine Taste schon vergeben, tauschen beide. Beschriftungen und Hinweise folgen der Belegung und der eigenen Tastatur.
- Alles geht ohne Maus: Kamera drehen (**← →**, **J L**), höher und tiefer (**Bild ↑ ↓**, **I K**), Zoom (**W S**, **↑ ↓**), Wasserring (**E**), Kamera weiterschalten (**C**), Umsehen beim Tauchen mit denselben Tasten.
- Gamepad auch an der Oberfläche und in den Einstellungen: Kamera, Zoom, Wasserring, Stimmung, Play, Ein- und Auftauchen, Regler und Reiter.
- Buchstaben, Ziffern und Zeichen als Kürzel abschaltbar, für Diktat und bei Zittern (WCAG 2.1.4).
- Hydro-Lab: vier Aufgaben zum Vorhersagen, Beobachten und Vergleichen (Dammbruch, Engstelle, treibender Rettungsring, gefährliche Furt). Sie rechnen auf einem eigenen Gitter und lassen die Spielwelt unberührt.
- Der Spielstand nimmt eine geänderte Steuerung und die Schriftgröße mit. Solche Dateien tragen die Formatnummer 2 und laden erst ab 5.3.0; ohne Änderung bleibt das bisherige Format.
- Oberfläche: Das Spiel misst nach, ob alle Bedienfelder wirklich passen, auch mit anderer Schrift, weiten Schriftabständen, großen Tasten oder Aussparungen am Bildschirmrand. Ist zu wenig Platz, blendet es zuerst das Entbehrlichste aus. Knöpfe zum Spielen und für die Einstellungen bleiben immer da.
- *Größe von Joystick und Tasten* zeigt an, wenn im aktuellen Fenster nur eine kleinere Größe passt.

### Behoben

- In der Pause ruckelten Kameradrehen und Zoom mit vier Bildern je Sekunde. Jetzt zeichnet das Spiel dabei in voller Rate und spart nur, solange nichts passiert.
- *Info* und *Hydro-Lab* liefen auf schmalen Handys mit größerer Schrift seitlich aus dem Fenster.
- Handy im Hochformat (406 bis 431 px breit, das trifft viele große Geräte): Der Knopf *Einstellungen* ragte bis zu 20 px aus dem Bild, der Knopf *Hydro-Lab* lag auf dem Schriftzug.
- Tauchgang: In niedrigen Fenstern lag der Kompass auf dem Fadenkreuz, vor allem mit breiten Schriften.
- Offene Einstellungen: In Fenstern um 821 und 1000 px Breite ragte die Kopfzeile aus dem Bild. In niedrigen Fenstern wurden Meldungen auf einen schmalen Streifen gedrückt.
- Vergrößerte Tasten überdeckten in kleinen Fenstern den Joystick oder ragten aus dem Bild.
- Wird ein Knopf beim Drehen des Geräts ausgeblendet, springt der Tastaturfokus auf *Fenster* statt an den Seitenanfang.

## [5.2.1]

Ohne Release-Tag, seit dem 28. Dezember 2026 auf der Webseite. Neue Datei `NIGIN_Wasserwelt_v5_2_1.html`; die Fassung 4.27.1 bleibt unverändert liegen. Spielstände aus 4.27.1 und 5.0.1 laden weiterhin.

### Hinzugefügt

- Klang: Wellen, Brandung, Wind, Regen, Bachplätschern und Tauchgeräusche, vollständig auf dem Gerät berechnet. Der Ton folgt Wellen und Wetter, wird unter Wasser dumpf und ist aus, bis man ihn einschaltet: Knopf *Ton*, Taste **T** oder *Einstellungen → Szene*, dort auch die Lautstärke. Er ist stereo, läuft nicht in Schleifen, übersteuert auch bei vielen Geräuschen zugleich nicht und ruht in der Pause.
- Gerätetest unter *Einstellungen → Grafik*: spielt in rund 45 Sekunden vier Szenen ab, misst die Zeit je Bild und ob die Grafik nachkommt, prüft Grafikfehler und die Rückkehr nach einer Unterbrechung der Grafik. Das Ergebnis ist ein kurzer Text zum Kopieren. Es wird nichts gesendet, die eigene Szene bleibt erhalten.
- Steuerung: Ruhezone für Joystick und Gamepad in drei Stufen (*Fein*, *Standard*, *Ruhig*). Kleines Zittern bewegt den Taucher nicht mehr.
- Taste **Q** zum schnelleren Schwimmen. **Strg** (links) wirkt weiter.
- Größere Schrift für Menüs und Meldungen, einschaltbar unter *Einstellungen → Grafik*.
- Hoher Kontrast: In den Kontrastdesigns von Windows ist die gewählte Einstellung erkennbar.

### Geändert

- Start: Die Bedienoberfläche erscheint sofort, die Grafik wird danach in kleinen Schritten vorbereitet. Bis das 3D-Bild steht, zeigt der Hintergrund die Farben der Szene.
- Joystick: Der Weg beginnt erst hinter der Ruhezone und läuft von dort gleichmäßig bis zum vollen Tempo.

### Behoben

- Strg+W schloss beim schnellen Schwimmen den Tab samt Fortschritt. Verhindern kann das keine Webseite. Wer im Tauchgang mit der Tastatur schwimmt, wird jetzt vor dem Schließen gefragt, und **Q** kommt ohne Strg aus.
- Kürzel des Browsers wie Strg+F oder Cmd+R lösten im Spiel etwas aus oder wirkten im Browser nicht mehr.
- Mac: War beim Loslassen einer Taste Cmd gedrückt, schwamm der Taucher weiter.
- Grafik: Ein Wechsel der Qualität direkt nach einem Ausfall der Grafik schlug mit einem Fehler fehl.
- Zoom mit dem Trackpad (zwei Finger spreizen) war kaum spürbar.
- Lange Meldungen verschwanden, bevor man sie lesen konnte.
- Einstellungen: Nach *Zurück* im Browser zeigten die Regler alte Werte, während das Spiel mit den Startwerten lief.
- Vollbild: Der Knopf erscheint nur noch, wo der Browser Vollbild erlaubt. Auf dem iPhone tat er nichts.
- Fenster: In niedrigen Desktopfenstern lag das Fadenkreuz auf dem Kompass, der Schließen-Knopf der Einführung ragte in den Titel, und in schmalen Fenstern lief Text aus zwei Knöpfen.

## [5.0.1]

Zwischenstand ohne Release, die Datei liegt nur im Verlauf (Commit e391ff6). Ebenso waren 4.27.2 bis 4.27.4, 5.0.0 und 5.1.0 bis 5.2.0 Zwischenstände ohne Release. 5.1.0 (Commit 27cc714) hatte einen Fehler in der Grafikvorbereitung beim Start; in 5.1.1 (Commit 10ff99a) konnte der Gerätetest auf überlasteter Grafik zu gute Werte melden; in 5.1.2 (Commit 10b2f2c) wiederholte sich der Klang hörbar; in 5.2.0 (Commit bab77ca) maß der Gerätetest auf überlasteter Grafik manchmal noch zu gute Werte, und auf dem Handy konnte ein Knopf den Fundzähler verdecken.

### Hinzugefügt

- Grafik: neue Darstellung für die ganze Welt. Himmel mit berechneter Lichtstreuung und Wolken, ein Bergpanorama mit Wald, Fels und Schnee, Wasser mit feinen Wellen, Sonnenglitzer und Schaum. Unter Wasser Lichtnetze, Lichtstrahlen, Fischschwärme, Pflanzen, bewachsene Felsen und ein Taucher mit Atemblasen.
- Auflösung: Das Bild erscheint in Bildschirmauflösung mit Kantenglättung und Schärfung. *Auto* senkt nur die gerechnete Auflösung, wenn die Bildrate einbricht, und nimmt das zurück, wenn es nichts bringt. Findet *Auto* keine schnelle Grafikkarte, wählt es eine leichtere Darstellung, damit die Bedienung nicht hängt.
- Steuerung: Empfindlichkeit für beide Blickachsen, Achsen umkehren, Joystick und Tasten vergrößern, Seiten tauschen, *Auf* und *Ab* einrasten statt halten, Maus zum Umsehen einfangen (M).
- Tauchgang: Kompassband mit Richtung, Entfernung und Höhe des nächsten Lichtkerns. *Sammeln* leuchtet auf, sobald ein Lichtkern in Reichweite ist.

### Geändert

- Oberfläche: neues Layout für alle Fenstergrößen, einheitliche Symbole, größere Schrift, aufgeräumte Kopfzeile. Mit Maus und Tastatur zeigen die Tauchknöpfe ihre Taste, der Joystick erscheint bei Touch-Bedienung.
- Einstellungen: Steuerung an einem Ort, Spielstand oben unter *Info*, Diagnose eingeklappt. In Fenstern über 900 px Breite schieben die Einstellungen die Bedienfelder zur Seite, statt sie zu verdecken.
- Kamera: *Kinoperspektive* blickt jetzt zur Sonne.

### Behoben

- Spielstand: Über Wellen des Strömungsfelds konnte das Spiel einen Spielstand speichern, den es danach selbst ablehnte. Jetzt lädt jeder eigene Spielstand wieder.
- Steuerung: Schwimmtasten, *Auf*/*Ab* und Joystick wirken jetzt so lange, wie sie gehalten werden. Bisher ging ein kurzer Druck bei langsamen Bildern verloren oder wirkte zu lange. Das gilt auch, wenn der Browser einen Tastendruck erst nach dem passenden Bild meldet; gemessen in WebKit, der Technik hinter Safari.
- Steuerung: Wer beim Druck auf *Auftauchen* (R) noch *Sinken* hält, steigt jetzt trotzdem auf. Erst ein neuer Druck auf *Auf* oder *Ab* bricht den Aufstieg ab.
- Anzeige: Der Schließen-Knopf der Live-Messwerte verdeckt den Wert *RENDER* nicht mehr.
- Fenster: Bedienelemente unter der offenen Seitenleiste sind jetzt ganz ausgeblendet statt sichtbar, aber ohne Funktion.
- Fenster: Bei 721 bis 820 px Breite und geringer Höhe überdeckt die Einführung keine Knöpfe mehr.
- Horizont-Diagnose: Eigene gültige Messungen werden nicht mehr wegen Rundungsfehlern verworfen, und eine Änderung am Wasser während eines Scans wird erkannt.
- Anzeige: Schließen-Knöpfe verdeckten Kompass, Zeit und Hilfetext, und *Auftauchen* lief aus seinem Knopf heraus.

## [4.27.1] - 2026-11-22

### Hinzugefügt

- Erste Fassung in diesem Repository.

[Unreleased]: https://github.com/marcohost33-maker/nigin-wasserwelt/compare/v4.27.1...HEAD
[5.15.1]: https://github.com/marcohost33-maker/nigin-wasserwelt/compare/d18d1a6...HEAD
[5.15.0]: https://github.com/marcohost33-maker/nigin-wasserwelt/compare/d577b99...d18d1a6
[5.12.2]: https://github.com/marcohost33-maker/nigin-wasserwelt/compare/b1a4f0c...d577b99
[5.5.0]: https://github.com/marcohost33-maker/nigin-wasserwelt/compare/9823aea...b1a4f0c
[5.4.0]: https://github.com/marcohost33-maker/nigin-wasserwelt/compare/a039805...9823aea
[5.3.0]: https://github.com/marcohost33-maker/nigin-wasserwelt/compare/3f25c17...a039805
[5.2.1]: https://github.com/marcohost33-maker/nigin-wasserwelt/compare/v4.27.1...3f25c17
[5.0.1]: https://github.com/marcohost33-maker/nigin-wasserwelt/commit/e391ff6
[4.27.1]: https://github.com/marcohost33-maker/nigin-wasserwelt/releases/tag/v4.27.1
