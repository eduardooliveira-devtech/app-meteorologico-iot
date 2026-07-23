export const formatarValor = (valor, decimais = 1) => {
  if (valor === null || valor === undefined || isNaN(valor)) {
    return '--';
  }
  return Number(valor).toFixed(decimais);
};

export const formatarData = (dataISO) => {
  if (!dataISO) return '--';
  const data = new Date(dataISO);
  return data.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};
