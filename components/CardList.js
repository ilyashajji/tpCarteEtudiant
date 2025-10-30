import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import CardItem from './CardItem';
import cards from '../data/cards.json';

export function CardList() {
  const renderItem = ({ item }) => (
    <CardItem
      title={item.title}
      description={item.description}
      image={item.image}
    />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📱 Catalogue iOS Style</Text>
      <FlatList
        data={cards}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f7', // Couleur fond typique iOS
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    paddingVertical: 24,
    color: '#1c1c1e',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
});
