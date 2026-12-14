// routes/admin.js
// Rutas de autenticación y panel de administración (HU10)
var express = require('express');
var router = express.Router();
var productos = require('../data/productos');

// Credenciales del administrador
const ADMIN_USER = 'admin';
const ADMIN_PASS = '1234';

// Middleware para proteger las rutas privadas de administración
function requiereAdmin(req, res, next) {
  if (req.cookies && req.cookies.admin === 'autenticado') {
    return next();
  }
  return res.redirect('/admin/login');
}

// HU10: Mostrar formulario de inicio de sesión
router.get('/login', function (req, res, next) {
  if (req.cookies && req.cookies.admin === 'autenticado') {
    return res.redirect('/admin');
  }
  res.render('login', { error: null });
});

// HU10: Procesar inicio de sesión
router.post('/login', function (req, res, next) {
  const { usuario, password } = req.body;

  if (usuario === ADMIN_USER && password === ADMIN_PASS) {
    res.cookie('admin', 'autenticado', { httpOnly: true });
    return res.redirect('/admin');
  }

  return res.status(401).render('login', {
    error: 'Usuario o contraseña incorrectos.'
  });
});

// Cerrar sesión de administrador
router.get('/logout', function (req, res, next) {
  res.clearCookie('admin');
  res.redirect('/');
});

// Panel principal de administración (protegido)
router.get('/', requiereAdmin, function (req, res, next) {
  const camisetas = productos.getAll();
  res.render('admin', { camisetas: camisetas });
});

module.exports = router;