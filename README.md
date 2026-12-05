# Inventario de equipos tecnológicos — PP1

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

`nombre` debe ser string, sin espacios exteriores y de 1–100 puntos de código Unicode. `stock` es un número entero JSON, sin coerción, entre 0 y 2147483647. El umbral acepta solo una representación decimal canónica en ese rango. Se rechazan cadenas numéricas, negativos, decimales, repetidos y excedentes sin cambiar el estado.

La interfaz empieza con umbral 3. Cree `Router` con stock 2, consulte y active **Solo stock bajo**: con umbral 3 permanece; con 1 desaparece. La validación visual no reemplaza la del servidor.

## Estado de evidencias

La referencia entregada contiene 65 pruebas. Ejecute siempre `npm ci`, `npm run check` y `npm test` en la versión exacta que se vaya a entregar. El workflow de GitHub Actions está incluido en `.github/workflows/ci.yml` y las evidencias de VM Ubuntu/Docker se clasifican en `evidence/` como reales, suministradas, corregidas o pendientes.

La documentación de requisitos, cambio, configuración, línea base y promoción está en [`docs/`](docs/). El módulo Maven en `inventory-maven/` es independiente: no inicia ni reemplaza la API Node.
