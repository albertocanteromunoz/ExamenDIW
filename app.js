var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// Módulo de datos del profesor
var productos = require('./data/productos');

// Routers de la aplicación
var indexRouter = require('./routes/index');
var adminRouter = require('./routes/admin');

var app = express();

// Configuración del motor de plantillas EJS
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Middleware global: pasamos los estilos al menú y el estado de sesión admin a todas las vistas
app.use(function (req, res, next) {
  res.locals.estilos = productos.getDistinct('estilo');
  res.locals.esAdmin = Boolean(req.cookies && req.cookies.admin === 'autenticado');
  next();
});

// Rutas públicas y rutas de administración
app.use('/', indexRouter);
app.use('/admin', adminRouter);

// Captura de error 404 y envío al manejador de errores
app.use(function (req, res, next) {
  next(createError(404));
});

// Manejador general de errores
app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;