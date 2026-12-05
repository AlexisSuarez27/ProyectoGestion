# EC-REQ-01 — ERS

## RF-01: crear producto

`POST /productos` recibe `{nombre,stock}`. Si es válido devuelve 201 y `{id,nombre,stock}`. Nombre: string; se aplica `trim` y el resultado debe tener 1–100 puntos Unicode (se guarda y devuelve sin espacios externos). Stock: número entero JSON entre 0 y 2147483647, sin conversión de tipos. Un rechazo devuelve 400 documentado y no agrega registros.

## RF-02: listar productos

`GET /productos` devuelve siempre 200 y un arreglo con todos los productos registrados, inclusive vacío. Tras un alta válida contiene el elemento; tras un rechazo preserva el estado anterior. La memoria es aislada por instancia y volátil.

## RF-03: stock bajo e interfaz

`GET /productos/stock-bajo?umbral=N` incluye `stock ≤ N`. La API usa 5 si falta el parámetro; solo admite un entero decimal canónico entre 0 y 2147483647. La interfaz crea/lista y parte con umbral 3. Router/2 aparece a 3 y se excluye a 1.

## No requisitos y errores

No hay precio, SKU, ventas, inicio de sesión ni persistencia. `400` devuelve `{error,mensaje}` para JSON, cuerpo, nombre, stock o umbral inválido; rutas no existentes devuelven 404. `GET /health` indica proceso y revisión, no aceptación funcional.

## Notas de contrato

- Nombre: el servidor recorta espacios exteriores y acepta (CHG-002). Vacío o solo espacios se rechaza con 400 `NOMBRE_INVALIDO`.
- No existen rutas alias: solo `POST /productos`, `GET /productos` y `GET /productos/stock-bajo` (más `GET /health` y archivos de interfaz).
