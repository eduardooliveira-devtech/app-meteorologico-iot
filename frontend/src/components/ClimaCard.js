import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { obterIconeWeatherCode } from '../utils/weatherCodes';
import StatusIndicator from './StatusIndicator';

const ClimaCard = ({ dados, online, cidade, estado }) => {
  if (!dados) {
    return (
      <View style={styles.card}>
        <View style={styles.cabecalho}>
          <View style={styles.tituloContainer}>
            <Ionicons name="globe-outline" size={22} color="#1565c0" />
            <Text style={styles.titulo}>Clima da Localidade</Text>
          </View>
          <StatusIndicator online={online} />
        </View>
        <View style={styles.vazio}>
          <Ionicons name="cloud-offline-outline" size={36} color="#b0bec5" />
          <Text style={styles.vazioTexto}>Dados indisponiveis</Text>
        </View>
      </View>
    );
  }

  const icone = obterIconeWeatherCode(dados.codigoTempo);

  return (
    <View style={styles.card}>
      <View style={styles.cabecalho}>
        <View style={styles.tituloContainer}>
          <Ionicons name="globe-outline" size={22} color="#1565c0" />
          <Text style={styles.titulo}>Clima da Localidade</Text>
        </View>
        <StatusIndicator online={online} />
      </View>

      <Text style={styles.localizacao}>{cidade}, {estado}</Text>

      <View style={styles.condicaoContainer}>
        <Ionicons name={icone} size={32} color="#1565c0" />
        <Text style={styles.condicao}>{dados.descricao}</Text>
      </View>

      <View style={styles.dadosContainer}>
        <View style={styles.dadoItem}>
          <Ionicons name="thermometer-outline" size={20} color="#ef5350" />
          <Text style={styles.dadoValor}>{dados.temperatura}°C</Text>
          <Text style={styles.dadoLabel}>Temperatura</Text>
        </View>
        <View style={styles.dadoItem}>
          <Ionicons name="water-outline" size={20} color="#42a5f5" />
          <Text style={styles.dadoValor}>{dados.umidade}%</Text>
          <Text style={styles.dadoLabel}>Umidade</Text>
        </View>
      </View>

      <View style={styles.dadosContainer}>
        <View style={styles.dadoItem}>
          <Ionicons name="speedometer-outline" size={20} color="#ab47bc" />
          <Text style={styles.dadoValor}>{dados.sensacaoTermica}°C</Text>
          <Text style={styles.dadoLabel}>Sensacao</Text>
        </View>
        <View style={styles.dadoItem}>
          <Ionicons name="navigate-outline" size={20} color="#66bb6a" />
          <Text style={styles.dadoValor}>{dados.ventoVelocidade} km/h</Text>
          <Text style={styles.dadoLabel}>Vento</Text>
        </View>
      </View>

      {dados.aviso && (
        <Text style={styles.aviso}>{dados.aviso}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderLeftWidth: 4,
    borderLeftColor: '#1565c0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  tituloContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 16,
    fontWeight: '700',
    color: '#263238',
    marginLeft: 8,
  },
  localizacao: {
    fontSize: 13,
    color: '#78909c',
    fontWeight: '500',
    marginBottom: 12,
  },
  condicaoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  condicao: {
    fontSize: 15,
    color: '#455a64',
    fontWeight: '600',
  },
  dadosContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  dadoItem: {
    alignItems: 'center',
    flex: 1,
  },
  dadoValor: {
    fontSize: 20,
    fontWeight: '700',
    color: '#263238',
    marginTop: 4,
  },
  dadoLabel: {
    fontSize: 11,
    color: '#90a4ae',
    fontWeight: '500',
    marginTop: 2,
  },
  vazio: {
    alignItems: 'center',
    padding: 24,
    gap: 8,
  },
  vazioTexto: {
    fontSize: 14,
    color: '#90a4ae',
    fontWeight: '600',
  },
  aviso: {
    fontSize: 11,
    color: '#ff9800',
    textAlign: 'center',
    marginTop: 8,
    fontStyle: 'italic',
  },
});

export default ClimaCard;
