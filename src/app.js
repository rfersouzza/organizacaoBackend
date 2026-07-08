const express = require('express');
const usuariosRoutes = require('./routes/usuariosRoutes');
const servicosRoutes = require('./routes/servicosRoutes');
const agendamentosRoutes = require('./routes/agendamentosRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('API organizada funcionando');
});

app.use('/api/usuarios', usuariosRoutes);

app.use('/api/servicos', servicosRoutes);

app.use('/api/agendamentos', agendamentosRoutes);

app.use('/api', usuariosRoutes);

module.exports = app;
