import React from 'react';
import { StyleSheet, Text, View, Image, StatusBar } from 'react-native';

export default function ModalScreen() {
  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <View style={styles.logoContainer}>
        <Image
          source={require('../assets/images/emblema.png')}
          style={styles.logo}
        />
        <Text style={styles.title}>MiBrújula</Text>
        <Text style={styles.subtitle}>Encuentra tu rumbo…</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    width: 160,
    height: 160,
    resizeMode: 'contain',
    tintColor: '#e0e0e0',
  },
  title: {
    fontSize: 26,
    color: '#e8e6ff',
    fontWeight: 'bold',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 16,
    color: '#aaa',
    marginTop: 8,
  },
});
