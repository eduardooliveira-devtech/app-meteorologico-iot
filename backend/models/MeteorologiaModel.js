const historico = [];
const MAX_HISTORICO = 20;

const MeteorologiaModel = {
  salvar(dados) {
    const registro = {
      temperaturaDHT: dados.temperaturaDHT,
      umidade: dados.umidade,
      pressao: dados.pressao,
      altitude: dados.altitude,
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

module.exports = MeteorologiaModel;
