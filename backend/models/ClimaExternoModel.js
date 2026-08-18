const historico = [];
const MAX_HISTORICO = 30;

const ClimaExternoModel = {
  salvar(dados) {
    const registro = {
      temperatura: dados.temperatura,
      umidade: dados.umidade,
      sensacaoTermica: dados.sensacaoTermica,
      pressao: dados.pressao,
      codigoTempo: dados.codigoTempo,
      descricao: dados.descricao,
      icone: dados.icone,
      ventoVelocidade: dados.ventoVelocidade,
      ventoDirecao: dados.ventoDirecao,
      dataRecebimento: new Date().toISOString(),
    };

    historico.unshift(registro);

    if (historico.length > MAX_HISTORICO) {
      historico.pop();
    }

    return registro;
  },

  obterUltimo() {
    return historico[0] || null;
  },

  obterHistorico() {
    return [...historico];
  },
};

module.exports = ClimaExternoModel;
