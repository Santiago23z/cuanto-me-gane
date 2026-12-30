# Day 4/30: ¿Cuánto me gané hoy de verdad?

*Delivery riders in Colombia type what came in today, their hours and their kilometers, and see what they really made per hour.*

Demo: https://cuanto-me-gane.vercel.app

## The problem

A delivery app shows what it paid you, not what you kept. Gas, wear on the motorcycle and lunch come out of your pocket. In the sample day, 95,000 pesos in 8 hours looks like 11,875 an hour, but 8,402 is what's left.

## Features

- See your real hourly pay, updated as you type. No sign-up.
- See your workday as a road: the striped part is the time you worked only to cover costs.
- Check every line of the math: gas, wear, other costs and what's left.
- Compare your hour with the hourly minimum wage of the current year.
- Set your own gas price, mileage and wear per kilometer. Only these settings are saved, in your browser.

## Where the numbers come from

All starting values can be changed.

| Value | Default | Source |
|---|---|---|
| Gallon of regular gas | 16,251 pesos | Reference price in Medellín, December 2026 |
| Mileage | 120 km per gallon | Estimate for a 125 cc motorcycle in the city. Sources vary a lot |
| Wear | 40 pesos per km | Estimate for oil and the chain kit only |
| Hourly minimum wage | 8,338 (2026), 9,180 (2027) | Monthly minimum divided by 210 hours |

The wear figure leaves out tires, repairs and insurance, because I didn't find a reliable cost per kilometer. The minimum wage comparison is rough too: an employee also gets benefits and a transport allowance.

## Design

The result is stamped on a yellow Colombian motorcycle plate, with "pesos por hora" where the city name would go. The type is Barlow Condensed and Overpass, which is based on highway signs. The animation is skipped when the device asks for reduced motion.

## Stack

Next.js 16, React 19, TypeScript and Tailwind CSS 4. No other runtime dependencies. The math lives in `lib/ganancia.ts`, with tests.

## Running it

```bash
npm install
npm run dev
npm test
```

Built with Claude Code as support.

---

# Día 4/30: ¿Cuánto me gané hoy de verdad?

*Escribe cuánto te entró hoy, tus horas y tus kilómetros, y mira cuánto te quedó de verdad por hora.*

## El problema

La app de domicilios muestra lo que te pagó, no lo que te quedó. La gasolina, el desgaste de la moto y el almuerzo salen de tu bolsillo. En el día de ejemplo, $95.000 en 8 horas parecen $11.875 por hora, pero quedan $8.402.

## Qué hace

- Muestra tu ganancia real por hora mientras escribes, sin registro.
- Dibuja la jornada como una vía: el tramo rayado es el tiempo que trabajaste solo para pagar gastos.
- Muestra toda la cuenta: gasolina, desgaste, otros gastos y lo que te quedó.
- Compara tu hora con la hora del salario mínimo del año.
- Puedes cambiar el precio del galón, el consumo y el desgaste. Solo eso se guarda, en tu navegador.

## De dónde salen los números

El galón es el precio de referencia en Medellín en diciembre de 2026. El consumo (120 km por galón) y el desgaste ($40 por km) son estimados, y el desgaste cubre solo aceite y kit de arrastre: no incluye llantas, arreglos ni seguro. La hora del mínimo es el salario mensual dividido entre 210 horas, sin prestaciones ni auxilio de transporte.

Hecho con Claude Code como apoyo.
