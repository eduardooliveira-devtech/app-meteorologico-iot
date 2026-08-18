import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatarValor } from '../utils/formatadores';

const DiferencaCard = ({ temperaturaLocal, temperaturaExterna }) => {
  const local = parseFloat(temperaturaLocal);
  const externa = parseFloat(temperaturaExterna);

  if (isNaN(local) || isNaN(externa)) {
    return (
      <View style={styles.card}>
        <View style={styles.cabecalho}>
          <Ionicons name="git-compare-outline" size={22} color="#546e7a" />
          <Text style={styles.titulo}>Comparacao</Text>
        </View>
        <View style={styles.dados}>
          <View style={styles.coluna}>
            <Text style={styles.label}>Externa</Text>
            <Text style={styles.valorIndisponivel}>--</Text>
          </View>
          <View style={styles.colunaCentral}>
            <Text style={styles.label}>Diferenca</Text>
            <Text style={styles.valorDiferenca}>--</Text>
          </View>
          <View style={styles.coluna}>
            <Text style={styles.label}>Local</Text>
            <Text style={styles.valorIndisponivel}>--</Text>
          </View>
        </View>
      </View>
    );
  }

  const diferenca = Number((local - externa).toFixed(1));
  const positivo = diferenca > 0;
  const negativo = diferenca < 0;
  const cor = positivo ? '#ef5350' : negativo ? '#42a5f5' : '#78909c';
  const sinal = positivo ? '+' : '';
  const icone = positivo ? 'arrow-up' : negativo ? 'arrow-down' : 'remove';

  return (
    <View style={[styles.card, { borderLeftColor: cor }]}>
      <View style={styles.cabecalho}>
        <Ionicons name="git-compare-outline" size={22} color={cor} />
        <Text style={[styles.titulo, { color: cor }]}>Comparacao</Text>
      </View>

      <View style={styles.dados}>
        <View style={styles.coluna}>
          <Text style={styles.label}>Externa</Text>
          <Text style={styles.valorExterna}>{formatarValor(externa)}°C</Text>
        </View>

        <View style={styles.colunaCentral}>
          <Ionicons name={icone} size={20} color={cor} />
          <Text style={[styles.valorDiferenca, { color: cor }]}>
            {sinal}{formatarValor(diferenca)}°C
          </Text>
        </View>

        <View style={styles.coluna}>
          <Text style={styles.label}>Local</Text>
          <Text style={styles.valorLocal}>{formatarValor(local)}°C</Text>
        </View>
      </View>

      <View style={styles.descricaoContainer}>
        <Text style={[styles.descricao, { color: cor }]}>
          {positivo
            ? 'Sensor mais quente que o exterior'
            : negativo
            ? 'Sensor mais frio que o exterior'
            : 'Temperaturas iguais'}
        </Text>
      </View>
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
    borderLeftColor: '#78909c',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  titulo: {
    fontSize: 16,
    fontWeight: '700',
    color: '#546e7a',
  },
  dados: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  coluna: {
    alignItems: 'center',
    flex: 1,
  },
  colunaCentral: {
    alignItems: 'center',
    flex: 1,
    gap: 4,
  },
  label: {
    fontSize: 11,
    color: '#90a4ae',
    fontWeight: '500',
    marginBottom: 4,
  },
  valorExterna: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1565c0',
  },
  valorLocal: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ef5350',
  },
  valorDiferenca: {
    fontSize: 22,
    fontWeight: '800',
  },
  valorIndisponivel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#b0bec5',
  },
  descricaoContainer: {
    marginTop: 10,
    alignItems: 'center',
  },
  descricao: {
    fontSize: 12,
    fontWeight: '600',
  },
});

export default DiferencaCard;
