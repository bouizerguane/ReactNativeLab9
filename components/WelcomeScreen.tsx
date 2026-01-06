import React from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    useColorScheme,
    View,
} from 'react-native';

export default function WelcomeScreen() {
  // Récupération du thème système (light ou dark)
  const colorScheme = useColorScheme();

  // Définition de la palette 
  const isLight = colorScheme === 'light';
  const palette = {
    background: isLight ? '#EDEFEE' : '#333333',
    text: isLight ? '#333333' : '#EDEFEE',
    accent: '#EE9972', 
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: palette.background }]}>
      
      {/* En-tête avec Logo EDUFLOW */}
      <View style={styles.headerWrapper}>
        <Image
          source={require('../assets/images/logo.png')}
          style={styles.image}
          resizeMode="contain"
        />
        <Text style={[styles.headerText, { color: palette.text }]}>
          EDUFLOW
        </Text>
      </View>

      {/* Slogan personnalisé */}
      <Text style={[styles.sloganText, { color: palette.accent }]}>
        La gestion scolaire, simplement intelligente
      </Text>

      <Text style={[styles.regularText, { color: palette.text }]}>
        EDUFLOW est une plateforme éducative conçue pour explorer 
        l’adaptation automatique des interfaces. Cette démonstration illustre 
        la fluidité du passage entre le mode clair et sombre pour un confort 
        de gestion optimal.
      </Text>

      {/* Barre d'accentuation stylisée */}
      <View style={[styles.accentBar, { backgroundColor: palette.accent }]} />

      {/* Indicateur de mode (Debug) */}
      <Text style={[styles.debugText, { color: palette.text }]}>
        Thème système actuel : {isLight ? 'Clair' : 'Sombre'}
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 10,
  },
  image: {
    width: 90,
    height: 90,
  },
  headerText: {
    paddingLeft: 15,
    fontSize: 32,
    fontWeight: 'bold',
  },
  sloganText: {
    fontSize: 18,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 20,
    paddingHorizontal: 20,
    fontStyle: 'italic',
  },
  regularText: {
    fontSize: 18,
    paddingHorizontal: 30,
    textAlign: 'center',
    lineHeight: 26,
    marginVertical: 10,
  },
  accentBar: {
    height: 6,
    width: 80,
    alignSelf: 'center',
    borderRadius: 3,
    marginVertical: 30,
  },
  debugText: {
    fontSize: 13,
    textAlign: 'center',
    opacity: 0.6,
    marginBottom: 40,
  },
});