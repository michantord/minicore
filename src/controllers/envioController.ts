// ============================================================
//  CONTROLLER · Lógica de negocio (el "core" del ejercicio)
// ------------------------------------------------------------
//  El Controller orquesta: pide datos al Model, aplica las
//  reglas del problema (filtrar por fechas + calcular costo por
//  repartidor) y entrega un resultado limpio a la Vista. NO
//  sabe de React ni de HTML: es lógica pura y testeable.
// ============================================================
import { EnvioRepo, RepartidorRepo, ZonaRepo } from "../models/repositories";
import type { ResultadoRepartidor } from "../models/types";

/**
 * Calcula el costo total de envíos por repartidor dentro de un
 * rango de fechas.
 *
 * Regla (enunciado 3.1):
 *   Por cada envío:   peso_kg × tarifa_por_kg (de la zona del envío)
 *   Costo repartidor: suma de esos productos en el período.
 *
 * Si un repartidor envió a varias zonas, el cálculo sigue siendo
 * por envío (cada uno con la tarifa de SU zona) y luego se suma.
 *
 * @param desde fecha inicio ISO "YYYY-MM-DD"
 * @param hasta fecha fin   ISO "YYYY-MM-DD"
 * @param incluirSinEnvios  si true, muestra repartidores sin envíos
 *                          con costo $0 ("No aplica"); si false, se omiten.
 */
export function calcularCostosPorRepartidor(
  desde: string,
  hasta: string,
  incluirSinEnvios = true
): ResultadoRepartidor[] {
  // 1) Model: traer datos
  const enviosEnRango = EnvioRepo.getByRangoFechas(desde, hasta);
  const repartidores = RepartidorRepo.getAll();

  // 2) Reglas de negocio: agregar por repartidor
  const resultados = repartidores.map<ResultadoRepartidor>((r) => {
    const sus = enviosEnRango.filter(
      (e) => e.id_repartidor === r.id_repartidor
    );

    let totalKg = 0;
    let costoTotal = 0;
    const zonasUsadas = new Set<number>();

    for (const envio of sus) {
      const zona = ZonaRepo.getById(envio.id_zona);
      const tarifa = zona?.tarifa_por_kg ?? 0;

      totalKg += envio.peso_kg;
      costoTotal += envio.peso_kg * tarifa; // peso × tarifa de SU zona
      zonasUsadas.add(envio.id_zona);
    }

    // Resolver columnas "Zona" y "Tarifa/kg" para la vista:
    //  - 1 zona  → nombre de la zona y su tarifa
    //  - >1 zona → "Varias" y tarifa null (el costo ya se calculó por envío)
    //  - 0 zonas → "—"
    let zonaLabel = "—";
    let tarifa: number | null = null;
    if (zonasUsadas.size === 1) {
      const z = ZonaRepo.getById([...zonasUsadas][0]);
      zonaLabel = z?.nombre_zona ?? "—";
      tarifa = z?.tarifa_por_kg ?? null;
    } else if (zonasUsadas.size > 1) {
      zonaLabel = "Varias";
    }

    return {
      id_repartidor: r.id_repartidor,
      nombre: r.nombre,
      cantidad_envios: sus.length,
      total_kg: totalKg,
      zona: zonaLabel,
      tarifa_por_kg: tarifa,
      costo_total: costoTotal,
    };
  });

  // 3) Repartidores sin envíos: omitir o mostrar en $0 (configurable)
  const visibles = incluirSinEnvios
    ? resultados
    : resultados.filter((r) => r.cantidad_envios > 0);

  // Orden descendente por costo (los más relevantes arriba)
  return visibles.sort((a, b) => b.costo_total - a.costo_total);
}
