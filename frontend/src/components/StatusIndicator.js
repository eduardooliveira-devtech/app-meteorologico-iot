import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const StatusIndicator = ({ online }) => {
  return (
    <View style={[styles.container, online ? styles.online : styles.offline]}>
      <View style={[styles.ponto, online ? styles.pontoOnline : styles.pontoOffline]} />
      <Text style={[styles.texto, online ? styles.textoOnline : styles.textoOffline]}>
        {online ? 'Online' : 'Offline'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'center',
  },
  online: {
    backgroundColor: '#e8f5e9',
  },
  offline: {
    backgroundColor: '#ffebee',
  },
  ponto: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  pontoOnline: {
    backgroundColor: '#4caf50',
  },
  pontoOffline: {
    backgroundColor: '#f44336',
  },
  texto: {
    fontSize: 13,
    fontWeight: '600',
  },
  textoOnline: {
    color: '#2e7d32',
  },
  textoOffline: {
    color: '#c62828',
  },
});

export default StatusIndicator;
