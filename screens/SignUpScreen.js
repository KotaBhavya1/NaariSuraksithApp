// screens/SignupScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import GradientButton from '../components/GradientButton';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { auth } from '../config/firebaseConfig';
import { createUserWithEmailAndPassword } from 'firebase/auth';


export default function SignupScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

const handleSignup = async () => {
  try {
    await createUserWithEmailAndPassword(auth, email, password);
    alert('Account created!');
    navigation.replace('Dashboard');
  } catch (error) {
  let message = '';
  switch (error.code) {
    case 'auth/email-already-in-use':
      message = 'This email is already in use. Try logging in.';
      break;
    case 'auth/invalid-email':
      message = 'Invalid email address format.';
      break;
    case 'auth/weak-password':
      message = 'Password should be at least 6 characters.';
      break;
    default:
      message = 'Something went wrong. Please try again.';
  }
  alert(message);
}

};


  return (
    <View style={styles.container}>
      <Text style={styles.header}>Sign Up</Text>
      <View style={styles.inputBox}>
        <Icon name="email-outline" size={20} color="#666" />
        <TextInput
          placeholder="Email"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />
      </View>
      <View style={styles.inputBox}>
        <Icon name="lock-outline" size={20} color="#666" />
        <TextInput
          placeholder="Password"
          style={styles.input}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
      </View>
      <GradientButton text="Create Account" onPress={handleSignup} />
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.link}>Already have an account? Log In</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1, justifyContent: 'center', backgroundColor: '#fff' },
  header: { fontSize: 28, fontWeight: 'bold', color: '#ec407a', marginBottom: 20 },
  inputBox: {
    flexDirection: 'row', alignItems: 'center', borderColor: '#ccc', borderWidth: 1,
    borderRadius: 10, paddingHorizontal: 10, marginBottom: 15
  },
  input: { flex: 1, height: 40 },
  link: { color: '#ec407a', marginTop: 10, textAlign: 'center' }
});
