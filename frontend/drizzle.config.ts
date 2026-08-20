import type { Config } from 'drizzle-kit';

export default {
  schema: './src/db/schema.ts', // Asegúrate de que esta ruta apunte correctamente a tu archivo de esquema
  out: './drizzle/migrations', // La carpeta donde se guardarán los archivos SQL
  driver: 'expo',              // Usamos 'driver' en lugar de 'dialect'
} satisfies Config;