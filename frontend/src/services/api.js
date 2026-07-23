import axios from 'axios';
import { Platform } from 'react-native';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || (
  Platform.OS === 'android'
    ? 'http://10.0.2.2:3000'
    : 'http://localhost:3000'
);

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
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

export const verificarStatus = async () => {
  const response = await api.get('/api/health');
  return response.data;
};

export default api;
