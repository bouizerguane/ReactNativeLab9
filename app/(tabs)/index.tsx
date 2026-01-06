import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import WelcomeScreen from '../../components/WelcomeScreen';

export default function HomeScreen() {
  return (
    <View style={styles.mainContainer}>
      {/* Barre d'état qui s'adapte au thème */}
      <StatusBar barStyle="auto" />
      
      <View style={styles.contentContainer}>
        <WelcomeScreen />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
  },
});