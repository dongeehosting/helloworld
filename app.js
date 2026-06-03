const express = require('express');
const path = require('path');

const app = express();

// ── Middleware ──
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── API ──
app.get('/api/saludo', (req, res) => {
  res.json({
    mensaje: '¡Hola Mundo desde el backend!',
    timestamp: new Date().toISOString(),
    entorno: process.env.NODE_ENV || 'development',
    uptime: Math.round(process.uptime()) + 's',
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// ── Frontend ──
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Start ──
app.listen();
