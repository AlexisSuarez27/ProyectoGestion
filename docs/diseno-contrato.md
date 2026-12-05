# EC-DIS-01 — Diseño y contrato

El proceso Node HTTP contiene un arreglo privado y contador por instancia. La ruta `/` entrega una UI estática; el navegador llama a la API, que sigue siendo la autoridad de validación. La función `validarEquipo` no convierte tipos (solo recorta espacios exteriores del nombre): es la barrera de RF-01. `umbralDe` rechaza ambigüedad antes de filtrar.

Flujo: **interfaz/cliente → HTTP Node → validar → memoria efímera → respuesta JSON**. Cada `createApp()` tiene su propio estado. Por ello rollback de código solo restaura imagen: no restaura ni deshace datos de otro proceso.

EC relacionados: EC-SRC-01 `src/`, EC-UI-01 `public/`, EC-TEST-01 `test/`, EC-MAN-01 `package*.json`, EC-CI-01 workflow/Jenkinsfile, EC-DEP-01 Docker/scripts y EC-DOC-01 esta carpeta.

CHG-002: `validarEquipo` recorta espacios exteriores del nombre antes de validar longitud y devuelve el nombre recortado; se retiraron los alias `/equipos`.
