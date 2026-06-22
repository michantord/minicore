# Mini Core MVC · Costo de envíos por repartidor

Mini aplicación que demuestra el **patrón MVC** ante un problema concreto de
logística: **calcular el costo total de envíos por repartidor** dentro de un
rango de fechas, aplicando la **tarifa por kg** según la zona de entrega.

El objetivo no es un CRUD ni instalar un framework, sino mostrar cómo se
organiza la responsabilidad en **Model · View · Controller**.

- **MVC utilizado:** patrón MVC implementado en **React + TypeScript** (capas
  separadas en `models/`, `controllers/` y `views/`).
- 🎥 **Video explicativo:** _<!-- PEGAR LINK DE LOOM/YOUTUBE AQUÍ -->_
- 🌐 **Proyecto deployado:** _<!-- PEGAR LINK DE VERCEL AQUÍ -->_

## Stack

| Capa       | Tecnología                          |
| ---------- | ----------------------------------- |
| UI         | React 19 + TypeScript               |
| Bundler    | Vite                                |
| Estilos    | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Datos      | Seed data en memoria (sin BD)       |

> No usa base de datos: el enunciado permite **seed data** y no pide CRUD.
> Las 3 "tablas" viven en `src/models/seed.ts`. La capa de acceso a datos
> (`repositories.ts`) está aislada, así que migrar a Supabase/PostgreSQL sólo
> implicaría cambiar esos repositorios a queries `async`, sin tocar Controller
> ni Vista.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre la URL que imprime Vite (por defecto http://localhost:5173).

## Estructura — el MVC explícito

```
src/
├── models/                  # MODEL · datos y forma del dominio
│   ├── types.ts             #   Interfaces de las 3 tablas + resultado
│   ├── seed.ts              #   "Base de datos" (datos semilla)
│   └── repositories.ts      #   Acceso a datos (único punto que lee los datos)
│
├── controllers/             # CONTROLLER · lógica de negocio (el core)
│   └── envioController.ts    #   Filtra por fechas y calcula el costo
│
├── views/                   # VIEW · presentación (sólo pinta)
│   ├── RangoFechasForm.tsx  #   Formulario Fecha Inicio / Fecha Fin
│   ├── ResultadosTabla.tsx  #   Tabla de resultados
│   └── format.ts            #   Helpers de formato (moneda, kg)
│
└── App.tsx                  # Une las 3 capas (vista principal única)
```

## Flujo de una consulta

1. **View** (`RangoFechasForm`) captura `Fecha Inicio` y `Fecha Fin`.
2. **App** invoca al **Controller** `calcularCostosPorRepartidor(desde, hasta)`.
3. **Controller** pide los datos al **Model** (repositorios) y aplica la regla:
   por cada envío `peso_kg × tarifa_por_kg` de su zona, sumado por repartidor.
4. **View** (`ResultadosTabla`) muestra el resultado.

## La regla de cálculo (enunciado 3.1)

Para cada repartidor, dentro del rango de fechas:

```
costo_total = Σ (peso_kg × tarifa_por_kg de la zona del envío)
```

- Si un repartidor envió a **varias zonas**, el cálculo sigue siendo por envío
  (cada uno con la tarifa de su zona) y luego se suma. En la tabla la zona se
  muestra como **"Varias"**.
- Repartidores **sin envíos** en el período se muestran con costo **$0.00 /
  "No aplica"** (configurable en el Controller con `incluirSinEnvios`).

## Dato de ejemplo

El rango inicial es **2025-05-01 → 2025-05-31** y reproduce el ejemplo del
enunciado: Andrés (Norte, $48.00), Camila (Sur, $36.00), Luis (sin envíos →
No aplica) y María (varias zonas, para ilustrar ese caso).
