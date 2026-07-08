 const express = require('express');

 const router = express.Router();

 const usuarioController = require('../controllers/usuariosController');

 router.get('/', usuarioController.listarUsuarios);

 router.get('/:id', usuarioController.buscarUsuarioPorId);

 router.post('/', usuarioController.cadastrarUsuario);

 router.put('/:id', usuarioController.atualizarUsuario);

 router.delete('/:id', usuarioController.removerUsuario);

 module.exports = router;