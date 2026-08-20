import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const { obtenerMetricasEntrenamiento } = require('../db/queries');

export default function DashboardScreen() {
  const [metricas, setMetricas] = useState({
    volumenTotalKg: 0,
    totalRepeticiones: 0,
    totalSeriesRealizadas: 0,
  });

  // Cada vez que entres a esta pantalla, recalculamos las métricas
  useEffect(() => {
    const cargarMetricas = async () => {
      const datos = await obtenerMetricasEntrenamiento();
      setMetricas(datos);
    };
    cargarMetricas();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Tu Progreso 📊</Text>
      <Text style={styles.subtitle}>Resumen acumulado de tus entrenamientos de fuerza</Text>

      {/* Tarjeta 1: Volumen Total */}
      <View style={styles.cardPrimary}>
        <Text style={styles.cardLabel}>Volumen Total Levantado</Text>
        <Text style={styles.cardValue}>{metricas.volumenTotalKg.toLocaleString()} kg</Text>
        <Text style={styles.cardHint}>Suma de (Peso × Reps) en tus series completadas</Text>
      </View>

      {/* Fila con dos tarjetas secundarias */}
      <View style={styles.row}>
        <View style={styles.cardSecondary}>
          <Text style={styles.cardLabelSmall}>Series Totales</Text>
          <Text style={styles.cardValueSmall}>{metricas.totalSeriesRealizadas}</Text>
        </View>

        <View style={styles.cardSecondary}>
          <Text style={styles.cardLabelSmall}>Repeticiones</Text>
          <Text style={styles.cardValueSmall}>{metricas.totalRepeticiones}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginTop: 20, color: '#222' },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 20 },
  cardPrimary: { backgroundColor: '#007BFF', padding: 20, borderRadius: 12, marginBottom: 20, elevation: 4 },
  cardLabel: { color: '#e0f0ff', fontSize: 16, marginBottom: 5 },
  cardValue: { color: 'white', fontSize: 32, fontWeight: 'bold', marginBottom: 5 },
  cardHint: { color: '#cce5ff', fontSize: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  cardSecondary: { backgroundColor: 'white', flex: 1, padding: 20, borderRadius: 12, marginHorizontal: 5, elevation: 2, alignItems: 'center' },
  cardLabelSmall: { color: '#666', fontSize: 14, marginBottom: 5 },
  cardValueSmall: { color: '#333', fontSize: 24, fontWeight: 'bold' }
});