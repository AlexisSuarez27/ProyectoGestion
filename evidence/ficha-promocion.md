# Ficha de Promoción — GCS Taller PP1

- **Responsables:** equipo de cuatro (Jorge Suárez Valarezo, Alberto Solís Pino, Alex García Herrera, Nicole Lema Yaguari)
- **SHA de commit (`main`):** `d8f573a3104ba0e9b3dc39da7c8f4f2c19a05939` (`d8f573a`)
- **run_id GitHub Actions:** `47482732996` (https://github.com/AlexisSuarez27/ProyectoGestion/actions/runs/47482732996)
- **Artefacto promovido:** `inventario-d8f573a3104ba0e9b3dc39da7c8f4f2c19a05939.tar`
- **Referencia de artefacto:** `inventario:d8f573a3104ba0e9b3dc39da7c8f4f2c19a05939`
- **Image ID / Digest canónico:** `sha256:73cb43671aaa0bdb0335c0161edd093684f788baefdbfb19d9a746c1ab04c566` (`evidence/logs/image-id.txt`, `evidence/logs/ids-artefacto.txt`)
- **SHA256 del `.tar`:** `7bbc49604fe7479d00298b45b009dc45711052981846e96c4ef795953d34ca6f` (`evidence/logs/tar-sha256.txt`)

## Recibos de promoción (mismo artefacto sin reconstruir)

### Staging (puerto 3001)
- **Contenedor:** `inventario-staging` (`evidence/logs/docker-ps-staging.txt`)
- **Recibo:** `evidence/health/recibo-staging.json` (`artefacto`: `inventario:d8f573a3104ba0e9b3dc39da7c8f4f2c19a05939`, `runtime_image_id`: `sha256:73cb43671aaa0bdb0335c0161edd093684f788baefdbfb19d9a746c1ab04c566`)
- **Health:** `evidence/health/health-staging.json` (`{"estado":"ok","revision":"d8f573a3104ba0e9b3dc39da7c8f4f2c19a05939"}`)
- **Log de promoción y operaciones:** `evidence/logs/promote-staging.log`, `evidence/logs/operaciones-staging.log`
- **Capturas UI (Router/stock 2):** `evidence/capturas/staging-umbral3.png` (incluido con umbral 3), `evidence/capturas/staging-umbral1.png` (excluido con umbral 1)

### Producción de laboratorio (puerto 3002)
- **Contenedor:** `inventario-produccion` (`evidence/logs/docker-ps-produccion.txt`)
- **Recibo:** `evidence/health/recibo-produccion.json` (`artefacto`: `inventario:d8f573a3104ba0e9b3dc39da7c8f4f2c19a05939`, `runtime_image_id`: `sha256:73cb43671aaa0bdb0335c0161edd093684f788baefdbfb19d9a746c1ab04c566`)
- **Health:** `evidence/health/health-produccion.json` (`{"estado":"ok","revision":"d8f573a3104ba0e9b3dc39da7c8f4f2c19a05939"}`)
- **Log de promoción y operaciones:** `evidence/logs/promote-produccion.log`, `evidence/logs/operaciones-produccion.log`
- **Capturas UI (Router/stock 2):** `evidence/capturas/prod-umbral3.png` (incluido con umbral 3), `evidence/capturas/prod-umbral1.png` (excluido con umbral 1)

## Rollback y restauración de la versión aceptada

### 1. Rollback a revisión anterior (`b6280d9`)
- **Imagen anterior:** `inventario:b6280d9` (`sha256:a674f08fad2b29b62d64467cb619db010ff48bb773346984cec9974c01118f74`)
- **Recibo rollback:** `evidence/health/recibo-produccion-rollback.json`
- **Logs:** `evidence/logs/rollback-promote.log`, `evidence/logs/operaciones-rollback.log`, `evidence/logs/prod-lista-tras-rollback.txt`
- **Captura:** `evidence/capturas/rollback.png`
- **Límite de memoria volátil:** `evidence/logs/prod-id-comparacion.txt`, `evidence/logs/prod-id-antes-rollback.txt`, `evidence/logs/prod-id-post-rollback.txt`, `evidence/health/prod-mounts-antes-rollback.json`, `evidence/health/prod-mounts-post-rollback.json` (`DIFERENTE contenedor -> estado volátil perdido`, sin volúmenes persistentes).

### 2. Restauración de la versión aprobada (`d8f573a`)
- **Recibo restaurado:** `evidence/health/recibo-produccion-restaurado.json` (`artefacto`: `inventario:d8f573a3104ba0e9b3dc39da7c8f4f2c19a05939`, `runtime_image_id`: `sha256:73cb43671aaa0bdb0335c0161edd093684f788baefdbfb19d9a746c1ab04c566`)
- **Health restaurado:** `evidence/health/health-prod-restaurado.json` (`{"estado":"ok","revision":"d8f573a3104ba0e9b3dc39da7c8f4f2c19a05939"}`)
- **Logs y estado final:** `evidence/logs/restaurar-promote.log`, `evidence/logs/operaciones-restaurado.log`, `evidence/logs/docker-ps-final.txt`
- **Captura:** `evidence/capturas/restaurado.png`

## Promoción de CHG-002 (`main` en `03e48c2`, posterior a LB-PP1)

- **Fecha:** 2026-12-05, VM Ubuntu 24.04.
- **SHA de commit (`main`):** `03e48c29829bcedcbad784b34061a5441cbdc9b2` (`03e48c2`, merge del PR #4).
- **run_id GitHub Actions:** `47554827080` (ejecución #14; https://github.com/AlexisSuarez27/ProyectoGestion/actions/runs/47554827080; captura `evidence/capturas/ejecucion14.png`).
- **Artefacto promovido:** `inventario-03e48c29829bcedcbad784b34061a5441cbdc9b2.tar`, descargado del artefacto `inventario-03e48c29829bcedcbad784b34061a5441cbdc9b2` de esa ejecución (`artifact-ref.txt`: `inventario:03e48c29829bcedcbad784b34061a5441cbdc9b2`).
- **Digest canónico (`image-id.txt`):** `sha256:51bc0857c07c72b71fc9c3d8c971366d2daf84c69eada699d1d267455cc06807` (`evidence/chg002/image-id.txt`).
- **SHA256 del `.tar`:** `3f8cecdeaaa55d7234ae3f92879c1702eaee1fb5548accfe87a0bd1f3b0a1cae` (`evidence/chg002/tar-sha256.txt`).
- **Recibos** (`evidence/chg002/recibo-staging.json`, `recibo-produccion.json`): `artifact_image_id`, `local_image_id` y `runtime_image_id` iguales a `sha256:51bc0857c07c72b71fc9c3d8c971366d2daf84c69eada699d1d267455cc06807` en ambos entornos; relación `runtime_igual_a_imagen_local_cargada` e `igual_a_image-id.txt`.
- **Contenedores:** `inventario-staging` (`d5b860dc5e21…`, puerto 3001) e `inventario-produccion` (`465cced781b1…`, puerto 3002) (`evidence/chg002/docker-ps.txt`, `promote-*.log`).
- **Health:** `/health` devuelve `{"estado":"ok","revision":"03e48c29829bcedcbad784b34061a5441cbdc9b2"}` en ambos (`evidence/chg002/operaciones-*.log`).
- **Operaciones críticas (ambos entornos):** `POST " Router "` stock 2 → 201 con `nombre: "Router"` (recorte de CHG-002); `GET /productos` lo contiene; umbral 3 lo incluye; umbral 1 devuelve `[]`; stock texto → 400 y el listado no cambia; `GET /equipos` → 404 (alias retirado).
- **Capturas UI:** `evidence/chg002/staging-umbral3.png`, `staging-umbral1.png`, `prod-umbral3.png`, `prod-umbral1.png`.

**Límites:** el mismo tar se cargó en ambos entornos sin reconstruir, pero no se comparó su SHA256 con otra copia (el tar proviene del artefacto de Actions). Los `promote-*.log` muestran `curl: (56)` en el primer intento, mientras arrancaba el servicio; la promoción se acredita con los recibos y los `/health`. Los contenedores se reemplazaron, por lo que los datos volátiles anteriores se perdieron. **No se probó rollback de CHG-002**: el rollback y la restauración evidenciados arriba corresponden a `b6280d9` y `d8f573a`.

