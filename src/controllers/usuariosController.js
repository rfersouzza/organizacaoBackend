const conexao = require('../database/conexao');

async function listarUsuarios(req, res) {
    try {
        const [usuarios] = await conexao.query(
            'SELECT id, nome, email FROM usuarios'
        );

        res.json(usuarios);
    }
    catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao buscar usuários"
        });
    }
}

async function buscarUsuarioPorId(req, res) {
    try {
        const {id} = req.params;

        const [usuarios] = await conexao.query(
            'SELECT * FROM usuarios WHERE id = ?',
            [id]
        );

        if (usuarios.length === 0){
            return res.status(404).json({
                mensagem: "Usuário não encontrado"
            })
        }

        res.json(usuarios[0]);
    }
    catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao buscar usuário"
        });
    }
}

async function cadastrarUsuario(req, res) {
    try {
        const {nome, email, senha} = req.body;

        if (!nome || !email || !senha){
            return res.status(400).json({
                mensagem: "Nome, email e senha são obrigatórios"
            });
        }

        const [resultado] = await conexao.query(
            'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
            [nome, email, senha]
        );

        res.status(201).json({
            mensagem: "Cadastro realizado com sucesso",
            id: resultado.insertId
        });
    }
    catch (erro) {
        console.error(erro);
        
        res.status(500).json({
            mensagem: "Erro ao cadastrar usuário"
        });
    }
}

async function atualizarUsuario(req, res) {
    try {
        const {id} = req.params;
        const {nome, email} = req.body;

        if (!nome || !email){
            return res.status(400).json({
                mensagem: "Nome e email são obrigatórios"
            });
        }

        const [resultado] = await conexao.query(
            'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?',
            [nome, email, id]
        );
        
        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Usuário não encontrado"
            });
        }

        res.json({
            mensagem: "Usuário atualizado com sucesso"
        });
    }

    catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao atualizar usuário"
        });

    }
}

async function removerUsuario(req, res) {
    try {
        const {id} = req.params;

        const [resultado] = await conexao.query(
            'DELETE FROM usuarios WHERE id = ?',
            [id]
        );

        if (resultado.affectedRows === 0){
            return res.status(404).json({
                mensagem: "Nenhum registro alterado"
            });
        }

        res.json({
            mensagem: "Usuário deletado com sucesso"
        });
    }
    catch (erro){
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao deletar usuário"
        });
    };
}

module.exports = {
    listarUsuarios,
    buscarUsuarioPorId,
    cadastrarUsuario,
    atualizarUsuario,
    removerUsuario
};