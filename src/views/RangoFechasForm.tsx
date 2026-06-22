// ============================================================
//  VIEW · Formulario de rango de fechas
// ------------------------------------------------------------
//  Sólo captura input del usuario y lo notifica hacia arriba.
//  No calcula nada: esa responsabilidad es del Controller.
// ============================================================
import { useState, type FormEvent } from "react";

interface Props {
  desde: string;
  hasta: string;
  onConsultar: (desde: string, hasta: string) => void;
}

export function RangoFechasForm({ desde, hasta, onConsultar }: Props) {
  const [inicio, setInicio] = useState(desde);
  const [fin, setFin] = useState(hasta);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!inicio || !fin) {
      setError("Selecciona ambas fechas.");
      return;
    }
    if (inicio > fin) {
      setError("La fecha de inicio no puede ser mayor que la de fin.");
      return;
    }
    setError(null);
    onConsultar(inicio, fin);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-wrap items-end gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="desde" className="text-sm font-medium text-slate-600">
          Fecha Inicio
        </label>
        <input
          id="desde"
          type="date"
          value={inicio}
          onChange={(e) => setInicio(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="hasta" className="text-sm font-medium text-slate-600">
          Fecha Fin
        </label>
        <input
          id="hasta"
          type="date"
          value={fin}
          onChange={(e) => setFin(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        />
      </div>

      <button
        type="submit"
        className="rounded-lg bg-indigo-600 px-5 py-2.5 font-medium text-white transition hover:bg-indigo-700 active:scale-95"
      >
        Calcular costos
      </button>

      {error && (
        <p className="w-full text-sm font-medium text-red-600">{error}</p>
      )}
    </form>
  );
}
