import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { formatarValor } from '../utils/formatadores';

const GraficoTemperatura = ({ historico }) => {
  if (!historico || historico.length < 2) {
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

  const dadosInvertidos = [...historico].reverse();
  const labels = dadosInvertidos.map((_, idx) => {
    if (idx % Math.ceil(dadosInvertidos.length / 6) === 0) {
      return `${dadosInvertidos.length - idx}`;
    }
    return '';
  });

  const tempDHT = dadosInvertidos.map((d) => d.temperaturaDHT || 0);

  const data = {
    labels,
    datasets: [
      {
        data: tempDHT,
        color: () => '#ef5350',
        strokeWidth: 2,
      },
    ],
    legend: ['Temperatura'],
  };

  const screenWidth = Dimensions.get('window').width - 32;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Grafico de Temperatura</Text>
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
            r: '4',
            strokeWidth: '2',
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
    marginBottom: 12,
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
    marginTop: 8,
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
