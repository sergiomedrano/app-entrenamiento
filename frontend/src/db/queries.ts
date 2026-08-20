import { db } from './index'; // Asegúrate de que esta ruta apunte a tu archivo donde exportas 'db'
import { rutinas, ejercicios, series } from './schema';
import { eq } from 'drizzle-orm';

// 1. Función para guardar una rutina completa
export const crearRutinaDePrueba = async () => {
  // A. Insertamos la Rutina y pedimos que nos devuelva su ID generado
  const nuevaRutina = await db.insert(rutinas).values({
    nombre: 'Día 1: Pecho y Tríceps',
    dia_semana: 0, // Lunes
  }).returning({ id: rutinas.id });

  const rutinaId = nuevaRutina[0].id;

  // B. Insertamos un Ejercicio de Preparación
  const ejercicioPrep = await db.insert(ejercicios).values({
    rutina_id: rutinaId,
    nombre: 'Rotación de manguito rotador',
    bloque: 'Preparación',
    orden: 1,
  }).returning({ id: ejercicios.id });

  // C. Insertamos un Ejercicio de Fuerza
  const ejercicioFuerza = await db.insert(ejercicios).values({
    rutina_id: rutinaId,
    nombre: 'Press de Banca Plano',
    bloque: 'Fuerza',
    orden: 2,
  }).returning({ id: ejercicios.id });

  // D. Insertamos las Series de ese ejercicio de fuerza
  await db.insert(series).values([
    { ejercicio_id: ejercicioFuerza[0].id, numero_serie: 1, repeticiones: 12, peso: 40 },
    { ejercicio_id: ejercicioFuerza[0].id, numero_serie: 2, repeticiones: 10, peso: 50 },
    { ejercicio_id: ejercicioFuerza[0].id, numero_serie: 3, repeticiones: 8, peso: 60 },
  ]);

  return rutinaId;
};

// 2. Función para leer todas las rutinas guardadas
export const obtenerRutinas = async () => {
  return await db.select().from(rutinas);
};

export const obtenerRutinaConDetalle = async (rutinaId: number) => {
  // A. Buscamos todos los ejercicios que pertenecen a esta rutina
  const listaEjercicios = await db.select().from(ejercicios).where(eq(ejercicios.rutina_id, rutinaId));
  
  // B. Por cada ejercicio, buscamos sus series y las empaquetamos juntas
  const rutinaArmada = await Promise.all(
    listaEjercicios.map(async (ej) => {
      const listaSeries = await db.select().from(series).where(eq(series.ejercicio_id, ej.id));
      return { ...ej, seriesDetalle: listaSeries };
    })
  );
  
  return rutinaArmada; // Devuelve un arreglo de ejercicios, cada uno con sus series por dentro
};

// Función para cambiar el estado completada de una serie
export const actualizarEstadoSerie = async (serieId: number, estadoActual: boolean) => {
  await db.update(series)
    .set({ completada: !estadoActual }) // Cambiamos al valor contrario (true <-> false)
    .where(eq(series.id, serieId));
};

// Función para obtener un resumen de métricas de las series completadas
export const obtenerMetricasEntrenamiento = async () => {
  // Obtenemos todas las series que estén marcadas como completadas
  const seriesCompletadas = await db.select().from(series).where(eq(series.completada, true));

  let volumenTotalKg = 0;
  let totalRepeticiones = 0;
  let totalSeriesRealizadas = seriesCompletadas.length;

  seriesCompletadas.forEach((serie) => {
    volumenTotalKg += serie.peso * serie.repeticiones;
    totalRepeticiones += serie.repeticiones;
  });

  return {
    volumenTotalKg,
    totalRepeticiones,
    totalSeriesRealizadas,
  };
};