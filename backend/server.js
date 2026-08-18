const app = require('./app');
const config = require('./config');
const logger = require('./utils/logger');

app.listen(config.port, () => {
  logger.sucesso(`Servidor rodando na porta ${config.port}`);
  logger.info(`Ambiente: ${config.nodeEnv}`);
  logger.info(`Health Check: http://localhost:${config.port}/api/health`);
  logger.info(`POST /api/meteorologia - Receber dados do ESP32`);
  logger.info(`GET  /api/meteorologia - Obter ultimo registro`);
  logger.info(`GET  /api/meteorologia/historico - Obter historico`);
  logger.info(`GET  /api/clima - Obter clima externo (${config.clima.cidade}, ${config.clima.estado})`);
  logger.info(`GET  /api/clima/historico - Obter historico climatico externo`);
});
