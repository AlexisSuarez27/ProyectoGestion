const { readFile } = require('node:fs/promises');
const path = require('node:path');

const MAX_STOCK = 2147483647;
const DEFAULT_THRESHOLD = 5;

function error(res, code, mensaje) {
  res.writeHead(400, { 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({ error: code, mensaje }));
}
function validarEquipo(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return { error: ['CUERPO_INVALIDO', 'El cuerpo debe ser un objeto JSON.'] };
  const { nombre, stock } = value;
  if (typeof nombre !== 'string') return { error: ['NOMBRE_INVALIDO', 'nombre debe ser texto.'] };
  const limpio = nombre.trim();
  if (!limpio || limpio !== nombre || Array.from(limpio).length > 100) return { error: ['NOMBRE_INVALIDO', 'nombre debe tener 1–100 puntos Unicode y no tener espacios externos.'] };
  if (typeof stock !== 'number' || !Number.isInteger(stock) || stock < 0 || stock > MAX_STOCK) return { error: ['STOCK_INVALIDO', `stock debe ser un entero entre 0 y ${MAX_STOCK}, sin coerción.`] };
  return { value: { nombre: limpio, stock } };
}
function umbralDe(searchParams) {
  const valores = searchParams.getAll('umbral');
  if (!valores.length) return { value: DEFAULT_THRESHOLD };
  if (valores.length !== 1 || !/^(0|[1-9]\d*)$/.test(valores[0])) return { error: ['UMBRAL_INVALIDO', 'umbral debe ser un entero decimal canónico único.'] };
  const valor = Number(valores[0]);
  if (!Number.isSafeInteger(valor) || valor > MAX_STOCK) return { error: ['UMBRAL_INVALIDO', `umbral debe estar entre 0 y ${MAX_STOCK}.`] };
  return { value: valor };
}
function leerJson(req) {
  return new Promise((resolve) => { let data = ''; req.setEncoding('utf8'); req.on('data', (chunk) => { data += chunk; }); req.on('end', () => { try { resolve({ value: JSON.parse(data) }); } catch { resolve({ error: true }); } }); });
}
function createApp({ revision = process.env.REVISION || 'local' } = {}) {
  let siguienteId = 1;
  const equipos = [];
  return async function app(req, res) {
    const url = new URL(req.url, 'http://localhost');
    if (req.method === 'GET' && url.pathname === '/health') { res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' }); return res.end(JSON.stringify({ estado: 'ok', revision })); }
    if (req.method === 'POST' && (url.pathname === '/productos' || url.pathname === '/equipos')) {
      const cuerpo = await leerJson(req);
      if (cuerpo.error) return error(res, 'JSON_INVALIDO', 'El cuerpo debe ser JSON válido.');
      const validado = validarEquipo(cuerpo.value);
      if (validado.error) return error(res, ...validado.error);
      const equipo = { id: siguienteId++, ...validado.value }; equipos.push(equipo);
      res.writeHead(201, { 'content-type': 'application/json; charset=utf-8' }); return res.end(JSON.stringify(equipo));
    }
    if (req.method === 'GET' && url.pathname === '/productos') {
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' }); return res.end(JSON.stringify(equipos));
    }
    if (req.method === 'GET' && (url.pathname === '/productos/stock-bajo' || url.pathname === '/equipos')) {
      const umbral = umbralDe(url.searchParams);
      if (umbral.error) return error(res, ...umbral.error);
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' }); return res.end(JSON.stringify(equipos.filter((equipo) => equipo.stock <= umbral.value)));
    }
    if (req.method === 'GET' && url.pathname === '/') { const archivo = await readFile(path.join(__dirname, '..', 'public', 'index.html')); res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); return res.end(archivo); }
    if (req.method === 'GET' && url.pathname === '/app.js') { const archivo = await readFile(path.join(__dirname, '..', 'public', 'app.js')); res.writeHead(200, { 'content-type': 'text/javascript; charset=utf-8' }); return res.end(archivo); }
    res.writeHead(404, { 'content-type': 'application/json; charset=utf-8' }); return res.end(JSON.stringify({ error: 'NO_ENCONTRADO' }));
  };
}
module.exports = { createApp, validarEquipo, umbralDe, MAX_STOCK, DEFAULT_THRESHOLD };
