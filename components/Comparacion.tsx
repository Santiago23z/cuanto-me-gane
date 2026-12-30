import { useSyncExternalStore } from "react";
import { pesos } from "@/lib/formato";
import { minimoPorHora } from "@/lib/ganancia";

const sinCambios = () => () => {};
const anioActual = () => new Date().getFullYear();

export function Comparacion({ netoPorHora }: { netoPorHora: number }) {
  // La fecha solo se lee en el celular: en el servidor quedaría fija la del despliegue.
  const anio = useSyncExternalStore(sinCambios, anioActual, () => null);
  const minimo = anio === null ? null : minimoPorHora(anio);
  if (minimo === null) return null;

  const diferencia = netoPorHora - minimo;
  return (
    <section>
      <p className="text-lg leading-snug font-semibold text-pretty">
        {diferencia === 0
          ? "Tu hora quedó igual a"
          : `Tu hora quedó ${pesos(Math.abs(diferencia))} por ${diferencia > 0 ? "encima" : "debajo"} de`}{" "}
        la hora del salario mínimo de {anio}, que es de {pesos(minimo)}.
      </p>
      <p className="mt-1.5 text-tenue">
        La comparación se queda corta: un empleado con el mínimo recibe además prestaciones y auxilio de transporte.
      </p>
    </section>
  );
}
