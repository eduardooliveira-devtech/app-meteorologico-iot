import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatarValor, formatarData } from '../utils/formatadores';

const HistoricoCard = ({ registro, indice }) => {
  return (
    <View style={styles.card}>
      <View style={styles.cabecalho}>
        <Text style={styles.indice}>#{indice}</Text>
        <Text style={styles.data}>{formatarData(registro.dataRecebimento)}</Text>
      </View>
      <View style={styles.linha}>
        <Text style={styles.item}>Temp: {formatarValor(registro.temperaturaDHT)}°C</Text>
        <Text style={styles.item}>Umid: {formatarValor(registro.umidade)}%</Text>
        <Text style={styles.item}>Press: {formatarValor(registro.pressao, 2)}hPa</Text>
        <Text style={styles.item}>Alt: {formatarValor(registro.altitude, 2)}m</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  indice: {
    fontSize: 12,
    fontWeight: '700',
    color: '#5c6bc0',
  },
  data: {
    fontSize: 11,
    color: '#90a4ae',
  },
  linha: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  item: {
    fontSize: 12,
    color: '#546e7a',
    fontWeight: '500',
  },
});

export default HistoricoCard;
