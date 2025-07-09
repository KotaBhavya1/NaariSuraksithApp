import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions } from 'react-native';
import GradientButton from '../components/GradientButton';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  return (
    <LinearGradient colors={['#ffe6f0', '#fff']} style={styles.container}>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Welcome to</Text>
      <Text style={styles.appName}>NaariSurakshit </Text>
      
      <View style={styles.buttonContainer}>
        <GradientButton
          text="Get Started"
          onPress={() => navigation.navigate('Signup')}
          style={styles.button}
        />
        <GradientButton
          text="Log In"
          onPress={() => navigation.navigate('Login')}
          style={[styles.button, styles.buttonWhite]}  // same width as Get Started
          textColor="#e91e63"
          gradient={false} // disable gradient
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 160,
    height: 160,
    marginBottom: 30,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 22,
    color: '#c2185b',
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e91e63',
    marginBottom: 40,
  },
  buttonContainer: {
    width: width * 0.8,
  },
  button: {
    width: '100%',
    marginBottom: 20,
  },
  buttonWhite: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e91e63',
    borderRadius: 25,
    paddingVertical: 0,
    alignItems: 'center',
    shadowColor: '#e91e63',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
});
