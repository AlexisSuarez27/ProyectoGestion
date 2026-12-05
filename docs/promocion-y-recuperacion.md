# EC-DEP-02 — Promoción y recuperación

En la VM Ubuntu 24.04 se construye una sola vez desde el SHA de `main`: `./infra/build-artifact.sh SHA`. El archivo `image-id.txt` contiene el digest canónico de la imagen. Después, con el mismo tar y `artifact-ref.txt`, ejecute `./infra/promote.sh inventario-SHA.tar 3001 staging` y, tras aceptación, `./infra/promote.sh inventario-SHA.tar 3002 produccion`.

El recibo escribe `runtime_image_id` obtenido de Docker. Ese identificador local y el digest de `image-id.txt` pueden tener formatos distintos: los scripts preservan ambos y se compara el artefacto/recibo correspondiente, sin forzar igualdad textual.

En cada entorno compruebe `/health` con la revisión exacta y operaciones críticas: POST Router/2, GET lista, `?umbral=3`, `?umbral=1` y un 400 que no modifique lista. Anote SHA, run_id, artefacto, digest, runtime_image_id, puertos y resultados en `docs/evidencias/`.

Para rollback, cargue el tar de la imagen aceptada anterior y promuévalo en el mismo puerto; repita salud y operación. Luego restaure la imagen aprobada actual. El rollback de código no recupera memoria ni revierte datos de otro proceso, porque los datos son volátiles.

`infra/promote.sh` (versión actual) verifica que el contenedor use la imagen cargada del tar, compara con `image-id.txt` normalizando el prefijo `sha256:` y escribe `artifact_image_id`, `local_image_id`, `runtime_image_id` y la relación en el recibo. Los recibos históricos de `evidence/health/` se generaron con una versión anterior del script y solo contienen `artefacto` y `runtime_image_id`.

## Promoción de CHG-002

El artefacto de la ejecución #14 (`03e48c2`) se promovió el 2026-12-05 a staging y producción de laboratorio con la versión corregida de `infra/promote.sh`; sus recibos (`evidence/chg002/recibo-*.json`) sí incluyen `artifact_image_id`. No se probó rollback de CHG-002.
