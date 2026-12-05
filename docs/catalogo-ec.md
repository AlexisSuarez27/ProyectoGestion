# EC-CAT-01 — Catálogo de elementos de configuración

| ID | Elemento | Ruta | Responsable inicial | Control |
| --- | --- | --- | --- | --- |
| EC-SRC-01 | API Node | `src/` | Alberto Solís Pino | Git + pruebas |
| EC-UI-01 | Interfaz | `public/` | Alex García Herrera | Git + pruebas UI |
| EC-TEST-01 | Pruebas | `test/` | Nicole Lema Yaguari | 65 verdes |
| EC-MAN-01 | Manifiestos/bloqueo | `package*.json` | Jorge Suárez Valarezo | `npm ci` |
| EC-CI-01 | Pipelines | `.github/`, `Jenkinsfile` | Jorge Suárez Valarezo | ejecución real |
| EC-DEP-01 | Imagen/promoción | `Dockerfile`, `infra/` | Alberto Solís Pino | digest/recibo |
| EC-MVN-01 | Módulo independiente | `inventario-maven/` | Nicole Lema Yaguari | Maven local |
| EC-DOC-01 | Expediente (ERS, diseño, CHG, actas, evidencias) | `docs/`, `evidence/` | Alex García Herrera | revisión cruzada de los cuatro |

Se versionan fuentes, manifiestos, bloqueos, pruebas, recursos y documentos con rutas relativas. Se excluyen `node_modules`, cachés, secretos y resultados generados. Un candidato se identifica con SHA y manifiesto; una etiqueta no sustituye revisión y aprobación.

Responsable inicial indica quién abrió el elemento; los cuatro integrantes revisan todos los EC. Normalización de fin de línea: `.gitattributes`.
