#!/usr/bin/env sh
set -eu
SHA="${1:?indique el SHA de main}"
TAG="inventario:${SHA}"
docker build --build-arg REVISION="$SHA" -t "$TAG" .
docker image inspect --format='{{.Id}}' "$TAG" > image-id.txt
docker save "$TAG" -o "inventario-${SHA}.tar"
printf '%s\n' "$TAG" > artifact-ref.txt
