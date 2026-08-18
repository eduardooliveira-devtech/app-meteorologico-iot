const express = require('express');
const cors = require('cors');
const config = require('./config');
const requestLogger = require('./middlewares/requestLogger');
const meteorologiaRoutes = require('./routes/meteorologiaRoutes');
const climaExternoRoutes = require('./routes/climaExternoRoutes');
const logger = require('./utils/logger');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    mensagem: 'API de Monitoramento Meteorologico',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/meteorologia', meteorologiaRoutes);
app.use('/api/clima', climaExternoRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota nao encontrada.' });
});

app.use((err, req, res, next) => {
  logger.erro(`Erro nao tratado: ${err.message}`);
  res.status(500).json({ erro: 'Erro interno do servidor.' });
});

module.exports = app;
