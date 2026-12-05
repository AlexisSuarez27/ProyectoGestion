# EC-PROC-01 — Procedimiento de PR, revisión y CI

1. Crear/actualizar `feature/registro-equipos`, `develop` y `main`. Conservar `develop`.
2. Abrir PR feature → develop. El autor puede comentar su diff pero no aprobarse. Revisión rotatoria entre los cuatro integrantes: Jorge revisa a Alberto, Alberto a Alex, Alex a Nicole y Nicole a Jorge (el cuarto como segundo revisor si el autor es otro).
3. GitHub Actions: `npm ci`, `npm run check`, `npm test` y el módulo Maven. Registrar URL, `run_id`, SHA y resultado.
4. Con CI verde y revisión registrada, fusionar feature → develop; probar staging con ese candidato.
5. PR develop → main, revisar el último SHA y fusionar con **Create a merge commit**. No borrar develop.
6. Usar el artefacto del push a main sin reconstruir: primero 3001, luego 3002. Guardar recibos, salud y operaciones críticas.
7. Sincronizar main → develop con PR si hay diferencia o `git merge --ff-only main` si solo falta el merge commit.

## Registro real de los PR de esta entrega

Los PR #1 y #2 fueron abiertos y fusionados por Jorge Suárez Valarezo, autor de ambos, desde la cuenta del repositorio del equipo (`AlexisSuarez27`). No hubo revisión de otra persona: la captura `evidence/capturas/PR1y2.png` los muestra fusionados con "Review required" y sin aprobación de un revisor distinto del autor. La autoaprobación no cumple la regla de revisión independiente de la actividad; se declara como **límite**, no como Approve. La decisión docente sobre este límite está **pendiente de registrar**.
