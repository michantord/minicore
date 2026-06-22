// ============================================================
//  MODEL · Tipos del dominio
// ------------------------------------------------------------
//  En MVC, el Model define la FORMA de los datos y las reglas
//  del dominio. Aquí mapeamos 1:1 las 3 tablas del enunciado,
//  respetando sus PK / FK y tipos.
// ============================================================

/** Tabla: Repartidor */
export interface Repartidor {
  id_repartidor: number; // INT (PK)
  nombre: string; // VARCHAR
  email?: string; // VARCHAR (opcional)
}

/** Tabla: Zonas */
export interface Zona {
  id_zona: number; // INT (PK)
  nombre_zona: string; // VARCHAR (ej: Norte, Sur, Centro)
  tarifa_por_kg: number; // DECIMAL (USD por kg)
}

/** Tabla: Envios */
export interface Envio {
  id_envio: number; // INT (PK)
  id_repartidor: number; // INT (FK -> Repartidor)
  id_zona: number; // INT (FK -> Zonas)
  peso_kg: number; // DECIMAL
  fecha_envio: string; // DATE (ISO: "YYYY-MM-DD")
}

// ------------------------------------------------------------
//  Tipo de salida del cálculo (lo que consume la Vista).
//  No es una tabla: es el resultado que produce el Controller.
// ------------------------------------------------------------
export interface ResultadoRepartidor {
  id_repartidor: number;
  nombre: string;
  cantidad_envios: number;
  total_kg: number;
  /** Zona aplicada. Si el repartidor envió a varias zonas → "Varias". */
  zona: string;
  /** Tarifa/kg. Si hay varias zonas el costo se calcula por envío, por eso puede ser null. */
  tarifa_por_kg: number | null;
  costo_total: number;
}
