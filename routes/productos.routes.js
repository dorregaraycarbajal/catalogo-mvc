const express = require('express');
const router= express.router.router();
const productosController= require('../controllers/productos.controllers');

router.get('/productos', productosController.listarProductos);
module.exports= router;
