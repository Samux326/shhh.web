const express = require('express');
const app = express();
const path = require('path');

const PORT = 3000;

// Servir archivos estáticos (HTML, GIF, etc.)
app.use(express.static(path.join(__dirname, 'public')));

// Pista en base64 (la ruta secreta)
app.get('/.well-known/easter-egg.txt', (req, res) => {
  // "Segunda pista: /reveal-final" codificado en base64
  res.send('U2VndW5kYSBwaXN0YTogL3JldmVhbC1maW5hbA==');
});

// Ruta final: requiere un header secreto para mostrar la palabra oculta
app.get('/reveal-final', (req, res) => {
  const header = req.headers['x-show-secret'];

  // <-- Aquí está la clave que deben descubrir tus jugadores:
  // Valor esperado: 'el-ojo-te-observa'
  if (header === 'el-ojo-te-observa') {
    // El nombre AZAZEL está codificado en base64 para que no aparezca en claro en el código fuente
    const mensaje = Buffer.from('QVpBWkVM', 'base64').toString('utf8'); // 'AZAZEL'
    res.type('text/plain').send(`El nombre prohibido es: ${mensaje} 🔥`);
  } else {
    res.status(403).type('text/plain').send('No tienes los susurros necesarios... revisa las sombras.');
  }
});

app.listen(PORT, () => {
  console.log(`Servidor activo en http://localhost:${PORT}`);
});

