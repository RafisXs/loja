const express = require('express');
const categoriaController = require('../controllers/categoriaController');
const autenticacaoMiddleware = require('../middlewares/autenticacaoMiddleware');

const router = express.Router();

router.use(autenticacaoMiddleware.verificarTokenComUsuario);

router.get('/', categoriaController.listar);
router.get('/:id', categoriaController.buscarPorId);
router.post('/', categoriaController.criar);
router.put('/:id', categoriaController.atualizar);
router.patch('/:id', categoriaController.atualizar);
router.delete('/:id', categoriaController.remover);

module.exports = router;
