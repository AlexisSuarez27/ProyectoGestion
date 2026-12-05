# Acta de Evidencias — GCS PP1

- **Equipo:** Jorge Suárez Valarezo, Alberto Solís Pino, Alex García Herrera, Nicole Lema Yaguari
- **VM:** Ubuntu 24.04 en VirtualBox, Node v20.20.2, npm 10.8.2, Git 2.43.0, Docker 29.1.3
- **Clasificación:** Real · Real con limitación · Reejecución posterior · No disponible · No aplica en PP1

| Evidencia | Archivo | Clasificación | Notas |
|---|---|---|---|
| Commit starter `9050fe9` y `/health` | `docs/evidencias/starter-commit.txt`, `docs/evidencias/health-starter.json` | Real con limitación | `/health` devolvió `revision: "local"`, no el SHA |
| Log de `npm test` del starter | — | **No disponible** | El archivo que se llamaba `starter-9050fe9-npm-test.log` contenía la suite final de 65 pruebas; se conserva como `evidence/logs/reejecucion-suite-final-65-NO-ES-STARTER.log` |
| Rojo del 404 intencional | — | **No disponible** | `evidence/logs/prueba-35-filtrada-NO-ES-ROJO.log` es la prueba 35 filtrada con el código final (1 pass, 64 skipped), no un fallo. Evidencia parcial: la revisión anterior `b6280d9` devuelve 404 en `/productos` (`evidence/logs/operaciones-rollback.log`) |
| Captura de terminal (informe, Figura 3) | `evidence/capturas/pruebas-filtrada-y-verde.png` | Real con limitación | Muestra una ejecución filtrada (1 pass, 64 skipped) y la suite completa 65/65; antes se llamaba `pruebas-rojo-verde.png`, pero no contiene un rojo real |
| Verde de 63 pruebas (commit API) | — | **No disponible** | Sin log separado |
| Verde de 65 pruebas | `evidence/logs/test-verde-completo.log` | Real | 65 pass / 0 fail |
| GitHub Actions `#6` | `evidence/capturas/ejecucion6.png` | Real | `run_id` `47482732996`, commit `d8f573a`, 3 jobs en verde |
| PR #1 y #2 | `evidence/capturas/PR1y2.png` | Real con limitación | PR #1 y #2: autor y fusión por Jorge Suárez Valarezo; "Review required"; sin revisión independiente |
| PR #3 y #4 (CHG-002) | `evidence/capturas/pr3-fusionado-con-revision.png`, `evidence/capturas/pr4-develop-main-fusionado.png` | Real | Revisión independiente de Alex García Herrera (`alexjosephga6`); merge commits `e2db27f` y `03e48c2`; checks en verde |
| Promoción de CHG-002 a staging y producción (`03e48c2`) | `evidence/chg002/recibo-staging.json`, `recibo-produccion.json`, `promote-staging.log`, `promote-produccion.log`, `operaciones-staging.log`, `operaciones-produccion.log`, `docker-ps.txt`, `image-id.txt`, `tar-sha256.txt`, `artifact-ref.txt`, `staging-umbral3.png`, `staging-umbral1.png`, `prod-umbral3.png`, `prod-umbral1.png` | Real | Mismo `runtime_image_id` en ambos entornos; recibos generados con la versión corregida de `promote.sh` (incluyen `artifact_image_id`); `curl: (56)` inicial mientras arrancaba el servicio; rollback de CHG-002 no probado |
| CI del push a `main` (ejecución #14) | `evidence/capturas/ejecucion14.png` | Real | `run_id` `47554827080`, commit `03e48c2`, 3 jobs en verde |
| Sincronización `main` → `develop` | `evidence/logs/sincronizacion-main-develop.txt` | Real | `develop`, `origin/develop` y `origin/main` en `03e48c2` |
| Identidad del artefacto | `evidence/logs/ids-artefacto.txt`, `tar-sha256.txt`, `image-id.txt`, `artifact-ref.txt` | Real | Tar descargado del artefacto de la ejecución `#6` de GitHub Actions |
| Promoción a staging (3001) | `evidence/health/recibo-staging.json`, `health-staging.json`, `evidence/logs/promote-staging.log`, `operaciones-staging.log`, `docker-ps-staging.txt` | Real | Recibo de versión previa del script (sin `artifact_image_id`) |
| Promoción a producción (3002) | `evidence/health/recibo-produccion.json`, `health-produccion.json`, `evidence/logs/promote-produccion.log`, `operaciones-produccion.log`, `docker-ps-produccion.txt` | Real | Mismo `runtime_image_id` que staging; los logs terminan con `curl: (56)` en el primer intento, antes de que el servicio estuviera listo |
| Aceptación visual Router/2 umbral 3 y 1 | `evidence/capturas/staging-*.png`, `prod-*.png`, `umbral3.png`, `umbral1.png` | Real | |
| Rollback a `b6280d9` y memoria volátil | `evidence/health/recibo-produccion-rollback.json`, `evidence/logs/rollback-promote.log`, `operaciones-rollback.log`, `prod-id-*.txt`, `evidence/health/prod-mounts-*.json`, `evidence/capturas/rollback.png` | Real | Esa revisión no tiene `/productos`, por lo que el límite de memoria se evidencia por cambio de contenedor y `Mounts: []` |
| Restauración a `d8f573a` | `evidence/health/recibo-produccion-restaurado.json`, `health-prod-restaurado.json`, `evidence/logs/restaurar-promote.log`, `operaciones-restaurado.log`, `docker-ps-final.txt`, `evidence/capturas/restaurado.png` | Real | |
| Ficha de promoción | `evidence/ficha-promocion.md` | Real | |
| `infra/promote.sh` entregado | `infra/promote.sh` | Versión corregida posterior | Verifica la relación de IDs y escribe `artifact_image_id`; no es el script que generó los recibos históricos |
| Jenkins + Maven (PP2) | `Jenkinsfile`, `inventario-maven/` | No aplica en PP1 | Maven corrió solo como job de CI; no se ejecutó localmente en esta revisión |

| CHG-002 (recorte de nombre, sin alias) | `docs/chg-002.md`, `src/app.js`, `test/api.test.js` | Real (PR, CI y promoción) | 65 pass local; CI de los PR #3 y #4 en verde; CI del push a `main`: ejecución #14, `run_id` `47554827080`, commit `03e48c2`, 3 jobs en verde (`evidence/capturas/ejecucion14.png`); sincronización `main` → `develop` realizada con `--ff-only` (`evidence/logs/sincronizacion-main-develop.txt`: los tres refs en `03e48c2`); promoción a staging/producción evidenciada en `evidence/chg002/`; los recibos de `evidence/health/` corresponden a `d8f573a` |

## Conclusión

Las ejecuciones de CI, promoción, rollback y aceptación visual están respaldadas por logs y capturas del equipo. Los puntos marcados **No disponible** y la falta de revisión independiente en los PR #1 y #2 son límites abiertos y no se presentan como éxito.
