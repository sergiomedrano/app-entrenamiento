import { openDatabaseSync } from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";
import * as schema from "./schema";

// Expo creará este archivo 'entrenamiento.db' en el almacenamiento interno de tu app.
// Nadie más puede acceder a él, tus datos están seguros localmente.
const expoDb = openDatabaseSync("entrenamiento.db");

// Conectamos Drizzle a nuestra base de datos SQLite
export const db = drizzle(expoDb, { schema });