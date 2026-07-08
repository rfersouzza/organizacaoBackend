const express = require('express');

const router = express.Router();

const servicosController = require('../controllers/servicosController');

router.get('/', servicosController.listarServicos);

router.get('/:id', servicosController.buscarServicoPorId);

router.post('/', servicosController.cadastrarServico);

router.put('/:id', servicosController.atualizarServico);

router.delete('/:id', servicosController.inativarServico);

module.exports = router;