#!/usr/bin/env sh
set -eu
ARTEFACTO="${1:?archivo tar del artefacto probado}"
PUERTO="${2:?3001 staging o 3002 produccion}"
AMBIENTE="${3:?staging o produccion}"
docker load -i "$ARTEFACTO"
TAG="$(cat artifact-ref.txt)"
docker rm -f "inventario-$AMBIENTE" 2>/dev/null || true
docker run -d --name "inventario-$AMBIENTE" -p "$PUERTO:3001" -e "PORT=3001" "$TAG"
RUNTIME_IMAGE_ID="$(docker inspect -f '{{.Image}}' "inventario-$AMBIENTE")"
printf '{"ambiente":"%s","artefacto":"%s","runtime_image_id":"%s"}\n' "$AMBIENTE" "$TAG" "$RUNTIME_IMAGE_ID" > "recibo-$AMBIENTE.json"
curl -fsS "http://127.0.0.1:$PUERTO/health"
