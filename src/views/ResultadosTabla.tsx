// ============================================================
//  VIEW · Tabla de resultados
// ------------------------------------------------------------
//  Recibe ya calculado el resultado del Controller y sólo lo
//  PINTA. No conoce las reglas de negocio.
// ============================================================
import type { ResultadoRepartidor } from "../models/types";
import { formatKg, formatUSD } from "./format";

interface Props {
  resultados: ResultadoRepartidor[];
}

export function ResultadosTabla({ resultados }: Props) {
  const totalGeneral = resultados.reduce((acc, r) => acc + r.costo_total, 0);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-slate-50 text-sm text-slate-500">
            <th className="px-4 py-3 font-semibold">Repartidor</th>
            <th className="px-4 py-3 text-center font-semibold">Envíos</th>
            <th className="px-4 py-3 text-right font-semibold">Total kg</th>
            <th className="px-4 py-3 font-semibold">Zona</th>
            <th className="px-4 py-3 text-right font-semibold">Tarifa/kg</th>
            <th className="px-4 py-3 text-right font-semibold">Costo Total</th>
          </tr>
        </thead>
        <tbody>
          {resultados.map((r) => {
            const sinEnvios = r.cantidad_envios === 0;
            return (
              <tr
                key={r.id_repartidor}
                className={`border-t border-slate-100 text-slate-700 ${
                  sinEnvios ? "text-slate-400" : ""
                }`}
              >
                <td className="px-4 py-3 font-medium">{r.nombre}</td>
                <td className="px-4 py-3 text-center">{r.cantidad_envios}</td>
                <td className="px-4 py-3 text-right">
                  {sinEnvios ? "—" : formatKg(r.total_kg)}
                </td>
                <td className="px-4 py-3">{r.zona}</td>
                <td className="px-4 py-3 text-right">
                  {r.tarifa_por_kg === null ? "—" : formatUSD(r.tarifa_por_kg)}
                </td>
                <td className="px-4 py-3 text-right font-semibold">
                  {sinEnvios ? (
                    <span className="font-normal italic">No aplica</span>
                  ) : (
                    formatUSD(r.costo_total)
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-slate-200 bg-slate-50 text-slate-800">
            <td className="px-4 py-3 font-semibold" colSpan={5}>
              Total general del período
            </td>
            <td className="px-4 py-3 text-right font-bold text-indigo-700">
              {formatUSD(totalGeneral)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
