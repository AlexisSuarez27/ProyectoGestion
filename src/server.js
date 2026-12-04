const http = require('node:http');
const { createApp } = require('./app');

const port = Number(process.env.PORT || 3001);
http.createServer(createApp()).listen(port, () => {
  console.log(`Inventario disponible en http://127.0.0.1:${port}`);
});
