// Definición de rutas públicas de la tienda
var express = require('express');
var router = express.Router();

// Importamos el acceso a datos de camisetas (módulo del profesor)
var productos = require('../data/productos');

// HU1: Página de inicio - Muestra únicamente 4 camisetas en oferta
router.get('/', function (req, res, next) {
  const ofertas = productos.getAll()
    .filter(camiseta => camiseta.oferta === true)
    .slice(0, 4);

  res.render('index', {
    camisetas: ofertas,
    titulo: 'Camisetas en oferta'
  });
});

// HU2 y HU3: Listado por estilo con colores disponibles en ese estilo
router.get('/estilos/:estilo', function (req, res, next) {
  const estilo = req.params.estilo;
  const camisetas = productos.getByEstilo(estilo);

  if (camisetas.length > 0) {
    // Obtenemos solo los colores únicos que existen dentro de este estilo
    const coloresEstilo = new Set(camisetas.map(camiseta => camiseta.color));

    res.render('estilo', {
      camisetas: camisetas,
      estilo: estilo,
      coloresEstilo: coloresEstilo
    });
  } else {
    res.render('error', {
      message: 'Ese estilo no existe',
      error: { status: '404', stack: '' }
    });
  }
});

// HU4: Ficha de detalle de una camiseta por su id
router.get('/camiseta/:id', function (req, res, next) {
  const id = req.params.id;
  const camiseta = productos.getById(id);

  if (camiseta) {
    res.render('camiseta', {
      camiseta: camiseta
    });
  } else {
    res.render('error', {
      message: 'Camiseta no encontrada',
      error: { status: '404', stack: '' }
    });
  }
});

// HU8: Página Sobre Nosotros - Información sobre la marca y el equipo
router.get('/sobre-nosotros', function (req, res, next) {
  res.render('sobre-nosotros');
});

module.exports = router;