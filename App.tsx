import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [name, setName] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const handleGreet = () => {
    if (name.trim() === '') {
      setMessage('Por favor, introduce tu nombre');
    } else {
      setMessage(`Hola, ${name}!`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Saludador Expo</Text>

        <TextInput
          style={styles.input}
          placeholder="Escribe tu nombre"
          placeholderTextColor="#999"
          value={name}
          onChangeText={setName}
        />

        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed
          ]}
          onPress={handleGreet}
        >
          <Text style={styles.buttonText}>Saludar</Text>
        </Pressable>

        {message !== '' && (
          <View style={styles.messageContainer}>
            <Text style={styles.message}>{message}</Text>
          </View>
        )}
      </View>

      <StatusBar style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 40,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#4a90e2',
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#4a90e2',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonPressed: {
    backgroundColor: '#357abd',
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  messageContainer: {
    width: '100%',
    padding: 15,
    backgroundColor: '#16213e',
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#4a90e2',
  },
  message: {
    color: '#ffffff',
    fontSize: 18,
    textAlign: 'center',
  },
});
