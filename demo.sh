#!/usr/bin/env bash
# Lance la démonstration de ui-kit : construit la page, la sert en local et l'ouvre.
#   ./demo.sh            style Atelier (puis tout se change dans la page, en bas à droite)
#   ./demo.sh organic    ouvre directement le style Organic (cagnotte)
#   ./demo.sh dark       ouvre directement Atelier en sombre
#   ./demo.sh page       ouvre directement Atelier, gabarit Page
# Ctrl+C pour arrêter.
set -euo pipefail
cd "$(dirname "$0")"

# node et npm viennent de nvm, que le terminal ne charge pas tout seul.
if ! command -v npm >/dev/null 2>&1; then
  export NVM_DIR="$HOME/.nvm"
  if [ -s "$NVM_DIR/nvm.sh" ]; then
    # shellcheck disable=SC1091
    . "$NVM_DIR/nvm.sh"
    nvm use --silent default >/dev/null 2>&1 || nvm use --silent node >/dev/null
  fi
fi
command -v npm >/dev/null 2>&1 || { echo "npm introuvable : installe Node.js (nvm install --lts)." >&2; exit 1; }

[ -d node_modules ] || npm install --no-audit --no-fund
npm run -s demo

case "${1:-}" in
  organic) page="?style=organic" ;;
  dark)    page="?style=atelier&mode=dark" ;;
  page)    page="?style=atelier&layout=page" ;;
  *)       page="" ;;
esac

port=8765
while lsof -iTCP:"$port" -sTCP:LISTEN >/dev/null 2>&1; do port=$((port + 1)); done
url="http://127.0.0.1:$port/demo-dist/index.html$page"

echo "Démonstration : $url  (Ctrl+C pour arrêter)"
(sleep 1 && open "$url") &
exec python3 -m http.server "$port" --bind 127.0.0.1
