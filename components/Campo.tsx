import type { ChangeEvent } from "react";
import { posicionCursor, textoDecimal, textoPesos } from "@/lib/entrada";

type Props = {
  id: string;
  etiqueta: string;
  ayuda?: string;
  error?: string;
  tipo: "pesos" | "decimal";
  unidad?: string;
  valor: string;
  /** Al tocar el campo selecciona todo, para reemplazarlo de una. */
  seleccionar?: boolean;
  onCambio: (valor: string) => void;
};

export function Campo({ id, etiqueta, ayuda, error, tipo, unidad, valor, seleccionar, onCambio }: Props) {
  const nota = error ?? ayuda;

  function cambiar(e: ChangeEvent<HTMLInputElement>) {
    const input = e.currentTarget;
    if (tipo === "decimal") return onCambio(textoDecimal(input.value));

    // Al agregar puntos el navegador manda el cursor al final: se devuelve a la misma cifra.
    const cursor = input.selectionStart ?? input.value.length;
    const cifras = input.value.slice(0, cursor).replace(/\D/g, "").length;
    const nuevo = textoPesos(input.value);
    input.value = nuevo;
    const lugar = posicionCursor(nuevo, cifras);
    input.setSelectionRange(lugar, lugar);
    onCambio(nuevo);
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_8.5rem] items-center gap-3 py-2.5 sm:grid-cols-[minmax(0,1fr)_11rem]">
      <div className="leading-snug">
        <label htmlFor={id} className="block font-semibold">
          {etiqueta}
        </label>
        {nota && (
          <p
            id={`${id}-nota`}
            className={error ? "mt-0.5 bg-tinta px-1.5 py-0.5 font-semibold text-placa" : "text-[0.9375rem] text-tenue"}
          >
            {nota}
          </p>
        )}
      </div>
      <div className="relative font-vial text-2xl font-semibold">
        {tipo === "pesos" && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-2.5 flex items-center text-tenue">
            $
          </span>
        )}
        <input
          id={id}
          type="text"
          inputMode={tipo === "pesos" ? "numeric" : "decimal"}
          autoComplete="off"
          value={valor}
          onChange={cambiar}
          onClick={seleccionar ? (e) => e.currentTarget.select() : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={nota ? `${id}-nota` : undefined}
          className={`h-13 w-full rounded-md border-2 bg-white text-right tabular-nums focus-visible:outline-offset-0 ${
            tipo === "pesos" ? "pr-2.5 pl-6" : "pl-3"
          } ${unidad ? "pr-10" : ""} ${error ? "border-tinta" : "border-borde"}`}
        />
        {unidad && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-lg text-tenue">
            {unidad}
          </span>
        )}
      </div>
    </div>
  );
}
