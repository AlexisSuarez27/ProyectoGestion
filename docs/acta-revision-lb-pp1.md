# EC-ACTA-01 — Acta de revisión y línea base LB-PP1

**Repositorio:** https://github.com/AlexisSuarez27/ProyectoGestion  
**Equipo:** Jorge Suárez Valarezo, Alberto Solís Pino, Alex García Herrera, Nicole Lema Yaguari  
**Candidato (`main`):** `d8f573a3104ba0e9b3dc39da7c8f4f2c19a05939`  
**Manifiesto:** `docs/manifiesto-lb-pp1.json`  
**PR #1 (`feature/registro-equipos` → `develop`):** https://github.com/AlexisSuarez27/ProyectoGestion/pull/1  
**PR #2 (`develop` → `main`):** https://github.com/AlexisSuarez27/ProyectoGestion/pull/2  
**PR #3 (`feature/chg-002-nombre-y-limpieza` → `develop`, CHG-002):** https://github.com/AlexisSuarez27/ProyectoGestion/pull/3  
**PR #4 (`develop` → `main`, CHG-002):** https://github.com/AlexisSuarez27/ProyectoGestion/pull/4  
**GitHub Actions (`#14` en `main`, CHG-002, commit `03e48c2`):** https://github.com/AlexisSuarez27/ProyectoGestion/actions/runs/47554827080 (`run_id` `47554827080`; jobs `verificacion`, `artefacto` y `maven-independiente` en verde; `evidence/capturas/ejecucion14.png`)  
**GitHub Actions (`#6` en `main`, LB-PP1):** https://github.com/AlexisSuarez27/ProyectoGestion/actions/runs/47482732996 (`run_id` `47482732996`; jobs `verificacion`, `artefacto` y `maven-independiente` en verde)

## Revisión
- **PR #1 y #2 (histórico):** Jorge Suárez Valarezo, autor, los aprobó/fusionó por sí mismo; GitHub los muestra con "Review required" (`evidence/capturas/PR1y2.png`). No cumplen la regla de revisión independiente; límite declarado.
- **PR #3 (feature → develop, CHG-002):** revisión independiente de Alex García Herrera (`alexjosephga6`), distinto del autor (cuenta `AlexisSuarez27`, usada por Jorge Suárez Valarezo). Aprobación registrada en GitHub el 2026-12-05. El revisor cerró el PR después de aprobar y fue reabierto y fusionado por el autor con *merge commit* `e2db27f` en `develop`; 12 checks en verde (`evidence/capturas/pr3-fusionado-con-revision.png`).
- **PR #4 (develop → main, CHG-002):** aprobado por Alex García Herrera (`alexjosephga6`) el 2026-12-05 y fusionado con *merge commit* `03e48c2` en `main`; 6 checks en verde (`evidence/capturas/pr4-develop-main-fusionado.png`). El PR se abrió sin descripción.
- **Decisión docente sobre el límite de los PR #1 y #2:** pendiente de registrar: ____________.
- **Lista de revisión verificada por el equipo:** comparación de EC-SRC-01, EC-UI-01, EC-TEST-01, EC-MAN-01, EC-CI-01, EC-DEP-01, EC-MVN-01 y EC-DOC-01 contra `docs/manifiesto-lb-pp1.json` (hashes SHA-256 incluidos); `npm ci`, `npm run check`, `npm test` (65 verdes); endpoints `/health`, `POST /productos`, `GET /productos`, `GET /productos/stock-bajo`; aceptación visual Router/2 con umbral 3 y 1 (capturas en staging y producción).

## Observaciones de flujo
- La ejecución `#5` (`5fb0ce9`) falló en el job `artefacto` por fin de línea CRLF en `infra/build-artifact.sh`. La corrección `d8f573a` ("Fix CRLF line endings in build-artifact.sh") aparece en la captura de la ejecución `#6` como evento *push* a `main`, es decir, un commit directo y no una fusión de PR; es el primer push a `main` con el job `artefacto` exitoso y por eso es el candidato promovido. Esta entrega añade `.gitattributes` (LF) para evitar recurrencia.
- Artefacto promovido: el tar fue descargado del artefacto de la ejecución `#6` en GitHub Actions. No se hizo comparación SHA256 adicional con otra copia.
- **CHG-002** (recorte de nombre y retiro de alias `/equipos`) modifica `src/` y `test/` después de la línea base. Ya está en `develop` y `main` (merge commits `e2db27f` y `03e48c2`), con revisión independiente. CI del push a `main`: ejecución `#14` (`run_id` `47554827080`) en verde. Sincronización `main` → `develop` realizada con `--ff-only` (`develop`, `origin/develop` y `origin/main` quedaron en `03e48c29829bcedcbad784b34061a5441cbdc9b2` (`evidence/logs/sincronizacion-main-develop.txt`)). Promoción: el artefacto de la ejecución #14 se promovió el 2026-12-05 a staging (3001) y producción de laboratorio (3002) con el mismo `runtime_image_id` `sha256:51bc0857c07c72b71fc9c3d8c971366d2daf84c69eada699d1d267455cc06807` (`evidence/chg002/`, `evidence/ficha-promocion.md`). Rollback de CHG-002 no probado: el rollback evidenciado es el de `d8f573a` (`docs/chg-002.md`).
- Evidencias **No disponibles**: log del starter (el archivo original correspondía a la suite final), log rojo real del 404 intencional y log verde del commit de 63 pruebas. Ver `evidence/acta-evidencias.md`.

## Decisión
Línea base `LB-PP1` (commit `d8f573a`) **cerrada con límites declarados** (PR #1 y #2 autoaprobados sin revisión independiente y evidencias No disponibles señaladas). El cambio posterior CHG-002 sí tuvo revisión independiente (PR #3 y #4). No se declara aprobación completa mientras esos puntos permanezcan abiertos.
