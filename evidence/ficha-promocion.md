# Ficha de Promoción — GCS Taller PP1

- Responsable: Jorge (modo individual)
- Fecha: 2026-12-04T16:57:42-05:00
- SHA de commit: b6280d9
- Imagen Docker: inventario:b6280d9
- Digest: inventario@sha256:a674f08fad2b29b62d64467cb619db010ff48bb773346984cec9974c01118f74
- Artefacto: inventario-b6280d9.tar
- SHA256 del artefacto: 3a2f65996252047f7a91b7b3e9b4c0fcdf8efde694dbc6abd041e422129d5b10
- run_id GitHub Actions: PENDIENTE (no se configuró repositorio remoto; modo individual)

## Recibos de promoción

### Staging (puerto 3001)
- Comando: ./infra/promote.sh "inventario-b6280d9.tar" 3001 staging
- Contenedor: inventario-staging
- Health: evidence/health/health-staging.json
- Log: evidence/logs/promote-staging.log

### Producción (puerto 3002)
- Comando: ./infra/promote.sh "inventario-b6280d9.tar" 3002 produccion
- Contenedor: inventario-produccion
- Health: evidence/health/health-produccion.json
- Log: evidence/logs/promote-produccion.log

### Rollback
- Procedimiento: docker stop/rm inventario-produccion + promote.sh con b6280d9 en 3002
- Health post-rollback: evidence/health/health-prod-post-rollback.json
- Log: evidence/logs/rollback-promote.log
- Comparación de IDs: evidence/logs/prod-id-comparacion.txt
- Mounts (sin persistencia): evidence/health/prod-mounts-post-rollback.json

## Empaquetado final

- Archivo: entrega-gcs-b6280d9.zip
- Tamaño: 412K
- SHA256 del ZIP: 11cb9a2df3bac250485baf58fcb0a79f7013e1922be2e446b1d105ffe8f97f17
- Contenido: ver evidence/logs/zip-contenido.txt
- Modo: individual (sin revisión de terceros en PRs, registrado en acta)
