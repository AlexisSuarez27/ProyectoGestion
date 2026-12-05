# Rectificación de evidencias suministradas

Este archivo prevalece sobre afirmaciones de éxito de archivos anteriores.

| Evidencia anterior | Hallazgo | Estado corregido | Acción necesaria |
| --- | --- | --- | --- |
| `logs/promote-staging.log` | finaliza con `curl: (56) Recv failure` | No concluyente; no acredita promoción exitosa | Repetir con `infra/promote.sh` corregido y conservar salida con código 0. |
| `logs/promote-produccion.log` | finaliza con el mismo error | No concluyente | Repetir después de staging aceptado. |
| `logs/rollback-promote.log` | finaliza con el mismo error | No concluyente | Repetir rollback y posterior restauración. |
| `logs/prod-rutas-datos.txt` | informa 404 para rutas que el código entregado expone | No acredita operaciones críticas del artefacto | Verificar contenedor, SHA e imagen, y repetir Router/2, umbral 3/1 y rechazo. |
| `logs/test-rojo-404.log` | comprueba ruta inexistente, no la operación antes de implementarla | Antecedente insuficiente | Ejecutar y guardar el rojo histórico de `POST /productos` o `POST /equipos` antes del commit de API. |
| PR/Actions | no existe URL, run_id ni revisor | Pendiente | Completar según `docs/procedimiento-pr-y-ci.md`. |

La evidencia local reproducible de la referencia corregida se limita a `npm ci`, `npm run check` y `npm test`. Las capturas o logs que requieran VM, Docker, GitHub o firmas de integrantes deben generarse por el equipo y no se presentan aquí como hechos ya realizados.
