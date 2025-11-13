import React from 'react';
import { View, StatusBar, StyleSheet } from 'react-native';
// import nommé depuis CardList.js
import { CardList } from './components/CardList';
import data from './data/cards.json';
import { FirstComponent } from './components/FirstComponent';

export default function App() {
  return (
    < View style={styles.screen}>
      {/* <StatusBar />
      <CardList /> */}

       {/* TP 3 */}
       <FirstComponent/>
    </ View >
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f7fb' }
});
