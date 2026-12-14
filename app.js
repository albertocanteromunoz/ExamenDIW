// Configuración principal de Express
var express = require('express');
var path = require('path');

// Importamos el router principal y el módulo de datos
var indexRouter = require('./routes/index');
var productos = require('./data/productos');

var app = express();

// Configuración del motor de plantillas EJS
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middlewares para formularios, JSON y archivos estáticos
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// Middleware global para pasar estilos y colores a todas las vistas (cabecera)
app.use(function (req, res, next) {
  res.locals.estilos = productos.getDistinct('estilo');
  res.locals.colores = productos.getColores();
  next();
});

// Rutas de la aplicación
app.use('/', indexRouter);

module.exports = app;