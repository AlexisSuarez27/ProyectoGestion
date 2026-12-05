# Acta de Evidencias — GCS PP1

- Responsable: Jorge
- Modo: individual (sin revisión de terceros en PRs, excepción registrada)
- Fecha: 2026-12-04
- VM: Ubuntu 24.04 en VirtualBox, Node v20.20.2, npm 10.8.2, Git 2.43.0, Docker 29.1.3

## Clasificación de evidencias

| Evidencia | Archivo | Clasificación | Notas |
|---|---|---|---|
| Health starter 3001/3002 | evidence/health/health-staging.json, evidence/health/health-produccion.json, evidence/capturas/pruebas-rojo-verde.png | Real | Ejecutado en VM |
| Promoción staging | evidence/logs/promote-staging.log | Real | Contenedor inventario-staging Up |
| Promoción producción | evidence/logs/promote-produccion.log | Real | Contenedor inventario-produccion Up |
| Log rojo 404 intencional | evidence/logs/test-rojo-404.log | Real | Prueba 35 "ruta inexistente devuelve 404" ejecutada con --test-name-pattern |
| Log verde suite completa | evidence/logs/test-verde-completo.log | Real | 65 pass / 0 fail |
| Rollback | evidence/logs/rollback-stop.log, evidence/logs/rollback-promote.log, evidence/health/health-prod-post-rollback.json | Real | ID antes 884853f2..., después 582f3eb7... |
| Persistencia volátil | evidence/health/prod-mounts-antes-rollback.json, evidence/health/prod-mounts-post-rollback.json, evidence/logs/prod-id-comparacion.txt | Real | Mounts [] y IDs distintos tras recrear |
| Ficha de promoción | evidence/ficha-promocion.md | Real | SHA b6280d9, digest y hash del tar incluidos |
| GitHub Actions / PRs | — | Pendiente | No se configuró repositorio remoto; modo individual |
| Router/2 umbral 3 y 1 | — | Cubierto por tests 25 y 26 (umbral tres/uno) en test-verde-completo.log | Real vía suite automática |
| Jenkins + Maven (PP2) | — | No aplica | Stack Node.js; se documentará en PP2 si cambia |

## Conclusión

Todas las evidencias del PP1 fueron ejecutadas realmente en la VM Ubuntu 24.04. No se sustituyó evidencia real por texto. Las únicas pendientes son las vinculadas a GitHub Actions/PRs (no configuradas por modo individual) y Jenkins/Maven (fuera del alcance del PP1).
