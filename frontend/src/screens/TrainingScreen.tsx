import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const { obtenerRutinaConDetalle, actualizarEstadoSerie } = require('../db/queries');

export default function TrainingScreen({ route }: any) {
  const { rutinaId } = route.params;
  const [ejercicios, setEjercicios] = useState<any[]>([]);

  // Función para cargar los datos desde la BD
  const cargarRutina = async () => {
    const datos = await obtenerRutinaConDetalle(rutinaId);
    setEjercicios(datos);
  };

  useEffect(() => {
    cargarRutina();
  }, [rutinaId]);

  // Función que se ejecuta al presionar el check de una serie
  const toggleSerie = async (serieId: number, estadoActual: boolean) => {
    // 1. Actualizamos en la base de datos local
    await actualizarEstadoSerie(serieId, estadoActual);
    // 2. Recargamos la rutina para refrescar la pantalla al instante
    await cargarRutina();
  };

  return (
    <ScrollView style={styles.container}>
      {ejercicios.map((ej) => (
        <View key={ej.id} style={styles.exerciseCard}>
          <View style={styles.exerciseHeader}>
            <Text style={styles.exerciseName}>{ej.nombre}</Text>
            <Text style={styles.blockTag}>{ej.bloque}</Text>
          </View>

          {/* Encabezados de la tabla de series */}
          <View style={styles.row}>
            <Text style={styles.col}>Serie</Text>
            <Text style={styles.col}>Reps</Text>
            <Text style={styles.col}>Peso (kg)</Text>
            <Text style={styles.col}>Check</Text>
          </View>

          {/* Listado de las series */}
          {ej.seriesDetalle.map((serie: any) => (
            <View key={serie.id} style={styles.row}>
              <Text style={styles.col}>{serie.numero_serie}</Text>
              <Text style={styles.col}>{serie.repeticiones}</Text>
              <Text style={styles.col}>{serie.peso}</Text>
              
              {/* Botón interactivo conectado a la base de datos */}
              <TouchableOpacity 
                style={styles.checkbox} 
                onPress={() => toggleSerie(serie.id, serie.completada)}
              >
                <Text style={{ fontSize: 18 }}>{serie.completada ? '✅' : '⬜'}</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      ))}
      <View style={{ height: 40 }} /> 
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#f5f5f5' },
  exerciseCard: { backgroundColor: 'white', padding: 15, borderRadius: 10, marginBottom: 15, elevation: 2 },
  exerciseHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  exerciseName: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  blockTag: { backgroundColor: '#e0e0e0', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 5, fontSize: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, borderBottomWidth: 1, borderBottomColor: '#eee', paddingBottom: 5 },
  col: { flex: 1, textAlign: 'center', fontSize: 16 },
  checkbox: { flex: 1, alignItems: 'center', padding: 5 }
});