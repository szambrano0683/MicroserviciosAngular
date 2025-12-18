// Importar Express
const express = require('express');

// Importar CORS
const cors = require('cors');

// Importar la base de datos
const db = require('./database');

// Crear la aplicación
const app = express();

// Puerto del microservicio
const PORT = 3002;

// Permitir recibir JSON
app.use(express.json());

// Middleware CORS
app.use(cors());

// Base de datos en memoria (categorías)
let categorias = [
  { id: 1, nombre: 'Electrónica' },
  { id: 2, nombre: 'Ropa' },
  { id: 3, nombre: 'Hogar' }
];


// GET - Obtener todas las categorías
app.get('/categorias', (req, res) => {
  db.all('SELECT * FROM categorias', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});



// GET - Obtener una categoría por ID
app.get('/categorias/:id', (req, res) => {
  const id = req.params.id;

  db.get('SELECT * FROM categorias WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ mensaje: 'Categoría no encontrada' });
    }
    res.json(row);
  });
});



// POST - Crear una nueva categoría
app.post('/categorias', (req, res) => {
  const { nombre } = req.body;

  if (!nombre) {
    return res.status(400).json({ mensaje: 'Nombre requerido' });
  }

  db.run(
    'INSERT INTO categorias (nombre) VALUES (?)',
    [nombre],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ id: this.lastID, nombre });
    }
  );
});



// PUT - Actualizar una categoría existente
app.put('/categorias/:id', (req, res) => {
  const id = req.params.id;
  const { nombre } = req.body;

  db.run(
    'UPDATE categorias SET nombre = ? WHERE id = ?',
    [nombre, id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ mensaje: 'Categoría no encontrada' });
      }
      res.json({ id, nombre });
    }
  );
});



// DELETE - Eliminar una categoría
app.delete('/categorias/:id', (req, res) => {
  const id = req.params.id;

  db.run('DELETE FROM categorias WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ mensaje: 'Categoría no encontrada' });
    }
    res.json({ mensaje: 'Categoría eliminada' });
  });
});



// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Microservicio de categorías ejecutándose en http://localhost:${PORT}`);
});
