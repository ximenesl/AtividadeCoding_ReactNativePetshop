import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import api from '../services/api';

export default function FormScreen({ route, navigation }) {
  const [name, setName] = useState('');
  const [breed, setBreed] = useState('');
  const [emergency, setEmergency] = useState(false);
  
  const petId = route.params?.petId;

  useEffect(() => {
    if (petId) {
      loadPet();
    }
  }, [petId]);

  const loadPet = async () => {
    try {
      const response = await api.get(`/pets/${petId}`);
      setName(response.data.name);
      setBreed(response.data.breed);
      setEmergency(response.data.emergency);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSave = async () => {
    const petData = { name, breed, emergency };
    
    try {
      if (petId) {
        await api.put(`/pets/${petId}`, petData);
      } else {
        await api.post('/pets', petData);
      }
      navigation.goBack();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome:</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
      
      <Text style={styles.label}>Raça/Espécie:</Text>
      <TextInput
        style={styles.input}
        value={breed}
        onChangeText={setBreed}
      />
      
      <View style={styles.switchContainer}>
        <Text style={styles.label}>Situação de Emergência?</Text>
        <Switch
          value={emergency}
          onValueChange={setEmergency}
        />
      </View>
      
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 20,
  },
  saveButton: {
    backgroundColor: '#2196F3',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
