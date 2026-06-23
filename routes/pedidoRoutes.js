const express = require('express');
const pedidoController = require('../controllers/pedidoController');
const autenticacaoMiddleware = require('../middlewares/autenticacaoMiddleware');

const router = express.Router();

router.use(autenticacaoMiddleware.verificarTokenComUsuario);

router.delete('/:id', pedidoController.remover);

module.exports = router;
