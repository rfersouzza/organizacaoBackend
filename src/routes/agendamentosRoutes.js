const express = require('express');

const router = express.Router();

const agendamentosController = require('../controllers/agendamentosController');

router.get('/', agendamentosController.listarAgendamentos);

router.get('/usuarios/:id', agendamentosController.listarAgendamentosPorUsuario);

router.get('/servicos/:id', agendamentosController.listarAgendamentosPorServico);

router.get('/:id', agendamentosController.buscarAgendamentoPorId);

router.post('/', agendamentosController.cadastrarAgendamento);

router.delete('/:id', agendamentosController.removerAgendamento);

module.exports = router;