// Definición de rutas públicas de la tienda
var express = require('express');
var router = express.Router();

// Importamos el acceso a datos de camisetas (módulo del profesor)
var productos = require('../data/productos');

// HU1: Página de inicio - Muestra únicamente las camisetas en oferta
router.get('/', function (req, res, next) {
  // Obtenemos todas las camisetas y filtramos las que tienen oferta === true
  const ofertas = productos.getAll().filter(camiseta => camiseta.oferta === true);

  res.render('index', {
    camisetas: ofertas,
    titulo: 'Camisetas en oferta'
  });
});

module.exports = router;