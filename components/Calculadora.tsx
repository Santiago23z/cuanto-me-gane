"use client";

import { useState } from "react";
import { duracion, leerDecimal, leerPesos, pesos } from "@/lib/formato";
import { enumerar } from "@/lib/frases";
import { calcular } from "@/lib/ganancia";
import { AjustesMoto } from "./AjustesMoto";
import { CamposDia, type CampoDia, type DiaTexto } from "./CamposDia";
import { Comparacion } from "./Comparacion";
import { Desglose } from "./Desglose";
import { Placa } from "./Placa";
import { useAjustes } from "./useAjustes";
import { Via } from "./Via";

const EJEMPLO: DiaTexto = { ingresos: "95.000", horas: "8", km: "90", otros: "12.000" };
const VACIO: DiaTexto = { ingresos: "", horas: "", km: "", otros: "" };
const CAMPOS: CampoDia[] = ["ingresos", "horas", "km", "otros"];

export function Calculadora() {
  const [dia, setDia] = useState(EJEMPLO);
  /** Campos que todavía tienen el valor del ejemplo. */
  const [deEjemplo, setDeEjemplo] = useState(CAMPOS);
  const moto = useAjustes();

  const ingresos = leerPesos(dia.ingresos);
  const horas = leerDecimal(dia.horas);
  const hayDemasiadasHoras = horas > 24;

  const faltan = [
    ingresos === 0 && "lo que te entró",
    horas === 0 && "las horas",
    dia.km === "" && "los kilómetros",
  ].filter((f) => f !== false);

  const resultado =
    faltan.length === 0 && moto.ajustes
      ? calcular({ ingresos, horas, km: leerDecimal(dia.km), otros: leerPesos(dia.otros) }, moto.ajustes)
      : null;

  let indicacion = "Revisa los datos de tu moto";
  if (faltan.length > 0) indicacion = `Escribe ${enumerar(faltan)}`;
  else if (hayDemasiadasHoras) indicacion = "Revisa las horas: un día tiene 24";

  let balance = "Completa los datos y aquí sale cuánto te quedó.";
  if (resultado) {
    const { neto } = resultado;
    balance =
      neto < 0
        ? `Hoy pusiste plata para trabajar: ${pesos(-neto)} de tu bolsillo.`
        : `Te quedaron ${pesos(neto)} de los ${pesos(ingresos)} que te entraron.`;
  }

  function cambiar(campo: CampoDia, valor: string) {
    setDia({ ...dia, [campo]: valor });
    setDeEjemplo(deEjemplo.filter((c) => c !== campo));
  }

  /** Quita lo que quede del ejemplo, o todo si los datos ya son propios. */
  function limpiar() {
    const quitar = deEjemplo.length > 0 ? deEjemplo : CAMPOS;
    setDia({ ...dia, ...Object.fromEntries(quitar.map((c) => [c, VACIO[c]])) });
    setDeEjemplo([]);
    document.getElementById(quitar[0])?.focus();
  }

  const esEjemplo = deEjemplo.length === CAMPOS.length;
  const estaVacio = CAMPOS.every((c) => dia[c] === "");
  const esMezcla = deEjemplo.length > 0 && !esEjemplo;

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr_auto] lg:gap-x-14">
      <header>
        <h1 className="font-vial text-[2.35rem] leading-[0.95] font-bold tracking-[-0.01em] text-balance sm:text-5xl lg:text-6xl">
          ¿Cuánto me gané hoy de verdad?
        </h1>
        <div className="mt-3 mb-4 flex min-h-12 items-center justify-between gap-3 lg:mt-5">
          <p className="leading-snug text-pretty">
            {esEjemplo && "Este es un día de ejemplo."}
            {esMezcla && "Todavía quedan datos del ejemplo."}
            {deEjemplo.length === 0 && (estaVacio ? "Escribe los datos de hoy." : "Este es tu día.")}
          </p>
          <button
            type="button"
            onClick={limpiar}
            className="min-h-12 shrink-0 rounded-md bg-tinta px-4 font-semibold text-white active:bg-asfalto"
          >
            {esEjemplo && "Poner mis datos"}
            {esMezcla && "Quitar el ejemplo"}
            {deEjemplo.length === 0 && "Borrar todo"}
          </button>
        </div>
      </header>

      <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <Placa
          cifra={resultado && pesos(resultado.netoPorHora).replace("$", "").replace("-", "−")}
          indicacion={indicacion}
          resumen={
            resultado
              ? `${pesos(resultado.netoPorHora)} por hora en ${duracion(horas)}. ${balance}`
              : `${indicacion}.`
          }
        />
        <p className="mt-4 min-h-[2.75em] text-lg leading-snug font-semibold text-pretty sm:min-h-0">{balance}</p>
        <Via horas={horas} resultado={resultado} />
      </div>

      <form className="mt-6 lg:col-start-1 lg:row-start-2 lg:mt-2" onSubmit={(e) => e.preventDefault()}>
        <CamposDia
          dia={dia}
          deEjemplo={deEjemplo}
          onCambio={cambiar}
          errorHoras={hayDemasiadasHoras ? "Un día tiene 24 horas" : undefined}
        />
        <p className="mt-2 text-[0.9375rem] text-tenue">
          Nada sale de tu celular. Los datos del día no se guardan; los de tu moto, solo aquí.
        </p>
      </form>

      <div className="mt-9 space-y-7 lg:col-start-2 lg:row-start-3">
        <Desglose ingresos={ingresos} resultado={resultado} />
        {resultado && <Comparacion netoPorHora={resultado.netoPorHora} />}
      </div>

      <div className="mt-9 lg:col-start-1 lg:row-start-3">
        <AjustesMoto texto={moto.texto} onCambio={moto.cambiar} onRestablecer={moto.restablecer} />
      </div>
    </div>
  );
}
