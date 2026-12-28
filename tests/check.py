"""Statische Pruefung der veroeffentlichten Dateien (nur Standardbibliothek).

  python3 tests/check.py             # prueft das Repository
  python3 tests/check.py --selftest  # beweist, dass jede Pruefung einen passenden Fehler findet
"""
import base64, hashlib, re, shutil, sys, tempfile
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GAME = re.compile(r"NIGIN_Wasserwelt_v(\d+)_(\d+)_(\d+)\.html")
PAGES = "https://marcohost33-maker.github.io/nigin-wasserwelt/"


class Page(HTMLParser):
    def __init__(self, text):
        super().__init__(convert_charrefs=True)
        self.csp, self.links, self.loads, self.blocks, self.code, self.open = [], [], [], [], [], None
        self.feed(text); self.close()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "meta" and (a.get("http-equiv") or "").lower() == "content-security-policy":
            self.csp.append(a.get("content") or "")
        if tag == "a" and a.get("href"):
            self.links.append(a["href"])
        if a.get("src") or (tag == "link" and a.get("href")):
            self.loads.append(a.get("src") or a["href"])
        # Programmtext ausserhalb der gehashten Bloecke: on...-Attribute, javascript:-Ziele, eingebettete Seiten, Weiterleitungen
        self.code += [f"{tag} {k}" for k, v in attrs if k.startswith("on") or k == "srcdoc" or (v or "").strip().lower().startswith("javascript:")]
        if tag == "meta" and (a.get("http-equiv") or "").lower() == "refresh" or tag == "base":
            self.code.append(tag)
        if tag in ("script", "style"):
            self.open = [tag, ""]

    def handle_data(self, data):
        if self.open:
            self.open[1] += data

    def handle_endtag(self, tag):
        if self.open and tag == self.open[0]:
            self.blocks.append(tuple(self.open)); self.open = None


def check(root):
    bad = []
    games = {p.name: tuple(map(int, GAME.fullmatch(p.name).groups())) for p in root.glob("NIGIN_*.html") if GAME.fullmatch(p.name)}
    if not games:
        return ["keine Spieldatei gefunden"]
    current = max(games, key=games.get)
    version = ".".join(map(str, games[current]))
    raw = {n: (root / n).read_bytes() for n in [*games, "index.html"]}
    text = {n: b.decode("utf-8") for n, b in raw.items()}

    # Pruefsummen: genau die Spieldateien, jede mit richtigem Hash
    sums = dict(reversed(line.split("  ", 1)) for line in (root / "SHA256SUMS.txt").read_text("utf-8").splitlines())
    if set(sums) != set(games):
        bad.append(f"SHA256SUMS.txt nennt {sorted(sums)}, vorhanden sind {sorted(games)}")
    bad += [f"{n}: SHA-256 weicht ab" for n, h in sums.items() if n in games and hashlib.sha256(raw[n]).hexdigest() != h]

    # CSP: alles gesperrt, jeder Inline-Block mit passendem Hash, nichts wird nachgeladen
    for n, t in text.items():
        page = Page(t)
        if len(page.csp) != 1:
            bad.append(f"{n}: {len(page.csp)} CSP-Angaben statt einer"); continue
        rules = {p.split()[0]: p.split()[1:] for p in page.csp[0].split(";") if p.strip()}
        if rules.get("default-src") != ["'none'"] or rules.get("connect-src", ["'none'"]) != ["'none'"]:
            bad.append(f"{n}: CSP erlaubt Netzwerkzugriff")
        loose = sorted({w for k, v in rules.items() for w in v if w != "'none'" and not (k in ("script-src", "style-src") and re.fullmatch(r"'sha256-[A-Za-z0-9+/]{43}='", w))})
        if loose:
            bad.append(f"{n}: CSP erlaubt mehr als eigene, gehashte Bloecke: {', '.join(loose)}")
        if not {"base-uri", "form-action"} <= set(rules):
            bad.append(f"{n}: CSP laesst base-uri oder form-action offen (default-src gilt dafuer nicht)")
        if page.open:
            bad.append(f"{n}: <{page.open[0]}> ist nicht geschlossen")
        bad += [f"{n}: Programmtext ausserhalb der Bloecke: {c}" for c in page.code]
        for tag in ("script", "style"):
            want = ["'sha256-" + base64.b64encode(hashlib.sha256(b.replace("\r\n", "\n").encode()).digest()).decode() + "'" for k, b in page.blocks if k == tag]
            if sorted(want) != sorted(rules.get(tag + "-src", [])):
                bad.append(f"{n}: CSP-Hash fuer <{tag}> passt nicht zum Inhalt")
        bad += [f"{n}: laedt {u} nach" for u in page.loads]
    for n, v in games.items():
        if f"Wasserwelt {'.'.join(map(str, v))} " not in re.search(r"<title>(.*?)</title>", text[n]).group(1):
            bad.append(f"{n}: Titel nennt eine andere Version")
    # Auch die sichtbaren Angaben im Spiel (Kopfzeile, Info) nennen nur die eigene Version.
    shown = set(re.findall(r"(?<![\d.])\d{1,2}\.\d{1,3}\.\d{1,2}(?![\d.])", re.sub(r"(?s)<(script|style)\b.*?</\1>|<[^>]+>", " ", text[current])))
    if shown != {version}:
        bad.append(f"{current}: zeigt im Spiel die Versionen {', '.join(sorted(shown))}")

    # Startseite und README zeigen auf die neueste Fassung, lokale Ziele gibt es
    readme = (root / "README.md").read_text("utf-8")
    index_links = Page(text["index.html"]).links
    if index_links.count(current) != 2 or f"Version {version} " not in text["index.html"]:
        bad.append(f"index.html: Spielen, Herunterladen oder Versionsangabe nicht auf {version}")
    if f"{PAGES}{current}" not in readme or f"Version {version}<" not in readme or f"{sums.get(current)}  {current}" not in readme:
        bad.append(f"README.md: Link, Versionsangabe oder Pruefsumme nicht auf {version}")
    if f"## [{version}]" not in (root / "CHANGELOG.md").read_text("utf-8"):
        bad.append(f"CHANGELOG.md: kein Abschnitt {version}")
    targets = index_links + re.findall(r"\]\(([^)\s]+)\)", readme) + re.findall(r'(?:src|href)="([^"]+)"', readme)
    for u in targets:
        u = u.removeprefix(PAGES) or "index.html"
        if "://" not in u and not (root / u).is_file():
            bad.append(f"Ziel fehlt: {u}")
    return bad


def selftest():
    names = sorted((p.name for p in ROOT.glob("NIGIN_*.html")), key=lambda n: tuple(map(int, GAME.fullmatch(n).groups())))
    new = names[-1]
    faults = {
        "Spieldatei veraendert": (new, lambda t: t.replace("Wasserstudio", "Wasserstudi0", 1), "SHA-256"),
        "Alte Version im Info-Text": (new, lambda t: re.sub(r"(<span>Version</span><strong>)[\d.]+", r"\g<1>4.27.1", t), "zeigt im Spiel"),
        "Stil ohne neuen CSP-Hash": ("index.html", lambda t: t.replace("max-width:620px", "max-width:621px"), "CSP-Hash"),
        "Netzwerk erlaubt": ("index.html", lambda t: t.replace("default-src 'none'", "default-src *"), "Netzwerkzugriff"),
        "Inline-Code erlaubt": ("index.html", lambda t: t.replace("style-src ", "style-src 'unsafe-inline' "), "mehr als eigene"),
        "Bilder von ueberall erlaubt": (new, lambda t: t.replace("img-src 'none'", "img-src https:", 1), "mehr als eigene"),
        "Formularziel offen": ("index.html", lambda t: t.replace("; form-action 'none'", ""), "form-action offen"),
        "Code in einem Attribut": ("index.html", lambda t: t.replace("<main>", '<main onclick="x()">'), "Programmtext"),
        "Eingebettete Seite": ("index.html", lambda t: t.replace("<main>", '<main><iframe srcdoc="x"></iframe>'), "Programmtext"),
        "Bild nachgeladen": ("index.html", lambda t: t.replace("<main>", '<main><img src="https://example.org/a.png">'), "laedt"),
        "Startseite auf alter Fassung": ("index.html", lambda t: t.replace(new, names[0], 1), "index.html: Spielen"),
        "README mit alter Version": ("README.md", lambda t: t.replace("Version ", "Version 0", 1), "README.md: Link"),
        "Link ins Leere": ("README.md", lambda t: t.replace("(LICENSE.md)", "(LIZENZ.md)"), "Ziel fehlt"),
        "Pruefsumme fehlt": ("SHA256SUMS.txt", lambda t: t.splitlines()[0] + "\n", "SHA256SUMS.txt nennt"),
    }
    failed = 0
    for name, (file, change, expect) in faults.items():
        with tempfile.TemporaryDirectory() as d:
            copy = Path(d) / "r"
            shutil.copytree(ROOT, copy, ignore=shutil.ignore_patterns(".git", "node_modules"))
            before = (copy / file).read_text("utf-8")
            after = change(before)
            (copy / file).write_text(after, "utf-8")
            ok = after != before and any(expect in b for b in check(copy))
        failed += not ok
        print("PASS" if ok else "FAIL", "erkennt:", name)
    return failed


if __name__ == "__main__":
    if "--selftest" in sys.argv:
        sys.exit(1 if selftest() else 0)
    problems = check(ROOT)
    print("\n".join("FAIL " + p for p in problems) or "PASS Pruefsummen, CSP, Versionen und Links stimmen")
    sys.exit(1 if problems else 0)
