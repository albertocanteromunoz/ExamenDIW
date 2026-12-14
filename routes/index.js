// routes/index.js
// Definición de rutas públicas de la tienda
var express = require('express');
var router = express.Router();

// Importamos el acceso a datos de camisetas (módulo del profesor)
var productos = require('../data/productos');

// Helper para filtrar camisetas retiradas del catálogo (HU13)
function filtrarActivas(req, lista) {
  const eliminados = req.app.locals.eliminados;
  if (!eliminados || eliminados.size === 0) {
    return lista;
  }
  return lista.filter(camiseta => !eliminados.has(String(camiseta.id)));
}

// HU1: Página de inicio - Muestra únicamente 4 camisetas en oferta
router.get('/', function (req, res, next) {
  const ofertas = filtrarActivas(req, productos.getAll())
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
  const camisetas = filtrarActivas(req, productos.getByEstilo(estilo));

  if (camisetas.length > 0) {
    const coloresEstilo = new Set(camisetas.map(camiseta => camiseta.color));

    res.render('estilo', {
      camisetas: camisetas,
      estilo: estilo,
      coloresEstilo: coloresEstilo
    });
  } else {
    res.status(404).render('error', {
      message: 'El estilo "' + estilo + '" no existe en nuestro catálogo.',
      error: { status: '404', stack: '' }
    });
  }
});

// HU4 y HU9: Ficha de detalle de una camiseta por su id
router.get('/camiseta/:id', function (req, res, next) {
  const id = String(req.params.id);
  const eliminados = req.app.locals.eliminados;
  const camiseta = (eliminados && eliminados.has(id)) ? null : productos.getById(id);

  if (camiseta) {
    res.render('camiseta', {
      camiseta: camiseta
    });
  } else {
    res.status(404).render('error', {
      message: 'La camiseta que buscas no existe o ya no está disponible.',
      error: { status: '404', stack: '' }
    });
  }
});

// HU8: Página Sobre Nosotros - Información sobre la marca y el equipo
router.get('/sobre-nosotros', function (req, res, next) {
  res.render('sobre-nosotros');
});

module.exports = router;