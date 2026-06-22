const express = require('express');
const authController = require('../controllers/authController');

const router = express.Router();

router.post('/cadastro', authController.cadastro);
router.post('/login', authController.login);
router.get('/listar', authController.listarUsuarios);

module.exports = router;
