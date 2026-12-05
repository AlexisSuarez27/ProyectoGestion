# EC-ACTA-01 — Acta de revisión y línea base LB-PP1

**Repositorio:** https://github.com/AlexisSuarez27/ProyectoGestion  
**Equipo:** Jorge Suárez Valarezo, Alberto Solís Pino, Alex García Herrera, Nicole Lema Yaguari  
**Candidato (`main`):** `d8f573a3104ba0e9b3dc39da7c8f4f2c19a05939`  
**Manifiesto:** `docs/manifiesto-lb-pp1.json`  
**PR #1 (`feature/registro-equipos` → `develop`):** https://github.com/AlexisSuarez27/ProyectoGestion/pull/1  
**PR #2 (`develop` → `main`):** https://github.com/AlexisSuarez27/ProyectoGestion/pull/2  
**GitHub Actions (`#6` en `main`):** https://github.com/AlexisSuarez27/ProyectoGestion/actions/runs/47482732996 (`run_id` `47482732996`; jobs `verificacion`, `artefacto` y `maven-independiente` en verde)

## Revisión
- **Revisor distinto del autor:** ninguno. Jorge Suárez Valarezo, autor de los PR #1 y #2, los aprobó/fusionó por sí mismo; GitHub los muestra con "Review required" (`evidence/capturas/PR1y2.png`). No cumple la regla de revisión independiente; límite declarado.
- **Decisión docente sobre el límite:** pendiente de registrar: ____________.
- **Lista de revisión verificada por el equipo:** comparación de EC-SRC-01, EC-UI-01, EC-TEST-01, EC-MAN-01, EC-CI-01, EC-DEP-01, EC-MVN-01 y EC-DOC-01 contra `docs/manifiesto-lb-pp1.json` (hashes SHA-256 incluidos); `npm ci`, `npm run check`, `npm test` (65 verdes); endpoints `/health`, `POST /productos`, `GET /productos`, `GET /productos/stock-bajo`; aceptación visual Router/2 con umbral 3 y 1 (capturas en staging y producción).

## Observaciones de flujo
- La ejecución `#5` (`5fb0ce9`) falló en el job `artefacto` por fin de línea CRLF en `infra/build-artifact.sh`. La corrección `d8f573a` ("Fix CRLF line endings in build-artifact.sh") aparece en la captura de la ejecución `#6` como evento *push* a `main`, es decir, un commit directo y no una fusión de PR; es el primer push a `main` con el job `artefacto` exitoso y por eso es el candidato promovido. Esta entrega añade `.gitattributes` (LF) para evitar recurrencia.
- Artefacto promovido: el tar fue descargado del artefacto de la ejecución `#6` en GitHub Actions. No se hizo comparación SHA256 adicional con otra copia.
- **CHG-002** (recorte de nombre y retiro de alias `/equipos`) modifica `src/` y `test/` después de la línea base; está pendiente de commit, CI y promoción (`docs/chg-002.md`).
- Evidencias **No disponibles**: log del starter (el archivo original correspondía a la suite final), log rojo real del 404 intencional y log verde del commit de 63 pruebas. Ver `evidence/acta-evidencias.md`.

## Decisión
Línea base `LB-PP1` (commit `d8f573a`) **cerrada con límites declarados** (PR autoaprobados sin revisión independiente y evidencias No disponibles señaladas). No se declara aprobación completa mientras esos puntos permanezcan abiertos.
