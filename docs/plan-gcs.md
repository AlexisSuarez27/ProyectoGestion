# EC-PLAN-01 — Plan proporcional de GCS

## Equipo y rotación semanal

Equipo de cuatro integrantes: Jorge Suárez Valarezo, Alberto Solís Pino, Alex García Herrera y Nicole Lema Yaguari. Los tres roles de la actividad (análisis/configuración, implementación, verificación) rotan cada semana; la cuarta persona actúa como **revisión cruzada y documentación** y rota igual.

| Integrante | Semana 1 | Semana 2 | Semana 3 | Área principal de aporte |
| --- | --- | --- | --- | --- |
| Jorge Suárez Valarezo | análisis/configuración | implementación | verificación | requisitos, Git/GitHub, CI, manifiesto |
| Alberto Solís Pino | implementación | verificación | revisión cruzada/documentación | API, Docker, artefacto, recuperación |
| Alex García Herrera | verificación | revisión cruzada/documentación | análisis/configuración | interfaz, diseño, contrato, manual |
| Nicole Lema Yaguari | revisión cruzada/documentación | análisis/configuración | implementación | pruebas, matriz, módulo Maven |

Nota: la actividad describe equipos de tres; el equipo trabaja con cuatro integrantes y la cuarta persona actúa como revisión cruzada y documentación. Los cuatro revisan el conjunto y pueden explicar un alta válida, un rechazo y una decisión. Cada integrante entrega copia completa y su propia declaración (`docs/declaraciones/`).

## Flujo y control de cambios

1. Starter `/health`, CI y runner comprobados en Ubuntu 24.04 antes de desarrollar.
2. `feature/registro-equipos`: prueba 404 intencional, API/63 y UI/65 en commits separados.
3. PR feature → develop: el autor no se aprueba; otra persona del equipo revisa y compara EC con el manifiesto.
4. CI verde en develop y staging. PR develop → main, revisar el último SHA y fusionar con **Create a merge commit**; no borrar develop.
5. Elegir el artefacto del push de main, promover sin reconstruir a staging (3001) y luego producción (3002); probar operaciones y rollback, restaurando la versión aceptada.
6. Sincronizar main → develop con PR si difiere o `git merge --ff-only main` si solo falta el merge commit.

Toda solicitud funcional o técnica se registra, analiza, decide y conserva la versión anterior. No toda solicitud se acepta. Una revisión no realizada se registra como límite; nunca se declara un Approve inexistente. Registro real: los PR #1 y #2 no tuvieron revisión independiente; los PR #3 y #4 (CHG-002) fueron revisados por Alex García Herrera (ver `docs/procedimiento-pr-y-ci.md`).
