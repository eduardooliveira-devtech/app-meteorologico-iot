import axios from 'axios';
import { Platform } from 'react-native';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 
  'https://app-meteorologico-iot.onrender.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const obterDadosMeteorologia = async () => {
  const response = await api.get('/api/meteorologia');
  return response.data;
};

export const obterHistorico = async () => {
  const response = await api.get('/api/meteorologia/historico');
  return response.data;
};

export const obterClimaExterno = async () => {
  const response = await api.get('/api/clima');
  return response.data;
};

export const verificarStatus = async () => {
  const response = await api.get('/api/health');
  return response.data;
};

export default api;
