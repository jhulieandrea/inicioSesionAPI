//Creado por Jhulie Borda


// server/index.js
// API simple para registro e inicio de sesión usando Express

const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');

const app = express();
const PORT = 4000;

// Middlewares
app.use(cors());
app.use(express.json()); // permite recibir JSON en body

// "Base de datos" en memoria
const users = {};

// Registro de usuario
app.post('/register', async (req, res) => {
  const { usuario, clave } = req.body;

  if (!usuario || !clave) {
    return res.status(400).json({ error: 'Usuario y clave son requeridos' });
  }

  if (users[usuario]) {
    return res.status(400).json({ error: 'El usuario ya existe' });
  }

  const hash = await bcrypt.hash(clave, 10);
  users[usuario] = { clave: hash };

  res.status(201).json({ message: 'Registro exitoso' });
});

// Inicio de sesión
app.post('/login', async (req, res) => {
  const { usuario, clave } = req.body;

  const user = users[usuario];
  if (!user) {
    return res.status(401).json({ error: 'Usuario o clave incorrectos' });
  }

  const match = await bcrypt.compare(clave, user.clave);
  if (!match) {
    return res.status(401).json({ error: 'Usuario o clave incorrectos' });
  }

  res.json({ message: 'Autenticación satisfactoria' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
