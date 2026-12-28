"""Vergleicht die veröffentlichte Seite Byte für Byte mit den Dateien dieses Standes.

python3 tests/live.py ADRESSE [--warten SEKUNDEN]
"""
import hashlib, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
base = sys.argv[1].rstrip("/") + "/"
patience = float(sys.argv[sys.argv.index("--warten") + 1]) if "--warten" in sys.argv else 0
files = ["index.html", "SHA256SUMS.txt"] + [line.split()[1] for line in (ROOT / "SHA256SUMS.txt").read_text().splitlines() if line.strip()]
end = time.monotonic() + patience


def problem(name):
    want = (ROOT / name).read_bytes()
    # Die Anfrage trägt die Prüfsumme als Zusatz, sonst antwortet womöglich noch ein Zwischenspeicher mit dem alten Stand.
    url = base + urllib.parse.quote(name) + "?stand=" + hashlib.sha256(want).hexdigest()[:12]
    try:
        with urllib.request.urlopen(url, timeout=30) as answer:
            got = answer.read()
    except (urllib.error.URLError, TimeoutError, ConnectionError) as error:
        return f"nicht abrufbar ({error})"
    return None if got == want else f"weicht ab: {len(got)} statt {len(want)} Bytes, {hashlib.sha256(got).hexdigest()[:12]} statt {hashlib.sha256(want).hexdigest()[:12]}"


while True:
    wrong = {name: text for name in files if (text := problem(name))}
    if not wrong or time.monotonic() >= end:
        break
    print(f"noch nicht gleich: {', '.join(wrong)}", flush=True)
    time.sleep(min(20, max(0, end - time.monotonic())))
for name in files:
    print("PASS" if name not in wrong else "FAIL", name, wrong.get(name, ""))
sys.exit(1 if wrong else 0)
