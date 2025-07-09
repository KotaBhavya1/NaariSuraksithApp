// screens/LoginScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import GradientButton from '../components/GradientButton';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { auth } from '../config/firebaseConfig'; // We'll set this up next
import { signInWithEmailAndPassword } from 'firebase/auth';


export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

const handleLogin = async () => {
  try {
  await signInWithEmailAndPassword(auth, email, password);
  //navigation.replace('Dashboard');

    // Optional: navigation.replace('Dashboard');
  } catch (error) {
  let message = '';
  switch (error.code) {
    case 'auth/user-not-found':
      message = 'No account found for this email.';
      break;
    case 'auth/wrong-password':
      message = 'Incorrect password. Please try again.';
      break;
    case 'auth/invalid-email':
      message = 'Invalid email address format.';
      break;
    default:
      message = 'Login failed. Please check your credentials.';
  }
  alert(message);
}

};


  return (
    <View style={styles.container}>
      <Text style={styles.header}>Login</Text>
      <View style={styles.inputBox}>
        <Icon name="email-outline" size={20} color="#666" style={styles.icon} />
        <TextInput
          placeholder="Email"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />
      </View>
      <View style={styles.inputBox}>
        <Icon name="lock-outline" size={20} color="#666" style={styles.icon} />
        <TextInput
          placeholder="Password"
          secureTextEntry={!showPassword}
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Icon name={showPassword ? "eye-off" : "eye"} size={20} color="#666" />
        </TouchableOpacity>
      </View>
      
      <GradientButton text="Log In" onPress={handleLogin} />
      <TouchableOpacity onPress={() => alert("Password reset feature coming soon!")}>
        <Text style={styles.link}>Forgot Password?</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
        <Text style={styles.link}>Don't have an account? Sign Up</Text>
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
  icon: { marginRight: 5 },
  input: { flex: 1, height: 40 },
  link: { color: '#ec407a', marginTop: 10, textAlign: 'center' }
});
