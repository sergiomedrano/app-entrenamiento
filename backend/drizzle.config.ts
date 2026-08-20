import { defineConfig } from "drizzle-kit";
import "dotenv/config";

export default defineConfig({
  schema: "./src/db/schema.ts", // Dónde está tu código
  out: "./drizzle",             // Dónde guardará los archivos de migración
  dialect: "postgresql",        // El tipo de base de datos
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});