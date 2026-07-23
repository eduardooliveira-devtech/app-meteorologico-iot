import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const DadoCard = ({ titulo, valor, unidade, icone, cor }) => {
  return (
    <View style={[styles.card, { borderLeftColor: cor }]}>
      <View style={[styles.iconeContainer, { backgroundColor: cor + '20' }]}>
        <Ionicons name={icone} size={24} color={cor} />
      </View>
      <View style={styles.conteudo}>
        <Text style={styles.titulo}>{titulo}</Text>
        <View style={styles.linhaValor}>
          <Text style={[styles.valor, { color: cor }]}>{valor}</Text>
          <Text style={styles.unidade}>{unidade}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  iconeContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  conteudo: {
    flex: 1,
  },
  titulo: {
    fontSize: 13,
    color: '#78909c',
    fontWeight: '500',
    marginBottom: 4,
  },
  linhaValor: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  valor: {
    fontSize: 26,
    fontWeight: '700',
  },
  unidade: {
    fontSize: 14,
    color: '#90a4ae',
    marginLeft: 4,
    fontWeight: '500',
  },
});

export default DadoCard;
