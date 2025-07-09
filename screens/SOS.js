import React from 'react';
import { View, Text, TouchableOpacity, Alert, Vibration, StyleSheet, Image } from 'react-native';
import * as Location from 'expo-location';
import * as SMS from 'expo-sms';
import { Audio } from 'expo-av';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SOSButton() {
  const [sound, setSound] = React.useState();

  // Load beep sound once
  React.useEffect(() => {
    (async () => {
      const { sound } = await Audio.Sound.createAsync(require('../assets/sounds/beep.mp3'));
      setSound(sound);
    })();
    return sound ? () => sound.unloadAsync() : undefined;
  }, []);

  const playBeep = async () => {
    try {
      await sound.replayAsync();
    } catch {}
  };

  const sendSOSAlert = async () => {
    try {
      const stored = await AsyncStorage.getItem('emergencyContacts');
      const contacts = stored ? JSON.parse(stored).map(c => c.number) : [];
      if (!contacts.length) {
        return Alert.alert('No contacts found', 'Please add emergency contacts.');
      }

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        return Alert.alert('Permission denied', 'Location permission is needed.');
      }

      const loc = await Location.getCurrentPositionAsync({});
      const locUrl = `https://maps.google.com/?q=${loc.coords.latitude},${loc.coords.longitude}`;
      const msg = `🚨 EMERGENCY ALERT 🚨\nI need help! My location: ${locUrl}`;

      const isAvailable = await SMS.isAvailableAsync();
      if (isAvailable) {
        await SMS.sendSMSAsync(contacts, msg);
      } else {
        Alert.alert('SMS unavailable');
      }

      // Trigger beep + vibration
      Vibration.vibrate(2000);
      await playBeep();

      Alert.alert('SOS Sent', `Message sent to ${contacts.length} contact(s)!`);
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'Failed to send SOS. Try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Emergency SOS</Text>
      <TouchableOpacity style={styles.sosButton} onPress={sendSOSAlert}>
        <Image source={require('../assets/sos.png')} style={styles.icon} />
        <Text style={styles.buttonText}>SEND SOS</Text>
      </TouchableOpacity>
      <Text style={styles.subText}>Tap to alert your emergency contacts.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffe6ee', alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 26, color: '#9b1c68', fontWeight: 'bold', marginBottom: 30 },
  sosButton: { backgroundColor: '#ff1a1a', borderRadius: 150, width:180, height:180, alignItems:'center', justifyContent:'center', elevation:10 },
  icon: { width:50, height:50, marginBottom:10, tintColor: 'white' },
  buttonText: { color: '#fff', fontSize:20, fontWeight:'bold' },
  subText: { fontSize:16, color:'#9b1c68', marginTop:25, textAlign:'center' },
});
