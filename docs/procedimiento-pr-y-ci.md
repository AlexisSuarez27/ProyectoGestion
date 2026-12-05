# EC-PROC-01 — Procedimiento de PR, revisión y CI

1. Crear/actualizar `feature/registro-equipos`, `develop` y `main`. Conservar `develop`.
2. Abrir PR feature → develop. El autor puede comentar su diff pero no aprobarse. Revisión rotatoria entre los cuatro integrantes: Jorge revisa a Alberto, Alberto a Alex, Alex a Nicole y Nicole a Jorge (el cuarto como segundo revisor si el autor es otro).
3. GitHub Actions: `npm ci`, `npm run check`, `npm test` y el módulo Maven. Registrar URL, `run_id`, SHA y resultado.
4. Con CI verde y revisión registrada, fusionar feature → develop; probar staging con ese candidato.
5. PR develop → main, revisar el último SHA y fusionar con **Create a merge commit**. No borrar develop.
6. Usar el artefacto del push a main sin reconstruir: primero 3001, luego 3002. Guardar recibos, salud y operaciones críticas.
7. Sincronizar main → develop con PR si hay diferencia o `git merge --ff-only main` si solo falta el merge commit.

## Registro real de los PR de esta entrega

- **PR #1 y #2 (línea base LB-PP1):** abiertos y fusionados por Jorge Suárez Valarezo, autor de ambos, desde la cuenta del repositorio del equipo (`AlexisSuarez27`). Sin revisión de otra persona: `evidence/capturas/PR1y2.png` los muestra con "Review required". La autoaprobación no cumple la regla; se declara como **límite** y la decisión docente está **pendiente de registrar**.
- **PR #3 (CHG-002, feature → develop):** revisado y aprobado por Alex García Herrera (`alexjosephga6`), distinto del autor, el 2026-12-05. Fusionado con *merge commit* `e2db27f`; 12 checks en verde. Durante la revisión el PR fue cerrado y reabierto antes de fusionarse.
- **PR #4 (CHG-002, develop → main):** aprobado por Alex García Herrera (`alexjosephga6`) el 2026-12-05 y fusionado con *merge commit* `03e48c2`; 6 checks en verde.

Capturas: `evidence/capturas/pr3-fusionado-con-revision.png` y `evidence/capturas/pr4-develop-main-fusionado.png`.
