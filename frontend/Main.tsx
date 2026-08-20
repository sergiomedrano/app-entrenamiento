import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { useMigrations } from 'drizzle-orm/expo-sqlite/migrator';
import { db } from './src/db';

// Importamos las instrucciones de construcción que generaste antes
import migrations from './drizzle/migrations';

export default function App() {
  // Este "Hook" ejecuta los archivos .sql automáticamente.
  // Nos avisa si tuvo éxito (success) o si hubo un problema (error).
  const { success, error } = useMigrations(db, migrations);

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Error al crear la base de datos:</Text>
        <Text>{error.message}</Text>
      </View>
    );
  }

  if (!success) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loadingText}>Construyendo tu base de datos de entrenamiento...</Text>
      </View>
    );
  }

  // Si llegamos aquí, ¡la base de datos existe y está lista para usarse!
  return (
    <View style={styles.container}>
      <Text style={styles.title}>¡Base de datos local lista! 🏋️‍♂️</Text>
      <Text style={styles.subtitle}>Tus rutinas se guardarán en este dispositivo, con o sin internet.</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
  },
  errorText: {
    fontSize: 18,
    color: 'red',
    fontWeight: 'bold',
  },
});