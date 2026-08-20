import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema";
import "dotenv/config";

// Creamos un "Pool" de conexiones para que la base de datos 
// pueda manejar múltiples peticiones al mismo tiempo de forma eficiente
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

// Inicializamos Drizzle pasándole la conexión y nuestro esquema de rutinas
export const db = drizzle(pool, { schema });