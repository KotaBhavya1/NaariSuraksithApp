import React, { useState, useEffect } from 'react';
import { Linking } from 'react-native';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Modal,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Contacts from 'expo-contacts';

export default function EmergencyContacts() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [deviceContacts, setDeviceContacts] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
 
  const cleanNumber = number.replace(/\s+|[-()]/g, '');


  useEffect(() => {
    const loadContacts = async () => {
      try {
        const stored = await AsyncStorage.getItem('emergencyContacts');
        if (stored) setContacts(JSON.parse(stored));
      } catch (error) {
        console.error('Load error:', error);
      }
    };
    loadContacts();
  }, []);

  const saveContacts = async (updatedContacts) => {
    try {
      await AsyncStorage.setItem('emergencyContacts', JSON.stringify(updatedContacts));
    } catch (error) {
      console.error('Save error:', error);
    }
  };
  
// Call a number
const handleCall = (number) => {
  if (!number) {
    Alert.alert("Error", "Phone number not available");
    return;
  }
  Linking.openURL(`tel:${number}`);
};

// Send SMS
const handleSMS = (number) => {
  if (!number) {
    Alert.alert("Error", "Phone number not available");
    return;
  }
  Linking.openURL(`sms:${number}`);
};

  const handleAddOrUpdateContact = () => {
    if (!name || !number) {
      Alert.alert('Missing info', 'Please fill in both fields');
      return;
    }
    if (!selectedId && contacts.length >= 5) {
  Alert.alert('Limit reached', 'You can add up to 3 emergency contacts only.');
  return;
}
if (!selectedId && contacts.some(c => c.number === number)) {
  Alert.alert('Duplicate', 'This number already exists in your emergency contacts.');
  return;
}
const phoneRegex = /^[6-9]\d{9}$/;
if (!phoneRegex.test(number)) {
  Alert.alert('Invalid Number', 'Please enter a valid 10-digit phone number.');
  return;
}



    let updated;
    if (selectedId) {
      updated = contacts.map((c) => c.id === selectedId ? { ...c, name, number } : c);
      setSelectedId(null);
    } else {
      updated = [...contacts, { id: Date.now().toString(), name, number }];
    }

    setContacts(updated);
    saveContacts(updated);
    setName('');
    setNumber('');
  };

  const handleDeleteContact = (id) => {
    Alert.alert('Confirm delete', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          const updated = contacts.filter((c) => c.id !== id);
          setContacts(updated);
          saveContacts(updated);
          if (id === selectedId) {
            setSelectedId(null);
            setName('');
            setNumber('');
          }
        },
      },
    ]);
  };

  const handleEditContact = (contact) => {
    setSelectedId(contact.id);
    setName(contact.name);
    setNumber(contact.number);
  };

  const openContactPicker = async () => {
    const { status } = await Contacts.requestPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission denied', 'Cannot access contacts');
      return;
    }
    if (!selectedId && contacts.length >= 5) {
  Alert.alert('Limit reached', 'You can add up to 3 emergency contacts only.');
  return;
}
if (!selectedId && contacts.some(c => c.number === number)) {
  Alert.alert('Duplicate', 'This number already exists in your emergency contacts.');
  return;
}


    const { data } = await Contacts.getContactsAsync({
      fields: [Contacts.Fields.PhoneNumbers],
    });

    const validContacts = data.filter(
      (c) => c.name && c.phoneNumbers && c.phoneNumbers.length > 0
    );

    if (validContacts.length === 0) {
      Alert.alert('No contacts', 'No valid contacts found');
      return;
    }

    setDeviceContacts(validContacts);
    setModalVisible(true);
  };

  const handleSelectDeviceContact = (contact) => {
    const name = contact.name;
    const number = contact.phoneNumbers[0].number;
    const newContact = { id: Date.now().toString(), name, number };

    const updatedContacts = [...contacts, newContact];
    setContacts(updatedContacts);
    saveContacts(updatedContacts);
    setModalVisible(false);
  };

const renderEmergencyContact = ({ item }) => (
  <TouchableOpacity
    style={{
      backgroundColor: 'white',
      borderRadius: 10,
      padding: 15,
      marginVertical: 10,
      alignItems: 'center',
      elevation: 3,
    }}
    onPress={() => handleEditContact(item)}
  >
    <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 4 }}>
      {item.name}
    </Text>
    <Text style={{ fontSize: 14, color: 'gray', marginBottom: 10 }}>
      {item.number}
    </Text>

    <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 30 }}>
      <TouchableOpacity onPress={() => handleCall(item.number)}>
        <Ionicons name="call" size={24} color="green" />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => handleSMS(item.number)}>
        <Ionicons name="chatbubble" size={24} color="dodgerblue" />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => handleDeleteContact(item.id)}>
        <Ionicons name="trash" size={24} color="crimson" />
      </TouchableOpacity>
    </View>
  </TouchableOpacity>
);

  const renderDeviceContact = ({ item }) => (
    <TouchableOpacity onPress={() => handleSelectDeviceContact(item)}>
      <View style={styles.deviceContactItem}>
        <Text style={styles.deviceContactName}>{item.name}</Text>
        <Text style={styles.deviceContactNumber}>{item.phoneNumbers[0].number}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Emergency Contacts</Text>
      <Text style={styles.subText}>Add or pick trusted contacts</Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Name"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
        <TextInput
          placeholder="Phone Number"
          value={number}
          onChangeText={setNumber}
          style={styles.input}
          keyboardType="phone-pad"
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddOrUpdateContact}>
          <Text style={styles.addButtonText}>
            {selectedId ? 'Update Contact' : 'Add Contact'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: '#82224d' }]}
          onPress={openContactPicker}
        >
          <Text style={styles.addButtonText}>Pick from Phone</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={renderEmergencyContact}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No contacts added yet</Text>
        }
      />

      <Modal visible={modalVisible} animationType="slide">
  <View style={styles.modalContainer}>
    <Text style={styles.modalTitle}>Choose a Contact</Text>

    <TextInput
      placeholder="Search by name..."
      value={searchQuery}
      onChangeText={setSearchQuery}
      style={styles.searchInput}
    />

    <FlatList
      data={deviceContacts.filter((contact) =>
        contact.name.toLowerCase().includes(searchQuery.toLowerCase())
      )}
      keyExtractor={(item) => item.id}
      renderItem={renderDeviceContact}
    />

    <TouchableOpacity
      style={styles.modalCloseButton}
      onPress={() => setModalVisible(false)}
    >
      <Text style={styles.modalCloseButtonText}>Cancel</Text>
    </TouchableOpacity>
  </View>
</Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffeaf2',
    padding: 20,
    alignItems: 'center',
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#B03260',
    marginBottom: 8,
  },
  subText: {
    fontSize: 14,
    color: '#82224d',
    marginBottom: 20,
  },
  inputContainer: {
    width: '100%',
    alignItems: 'center',
  },
  input: {
    width: '90%',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#B03260',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginBottom: 12,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  contactItem: {
    backgroundColor: '#fff',
    padding: 14,
    marginVertical: 6,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#82224d',
  },
  contactNumber: {
    fontSize: 14,
    color: '#444',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginTop: 20,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#B03260',
    textAlign: 'center',
  },
  deviceContactItem: {
    padding: 14,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  deviceContactName: {
    fontSize: 16,
    fontWeight: '500',
  },
  deviceContactNumber: {
    fontSize: 14,
    color: '#666',
  },
    modalCloseButton: {
    marginTop: 20,
    alignSelf: 'center',
    backgroundColor: '#B03260',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  modalCloseButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  actionIcons: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 12,
},

icon: {
  marginHorizontal: 4,
},
searchInput: {
  backgroundColor: '#f0f0f0',
  padding: 10,
  borderRadius: 10,
  marginBottom: 10,
  fontSize: 16,
},

});
