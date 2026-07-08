const app = require('./src/app');

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000')
});

// const express = require('express');
// const conexao = require('./src/database/conexao');

// const app = express();

// app.use(express.json());

// app.get('/', (req, res) => {
//     res.send("API com MySQL funcionando");
// });

// app.get('/api/usuarios', async (req, res) => {
//     try {
//         const [usuarios] = await conexao.query(
//             'SELECT id, nome, email FROM usuarios'
//         );

//         res.json(usuarios);
//     }
//     catch (erro) {
//         console.error(erro);

//         res.status(500).json({
//             mensagem: "Erro ao buscar usuários"
//         });
//     }
// });

// app.get('/api/usuarios/:id', async (req, res) => {
//     try {
//         const {id} = req.params;

//         const [usuarios] = await conexao.query(
//             'SELECT * FROM usuarios WHERE id = ?',
//             [id]
//         );

//         if (usuarios.length === 0){
//             return res.status(404).json({
//                 mensagem: "Usuário não encontrado"
//             })
//         }

//         res.json(usuarios[0]);
//     }
//     catch (erro) {
//         console.error(erro);

//         res.status(500).json({
//             mensagem: "Erro ao buscar usuário"
//         });
//     }
// });

// app.post('/api/usuarios', async (req, res) => {
//     try {
//         const {nome, email, senha} = req.body;

//         if (!nome || !email || !senha){
//             return res.status(400).json({
//                 mensagem: "Nome, email e senha são obrigatórios"
//             });
//         }

//         const [resultado] = await conexao.query(
//             'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
//             [nome, email, senha]
//         );

//         res.status(201).json({
//             mensagem: "Cadastro realizado com sucesso",
//             id: resultado.insertId
//         });
//     }
//     catch (erro) {
//         console.error(erro);
        
//         res.status(500).json({
//             mensagem: "Erro ao cadastrar usuário"
//         });
//     }
// });

// app.put('/api/usuarios/:id', async (req, res) => {
//     try {
//         const {id} = req.params;
//         const {nome, email} = req.body;

//         if (!nome || !email){
//             return res.status(400).json({
//                 mensagem: "Nome e email são obrigatórios"
//             });
//         }

//         const [resultado] = await conexao.query(
//             'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?',
//             [nome, email, id]
//         );
        
//         if (resultado.affectedRows === 0) {
//             return res.status(404).json({
//                 mensagem: "Usuário não encontrado"
//             });
//         }

//         res.json({
//             mensagem: "Usuário atualizado com sucesso"
//         });
//     }

//     catch (erro) {
//         console.error(erro);

//         res.status(500).json({
//             mensagem: "Erro ao atualizar usuário"
//         });

//     }
// });

// app.delete('/api/usuarios/:id', async (req, res) => {
//     try {
//         const {id} = req.params;

//         const [resultado] = await conexao.query(
//             'DELETE FROM usuarios WHERE id = ?',
//             [id]
//         );

//         if (resultado.affectedRows === 0){
//             return res.status(404).json({
//                 mensagem: "Nenhum registro alterado"
//             });
//         }

//         res.json({
//             mensagem: "Usuário deletado com sucesso"
//         });
//     }
//     catch (erro){
//         console.error(erro);

//         res.status(500).json({
//             mensagem: "Erro ao deletar usuário"
//         });
//     };
// });

// app.get('/api/servicos', async (req, res) => {
//     try {
//         const [servicos] = await conexao.query(
//             'SELECT id, nome, preco, ativo FROM servicos WHERE ativo = true ORDER BY nome ASC'
//         );

//         res.json(servicos);
//     }
//     catch (erro) {
//         console.error(erro);

//         res.status(500).json({
//             mensagem: "Erro ao buscar serviços"
//         });
//     }
// });

// app.get('/api/servicos/:id', async (req, res) => {
//     try {
//         const {id} = req.params;

//         const [servicos] = await conexao.query(
//             'SELECT * FROM servicos WHERE id = ?',
//             [id]
//         );

//         if (servicos.length === 0){
//             return res.status(404).json({
//                 mensagem: "Serviço não encontrado"
//             })
//         }

//         res.json(servicos[0]);
//     }
//     catch (erro) {
//         console.error(erro);

//         res.status(500).json({
//             mensagem: "Erro ao buscar serviço"
//         });
//     }
// });

// app.post('/api/servicos', async (req, res) => {
//     try {
//         const {nome, preco} = req.body;

//         if (!nome || !preco){
//             return res.status(400).json({
//                 mensagem: "Nome e preço são obrigatórios"
//             });
//         }

//         const [resultado] = await conexao.query(
//             'INSERT INTO servicos (nome, preco) VALUES (?, ?)',
//             [nome, preco]
//         );

//         res.status(201).json({
//             mensagem: "Serviço cadastrado com sucesso",
//             id: resultado.insertId
//         });
//     }
//     catch (erro) {
//         console.error(erro);
        
//         res.status(500).json({
//             mensagem: "Erro ao cadastrar serviço"
//         });
//     }
// });

// app.put('/api/servicos/:id', async (req, res) => {
//     try {
//         const {id} = req.params;
//         const {nome, preco} = req.body;

//         if (!nome || !preco){
//             return res.status(400).json({
//                 mensagem: "Nome e preço são obrigatórios"
//             });
//         }

//         const [resultado] = await conexao.query(
//             'UPDATE servicos SET nome = ?, preco = ? WHERE id = ?',
//             [nome, preco, id]
//         );
        
//         if (resultado.affectedRows === 0) {
//             return res.status(404).json({
//                 mensagem: "Serviço não encontrado"
//             });
//         }

//         res.json({
//             mensagem: "Serviço atualizado com sucesso"
//         });
//     }

//     catch (erro) {
//         console.error(erro);

//         res.status(500).json({
//             mensagem: "Erro ao atualizar serviço"
//         });

//     }
// });

// app.delete('/api/servicos/:id', async (req, res) => {
//     try {
//         const {id} = req.params;

//         const [resultado] = await conexao.query(
//             'UPDATE servicos SET ativo = false WHERE id = ?',
//             [id]
//         );

//         if (resultado.affectedRows === 0){
//             return res.status(404).json({
//                 mensagem: "Serviço não encontrado"
//             });
//         }

//         res.json({
//             mensagem: "Serviço desativado com sucesso"
//         });
//     }
//     catch (erro){
//         console.error(erro);

//         res.status(500).json({
//             mensagem: "Erro ao desativar serviço"
//         });
//     }
// });

// app.get('/api/agendamentos', async (req, res) => {
//     try {
//         const [agendamentos] = await conexao.query(
//             `SELECT
//             agendamentos.id AS id_agendamento,
//             usuarios.nome AS nome_usuario,
//             servicos.nome AS nome_servico,
//             servicos.preco,
//             agendamentos.data_agendamento
//             FROM agendamentos
//             JOIN usuarios
//             ON agendamentos.usuario_id = usuarios.id
//             JOIN servicos
//             ON agendamentos.servico_id = servicos.id;`
//         );
//         res.json(agendamentos);
//     }
//     catch (erro) {
//         console.error(erro);

//         res.status(500).json({
//             mensagem: "Erro ao buscar agendamentos"
//         });
//     }
// });

// app.get('/api/agendamentos/:id', async (req, res) => {
//     try {
//         const {id} = req.params;

//         const [agendamentos] = await conexao.query(
//             `SELECT
//             agendamentos.id AS id_agendamento,
//             usuarios.nome AS nome_usuario,
//             servicos.nome AS nome_servico,
//             servicos.preco,
//             agendamentos.data_agendamento
//             FROM agendamentos
//             JOIN usuarios
//             ON agendamentos.usuario_id = usuarios.id
//             JOIN servicos
//             ON agendamentos.servico_id = servicos.id
//             WHERE agendamentos.id = ?`,
//             [id]
//         );

//         if (agendamentos.length === 0) {
//             return res.status(404).json({
//                 mensagem: "Agendamento não cadastrado"
//             });
//         }
//         res.json(agendamentos[0]);
//     }
    
//     catch (erro) {
//         console.error(erro);

//         res.status(500).json({
//             mensagem: "Erro ao buscar agendamento"
//         });
//     }
// });

// app.post('/api/agendamentos', async (req, res) => {
//     try {
//         const {data_agendamento,
//             usuario_id,
//             servico_id
//         } = req.body;

//         if (!data_agendamento || !usuario_id || !servico_id) {
//             return res.status(400).json({
//                 mensagem: "Data, usuário e serviço são obrigatórios"
//             });
//         }

//         const [usuarios] = await conexao.query(
//             'SELECT id FROM usuarios WHERE id = ?',
//             [usuario_id]
//         );

//         if (usuarios.length === 0) {
//             return res.status(404).json({
//                 mensagem: "Usuário não encontrado"
//             });
//         }
        
//         const [servicos] = await conexao.query(
//             'SELECT id FROM servicos WHERE id = ?',
//             [servico_id]
//         );

//         if (servicos.length === 0) {
//             return res.status(404).json({
//                 mensagem: "Serviço não encontrado"
//             });
//         }

//         const [resultado] = await conexao.query(
//             `INSERT INTO agendamentos (data_agendamento, usuario_id, servico_id)
//             VALUES (?, ?, ?)`,
//             [data_agendamento, usuario_id, servico_id]
//         );

//         res.status(201).json({
//             mensagem: "Agendamento cadastrado com sucesso",
//             id: resultado.insertId
//         });
//     }

//     catch (erro) {
//         console.error(erro);
        
//         res.status(500).json({
//             mensagem: "Erro ao cadastrar agendamento"
//         });
//     }
// });

// app.delete('/api/agendamentos/:id', async (req, res) => {
//     try {
//         const {id} = req.params;

//         const [resultado] = await conexao.query(
//             'DELETE FROM agendamentos WHERE id =?',
//             [id]
//         );
//         if (resultado.affectedRows === 0){
//             return res.status(404).json({
//                 mensagem: "Agendamento não encontrado"
//             });
//         }
//         res.json({
//             mensagem: "Agendamento deletado com sucesso"
//         });
//     }
//     catch (erro){
//         console.error(erro);

//         res.status(500).json({
//             mensagem: "Erro ao deletar agendamento"
//         });
//     }
// });

// app.get('/api/usuarios/:id/agendamentos', async (req, res) => {
//     try {
//         const {id} = req.params;

//         const [resultado] = await conexao.query(
//             `SELECT
//             agendamentos.id AS id_agendamento,
//             usuarios.nome AS nome_usuario,
//             servicos.nome AS nome_servico,
//             servicos.preco,
//             agendamentos.data_agendamento
//             FROM agendamentos
//             JOIN usuarios
//             ON agendamentos.usuario_id = usuarios.id
//             JOIN servicos
//             ON agendamentos.servico_id = servicos.id
//             WHERE usuarios.id = ?`,
//             [id]
//         );

//         if (resultado.length === 0){
//             return res.status(404).json({
//                 mensagem: "Nenhum agendamento encontrado para esse usuário"
//             });
//         }

//         res.json(resultado);
//     }
//     catch (erro) {
//         console.error(erro);

//         res.status(500).json({
//             mensagem: "Erro ao buscar agendamentos"
//         });
//     }
// });

// app.get('/api/servicos/:id/agendamentos', async (req, res) => {
//     try {
//         const {id} = req.params;

//         const [resultado] = await conexao.query(
//             `SELECT
//             agendamentos.id AS id_agendamento,
//             servicos.nome AS nome_servico,
//             agendamentos.data_agendamento
//             FROM agendamentos
//             JOIN servicos
//             ON agendamentos.servico_id = servicos.id
//             WHERE servicos.id = ?`,
//             [id]
//         )
//         if (resultado.length === 0){
//             return res.status(404).json({
//                 mensagem: "Nenhum agendamento encontrado para esse serviço"
//             });
//         }
        
//         res.json(resultado);
//     }
//     catch (erro){
//         console.error(erro);

//         res.status(500).json({
//             mensagem: "Erro ao buscar serviços"
//         });
//     }
// });

// app.listen(3000, () => {
//     console.log("Servidor rodando em http://localhost:3000");
// });