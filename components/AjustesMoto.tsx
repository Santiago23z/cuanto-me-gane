import type { Ajustes } from "@/lib/ganancia";
import { Campo } from "./Campo";
import type { AjustesTexto } from "./useAjustes";

type Props = {
  texto: AjustesTexto;
  onCambio: (campo: keyof Ajustes, valor: string) => void;
  onRestablecer: () => void;
};

export function AjustesMoto({ texto, onCambio, onRestablecer }: Props) {
  return (
    <details className="group border-y-2 border-tinta">
      <summary className="flex min-h-14 list-none items-center justify-between gap-4 font-vial text-2xl font-bold [&::-webkit-details-marker]:hidden">
        Ajustar mi moto
        <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0 group-open:rotate-180">
          <path d="M3 7l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="3" />
        </svg>
      </summary>
      <div className="pb-4">
        <Campo
          id="precio-galon"
          etiqueta="Precio del galón"
          ayuda="Referencia de gasolina corriente en Medellín, diciembre de 2026."
          tipo="pesos"
          valor={texto.precioGalon}
          onCambio={(v) => onCambio("precioGalon", v)}
        />
        <Campo
          id="km-galon"
          etiqueta="Kilómetros por galón"
          ayuda="Estimado para una moto de 125 cc en ciudad."
          tipo="decimal"
          unidad="km"
          valor={texto.kmPorGalon}
          onCambio={(v) => onCambio("kmPorGalon", v)}
        />
        <Campo
          id="desgaste-km"
          etiqueta="Desgaste por kilómetro"
          ayuda="Aceite y kit de arrastre. No incluye llantas ni arreglos."
          tipo="pesos"
          valor={texto.desgastePorKm}
          onCambio={(v) => onCambio("desgastePorKm", v)}
        />
        <button
          type="button"
          onClick={onRestablecer}
          className="mt-2 min-h-11 font-semibold underline decoration-2 underline-offset-4"
        >
          Volver a los valores iniciales
        </button>
      </div>
    </details>
  );
}
