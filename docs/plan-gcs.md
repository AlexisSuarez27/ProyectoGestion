# EC-PLAN-01 — Plan proporcional de GCS

## Equipo y rotación semanal

| Integrante | Semana 1 | Semana 2 | Semana 3 | Aporte declarado |
| --- | --- | --- | --- | --- |
| Jorge Suárez Valarezo | análisis/configuración | implementación | verificación | requisitos, Git/GitHub, CI y consolidación de LB |
| Alberto Solís Pino | implementación | verificación | análisis/configuración | API, Docker, artefacto y recuperación |
| Alex García Herrera | verificación | análisis/configuración | implementación | interfaz, diseño, contrato y manual |
| Nicole Lema Yaguari | apoyo de verificación | implementación | verificación | pruebas, matriz, Maven e informes |

Las cuatro personas revisan el conjunto y pueden explicar un alta, un rechazo y una decisión. Cada una entrega copia completa y su propia declaración; la columna anterior es una base que debe ser confirmada individualmente antes de entregar.

Las declaraciones preparadas están en `docs/declaraciones-aporte.md`. Cada integrante debe revisarla, fecharla y firmarla antes de afirmar que corresponde a su aporte real.

## Flujo y control de cambios

1. Starter `/health`, CI y runner comprobados en Ubuntu 24.04 antes de desarrollar.
2. `feature/registro-equipos`: prueba 404 intencional, API/63 y UI/65 en commits separados.
3. PR feature → develop: autor no se aprueba; revisor diferente compara EC y manifiesto.
4. CI verde en develop y staging. PR develop → main, revisar el último SHA y fusionar con **Create a merge commit**; no borrar develop.
5. Elegir el artefacto del push de main, promover sin reconstruir a staging (3001) y luego producción (3002); probar operaciones y rollback, restaurando al final la versión aceptada.
6. Sincronizar main → develop con PR si difiere o `git merge --ff-only main` si solo falta el merge commit.

Toda solicitud funcional o técnica se registra, analiza (impacto/riesgo), decide y conserva la versión anterior. No toda solicitud se acepta. Una revisión docente unipersonal se registra como límite; nunca se inventa un Approve.
