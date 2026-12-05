#!/usr/bin/env sh
# Promueve el MISMO tar probado (sin reconstruir) a un entorno y verifica identidad y salud.
# Uso: ./infra/promote.sh inventario-SHA.tar 3001 staging
set -eu
ARTEFACTO="${1:?archivo tar del artefacto probado}"
PUERTO="${2:?3001 staging o 3002 produccion}"
AMBIENTE="${3:?staging o produccion}"
DIR="$(dirname "$ARTEFACTO")"
[ -f "$DIR/artifact-ref.txt" ] && [ -f "$DIR/image-id.txt" ] || { echo "Faltan artifact-ref.txt o image-id.txt junto al tar." >&2; exit 1; }
docker load -i "$ARTEFACTO"
TAG="$(cat "$DIR/artifact-ref.txt")"
ARTEFACT_IMAGE_ID="$(cat "$DIR/image-id.txt")"
LOCAL_IMAGE_ID="$(docker image inspect --format='{{.Id}}' "$TAG")"
docker rm -f "inventario-$AMBIENTE" 2>/dev/null || true
docker run -d --name "inventario-$AMBIENTE" -p "$PUERTO:3001" -e "PORT=3001" "$TAG"
RUNTIME_IMAGE_ID="$(docker inspect -f '{{.Image}}' "inventario-$AMBIENTE")"
# Relación entre identificadores (pueden diferir en formato: se normaliza el prefijo sha256:)
norm() { printf '%s' "$1" | sed 's/^sha256://'; }
if [ "$(norm "$RUNTIME_IMAGE_ID")" = "$(norm "$LOCAL_IMAGE_ID")" ]; then
  RELACION="runtime_igual_a_imagen_local_cargada"
else
  echo "El contenedor no usa la imagen cargada desde el artefacto." >&2
  exit 1
fi
if [ "$(norm "$ARTEFACT_IMAGE_ID")" = "$(norm "$LOCAL_IMAGE_ID")" ]; then
  COINCIDE="igual_a_image-id.txt"
else
  COINCIDE="formato_o_valor_distinto_a_image-id.txt_revisar"
  echo "Aviso: image-id.txt y el ID local difieren; revisar manualmente." >&2
fi
intento=1
until curl --fail --silent --show-error --max-time 5 "http://127.0.0.1:$PUERTO/health"; do
  if [ "$intento" -ge 10 ]; then
    echo "La aplicación no quedó saludable después de 10 intentos." >&2
    docker logs "inventario-$AMBIENTE" >&2 || true
    exit 1
  fi
  intento=$((intento + 1))
  sleep 2
done
printf '{"ambiente":"%s","artefacto":"%s","artifact_image_id":"%s","local_image_id":"%s","runtime_image_id":"%s","relacion":"%s","coincidencia_con_image_id":"%s"}\n' \
  "$AMBIENTE" "$TAG" "$ARTEFACT_IMAGE_ID" "$LOCAL_IMAGE_ID" "$RUNTIME_IMAGE_ID" "$RELACION" "$COINCIDE" > "recibo-$AMBIENTE.json"
