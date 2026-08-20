import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const routines = sqliteTable("routines", {
  // En SQLite los UUID se guardan como texto
  id: text("id").primaryKey(),
  
  name: text("name").notNull(),
  notes: text("notes"),
  
  // Las fechas también las guardaremos como texto (formato ISO) por simplicidad
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
  deletedAt: text("deleted_at"),

  // --- EL SECRETO DEL OFFLINE-FIRST ---
  // Este campo es exclusivo de tu celular. Si es 'true' (1), significa que esta
  // rutina se creó o editó sin internet y necesitamos enviarla al servidor.
  isDirty: integer("is_dirty", { mode: "boolean" }).default(true).notNull(),
});