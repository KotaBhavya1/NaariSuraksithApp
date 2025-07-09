import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import { MaterialIcons, FontAwesome5, Entypo } from '@expo/vector-icons';
import { getAuth, signOut } from "firebase/auth";

export default function Dashboard({ navigation, user }) {
  const auth = getAuth();

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: () => {
            signOut(auth)
              .then(() => {
                console.log("✅ User signed out!");
                // The App.js will automatically redirect to login
              })
              .catch((error) => {
                console.error("❌ Sign out error:", error);
                Alert.alert("Logout Error", "Something went wrong while logging out.");
              });
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Image
        source={require('../assets/logo.png')} // replace with your logo path
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Welcome Text */}
      <Text style={styles.welcomeText}>
        Welcome to <Text style={styles.brandText}>NaariSurakshit </Text> –{"\n"}Your Smart Safety Companion
      </Text>

      {/* Buttons */}
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('EmergencyContacts')}>
        <FontAwesome5 name="address-book" size={24} color="#B03260" style={styles.icon} />
        <Text style={styles.buttonText}>Add Emergency Contacts</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SmartTimer')}>
        <MaterialIcons name="timer" size={28} color="#B03260" style={styles.icon} />
        <Text style={styles.buttonText}>Smart Timer Alert</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SOS')}>
        <FontAwesome5 name="plus" size={24} color="#B03260" style={styles.icon} />
        <Text style={styles.buttonText}>SOS Emergency</Text>
      </TouchableOpacity>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity>
          <Entypo name="home" size={28} color="#82224d" />
        </TouchableOpacity>
        <TouchableOpacity>
          <MaterialIcons name="bar-chart" size={28} color="#82224d" />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleLogout}>
          <MaterialIcons name="logout" size={28} color="#82224d" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffeaf2',
    alignItems: 'center',
    paddingTop: 60,
  },
  logo: {
    width: 130,
    height: 130,
    marginBottom: 20,
  },
  welcomeText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#82224d',
    fontWeight: '500',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  brandText: {
    fontWeight: 'bold',
    color: '#B03260',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    width: '85%',
    padding: 15,
    borderRadius: 16,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 2,
  },
  icon: {
    marginRight: 12,
  },
  buttonText: {
    fontSize: 17,
    color: '#82224d',
    fontWeight: '600',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#ffeaf2',
    paddingVertical: 15,
    width: '100%',
    position: 'absolute',
    bottom: 0,
    borderTopWidth: 0.3,
    borderTopColor: '#ccc',
  },
  logoutText: {
    fontSize: 12,
    color: '#82224d',
    textAlign: 'center',
  },
});
