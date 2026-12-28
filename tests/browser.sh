#!/usr/bin/env bash
# Installiert einen Browser von Playwright samt Systempaketen, für GitHub Actions: bash browser.sh chromium|firefox|webkit
#
# Der voreingestellte Paketserver liefert zeitweise fast nichts. Solange noch einzelne Bytes kommen, wartet apt beliebig lange,
# und der ganze Lauf hängt. Deshalb bricht jeder Versuch nach vier Minuten ab (normal ist unter einer), und der nächste
# lässt den bevorzugten Server aus (die erste Zeile der Liste). Fertig geladene Pakete bleiben dabei liegen.
set -uo pipefail
engine=${1:?Browser fehlt}
frist=${FRIST:-240}
spiegel=${SPIEGEL:-/etc/apt/apt-mirrors.txt}

versuche() {
  local n
  for n in 1 2 3; do
    "$@" && return 0
    echo "::warning::Versuch $n gescheitert oder nach $frist s abgebrochen: $*"
    sudo dpkg --configure -a || true
    if [ "$n" = 1 ] && [ "$(grep -c . "$spiegel" 2>/dev/null)" -gt 1 ] 2>/dev/null; then sudo sed -i 1d "$spiegel"; fi
  done
  return 1
}

# timeout läuft mit den Rechten von root, sonst könnte es apt nicht beenden
versuche sudo timeout --kill-after=20 "$frist" env "PATH=$PATH" npx playwright install-deps "$engine" &&
  versuche timeout --kill-after=20 "$frist" npx playwright install "$engine"
