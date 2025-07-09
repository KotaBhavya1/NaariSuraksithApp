import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  TextInput,
  Image,
  Vibration,
} from 'react-native';
import * as Location from 'expo-location';
import * as SMS from 'expo-sms';
import * as Linking from 'expo-linking';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../config/firebaseConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DEFAULT_TIME = 25 * 60; // 25 minutes in seconds

const SmartTimer = () => {
  const [timeLeft, setTimeLeft] = useState(DEFAULT_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [customMinutes, setCustomMinutes] = useState('');
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [hasAlerted, setHasAlerted] = useState(false);

  const formatTime = (min, sec) => {
    const m = min < 10 ? `0${min}` : min;
    const s = sec < 10 ? `0${sec}` : sec;
    return `${m}:${s}`;
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  useEffect(() => {
    let interval = null;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (isRunning && timeLeft === 0 && !hasAlerted) {
      setIsRunning(false);
      setHasAlerted(true);
      Vibration.vibrate(2000); // vibrate for 2 seconds
      sendAlertToContacts();
      Alert.alert('Timer Finished', 'Time is up and not cancelled!');
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, hasAlerted]);

  useEffect(() => {
    const loadEmergencyContacts = async () => {
      try {
        const stored = await AsyncStorage.getItem('emergencyContacts');
        if (stored) {
          const parsed = JSON.parse(stored);
          const phoneNumbers = parsed
            .map(c => c.number)
            .filter(num => typeof num === 'string' && num.trim().length > 0);
          setEmergencyContacts(phoneNumbers);
        }
      } catch (error) {
        console.error('Error loading contacts:', error);
      }
    };

    loadEmergencyContacts();
  }, []);

  const sendAlertToContacts = useCallback(async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Location permission is required.');
        return;
      }

      if (!Array.isArray(emergencyContacts) || emergencyContacts.length === 0) {
        Alert.alert('No Contacts', 'No emergency contacts found. Please add some.');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;
      const locationUrl = `https://maps.google.com/?q=${latitude},${longitude}`;
      const timeNow = new Date().toLocaleTimeString();

      const alertData = {
        timestamp: new Date().toISOString(),
        latitude,
        longitude,
        locationUrl,
        status: 'Timer expired',
      };

      await addDoc(collection(db, 'alerts'), alertData);

      const message = `🚨 Emergency Alert! Help me!\nLocation: ${locationUrl}\nTime: ${timeNow}`;

      const isAvailable = await SMS.isAvailableAsync();
      if (isAvailable) {
        const { result } = await SMS.sendSMSAsync(emergencyContacts, message);
        console.log('✅ SMS sent:', result);
      } else {
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
        const supported = await Linking.canOpenURL(whatsappUrl);
        if (supported) {
          await Linking.openURL(whatsappUrl);
        } else {
          Alert.alert('No Alert Sent', 'Neither SMS nor WhatsApp is available.');
        }
      }

      Alert.alert('Emergency Alert Sent', 'Message sent via SMS and WhatsApp');
    } catch (error) {
      console.error('❌ Error sending alert:', error);
      Alert.alert('Error', 'Failed to send alert. Please try again.');
    }
  }, [emergencyContacts]);

  const startTimer = () => {
    if (isRunning || timeLeft <= 0) return;
    setHasAlerted(false); // reset alert state
    setIsRunning(true);
  };

  const cancelTimer = () => {
    setIsRunning(false);
    setHasAlerted(false);
    setTimeLeft(DEFAULT_TIME);
  };

  const setTimerDuration = (min) => {
    if (!isRunning && min > 0) {
      setTimeLeft(min * 60);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Smart Timer</Text>
      <Text style={styles.timerText}>{formatTime(minutes, seconds)}</Text>

      <View style={styles.buttonGroup}>
        {[5, 10, 25].map((min) => (
          <TouchableOpacity
            key={min}
            style={styles.timeButton}
            onPress={() => setTimerDuration(min)}
          >
            <Text style={styles.timeButtonText}>{min} min</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.customInputContainer}>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Custom min"
          placeholderTextColor="#fff"
          value={customMinutes}
          onChangeText={setCustomMinutes}
        />
        <TouchableOpacity
          style={styles.setButton}
          onPress={() => {
            const mins = parseInt(customMinutes);
            if (!isNaN(mins) && mins > 0) {
              setTimerDuration(mins);
              setCustomMinutes('');
            } else {
              Alert.alert('Invalid Input', 'Please enter a valid number.');
            }
          }}
        >
          <Text style={styles.setButtonText}>SET</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.startButton} onPress={startTimer}>
          <Text style={styles.buttonText}>START</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelButton} onPress={cancelTimer}>
          <Text style={styles.buttonText}>CANCEL</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SmartTimer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffc0cb',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  timerText: {
    fontSize: 60,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 30,
  },
  buttonGroup: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  timeButton: {
    backgroundColor: '#e91e63',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginHorizontal: 5,
  },
  timeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  customInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  input: {
    borderBottomWidth: 1,
    borderColor: '#fff',
    paddingVertical: 8,
    paddingHorizontal: 12,
    width: 100,
    color: '#fff',
    fontSize: 16,
    marginRight: 10,
  },
  setButton: {
    backgroundColor: '#ec407a',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  setButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 20,
  },
  startButton: {
    backgroundColor: '#f8bbd0',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginRight: 10,
  },
  cancelButton: {
    backgroundColor: '#c2185b',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
