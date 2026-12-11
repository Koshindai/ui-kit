#!/usr/bin/env bash
# Lance la démonstration de ui-kit avec Vite (rechargement à chaud) et l'ouvre dans le navigateur.
# Équivaut à `npm run dev` ; ce script charge en plus nvm si besoin et installe les dépendances.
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

case "${1:-}" in
  organic) page="?style=organic" ;;
  dark)    page="?style=atelier&mode=dark" ;;
  page)    page="?style=atelier&layout=page" ;;
  *)       page="" ;;
esac

exec npx vite --open "/$page"
