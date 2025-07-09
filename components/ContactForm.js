import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';

const ContactForm = ({ onAddContact, contactLimit }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleAdd = () => {
    if (!name || !phone) return Alert.alert('Both fields are required');

    if (contactLimit()) {
      Alert.alert('Limit Reached', 'You can only add 5 contacts');
      return;
    }

    onAddContact({ id: Date.now().toString(), name, phone });
    Alert.alert('Contact Saved');
    setName('');
    setPhone('');
  };

  return (
    <View>
      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, marginBottom: 8, padding: 8 }}
      />
      <TextInput
        placeholder="Phone"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        style={{ borderWidth: 1, marginBottom: 8, padding: 8 }}
      />
      <Button title="Add Contact" onPress={handleAdd} />
    </View>
  );
};

export default ContactForm;
