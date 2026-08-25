#!/bin/bash
# Lance un serveur local et ouvre le jeu dans le navigateur.
# Nécessaire pour que la sauvegarde fonctionne : Chrome ne persiste pas
# localStorage de façon fiable pour les pages ouvertes en file://.
cd "$(dirname "$0")/code" || exit 1

PORT=8000
while lsof -i ":$PORT" >/dev/null 2>&1; do
  PORT=$((PORT + 1))
done

echo "Lancement du jeu sur http://localhost:$PORT/thebigeye.html"
echo "Laisse cette fenêtre ouverte pendant que tu joues. Ferme-la pour arrêter le serveur."

python3 -m http.server "$PORT" &
SERVER_PID=$!
sleep 1
open "http://localhost:$PORT/thebigeye.html"
wait "$SERVER_PID"
