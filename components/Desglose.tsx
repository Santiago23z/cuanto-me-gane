import { pesos } from "@/lib/formato";
import type { Resultado } from "@/lib/ganancia";

type Props = { ingresos: number; resultado: Resultado | null };

export function Desglose({ ingresos, resultado }: Props) {
  const filas = [
    { nombre: "Te entró", valor: ingresos || undefined },
    { nombre: "Gasolina", valor: resultado && -resultado.gasolina },
    { nombre: "Desgaste de la moto", valor: resultado && -resultado.desgaste },
    { nombre: "Otros gastos", valor: resultado && -resultado.otros },
  ];

  return (
    <section>
      <h2 className="font-vial text-2xl font-bold">La cuenta de hoy</h2>
      <dl className="mt-2 font-vial text-2xl font-semibold tabular-nums">
        {filas.map(({ nombre, valor }) => (
          <div key={nombre} className="flex items-baseline justify-between gap-4 border-b border-linea py-1.5">
            <dt className="font-sans text-base font-normal">{nombre}</dt>
            <dd>{valor == null ? <Pendiente /> : pesos(valor)}</dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-4 border-t-2 border-tinta pt-2.5 text-4xl font-bold">
          <dt className="text-2xl">Te quedó</dt>
          <dd>{resultado ? pesos(resultado.neto) : <Pendiente />}</dd>
        </div>
      </dl>
    </section>
  );
}

function Pendiente() {
  return (
    <>
      <span aria-hidden="true" className="text-borde">
        $
      </span>
      <span className="sr-only">Sin calcular</span>
    </>
  );
}
