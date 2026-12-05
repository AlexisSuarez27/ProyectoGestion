# Evidencias

El índice y la clasificación de cada evidencia (real, suministrada, simulada o pendiente) están en `acta-evidencias.md`. La ficha de promoción está en `ficha-promocion.md`.

Los archivos históricos se conservan para trazabilidad, pero los logs que terminan con error (por ejemplo `logs/promote-*.log` con `curl: (56)` y `logs/prod-rutas-datos.txt` con 404) no prueban éxito por sí solos. La promoción se acredita con `health/recibo-*.json` y `health/health-*.json`.
