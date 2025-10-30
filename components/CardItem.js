import React from 'react';
import { View, Text, Image, StyleSheet, Platform } from 'react-native';

export default function CardItem({ title, description, image }) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: image }}
        style={styles.cover}
        resizeMode="contain"
      />
      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
    paddingVertical: 16,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  cover: {
    width: '90%',
    height: 140,
    borderRadius: 12,
    marginBottom: 10,
    backgroundColor: '#fafafa',
  },
  body: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1c1c1e',
    marginBottom: 6,
    textAlign: 'center',
  },
  desc: {
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    lineHeight: 20,
  },
});
