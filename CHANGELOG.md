# Änderungen · NIGIN Wasserwelt

Alle nennenswerten Änderungen an diesem Repository stehen hier. Die Form folgt [Keep a Changelog](https://keepachangelog.com/de/1.1.0/); das Datum ist das Datum des Release-Tags im Git-Verlauf.

## [Unreleased]

### Hinzugefügt

- Automatische Prüfungen in `tests/` und GitHub Actions.
- README: Bildschirmfoto aus dem Spiel, englische Kurzfassung, Bedientabellen für Tastatur, Maus/Touch und Gamepad sowie ein Abschnitt Barrierefreiheit.

### Geändert

- *Herunterladen* auf der Startseite liefert die Datei direkt von der Seite, nicht mehr aus dem Release.

## [4.27.2]

Noch ohne Release-Tag. Neue Datei `NIGIN_Wasserwelt_v4_27_2.html`; die Fassung 4.27.1 bleibt unverändert liegen.

### Behoben

- Spielstand: Über Wellen des Strömungsfelds konnte das Spiel einen Spielstand speichern, den es danach selbst ablehnte. Jetzt lädt jeder eigene Spielstand wieder.
- Steuerung: Ein kurzer Druck auf eine Schwimmtaste oder auf *Auf*/*Ab* ging verloren, wenn er ganz zwischen zwei Bilder fiel (langsame Geräte, kurze Hänger). Die Bewegung wird jetzt nachgeholt, höchstens eine Zehntelsekunde.
- Fenster: Bedienelemente unter der offenen Seitenleiste sind jetzt ganz ausgeblendet statt sichtbar, aber ohne Funktion.
- Fenster: Bei 721 bis 820 px Breite und geringer Höhe überdeckt die Einführung keine Knöpfe mehr.
- Horizont-Diagnose: Eigene gültige Messungen werden nicht mehr wegen Rundungsfehlern verworfen, und eine Änderung am Wasser während eines Scans wird erkannt.

## [4.27.1] - 2026-11-22

### Hinzugefügt

- Erste Fassung in diesem Repository.

[Unreleased]: https://github.com/marcohost33-maker/nigin-wasserwelt/compare/v4.27.1...HEAD
[4.27.2]: https://github.com/marcohost33-maker/nigin-wasserwelt/compare/v4.27.1...HEAD
[4.27.1]: https://github.com/marcohost33-maker/nigin-wasserwelt/releases/tag/v4.27.1
