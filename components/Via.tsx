import { duracion } from "@/lib/formato";
import type { Resultado } from "@/lib/ganancia";
import { fraseJornada } from "@/lib/frases";

type Props = { horas: number; resultado: Resultado | null };

export function Via({ horas, resultado }: Props) {
  const paraGastos = resultado?.horasParaGastos ?? 0;
  const parte = resultado ? (paraGastos / horas) * 100 : 0;

  return (
    <section aria-label="Tu jornada" className="mt-6 lg:mt-8">
      <p className="min-h-[2.1em] font-vial text-[1.7rem] leading-[1.05] font-bold text-balance sm:text-4xl lg:min-h-0">
        {resultado
          ? fraseJornada(paraGastos, resultado.neto).replace(/(\d) (h|min)/g, "$1\u00a0$2")
          : "Aquí verás qué parte de la jornada se fue en gastos."}
      </p>

      <div
        aria-hidden="true"
        className="relative -mx-4 mt-3 h-20 overflow-hidden bg-asfalto sm:mx-0 sm:h-24"
      >
        <div className="absolute inset-x-0 top-1.5 h-[3px] bg-white/85" />
        <div className="absolute inset-x-0 bottom-1.5 h-[3px] bg-white/85" />
        <div
          className="rayas absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2"
          style={{ backgroundSize: `${100 / (resultado ? horas : 8)}% 100%` }}
        />
        {parte > 0 && (
          <div className="absolute inset-y-0 left-0 bg-asfalto" style={{ width: `${parte}%` }}>
            <div className="achurado absolute inset-x-0 inset-y-1.5" />
            {parte < 100 && <div className="absolute inset-y-1.5 right-0 w-1.5 bg-white" />}
          </div>
        )}
      </div>

      <dl className="mt-2 flex justify-between gap-4 leading-snug">
        <div>
          <dt className="text-tenue">Para la moto y los gastos</dt>
          <dd className="min-h-[1.375em] font-bold">{resultado && duracion(paraGastos)}</dd>
        </div>
        <div className="text-right">
          <dt className="text-tenue">Para ti</dt>
          <dd className="min-h-[1.375em] font-bold">{resultado && duracion(horas - paraGastos)}</dd>
        </div>
      </dl>
    </section>
  );
}
