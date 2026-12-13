const express = require('express');
const Database = require('better-sqlite3');
const path = require('path');

const app = express();
const PORT = 3000;

// Abre (o crea) el archivo de la base de datos SQLite
const db = new Database(path.join(__dirname, 'catalogo.db'));

// Crea la tabla si no existe
db.exec(`
  CREATE TABLE IF NOT EXISTS productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    categoria TEXT NOT NULL,
    precio REAL NOT NULL
  )
`);

app.use(express.json());                                   // permite leer JSON en el body
app.use(express.static(path.join(__dirname, 'public')));   // sirve el front-end

// GET: listar todos los productos
app.get('/api/productos', (req, res) => {
  const productos = db.prepare('SELECT * FROM productos ORDER BY id DESC').all();
  res.json(productos);
});

// POST: crear un producto
app.post('/api/productos', (req, res) => {
  const { nombre, categoria, precio } = req.body;
  if (!nombre || !categoria || precio === undefined) {
    return res.status(400).json({ error: 'Faltan datos' });
  }
  const info = db
    .prepare('INSERT INTO productos (nombre, categoria, precio) VALUES (?, ?, ?)')
    .run(nombre, categoria, precio);
  res.status(201).json({ id: info.lastInsertRowid, nombre, categoria, precio });
});
// GET por id: obtener un producto específico
app.get('/api/productos/:id', (req, res) => {
  const producto = db.prepare('SELECT * FROM productos WHERE id = ?').get(req.params.id);
  if (!producto) return res.status(404).json({ error: 'No existe' });
  res.json(producto);
});

// PUT: actualizar un producto
app.put('/api/productos/:id', (req, res) => {
  const { nombre, categoria, precio } = req.body;
  const info = db
    .prepare('UPDATE productos SET nombre = ?, categoria = ?, precio = ? WHERE id = ?')
    .run(nombre, categoria, precio, req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'No existe' });
  res.json({ id: Number(req.params.id), nombre, categoria, precio });
});

// DELETE: eliminar un producto
app.delete('/api/productos/:id', (req, res) => {
  const info = db.prepare('DELETE FROM productos WHERE id = ?').run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'No existe' });
  res.json({ mensaje: 'Eliminado' });
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});