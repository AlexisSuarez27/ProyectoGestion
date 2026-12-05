# EC-MAT-01 — Matriz requisito–prueba–resultado

Cada una de las 65 pruebas de `test/api.test.js` se cuenta **una sola vez**, según su requisito principal.

| Requisito | Pruebas (n.º) | Cantidad | Resultado local (`npm test`) | Evidencia externa (CI y VM, `d8f573a`) |
| --- | --- | --- | --- | --- |
| RF-01 crear (201 válido, 400 inválido, fronteras) | 03, 04, 06, 07, 09–21, 38, 40–45, 51–56, 63 | 31 | 31 verdes | `evidence/logs/operaciones-staging.log`, `operaciones-produccion.log` (POST Router/2 → 201; stock texto → 400) |
| RF-02 listar (200/arreglo, estado tras rechazo, aislamiento) | 02, 05, 08, 39, 46, 47 | 6 | 6 verdes | `operaciones-staging.log`, `operaciones-produccion.log`, `evidence/logs/prod-id-comparacion.txt` |
| RF-03 stock bajo e interfaz (umbral 3/1, formatos) | 22–34, 57–62, 64, 65 | 21 | 21 verdes | `evidence/capturas/staging-umbral3.png`, `staging-umbral1.png`, `prod-umbral3.png`, `prod-umbral1.png` |
| Salud, rutas y estático | 01, 35, 36, 37, 48, 49, 50 | 7 | 7 verdes | `evidence/health/health-staging.json`, `health-produccion.json`, `health-prod-restaurado.json` |
| **Total** | 01–65 | **65** | **65 pass / 0 fail** | GitHub Actions `#6`, `run_id` `47482732996` |

Las pruebas 09, 42, 43 y 53 reflejan CHG-002 (recorte de nombre) se verificaron localmente, en CI (ejecución #14) y en staging/producción (`evidence/chg002/operaciones-*.log`: `" Router "` → 201 con `Router`); la evidencia de `evidence/logs/` y `evidence/health/` corresponde a `d8f573a`, previo a ese cambio.

Límites declarados: las pruebas 36, 37, 64 y 65 de la interfaz verifican contenido de archivos estáticos, no el comportamiento del navegador; la aceptación visual se evidencia con capturas. El conteo de 63 (API) + 2 (interfaz) corresponde a la numeración de la suite, pero **no hay log separado del commit de 63 pruebas (No disponible)**.
