// ============================================================
//  VIEW · Helpers de presentación
// ------------------------------------------------------------
//  Formateo puro para la vista (moneda, peso). No lleva lógica
//  de negocio: sólo cómo se MUESTRAN los números.
// ============================================================

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatUSD(valor: number): string {
  return usd.format(valor);
}

export function formatKg(valor: number): string {
  // Sin decimales si es entero, con 1 decimal si no.
  return Number.isInteger(valor) ? `${valor} kg` : `${valor.toFixed(1)} kg`;
}
