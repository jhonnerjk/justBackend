import express from 'express';
const router = express.Router();

let usuarios = [
  { id: 1, nombre: "Juan Pérez", email: "juan@example.com", rol: "admin" },
  { id: 2, nombre: "María García", email: "maria@example.com", rol: "usuario" },
  { id: 3, nombre: "Carlos López", email: "carlos@example.com", rol: "usuario" }
];

router.get('/', (req, res) => {
  res.json(usuarios);
});

router.get('/:id', (req, res) => {
  const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
  if (!usuario) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }
  res.json(usuario);
});

router.post('/', (req, res) => {
  const { nombre, email, rol } = req.body;
  
  if (!nombre || !email) {
    return res.status(400).json({ error: 'Nombre y email son requeridos' });
  }
  
  const nuevoUsuario = {
    id: usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id)) + 1 : 1,
    nombre,
    email,
    rol: rol || 'usuario'
  };
  
  usuarios.push(nuevoUsuario);
  res.status(201).json(nuevoUsuario);
});

router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = usuarios.findIndex(u => u.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }
  
  const { nombre, email, rol } = req.body;
  usuarios[index] = {
    ...usuarios[index],
    ...(nombre && { nombre }),
    ...(email && { email }),
    ...(rol && { rol })
  };
  
  res.json(usuarios[index]);
});

router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = usuarios.findIndex(u => u.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }
  
  const usuarioEliminado = usuarios.splice(index, 1);
  res.json({ mensaje: 'Usuario eliminado', usuario: usuarioEliminado[0] });
});

export default router;