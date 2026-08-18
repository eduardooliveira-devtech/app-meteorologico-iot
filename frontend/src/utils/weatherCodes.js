const WEATHER_ICONS = {
  sunny: 'sunny',
  'partly-sunny': 'partly-sunny',
  cloudy: 'cloudy',
  cloud: 'cloudy',
  rainy: 'rainy',
  snow: 'snow',
  thunderstorm: 'thunderstorm',
  help: 'help-circle',
};

const traduzirWeatherCode = (code) => {
  const codigos = {
    0: 'Ceu Limpo',
    1: 'Principalmente Limpo',
    2: 'Parcialmente Nublado',
    3: 'Nublado',
    45: 'Nevoeiro',
    48: 'Nevoeiro com Geada',
    51: 'Chuva Leve',
    53: 'Chuva Moderada',
    55: 'Chuva Forte',
    56: 'Chuva Gelada Leve',
    57: 'Chuva Gelada Forte',
    61: 'Chuva Fraca',
    63: 'Chuva Moderada',
    65: 'Chuva Forte',
    66: 'Chuva Gelada Fraca',
    67: 'Chuva Gelada Forte',
    71: 'Neve Fraca',
    73: 'Neve Moderada',
    75: 'Neve Forte',
    77: 'Granizo',
    80: 'Pancadas de Chuva',
    81: 'Pancadas de Chuva Moderada',
    82: 'Pancadas de Chuva Intensa',
    85: 'Pancadas de Neve',
    86: 'Pancadas de Neve Forte',
    95: 'Trovoada',
    96: 'Trovoada com Granizo Leve',
    99: 'Trovoada com Granizo Forte',
  };
  return codigos[code] || 'Desconhecido';
};

const obterIconeWeatherCode = (code) => {
  if (code === 0 || code === 1) return 'sunny';
  if (code === 2 || code === 3) return 'partly-sunny';
  if (code >= 45 && code <= 48) return 'cloudy';
  if (code >= 51 && code <= 67) return 'rainy';
  if (code >= 71 && code <= 77) return 'snow-outline';
  if (code >= 80 && code <= 82) return 'rainy';
  if (code >= 85 && code <= 86) return 'snow-outline';
  if (code >= 95 && code <= 99) return 'thunderstorm-outline';
  return 'help-circle';
};

const converterVentoKmhParaMs = (kmh) => {
  if (kmh === null || kmh === undefined) return null;
  return (kmh / 3.6).toFixed(1);
};

export { traduzirWeatherCode, obterIconeWeatherCode, converterVentoKmhParaMs };
