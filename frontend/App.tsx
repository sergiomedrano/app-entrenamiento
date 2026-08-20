import { StatusBar } from 'expo-status-bar';
import { View, Text, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// 1. EL PARCHE (Se mantiene invicto)
declare const global: any;
if (typeof global.DOMException === 'undefined') {
  global.DOMException = class DOMException extends Error {
    constructor(message?: string, name?: string) {
      super(message);
      this.name = name || 'DOMException';
    }
  };
}

// 2. BASE DE DATOS
const { useMigrations } = require('drizzle-orm/expo-sqlite/migrator');
const { db } = require('./src/db');
const migrationsModule = require('./drizzle/migrations/migrations');
const migrations = migrationsModule.default || migrationsModule;

// 3. IMPORTAMOS LAS PANTALLAS
import HomeScreen from './src/screens/HomeScreen';
import TrainingScreen from './src/screens/TrainingScreen';
import DashboardScreen from './src/screens/DashboardScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const { success, error } = useMigrations(db, migrations);

  // Pantallas de carga y error de base de datos
  if (error) return <View style={{flex: 1, justifyContent: 'center', padding: 20}}><Text style={{color: 'red'}}>Error BD: {error.message}</Text></View>;
  if (!success) return <View style={{flex: 1, justifyContent: 'center'}}><ActivityIndicator size="large" /><Text style={{textAlign: 'center'}}>Iniciando sistema...</Text></View>;

  // Si la BD cargó, mostramos la aplicación
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Inicio">
        <Stack.Screen name="Inicio" component={HomeScreen} options={{ title: 'Mi Gimnasio' }} />
        <Stack.Screen name="Entrenamiento" component={TrainingScreen} options={{ title: 'Entrenando', headerShown: false }} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Dashboard de Progreso' }} />
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}