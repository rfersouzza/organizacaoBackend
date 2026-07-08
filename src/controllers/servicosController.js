const conexao = require('../database/conexao');

async function listarServicos(req, res) {
    try {
        const [servicos] = await conexao.query(
            'SELECT id, nome, preco, ativo FROM servicos WHERE ativo = true ORDER BY nome ASC'
        );

        res.json(servicos);
    }
    catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao buscar serviços"
        });
    }
}

async function buscarServicoPorId(req, res) {
    try {
        const {id} = req.params;

        const [servicos] = await conexao.query(
            'SELECT * FROM servicos WHERE id = ?',
            [id]
        );

        if (servicos.length === 0){
            return res.status(404).json({
                mensagem: "Serviço não encontrado"
            })
        }

        res.json(servicos[0]);
    }
    catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao buscar serviço"
        });
    }
}

async function cadastrarServico(req, res) {
    try {
        const {nome, preco} = req.body;

        if (!nome || !preco){
            return res.status(400).json({
                mensagem: "Nome e preço são obrigatórios"
            });
        }

        const [resultado] = await conexao.query(
            'INSERT INTO servicos (nome, preco) VALUES (?, ?)',
            [nome, preco]
        );

        res.status(201).json({
            mensagem: "Serviço cadastrado com sucesso",
            id: resultado.insertId
        });
    }
    catch (erro) {
        console.error(erro);
        
        res.status(500).json({
            mensagem: "Erro ao cadastrar serviço"
        });
    }
}

async function atualizarServico(req, res) {
    try {
        const {id} = req.params;
        const {nome, preco} = req.body;

        if (!nome || !preco){
            return res.status(400).json({
                mensagem: "Nome e preço são obrigatórios"
            });
        }

        const [resultado] = await conexao.query(
            'UPDATE servicos SET nome = ?, preco = ? WHERE id = ?',
            [nome, preco, id]
        );
        
        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Serviço não encontrado"
            });
        }

        res.json({
            mensagem: "Serviço atualizado com sucesso"
        });
    }

    catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao atualizar serviço"
        });

    }
}

async function inativarServico(req, res) {
    try {
        const {id} = req.params;

        const [resultado] = await conexao.query(
            'UPDATE servicos SET ativo = false WHERE id = ?',
            [id]
        );

        if (resultado.affectedRows === 0){
            return res.status(404).json({
                mensagem: "Serviço não encontrado"
            });
        }

        res.json({
            mensagem: "Serviço desativado com sucesso"
        });
    }
    catch (erro){
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao desativar serviço"
        });
    }
}

module.exports = {
    listarServicos,
    buscarServicoPorId,
    cadastrarServico,
    atualizarServico,
    inativarServico
};