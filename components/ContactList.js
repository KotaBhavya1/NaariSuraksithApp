import React from 'react';
import { View, Text, Button, Linking, StyleSheet } from 'react-native';

const ContactList = ({ contacts }) => {
  const handleCall = (number) => Linking.openURL(`tel:${number}`);
  const handleSMS = (number) => Linking.openURL(`sms:${number}`);

  return (
    <View>
      {contacts.map((c) => (
        <View key={c.id} style={styles.card}>
          <Text style={styles.name}>{c.name}</Text>
          <Text>{c.phone}</Text>
          <View style={styles.btnRow}>
            <Button title="Call" onPress={() => handleCall(c.phone)} />
            <Button title="SMS" onPress={() => handleSMS(c.phone)} />
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 12,
    margin: 8,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  btnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
});

export default ContactList;
