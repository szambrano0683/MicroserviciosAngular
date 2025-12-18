const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Ruta a la base de datos compartida
const dbPath = path.join(__dirname, '../database/app.db');

// Conexión a la base de datos
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error al conectar con SQLite:', err.message);
  } else {
    console.log('Conectado a la base de datos SQLite (categorías)');
  }
});

// Crear tabla categorias si no existe
db.run(`
  CREATE TABLE IF NOT EXISTS categorias (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL
  )
`);

module.exports = db;
