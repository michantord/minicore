# Guión del video — Mini Core MVC (React + TypeScript)

**Duración objetivo:** 6–8 min · **Herramienta:** Loom o YouTube
**Tip:** ten abiertos en pantalla (1) la app corriendo en el navegador
(`npm run dev`) y (2) el editor con la carpeta `src/` visible.

---

## 0:00 – 0:40 · Introducción

> "Hola, soy Michelle Reyes. En este video explico mi Mini Core: una aplicación
> que calcula el **costo total de envíos por repartidor** dentro de un rango de
> fechas, aplicando la tarifa por kilogramo según la zona de entrega.
> Lo construí con **React y TypeScript**, organizando el código con el
> **patrón MVC**: Model, View y Controller. El objetivo del ejercicio no es un
> CRUD, sino demostrar cómo se reparte la responsabilidad en esas tres capas."

🖥️ _En pantalla:_ la app abierta mostrando el formulario de fechas y la tabla.

---

## 0:40 – 2:00 · Demo en funcionamiento (lo que el profe quiere ver primero)

> "Primero la demuestro funcionando. Esta es la pantalla principal: un formulario
> con **Fecha Inicio** y **Fecha Fin**, y una tabla de resultados."

🖥️ _Haz esto en vivo:_
1. Muestra el rango por defecto **01/05/2025 – 31/05/2025** y la tabla.
2. Señala las columnas: Repartidor, Envíos, Total kg, Zona, Tarifa/kg, Costo Total.

> "Con el rango de mayo, **Andrés** hizo 5 envíos, 32 kg en zona Norte a $1.50
> el kilo: total **$48.00**. **Camila**, 3 envíos en zona Sur a $2.00:
> **$36.00**. **María** envió a **varias zonas**, por eso el cálculo se hace
> envío por envío y se suma. Y **Luis** no tuvo envíos en el período, así que
> aparece como **'No aplica'**."

3. Cambia el rango (por ejemplo a abril) y dale **Calcular costos** para mostrar
   que los resultados cambian (Luis aparece con su envío de abril).

> "Al cambiar el rango, el cálculo se rehace al instante. Ahora veamos cómo está
> programado esto con MVC."

---

## 2:00 – 5:30 · Recorrido por el código (Model → Controller → View)

🖥️ _En pantalla:_ el editor, abre la carpeta `src/` para mostrar la estructura:

```
src/
├── models/        ← MODEL
├── controllers/   ← CONTROLLER
├── views/         ← VIEW
└── App.tsx        ← une las 3 capas
```

> "Separé el proyecto en tres carpetas que son justamente las tres letras de MVC."

### MODEL (≈1 min) — `src/models/`
Abre `types.ts`, `seed.ts` y `repositories.ts`.

> "El **Model** es la forma de los datos y de dónde salen.
> En `types.ts` definí las **3 tablas** del enunciado como interfaces:
> Repartidor, Zona y Envío, con sus llaves primarias y foráneas.
> En `seed.ts` están los **datos semilla** — esto hace de base de datos, porque
> el enunciado permite seed data y no pide CRUD.
> Y en `repositories.ts` está el **acceso a datos**: por ejemplo
> `getByRangoFechas`, que filtra los envíos por fecha. Este es el único lugar
> que toca los datos; si mañana conectara una base real como Supabase, solo
> cambiaría aquí."

### CONTROLLER (≈1.5 min) — `src/controllers/envioController.ts`
Abre `envioController.ts` y muestra la función `calcularCostosPorRepartidor`.

> "El **Controller** es el corazón del ejercicio: la lógica de negocio.
> La función `calcularCostosPorRepartidor` recibe el rango de fechas, le pide al
> Model los envíos de ese rango y los repartidores, y aplica la regla:
> **por cada envío, peso por la tarifa de su zona**, y se suma todo por
> repartidor."

🖥️ Señala el bucle:
```ts
costoTotal += envio.peso_kg * tarifa; // peso × tarifa de SU zona
```

> "Si un repartidor envió a varias zonas, igual se calcula por envío y luego se
> suma — por eso María muestra 'Varias'. Y los repartidores sin envíos salen en
> cero o 'No aplica'. Importante: este archivo **no sabe nada de React ni de
> HTML**; es lógica pura, fácil de leer y de probar."

### VIEW (≈1 min) — `src/views/`
Abre `RangoFechasForm.tsx` y `ResultadosTabla.tsx`.

> "La **View** solo muestra. `RangoFechasForm` captura las dos fechas y avisa
> hacia arriba; no calcula nada. `ResultadosTabla` recibe el resultado **ya
> calculado** por el Controller y solo lo pinta. La vista no conoce las reglas
> de negocio."

---

## 5:30 – 6:30 · Cómo se conecta todo + cierre

🖥️ Abre `App.tsx`.

> "`App.tsx` une las tres capas y es el flujo MVC completo:
> 1. La **Vista** captura el rango de fechas.
> 2. App llama al **Controller**.
> 3. El **Controller** pide datos al **Model** y aplica la regla.
> 4. La **Vista** muestra el resultado.
>
> Esa es la idea central de MVC: cada capa tiene una sola responsabilidad y un
> cambio en una no obliga a tocar las otras. El repositorio está en GitHub y el
> proyecto está deployado; los links están en la descripción. ¡Gracias!"

---

### Checklist antes de grabar
- [ ] `npm run dev` corriendo y la app abierta en el navegador.
- [ ] Editor con `src/` visible y los archivos clave en pestañas.
- [ ] Probar el cambio de rango de fechas una vez antes de grabar.
- [ ] Audio: micrófono probado.
- [ ] Al subir: marcar el video como **público** (o "no listado" en YouTube).
