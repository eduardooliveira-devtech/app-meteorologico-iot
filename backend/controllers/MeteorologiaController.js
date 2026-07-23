const MeteorologiaService = require('../services/MeteorologiaService');
const logger = require('../utils/logger');

const MeteorologiaController = {
  async receberDados(req, res) {
    try {
      const dados = req.body;

      const validacao = MeteorologiaService.validarDados(dados);
      if (!validacao.valido) {
        logger.erro(`Dados invalidos: ${validacao.erro}`);
        return res.status(400).json({ erro: validacao.erro });
      }

      const registro = MeteorologiaService.processar(dados);

      logger.sucesso(
        `Novo pacote recebido | TempDHT: ${registro.temperaturaDHT}°C | ` +
        `Umidade: ${registro.umidade}% | ` +
        `Pressao: ${registro.pressao}hPa | ` +
        `Altitude: ${registro.altitude}m`
      );

      return res.status(200).json({
        mensagem: 'Dados recebidos com sucesso.',
        registro,
      });
    } catch (erro) {
      logger.erro(`Erro ao processar dados: ${erro.message}`);
      return res.status(500).json({ erro: 'Erro interno do servidor.' });
    }
  },

  async obterDados(req, res) {
    try {
      const ultimo = MeteorologiaService.obterUltimo();

      if (!ultimo) {
        return res.status(200).json({
          mensagem: 'Nenhum registro recebido ainda.',
          dados: null,
        });
      }

      return res.status(200).json(ultimo);
    } catch (erro) {
      logger.erro(`Erro ao retornar dados: ${erro.message}`);
      return res.status(500).json({ erro: 'Erro interno do servidor.' });
    }
  },

  async obterHistorico(req, res) {
    try {
      const historico = MeteorologiaService.obterHistorico();
      return res.status(200).json(historico);
    } catch (erro) {
      logger.erro(`Erro ao retornar historico: ${erro.message}`);
      return res.status(500).json({ erro: 'Erro interno do servidor.' });
    }
  },
};

module.exports = MeteorologiaController;
