import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, FlatList } from 'react-native';

const { obtenerRutinas } = require('../db/queries');

export default function HomeScreen({ navigation }: any) {
  const [rutinas, setRutinas] = useState<any[]>([]);

  useEffect(() => {
    const cargarDatos = async () => {
      const datos = await obtenerRutinas();
      setRutinas(datos);
    };
    cargarDatos();
  }, []);

  return (
    <View style={styles.container}>
      {/* Botón superior para ver el Dashboard */}
      <View style={{ marginBottom: 15 }}>
        <Button 
          title="Ver mi Progreso (Dashboard) 📈" 
          color="#28a745" 
          onPress={() => navigation.navigate('Dashboard')} 
        />
      </View>

      <Text style={styles.title}>Mis Rutinas 🏋️‍♂️</Text>
      
      <FlatList 
        data={rutinas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.nombre}</Text>
            <Button 
              title="Empezar a entrenar" 
              onPress={() => navigation.navigate('Entrenamiento', { rutinaId: item.id })} 
            />
          </View>
        )}
        ListEmptyComponent={<Text>No hay rutinas todavía.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, marginTop: 10 },
  card: { backgroundColor: 'white', padding: 15, borderRadius: 10, marginBottom: 15, elevation: 3 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#333' }
});