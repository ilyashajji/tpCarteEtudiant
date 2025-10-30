import React from 'react';
import { View, StatusBar, StyleSheet, Platform } from 'react-native';
import { CardList } from './components/CardList';

export default function App() {
  return (
    <View style={styles.screen}>
      <StatusBar
        barStyle={Platform.OS === 'ios' ? 'dark-content' : 'default'}
        backgroundColor="#f2f2f7"
      />
      <CardList />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f2f2f7',
  },
});
