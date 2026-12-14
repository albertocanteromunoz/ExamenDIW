var express = require('express');
var path = require('path');

// Módulo de datos del profesor
var productos = require('./data/productos');

// Routers de la aplicación
var indexRouter = require('./routes/index');
var adminRouter = require('./routes/admin');

var app = express();

// Configuración del motor de plantillas EJS
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// Middleware global: pasamos los estilos al menú y el estado de sesión admin a todas las vistas
app.use(function (req, res, next) {
  const eliminados = req.app.locals.eliminados || new Set();
  const activas = productos.getAll().filter(c => !eliminados.has(String(c.id)));
  res.locals.estilos = [...new Set(activas.map(c => c.estilo))];

  const cookieHeader = req.headers.cookie || '';
  res.locals.esAdmin = cookieHeader.includes('admin=autenticado');
  next();
});

// Rutas públicas y rutas de administración
app.use('/', indexRouter);
app.use('/admin', adminRouter);

// Captura de error 404 para rutas inexistentes
app.use(function (req, res, next) {
  res.status(404).render('error', {
    message: 'Página no encontrada',
    error: { status: '404', stack: '' }
  });
});

// Manejador general de errores
app.use(function (err, req, res, next) {
  res.status(err.status || 500).render('error', {
    message: err.message,
    error: req.app.get('env') === 'development' ? err : {}
  });
});

module.exports = app;