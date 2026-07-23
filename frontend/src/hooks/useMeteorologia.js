import { useState, useEffect, useCallback, useRef } from 'react';
import { obterDadosMeteorologia, obterHistorico } from '../services/api';

const INTERVALO_ATUALIZACAO = 2000;

export const useMeteorologia = () => {
  const [dados, setDados] = useState(null);
  const [historico, setHistorico] = useState([]);
  const [online, setOnline] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const intervaloRef = useRef(null);

  const buscarDados = useCallback(async () => {
    try {
      const [dadosMeteorologia, dadosHistorico] = await Promise.all([
        obterDadosMeteorologia(),
        obterHistorico(),
      ]);

      setDados(dadosMeteorologia);
      setHistorico(dadosHistorico);
      setOnline(true);
      setErro(null);
    } catch (err) {
      setOnline(false);
      setErro('API indisponivel. Verifique se o backend esta rodando.');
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
    historico,
    online,
    carregando,
    erro,
    atualizar: buscarDados,
  };
};
