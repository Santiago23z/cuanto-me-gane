import { Campo } from "./Campo";

export type CampoDia = "ingresos" | "horas" | "km" | "otros";
export type DiaTexto = Record<CampoDia, string>;

type Props = {
  dia: DiaTexto;
  deEjemplo: CampoDia[];
  onCambio: (campo: CampoDia, valor: string) => void;
  errorHoras?: string;
};

export function CamposDia({ dia, deEjemplo, onCambio, errorHoras }: Props) {
  const comunes = (id: CampoDia) => ({
    id,
    valor: dia[id],
    seleccionar: deEjemplo.includes(id),
    onCambio: (valor: string) => onCambio(id, valor),
  });

  return (
    <>
      <Campo {...comunes("ingresos")} etiqueta="¿Cuánto te entró hoy?" ayuda="Con propinas" tipo="pesos" />
      <Campo
        {...comunes("horas")}
        etiqueta="¿Cuántas horas estuviste conectado?"
        ayuda="Cuenta también la espera"
        error={errorHoras}
        tipo="decimal"
        unidad="h"
      />
      <Campo {...comunes("km")} etiqueta="¿Cuántos kilómetros hiciste?" tipo="decimal" unidad="km" />
      <Campo
        {...comunes("otros")}
        etiqueta="Otros gastos de hoy"
        ayuda="Comida, parqueadero, datos. Opcional"
        tipo="pesos"
      />
    </>
  );
}
