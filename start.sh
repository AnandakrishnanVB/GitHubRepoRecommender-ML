#!/bin/bash

ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT/backend" || exit 1
source .venv/Scripts/activate

# Stop the backend when the script exits, including on Ctrl+C
cleanup() {
    echo "Stopping backend..."
    kill $BACKEND_PID 2>/dev/null
}
trap cleanup EXIT

uvicorn main:app --port 8000 &
BACKEND_PID=$!

sleep 3
echo "Backend: http://localhost:8000"
echo "Public API: https://api.anandakrishnan.dev"

# Runs in the foreground, so the script stays open until you press Ctrl+C
"C:\Program Files (x86)\cloudflared\cloudflared.exe" tunnel run --url http://localhost:8000 repo-match