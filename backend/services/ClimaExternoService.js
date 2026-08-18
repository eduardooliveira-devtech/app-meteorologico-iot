const https = require('https');
const ClimaExternoModel = require('../models/ClimaExternoModel');
const { obterDescricaoWeatherCode } = require('../utils/weatherCodes');
const logger = require('../utils/logger');

const OPEN_METEO_BASE = 'https://api.open-meteo.com/v1/forecast';

const CACHE_TTL_MS = 10 * 60 * 1000;

let cacheDados = null;
let cacheTimestamp = 0;

const ClimaExternoService = {
  buscarDados(latitude, longitude, timezone) {
    return new Promise((resolve, reject) => {
      const params = [
        `latitude=${latitude}`,
        `longitude=${longitude}`,
        'current=temperature_2m,relative_humidity_2m,apparent_temperature,pressure_msl,weather_code,wind_speed_10m,wind_direction_10m',
        `timezone=${timezone}`,
      ].join('&');

      const url = `${OPEN_METEO_BASE}?${params}`;

      const agora = Date.now();
      if (cacheDados && (agora - cacheTimestamp) < CACHE_TTL_MS) {
        logger.info('Clima externo: usando cache');
        return resolve(cacheDados);
      }

      https.get(url, (res) => {
        let dados = '';

        res.on('data', (chunk) => {
          dados += chunk;
        });

        res.on('end', () => {
          try {
            if (res.statusCode !== 200) {
              return reject(new Error(`Open-Meteo retornou status ${res.statusCode}`));
            }

            const json = JSON.parse(dados);

            if (json.error) {
              return reject(new Error(json.reason || 'Erro na API Open-Meteo'));
            }

            const atual = json.current;
            const weather = obterDescricaoWeatherCode(atual.weather_code);

            const resultado = {
              temperatura: atual.temperature_2m,
              umidade: atual.relative_humidity_2m,
              sensacaoTermica: atual.apparent_temperature,
              pressao: atual.pressao_msl,
              codigoTempo: atual.weather_code,
              descricao: weather.descricao,
              icone: weather.icone,
              ventoVelocidade: atual.wind_speed_10m,
              ventoDirecao: atual.wind_direction_10m,
            };

            cacheDados = resultado;
            cacheTimestamp = agora;

            resolve(resultado);
          } catch (erro) {
            reject(new Error(`Erro ao processar resposta Open-Meteo: ${erro.message}`));
          }
        });
      }).on('error', (erro) => {
        reject(new Error(`Erro de conexao com Open-Meteo: ${erro.message}`));
      });
    });
  },

  processar(dados) {
    return ClimaExternoModel.salvar(dados);
  },

  obterUltimo() {
    return ClimaExternoModel.obterUltimo();
  },

  obterHistorico() {
    return ClimaExternoModel.obterHistorico();
  },
};

module.exports = ClimaExternoService;
