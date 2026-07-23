const MeteorologiaModel = require('../models/MeteorologiaModel');

const CAMPOS_OBRIGATORIOS = ['temperaturaDHT', 'umidade', 'pressao', 'altitude'];

const MeteorologiaService = {
  validarDados(dados) {
    if (!dados || typeof dados !== 'object') {
      return { valido: false, erro: 'Corpo da requisicao invalido.' };
    }

    for (const campo of CAMPOS_OBRIGATORIOS) {
      if (dados[campo] === undefined || dados[campo] === null) {
        return { valido: false, erro: `Campo obrigatorio ausente: ${campo}` };
      }
      if (typeof dados[campo] !== 'number' || Number.isNaN(dados[campo])) {
        return { valido: false, erro: `Campo '${campo}' deve ser um numero valido.` };
      }
    }

    return { valido: true, erro: null };
  },

  processar(dados) {
    const registro = MeteorologiaModel.salvar(dados);
    return registro;
  },

  obterUltimo() {
    return MeteorologiaModel.obterUltimo();
  },

  obterHistorico() {
    return MeteorologiaModel.obterHistorico();
  },
};

module.exports = MeteorologiaService;
