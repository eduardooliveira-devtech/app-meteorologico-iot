const ClimaExternoService = require('../services/ClimaExternoService');
const config = require('../config');
const logger = require('../utils/logger');

const ClimaExternoController = {
  async obterClima(req, res) {
    try {
      const dados = await ClimaExternoService.buscarDados(
        config.clima.latitude,
        config.clima.longitude,
        config.clima.timezone
      );

      const registro = ClimaExternoService.processar(dados);

      logger.sucesso(
        `Clima externo | Temp: ${registro.temperatura}°C | ` +
        `Umid: ${registro.umidade}% | ${registro.descricao}`
      );

      return res.status(200).json(registro);
    } catch (erro) {
      logger.erro(`Erro ao buscar clima externo: ${erro.message}`);

      const ultimo = ClimaExternoService.obterUltimo();
      if (ultimo) {
        return res.status(200).json({
          ...ultimo,
          aviso: 'Dados do cache. API externa indisponivel.',
        });
      }

      return res.status(503).json({
        erro: 'API meteorologica externa indisponivel.',
        detalhe: erro.message,
      });
    }
  },

  async obterHistorico(req, res) {
    try {
      const historico = ClimaExternoService.obterHistorico();
      return res.status(200).json(historico);
    } catch (erro) {
      logger.erro(`Erro ao retornar historico climatico: ${erro.message}`);
      return res.status(500).json({ erro: 'Erro interno do servidor.' });
    }
  },
};

module.exports = ClimaExternoController;
