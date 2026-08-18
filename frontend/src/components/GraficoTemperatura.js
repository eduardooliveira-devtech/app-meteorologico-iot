import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

const GraficoTemperatura = ({ historico, historicoExterno }) => {
  const temDadosLocais = historico && historico.length >= 2;
  const temDadosExternos = historicoExterno && historicoExterno.length >= 2;

  if (!temDadosLocais && !temDadosExternos) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Grafico de Temperatura</Text>
        <View style={styles.vazio}>
          <Text style={styles.vazioTexto}>Aguardando dados suficientes...</Text>
          <Text style={styles.vazioSub}>Minimo 2 registros necessarios</Text>
        </View>
      </View>
    );
  }

  const dadosInvertidos = temDadosLocais ? [...historico].reverse() : [];
  const dadosExtInvertidos = temDadosExternos ? [...historicoExterno].reverse() : [];

  const maxLen = Math.max(dadosInvertidos.length, dadosExtInvertidos.length);

  const labels = Array.from({ length: maxLen }, (_, idx) => {
    if (idx % Math.ceil(maxLen / 6) === 0) {
      return `${maxLen - idx}`;
    }
    return '';
  });

  const datasets = [];

  if (temDadosLocais) {
    const tempLocal = dadosInvertidos.map((d) => d.temperaturaDHT || 0);
    datasets.push({
      data: tempLocal,
      color: () => '#ef5350',
      strokeWidth: 2,
    });
  }

  if (temDadosExternos) {
    const tempExterna = dadosExtInvertidos.map((d) => d.temperatura || 0);
    datasets.push({
      data: tempExterna,
      color: () => '#1565c0',
      strokeWidth: 2,
    });
  }

  const data = { labels, datasets };

  const screenWidth = Dimensions.get('window').width - 32;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Grafico de Temperatura</Text>

      <View style={styles.legendaContainer}>
        {temDadosLocais && (
          <View style={styles.legendaItem}>
            <View style={[styles.legendaCor, { backgroundColor: '#ef5350' }]} />
            <Text style={styles.legendaTexto}>Local (DHT22)</Text>
          </View>
        )}
        {temDadosExternos && (
          <View style={styles.legendaItem}>
            <View style={[styles.legendaCor, { backgroundColor: '#1565c0' }]} />
            <Text style={styles.legendaTexto}>Externa</Text>
          </View>
        )}
      </View>

      <LineChart
        data={data}
        width={screenWidth}
        height={200}
        chartConfig={{
          backgroundColor: '#ffffff',
          backgroundGradientFrom: '#ffffff',
          backgroundGradientTo: '#f5f7fa',
          decimalPlaces: 1,
          color: (opacity = 1) => `rgba(92, 107, 192, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(120, 144, 156, ${opacity})`,
          style: { borderRadius: 16 },
          propsForDots: {
            r: '3',
            strokeWidth: '1',
            stroke: '#5c6bc0',
          },
          propsForBackgroundLines: {
            strokeDasharray: '5,5',
            stroke: '#e0e0e0',
          },
        }}
        bezier
        style={styles.grafico}
        fromZero={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  titulo: {
    fontSize: 15,
    fontWeight: '700',
    color: '#263238',
    marginBottom: 8,
  },
  grafico: {
    borderRadius: 16,
    marginVertical: 8,
  },
  vazio: {
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
  },
  vazioTexto: {
    fontSize: 14,
    color: '#90a4ae',
    fontWeight: '600',
  },
  vazioSub: {
    fontSize: 12,
    color: '#b0bec5',
    marginTop: 4,
  },
  legendaContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 4,
  },
  legendaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendaCor: {
    width: 12,
    height: 12,
    borderRadius: 3,
    marginRight: 6,
  },
  legendaTexto: {
    fontSize: 12,
    color: '#78909c',
    fontWeight: '600',
  },
});

export default GraficoTemperatura;
