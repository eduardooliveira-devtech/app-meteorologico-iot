import React from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import StatusIndicator from '../components/StatusIndicator';
import DadoCard from '../components/DadoCard';
import ClimaCard from '../components/ClimaCard';
import DiferencaCard from '../components/DiferencaCard';
import HistoricoCard from '../components/HistoricoCard';
import GraficoTemperatura from '../components/GraficoTemperatura';
import { useMeteorologia } from '../hooks/useMeteorologia';
import { useClimaExterno } from '../hooks/useClimaExterno';
import { formatarValor, formatarData } from '../utils/formatadores';

const DashboardScreen = () => {
  const { dados, historico, online, carregando, erro, atualizar } = useMeteorologia();
  const { dados: dadosClima, online: climaOnline } = useClimaExterno();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await atualizar();
    setRefreshing(false);
  }, [atualizar]);

  const temperaturaDHT = formatarValor(dados?.temperaturaDHT);
  const umidade = formatarValor(dados?.umidade);
  const pressao = formatarValor(dados?.pressao, 2);
  const altitude = formatarValor(dados?.altitude, 2);

  const temperaturaLocal = dados?.temperaturaDHT;
  const temperaturaExterna = dadosClima?.temperatura;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#5c6bc0']} />
      }
    >
      <View style={styles.cabecalho}>
        <View style={styles.tituloContainer}>
          <Ionicons name="cloud-outline" size={28} color="#5c6bc0" />
          <Text style={styles.titulo}>Estacao Meteorologica</Text>
        </View>
      </View>

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Clima da Localidade</Text>
        <ClimaCard
          dados={dadosClima}
          online={climaOnline}
          cidade="Castanhal"
          estado="PA"
        />
      </View>

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Monitoramento Local</Text>
        {erro && !dados && (
          <View style={styles.erroContainer}>
            <Ionicons name="cloud-offline-outline" size={48} color="#b0bec5" />
            <Text style={styles.erroTexto}>{erro}</Text>
            <Text style={styles.erroSub}>Puxe para baixo para tentar novamente</Text>
          </View>
        )}

        <View style={styles.sensorHeader}>
          <View style={styles.sensorLabel}>
            <Ionicons name="hardware-chip-outline" size={16} color="#78909c" />
            <Text style={styles.sensorLabelText}>Sensor: Quarto</Text>
          </View>
          <StatusIndicator online={online} />
        </View>

        <DadoCard
          titulo="Temperatura"
          valor={temperaturaDHT}
          unidade="°C"
          icone="thermometer-outline"
          cor="#ef5350"
        />
        <DadoCard
          titulo="Umidade"
          valor={umidade}
          unidade="%"
          icone="water-outline"
          cor="#42a5f5"
        />
        <DadoCard
          titulo="Pressao Atmosferica"
          valor={pressao}
          unidade="hPa"
          icone="speedometer-outline"
          cor="#ab47bc"
        />
        <DadoCard
          titulo="Altitude"
          valor={altitude}
          unidade="m"
          icone="map-outline"
          cor="#66bb6a"
        />
      </View>

      <View style={styles.secao}>
        <DiferencaCard
          temperaturaLocal={temperaturaLocal}
          temperaturaExterna={temperaturaExterna}
        />
      </View>

      <GraficoTemperatura
        historico={historico}
        historicoExterno={[]}
      />

      {historico.length > 0 && (
        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Historico Local (ultimos {historico.length})</Text>
          {historico.map((registro, idx) => (
            <HistoricoCard key={idx} registro={registro} indice={historico.length - idx} />
          ))}
        </View>
      )}

      {dados?.dataRecebimento && (
        <Text style={styles.ultimaAtualizacao}>
          Ultima atualizacao sensor: {formatarData(dados.dataRecebimento)}
        </Text>
      )}

      <View style={styles.espacoFinal} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  conteudo: {
    paddingTop: 50,
  },
  cabecalho: {
    paddingHorizontal: 16,
    marginBottom: 12,
    alignItems: 'center',
  },
  tituloContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '800',
    color: '#263238',
    marginLeft: 10,
  },
  secao: {
    marginTop: 8,
  },
  secaoTitulo: {
    fontSize: 15,
    fontWeight: '700',
    color: '#78909c',
    paddingHorizontal: 20,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  sensorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  sensorLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sensorLabelText: {
    fontSize: 13,
    color: '#78909c',
    fontWeight: '600',
  },
  erroContainer: {
    alignItems: 'center',
    padding: 40,
  },
  erroTexto: {
    fontSize: 16,
    color: '#78909c',
    marginTop: 12,
    textAlign: 'center',
    fontWeight: '600',
  },
  erroSub: {
    fontSize: 13,
    color: '#b0bec5',
    marginTop: 6,
  },
  ultimaAtualizacao: {
    textAlign: 'center',
    fontSize: 12,
    color: '#b0bec5',
    marginTop: 16,
  },
  espacoFinal: {
    height: 40,
  },
});

export default DashboardScreen;
