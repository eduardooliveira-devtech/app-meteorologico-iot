const WEATHER_CODES = {
  0: { descricao: 'Ceu Limpo', icone: 'sunny' },
  1: { descricao: 'Principalmente Limpo', icone: 'partly-sunny' },
  2: { descricao: 'Parcialmente Nublado', icone: 'partly-sunny' },
  3: { descricao: 'Nublado', icone: 'cloudy' },
  45: { descricao: 'Nevoeiro', icone: 'cloudy' },
  48: { descricao: 'Nevoeiro com Geada', icone: 'cloudy' },
  51: { descricao: 'Chuva Leve', icone: 'rainy' },
  53: { descricao: 'Chuva Moderada', icone: 'rainy' },
  55: { descricao: 'Chuva Forte', icone: 'rainy' },
  56: { descricao: 'Chuva Gelada Leve', icone: 'rainy' },
  57: { descricao: 'Chuva Gelada Forte', icone: 'rainy' },
  61: { descricao: 'Chuva Fraca', icone: 'rainy' },
  63: { descricao: 'Chuva Moderada', icone: 'rainy' },
  65: { descricao: 'Chuva Forte', icone: 'rainy' },
  66: { descricao: 'Chuva Gelada Fraca', icone: 'rainy' },
  67: { descricao: 'Chuva Gelada Forte', icone: 'rainy' },
  71: { descricao: 'Neve Fraca', icone: 'snow-outline' },
  73: { descricao: 'Neve Moderada', icone: 'snow-outline' },
  75: { descricao: 'Neve Forte', icone: 'snow-outline' },
  77: { descricao: 'Granizo', icone: 'snow-outline' },
  80: { descricao: 'Pancadas de Chuva', icone: 'rainy' },
  81: { descricao: 'Pancadas de Chuva Moderada', icone: 'rainy' },
  82: { descricao: 'Pancadas de Chuva Intensa', icone: 'rainy' },
  85: { descricao: 'Pancadas de Neve', icone: 'snow-outline' },
  86: { descricao: 'Pancadas de Neve Forte', icone: 'snow-outline' },
  95: { descricao: 'Trovoada', icone: 'thunderstorm-outline' },
  96: { descricao: 'Trovoada com Granizo Leve', icone: 'thunderstorm-outline' },
  99: { descricao: 'Trovoada com Granizo Forte', icone: 'thunderstorm-outline' },
};

const obterDescricaoWeatherCode = (code) => {
  if (code === null || code === undefined) {
    return { descricao: 'Desconhecido', icone: 'help' };
  }
  return WEATHER_CODES[code] || { descricao: 'Desconhecido', icone: 'help' };
};

module.exports = { WEATHER_CODES, obterDescricaoWeatherCode };
