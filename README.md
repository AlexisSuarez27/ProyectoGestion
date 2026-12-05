# Inventario de equipos tecnológicos — PP1

Trabajo del equipo: Jorge Suárez Valarezo, Alberto Solís Pino, Alex García Herrera y Nicole Lema Yaguari.

Aplicación de laboratorio para registrar y consultar equipos tecnológicos. No tiene base de datos: cada proceso empieza con memoria vacía y un reinicio, despliegue o rollback no recupera registros anteriores.

## Ejecución limpia

Requiere Node.js 20 o superior. Copie `.env.example` a `.env` si desea documentar valores locales (el programa no carga secretos). Después ejecute:

```bash
npm ci
npm test
npm start
```

Abra `http://127.0.0.1:3001`. Para la VM Ubuntu, use `PORT=3001` en staging y `PORT=3002` en producción de laboratorio. No se publica ningún servicio institucional en Internet.

## API

| Operación | Resultado |
| --- | --- |
| `GET /health` | `200 {"estado":"ok","revision":"..."}`; salud, no aceptación completa. |
| `POST /productos` | `201 {id,nombre,stock}` si el cuerpo es válido; `400 {error,mensaje}` en otro caso. |
| `GET /productos` | `200 []`; devuelve todos los productos registrados. |
| `GET /productos/stock-bajo?umbral=N` | `200 []`; devuelve los productos con `stock ≤ N`. Sin umbral usa 5. |

`nombre` debe ser string; se recortan los espacios exteriores y el resultado debe tener 1–100 puntos de código Unicode (`" Router "` se guarda como `Router`; vacío o solo espacios se rechaza). `stock` es un número entero JSON, sin coerción, entre 0 y 2147483647. El umbral acepta solo una representación decimal canónica en ese rango. Se rechazan cadenas numéricas, negativos, decimales, repetidos y excedentes sin cambiar el estado.

La interfaz empieza con umbral 3. Cree `Router` con stock 2, consulte y active **Solo stock bajo**: con umbral 3 permanece; con 1 desaparece. La validación visual no reemplaza la del servidor.

## Estado de evidencias

La referencia entregada contiene 65 pruebas. Ejecute siempre `npm ci`, `npm run check` y `npm test` en la versión exacta que se vaya a entregar. El workflow está en `.github/workflows/ci.yml`. Las evidencias de VM Ubuntu/Docker se clasifican en `evidence/acta-evidencias.md`; los elementos que no existen (log del starter, rojo real del 404, verde de 63 pruebas) figuran como **No disponible**, y los PR #1 y #2 fueron fusionados por su autor sin revisión independiente (los PR #3 y #4, de CHG-002, sí fueron revisados por otro integrante).

Cambio posterior a la línea base: CHG-002 (recorte de nombre y retiro de alias `/equipos`), fusionado en `develop` y `main` con revisión independiente (PR #3 y #4); CI del push a `main` en verde (ejecución #14, `run_id` 47554827080, commit `03e48c2`); `develop` ya sincronizado con `main` (`03e48c2`); artefacto de la ejecución #14 promovido a staging y producción del laboratorio (`evidence/chg002/`, sin prueba de rollback de este cambio). Ver `docs/chg-002.md`.

La documentación de requisitos, cambio, configuración, línea base y promoción está en [`docs/`](docs/). El módulo Maven en `inventario-maven/` es independiente: no inicia ni reemplaza la API Node.
