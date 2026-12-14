// routes/admin.js
// Rutas de autenticación y panel de administración (HU10, HU11 y HU12)
var express = require('express');
var router = express.Router();
var productos = require('../data/productos');

// Credenciales del administrador
const ADMIN_USER = 'admin';
const ADMIN_PASS = '1234';

// Helper nativo para comprobar si existe la cookie de administrador
function estaAutenticado(req) {
  const cookieHeader = req.headers.cookie || '';
  return cookieHeader.includes('admin=autenticado');
}

// Middleware para proteger las rutas privadas de administración
function requiereAdmin(req, res, next) {
  if (estaAutenticado(req)) {
    return next();
  }
  return res.redirect('/admin/login');
}

// HU10: Mostrar formulario de inicio de sesión
router.get('/login', function (req, res, next) {
  if (estaAutenticado(req)) {
    return res.redirect('/admin');
  }
  res.render('login', { error: null, usuario: '' });
});

// HU10 y HU11: Procesar inicio de sesión y avisar si fallan las credenciales
router.post('/login', function (req, res, next) {
  const { usuario, password } = req.body;

  if (usuario === ADMIN_USER && password === ADMIN_PASS) {
    res.setHeader('Set-Cookie', 'admin=autenticado; Path=/; HttpOnly');
    return res.redirect('/admin');
  }

  return res.status(401).render('login', {
    error: 'Credenciales incorrectas. Comprueba tu usuario y contraseña e inténtalo de nuevo.',
    usuario: usuario || ''
  });
});

// HU12: Cerrar sesión de administrador
router.get('/logout', function (req, res, next) {
  res.setHeader('Set-Cookie', 'admin=; Path=/; Max-Age=0');
  res.redirect('/');
});

// Panel principal de administración (protegido)
router.get('/', requiereAdmin, function (req, res, next) {
  const camisetas = productos.getAll();
  res.render('admin', { camisetas: camisetas });
});

module.exports = router;