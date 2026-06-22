// ============================================================
//  APP · Punto de unión de las capas (vista principal única)
// ------------------------------------------------------------
//  Flujo MVC:
//   1. VIEW (RangoFechasForm) captura el rango de fechas.
//   2. App llama al CONTROLLER (calcularCostosPorRepartidor).
//   3. El Controller pide datos al MODEL y aplica las reglas.
//   4. VIEW (ResultadosTabla) muestra el resultado.
// ============================================================
import { useState } from "react";
import { calcularCostosPorRepartidor } from "./controllers/envioController";
import type { ResultadoRepartidor } from "./models/types";
import { RangoFechasForm } from "./views/RangoFechasForm";
import { ResultadosTabla } from "./views/ResultadosTabla";

// Rango inicial: el ejemplo del enunciado (mayo 2025).
const DESDE_INICIAL = "2025-05-01";
const HASTA_INICIAL = "2025-05-31";

export function App() {
  const [rango, setRango] = useState({
    desde: DESDE_INICIAL,
    hasta: HASTA_INICIAL,
  });

  // El Controller produce el resultado a partir del rango actual.
  const [resultados, setResultados] = useState<ResultadoRepartidor[]>(() =>
    calcularCostosPorRepartidor(DESDE_INICIAL, HASTA_INICIAL)
  );

  function handleConsultar(desde: string, hasta: string) {
    setRango({ desde, hasta });
    setResultados(calcularCostosPorRepartidor(desde, hasta));
  }

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Costo de envíos por repartidor
        </h1>
        <p className="mt-1 text-slate-500">
          Mini Core · Patrón MVC con React + TypeScript. Filtra por rango de
          fechas y calcula{" "}
          <span className="font-medium text-slate-600">
            peso × tarifa de la zona
          </span>{" "}
          por cada envío.
        </p>
      </header>

      <section className="mb-8">
        <RangoFechasForm
          desde={rango.desde}
          hasta={rango.hasta}
          onConsultar={handleConsultar}
        />
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">
          Resultados · {rango.desde} a {rango.hasta}
        </h2>
        <ResultadosTabla resultados={resultados} />
      </section>
    </main>
  );
}
