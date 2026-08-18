import { useState, useEffect, useCallback, useRef } from 'react';
import { obterClimaExterno } from '../services/api';

const INTERVALO_ATUALIZACAO = 10 * 60 * 1000;

export const useClimaExterno = () => {
  const [dados, setDados] = useState(null);
  const [online, setOnline] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const intervaloRef = useRef(null);

  const buscarDados = useCallback(async () => {
    try {
      const dadosClima = await obterClimaExterno();
      setDados(dadosClima);
      setOnline(true);
      setErro(null);
    } catch (err) {
      setOnline(false);
      setErro('API meteorologica indisponivel.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    buscarDados();

    intervaloRef.current = setInterval(buscarDados, INTERVALO_ATUALIZACAO);

    return () => {
      if (intervaloRef.current) {
        clearInterval(intervaloRef.current);
      }
    };
  }, [buscarDados]);

  return {
    dados,
    online,
    carregando,
    erro,
    atualizar: buscarDados,
  };
};
