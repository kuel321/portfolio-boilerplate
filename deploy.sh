#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

echo '==> Pulling latest changes'
git pull

echo '==> Installing dependencies'
npm install

echo '==> Building'
npm run build

echo '==> Restarting pm2 process'
pm2 restart chelsey-portfolio

echo '==> Deploy complete'
