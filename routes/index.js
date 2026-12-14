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

// HU2: Listado por estilo - Muestra las camisetas de un estilo en cuadrícula
router.get('/estilos/:estilo', function (req, res, next) {
  const estilo = req.params.estilo;
  const camisetas = productos.getByEstilo(estilo);

  if (camisetas.length > 0) {
    res.render('estilo', {
      camisetas: camisetas,
      estilo: estilo
    });
  } else {
    res.render('error', {
      message: 'Ese estilo no existe',
      error: { status: '404', stack: '' }
    });
  }
});

module.exports = router;