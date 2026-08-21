import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

// 1. TABLA PRINCIPAL: Las rutinas (ej: "Día de Pecho y Tríceps")
export const rutinas = sqliteTable('rutinas', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  nombre: text('nombre').notNull(),
  dia_semana: integer('dia_semana'), // 0 = Lunes, 1 = Martes, etc. (para la repetición semanal)
  creado_en: integer('creado_en', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
});

// 2. TABLA SECUNDARIA: Los ejercicios dentro de una rutina
export const ejercicios = sqliteTable('ejercicios', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  rutina_id: integer('rutina_id').notNull().references(() => rutinas.id, { onDelete: 'cascade' }),
  nombre: text('nombre').notNull(),
  bloque: text('bloque', { enum: ['Preparación', 'Fuerza'] }).notNull(), // <-- Tu campo simple
  orden: integer('orden').notNull(), // Para saber qué ejercicio va primero
});

// 3. TABLA DE DETALLE: Las series de cada ejercicio
export const series = sqliteTable('series', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  ejercicio_id: integer('ejercicio_id').notNull().references(() => ejercicios.id, { onDelete: 'cascade' }),
  numero_serie: integer('numero_serie').notNull(), // Serie 1, Serie 2, etc.
  repeticiones: integer('repeticiones').notNull(),
  peso: real('peso').notNull(), // Usamos 'real' por si usas mancuernas de 12.5 kg, por ejemplo
  completada: integer('completada', { mode: 'boolean' }).default(false), // Útil para ir marcando el progreso en vivo
});

// 4. TABLA DE CATÁLOGO: Tu "Mantenedor" de ejercicios
export const catalogoEjercicios = sqliteTable('catalogo_ejercicios', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  nombre: text('nombre').notNull().unique(), // 'unique' evita que agregues el mismo ejercicio dos veces
  bloque_predeterminado: text('bloque_predeterminado', { enum: ['Preparación', 'Fuerza'] }).notNull(),
});