import { pgTable, uuid, varchar, timestamp, text } from "drizzle-orm/pg-core";

// Tabla para guardar las rutinas de gimnasio
export const routines = pgTable("routines", {
  // Usamos UUID en lugar de números (1, 2, 3) para que tu celular pueda 
  // crear IDs únicos sin internet y no choquen con los del servidor.
  id: uuid("id").primaryKey().defaultRandom(),
  
  name: varchar("name", { length: 255 }).notNull(), // Ej: "Día de Piernas"
  notes: text("notes"),                             // Notas de tu entrenamiento
  
  // --- CAMPOS CLAVE PARA LA SINCRONIZACIÓN OFFLINE-FIRST ---
  
  createdAt: timestamp("created_at").defaultNow().notNull(),
  
  // updatedAt nos dirá qué versión es más reciente si hay conflicto entre el celular y la nube
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  
  // No borramos la rutina físicamente, solo marcamos cuándo se "borró". 
  // Así el celular le puede avisar a la base de datos que elimine ese registro.
  deletedAt: timestamp("deleted_at"), 
});