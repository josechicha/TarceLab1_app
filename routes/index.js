var express = require('express');
var router = express.Router();


/* 1. Página de Bienvenida */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Wireless AI - Home' });
});


/* 2. Página de Servicios */
router.get('/servicios', function(req, res, next) {
  res.render('servicios', { title: 'Nuestros Servicios' });
});


/* 3. Mejoras */
router.get('/mejoras', function(req, res, next) {
  res.render('mejoras', { title: 'Mejoras y Dashboard' });
});


module.exports = router;