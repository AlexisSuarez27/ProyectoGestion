# EC-PROC-01 — PR, revisión y CI pendientes

1. Crear/actualizar ramas `feature/registro-equipos`, `develop` y `main` en GitHub. Conservar `develop`.
2. Abrir PR de feature a develop. El autor puede comentar, pero la revisión corresponde a otro integrante: Jorge revisa a Alberto, Alberto a Alex, Alex a Nicole o Nicole a Jorge, según el autor.
3. Ejecutar GitHub Actions con `npm ci`, `npm run check`, `npm test` y el módulo Maven. Registrar URL, `run_id`, SHA y resultado.
4. Tras CI verde y revisión real, fusionar feature → develop. Ejecutar staging con el artefacto de ese candidato.
5. Abrir PR develop → main, revisar el último SHA y fusionar con **Create a merge commit**. No borrar develop.
6. Usar el artefacto del push de main sin reconstruir: primero 3001 y luego 3002. Guardar recibos, salud y operaciones críticas.
7. Sincronizar main → develop con PR si hay diferencia o `git merge --ff-only main` si solo falta el commit de fusión.

Si el docente autoriza una demostración unipersonal, anotar su decisión en el acta; ello no equivale a inventar un Approve.
