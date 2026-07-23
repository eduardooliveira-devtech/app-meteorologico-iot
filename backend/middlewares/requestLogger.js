const logger = require('../utils/logger');

const requestLogger = (req, res, next) => {
  const inicio = Date.now();

  res.on('finish', () => {
    const duracao = Date.now() - inicio;
    const status = res.statusCode;
    const cor = status >= 400 ? 'vermelho' : 'verde';
    const statusCor = `${logger.constructor ? '' : ''}${status}`;

    console.log(
      `${logger.timestamp()} ${logger.rota ? '' : ''}${req.method} ${req.originalUrl} -> ${status} (${duracao}ms)`
    );
  });

  next();
};

module.exports = requestLogger;
