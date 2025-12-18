// Importar Express
const express = require('express');

// Importar CORS
const cors = require('cors');

// Crear la app
const app = express();

// Importar la base de datos
const db = require('./database'); 

// Puerto
const PORT = 3001;


// Middleware para JSON
app.use(express.json());

// Middleware CORS
app.use(cors());

// GET - Obtener productos
app.get('/productos', (req, res) => {
  db.all('SELECT * FROM productos', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// GET - Obtener producto por ID
app.get('/productos/:id', (req, res) => {
  const id = req.params.id;

  db.get('SELECT * FROM productos WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' });
    }
    res.json(row);
  });
});

// POST - Crear producto
app.post('/productos', (req, res) => {
  const { nombre, precio } = req.body;

  if (!nombre || !precio) {
    return res.status(400).json({ mensaje: 'Datos incompletos' });
  }

  const sql = 'INSERT INTO productos (nombre, precio) VALUES (?, ?)';
  db.run(sql, [nombre, precio], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      id: this.lastID,
      nombre,
      precio
    });
  });
});

// PUT - Actualizar producto
app.put('/productos/:id', (req, res) => {
  const id = req.params.id;
  const { nombre, precio } = req.body;

  const sql = 'UPDATE productos SET nombre = ?, precio = ? WHERE id = ?';
  db.run(sql, [nombre, precio, id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' });
    }

    res.json({ id, nombre, precio });
  });
});

// DELETE - Eliminar un producto por ID
app.delete('/productos/:id', (req, res) => {
  const id = req.params.id;

  db.run('DELETE FROM productos WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' });
    }

    res.json({ mensaje: 'Producto eliminado' });
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Microservicio de productos ejecutándose en http://localhost:${PORT}`);
});
