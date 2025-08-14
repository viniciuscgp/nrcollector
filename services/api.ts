import axios from 'axios';
import { router } from 'expo-router';
import { Alert } from 'react-native';

let token: string | null = null;

export const setApiToken = (newToken: string) => {
  token = newToken;
};

const api = axios.create({
  baseURL: 'https://narede.net/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Adiciona o token antes de cada requisição
api.interceptors.request.use((config) => {
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Erros globais
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err.response?.status;
    const msg = err.response?.data?.error || 'Erro de comunicação com o servidor';

    if (status === 401) {
      Alert.alert('Sessão expirada', 'Faça login novamente.');
      router.replace('/login');
    } else {
      Alert.alert('Erro', msg);
    }

    return Promise.reject(err);
  }
);

export default api;
