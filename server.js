const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = 3000;

// Configuración de la conexión a la base de datos usando variables de entorno
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

app.get('/', async (req, res) => {
  try {
    const dbRes = await pool.query('SELECT NOW()');
    res.send(`Sergio Alejandro Forero Flórez 3243634210 1104547363 y Nico`);
  } catch (err) {
    res.status(500).send('Error al conectar a la base de datos: ' + err.message);
  }
});

app.listen(port, () => {
  console.log(`Aplicación corriendo en http://localhost:${port}`);
});
