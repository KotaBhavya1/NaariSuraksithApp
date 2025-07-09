import React from 'react';
import { Text, TouchableOpacity, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function GradientButton({ text, onPress, style, textColor, gradient = true }) {
  return (
    <TouchableOpacity onPress={onPress} style={style}>
      {gradient ? (
        <LinearGradient
          colors={['#e91e63', '#f06292']}
          style={styles.button}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={[styles.text, { color: textColor || '#fff' }]}>{text}</Text>
        </LinearGradient>
      ) : (
        <View style={styles.button}>
          <Text style={[styles.text, { color: textColor || '#000' }]}>{text}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
  },
});
