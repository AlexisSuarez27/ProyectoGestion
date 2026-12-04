const $ = (id) => document.getElementById(id);
const mensaje = (texto, esError = false) => { const nodo = $('mensaje'); nodo.textContent = texto; nodo.className = esError ? 'error' : 'ok'; };

async function consultar() {
  const umbral = $('umbral').value;
  const url = $('solo-bajo').checked ? `/equipos?umbral=${encodeURIComponent(umbral)}` : '/equipos?umbral=2147483647';
  const respuesta = await fetch(url);
  const datos = await respuesta.json();
  if (!respuesta.ok) return mensaje(datos.mensaje || 'No se pudo consultar.', true);
  $('lista').replaceChildren(...datos.map((e) => { const li = document.createElement('li'); li.textContent = `${e.nombre} — stock ${e.stock}`; return li; }));
  mensaje(`${datos.length} equipo(s) mostrado(s).`);
}

$('form-equipo').addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const stockTexto = $('stock').value;
  if (!/^(0|[1-9]\d*)$/.test(stockTexto)) return mensaje('El stock debe ser un entero decimal.', true);
  const respuesta = await fetch('/equipos', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ nombre: $('nombre').value, stock: Number(stockTexto) }) });
  const datos = await respuesta.json();
  if (!respuesta.ok) return mensaje(datos.mensaje || 'No se pudo crear.', true);
  mensaje(`Creado: ${datos.nombre}.`); $('form-equipo').reset(); await consultar();
});
$('consultar').addEventListener('click', consultar);
consultar();
