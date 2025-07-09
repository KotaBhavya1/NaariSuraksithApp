import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveContacts = async (contacts) => {
  try {
    await AsyncStorage.setItem('contacts', JSON.stringify(contacts));
  } catch (error) {
    console.log('Error saving contacts:', error);
  }
};

export const loadContacts = async () => {
  try {
    const data = await AsyncStorage.getItem('contacts');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log('Error loading contacts:', error);
    return [];
  }
};
