// ============================================================
//  MODEL · Seed data (simula la base de datos)
// ------------------------------------------------------------
//  El enunciado permite que los datos vivan como SEED DATA y no
//  pide CRUD. Por eso estas 3 constantes hacen las veces de las
//  3 tablas de una BD relacional. Si mañana se conectara a
//  Supabase/PostgreSQL, sólo cambiaría el repositorio (data
//  access), no el resto de la app.
// ============================================================
import type { Repartidor, Zona, Envio } from "./types";

// --- Tabla: Zonas -------------------------------------------
export const zonas: Zona[] = [
  { id_zona: 1, nombre_zona: "Norte", tarifa_por_kg: 1.5 },
  { id_zona: 2, nombre_zona: "Sur", tarifa_por_kg: 2.0 },
  { id_zona: 3, nombre_zona: "Centro", tarifa_por_kg: 1.0 },
];

// --- Tabla: Repartidor --------------------------------------
export const repartidores: Repartidor[] = [
  { id_repartidor: 1, nombre: "Andrés", email: "andres@logistica.com" },
  { id_repartidor: 2, nombre: "Camila", email: "camila@logistica.com" },
  { id_repartidor: 3, nombre: "Luis", email: "luis@logistica.com" },
  { id_repartidor: 4, nombre: "María", email: "maria@logistica.com" },
];

// --- Tabla: Envios ------------------------------------------
//  Datos pensados para que el rango 2025-05-01 → 2025-05-31
//  reproduzca aprox. el ejemplo del enunciado:
//    Andrés → 5 envíos, 32 kg, zona Norte ($1.50) = $48.00
//    Camila → 3 envíos, 18 kg, zona Sur   ($2.00) = $36.00
//    Luis   → 0 envíos en el período      = No aplica
//  María lleva envíos en VARIAS zonas para demostrar ese caso.
export const envios: Envio[] = [
  // Andrés — todo zona Norte, mayo 2025
  { id_envio: 1, id_repartidor: 1, id_zona: 1, peso_kg: 8, fecha_envio: "2025-05-03" },
  { id_envio: 2, id_repartidor: 1, id_zona: 1, peso_kg: 6, fecha_envio: "2025-05-09" },
  { id_envio: 3, id_repartidor: 1, id_zona: 1, peso_kg: 7, fecha_envio: "2025-05-15" },
  { id_envio: 4, id_repartidor: 1, id_zona: 1, peso_kg: 5, fecha_envio: "2025-05-22" },
  { id_envio: 5, id_repartidor: 1, id_zona: 1, peso_kg: 6, fecha_envio: "2025-05-28" },

  // Camila — todo zona Sur, mayo 2025
  { id_envio: 6, id_repartidor: 2, id_zona: 2, peso_kg: 7, fecha_envio: "2025-05-05" },
  { id_envio: 7, id_repartidor: 2, id_zona: 2, peso_kg: 5, fecha_envio: "2025-05-14" },
  { id_envio: 8, id_repartidor: 2, id_zona: 2, peso_kg: 6, fecha_envio: "2025-05-25" },

  // Luis — sólo tiene un envío FUERA del rango de mayo (para verlo en $0 / No aplica)
  { id_envio: 9, id_repartidor: 3, id_zona: 3, peso_kg: 10, fecha_envio: "2025-04-20" },

  // María — varias zonas en mayo (demuestra cálculo por envío)
  { id_envio: 10, id_repartidor: 4, id_zona: 1, peso_kg: 4, fecha_envio: "2025-05-08" }, // Norte 1.5
  { id_envio: 11, id_repartidor: 4, id_zona: 2, peso_kg: 3, fecha_envio: "2025-05-18" }, // Sur 2.0
  { id_envio: 12, id_repartidor: 4, id_zona: 3, peso_kg: 9, fecha_envio: "2025-05-27" }, // Centro 1.0
];
