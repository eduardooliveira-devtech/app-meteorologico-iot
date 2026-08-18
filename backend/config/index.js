require('dotenv').config();

const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  clima: {
    latitude: parseFloat(process.env.CLIMA_LATITUDE) || -1.29389,
    longitude: parseFloat(process.env.CLIMA_LONGITUDE) || -47.92639,
    timezone: process.env.CLIMA_TIMEZONE || 'America/Belem',
    cidade: process.env.CLIMA_CIDADE || 'Castanhal',
    estado: process.env.CLIMA_ESTADO || 'PA',
  },
};

module.exports = config;
