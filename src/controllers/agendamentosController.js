const conexao = require('../database/conexao');

async function listarAgendamentos(req, res) {
    try {
        const [agendamentos] = await conexao.query(
            `SELECT
            agendamentos.id AS id_agendamento,
            usuarios.nome AS nome_usuario,
            servicos.nome AS nome_servico,
            servicos.preco,
            agendamentos.data_agendamento
            FROM agendamentos
            JOIN usuarios
            ON agendamentos.usuario_id = usuarios.id
            JOIN servicos
            ON agendamentos.servico_id = servicos.id;`
        );
        res.json(agendamentos);
    }
    catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao buscar agendamentos"
        });
    }
};

async function buscarAgendamentoPorId(req, res) {
    try {
        const {id} = req.params;

        const [agendamentos] = await conexao.query(
            `SELECT
            agendamentos.id AS id_agendamento,
            usuarios.nome AS nome_usuario,
            servicos.nome AS nome_servico,
            servicos.preco,
            agendamentos.data_agendamento
            FROM agendamentos
            JOIN usuarios
            ON agendamentos.usuario_id = usuarios.id
            JOIN servicos
            ON agendamentos.servico_id = servicos.id
            WHERE agendamentos.id = ?`,
            [id]
        );

        if (agendamentos.length === 0) {
            return res.status(404).json({
                mensagem: "Agendamento não cadastrado"
            });
        }
        res.json(agendamentos[0]);
    }
    
    catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao buscar agendamento"
        });
    }
};

async function cadastrarAgendamento(req, res) {
    try {
        const {data_agendamento,
            usuario_id,
            servico_id
        } = req.body;

        if (!data_agendamento || !usuario_id || !servico_id) {
            return res.status(400).json({
                mensagem: "Data, usuário e serviço são obrigatórios"
            });
        }

        const [usuarios] = await conexao.query(
            'SELECT id FROM usuarios WHERE id = ?',
            [usuario_id]
        );

        if (usuarios.length === 0) {
            return res.status(404).json({
                mensagem: "Usuário não encontrado"
            });
        }
        
        const [servicos] = await conexao.query(
            'SELECT id FROM servicos WHERE id = ?',
            [servico_id]
        );

        if (servicos.length === 0) {
            return res.status(404).json({
                mensagem: "Serviço não encontrado"
            });
        }

        const [resultado] = await conexao.query(
            `INSERT INTO agendamentos (data_agendamento, usuario_id, servico_id)
            VALUES (?, ?, ?)`,
            [data_agendamento, usuario_id, servico_id]
        );

        res.status(201).json({
            mensagem: "Agendamento cadastrado com sucesso",
            id: resultado.insertId
        });
    }

    catch (erro) {
        console.error(erro);
        
        res.status(500).json({
            mensagem: "Erro ao cadastrar agendamento"
        });
    }
};

async function removerAgendamento(req, res) {
    try {
        const {id} = req.params;

        const [resultado] = await conexao.query(
            'DELETE FROM agendamentos WHERE id =?',
            [id]
        );
        if (resultado.affectedRows === 0){
            return res.status(404).json({
                mensagem: "Agendamento não encontrado"
            });
        }
        res.json({
            mensagem: "Agendamento deletado com sucesso"
        });
    }
    catch (erro){
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao deletar agendamento"
        });
    }
};

async function listarAgendamentosPorUsuario(req, res) {
    try {
        const {id} = req.params;

        const [agendamentos] = await conexao.query(
            `SELECT
            agendamentos.id AS id_agendamento,
            usuarios.nome AS nome_usuario,
            servicos.nome AS nome_servico,
            servicos.preco,
            agendamentos.data_agendamento
            FROM agendamentos
            JOIN usuarios
            ON agendamentos.usuario_id = usuarios.id
            JOIN servicos
            ON agendamentos.servico_id = servicos.id
            WHERE usuarios.id = ?`,
            [id]
        );

        if (agendamentos.length === 0){
            return res.status(404).json({
                mensagem: "Nenhum agendamento encontrado para esse usuário"
            });
        }

        res.json(agendamentos);
    }
    catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao buscar agendamentos"
        });
    }
};

async function listarAgendamentosPorServico(req, res) {
    try {
        const {id} = req.params;

        const [agendamentos] = await conexao.query(
            `SELECT
            agendamentos.id AS id_agendamento,
            servicos.nome AS nome_servico,
            agendamentos.data_agendamento
            FROM agendamentos
            JOIN servicos
            ON agendamentos.servico_id = servicos.id
            WHERE servicos.id = ?`,
            [id]
        )
        if (agendamentos.length === 0){
            return res.status(404).json({
                mensagem: "Nenhum agendamento encontrado para esse serviço"
            });
        }
        
        res.json(agendamentos);
    }
    catch (erro){
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao buscar agendamentos"
        });
    }
};

module.exports = {
    listarAgendamentos,
    buscarAgendamentoPorId,
    cadastrarAgendamento,
    removerAgendamento,
    listarAgendamentosPorUsuario,
    listarAgendamentosPorServico
}