// ============================================================
//  MODEL · Repositorios (capa de acceso a datos)
// ------------------------------------------------------------
//  Único punto que "habla" con la fuente de datos. Hoy lee del
//  seed en memoria; si se migrara a Supabase, SÓLO se cambiaría
//  el cuerpo de estas funciones (a queries async) sin tocar el
//  Controller ni la Vista. Eso es desacoplar el Model.
// ============================================================
import { repartidores, zonas, envios } from "./seed";
import type { Repartidor, Zona, Envio } from "./types";

export const RepartidorRepo = {
  getAll(): Repartidor[] {
    return repartidores;
  },
};

export const ZonaRepo = {
  getAll(): Zona[] {
    return zonas;
  },
  /** Busca una zona por su PK. */
  getById(id_zona: number): Zona | undefined {
    return zonas.find((z) => z.id_zona === id_zona);
  },
};

export const EnvioRepo = {
  getAll(): Envio[] {
    return envios;
  },
  /**
   * Devuelve los envíos cuya fecha_envio cae dentro del rango
   * [desde, hasta] inclusive. El filtrado por fecha es parte
   * del acceso a datos (en una BD real sería un WHERE BETWEEN).
   */
  getByRangoFechas(desde: string, hasta: string): Envio[] {
    return envios.filter(
      (e) => e.fecha_envio >= desde && e.fecha_envio <= hasta
    );
  },
};
