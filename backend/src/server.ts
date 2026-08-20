import express from "express";
import cors from "cors";
import { db } from "./db";
import { routines } from "./db/schema";
import { gt } from "drizzle-orm";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/ping", (req, res) => {
  res.json({ status: "ok", message: "¡El servidor de rutinas está corriendo perfectamente!" });
});

// --- RUTAS DE SINCRONIZACIÓN OFFLINE-FIRST ---

// 1. PULL (Tirar): El celular pide las rutinas nuevas
app.get("/api/sync/pull", async (req, res) => {
  try {
    const { lastPulledAt } = req.query;
    
    // Si el celular nos envía la fecha de su última conexión, buscamos solo lo más nuevo.
    // Si es su primera vez, le enviamos toda la base de datos.
    const query = lastPulledAt 
      ? db.select().from(routines).where(gt(routines.updatedAt, new Date(lastPulledAt as string)))
      : db.select().from(routines);
      
    const data = await query;
    res.json({ changes: data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al enviar los datos al celular" });
  }
});

// 2. PUSH (Empujar): El celular envía las rutinas creadas sin internet
app.post("/api/sync/push", async (req, res) => {
  try {
    const { changes } = req.body;
    
    if (changes && changes.length > 0) {
      for (const routine of changes) {
        // La función onConflictDoUpdate es la clave: 
        // Si el ID de la rutina ya existe, actualiza los datos. Si no existe, lo crea.
        await db.insert(routines).values({
          id: routine.id,
          name: routine.name,
          notes: routine.notes,
          createdAt: new Date(routine.createdAt),
          updatedAt: new Date(routine.updatedAt),
          deletedAt: routine.deletedAt ? new Date(routine.deletedAt) : null,
        }).onConflictDoUpdate({
          target: routines.id,
          set: {
            name: routine.name,
            notes: routine.notes,
            updatedAt: new Date(routine.updatedAt),
            deletedAt: routine.deletedAt ? new Date(routine.deletedAt) : null,
          }
        });
      }
    }
    res.json({ status: "ok" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al guardar los datos en PostgreSQL" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor encendido y escuchando en http://localhost:${PORT}`);
});