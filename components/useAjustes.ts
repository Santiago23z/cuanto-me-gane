import { useState, useSyncExternalStore } from "react";
import { textoDecimal, textoPesos } from "@/lib/entrada";
import { leerDecimal, leerPesos } from "@/lib/formato";
import { AJUSTES_INICIALES, type Ajustes } from "@/lib/ganancia";

export type AjustesTexto = Record<keyof Ajustes, string>;

const CLAVE = "cuanto-me-gane:moto";
const sinCambios = () => () => {};

const aTexto = (a: Ajustes): AjustesTexto => ({
  precioGalon: textoPesos(String(a.precioGalon)),
  kmPorGalon: textoDecimal(String(a.kmPorGalon)),
  desgastePorKm: textoPesos(String(a.desgastePorKm)),
});

/** Null si falta algún valor. Un cero escrito vale en precio y desgaste, no en kilómetros por galón. */
function aAjustes(t: AjustesTexto): Ajustes | null {
  const kmPorGalon = leerDecimal(t.kmPorGalon);
  if (!t.precioGalon || !t.desgastePorKm || kmPorGalon === 0) return null;
  return { precioGalon: leerPesos(t.precioGalon), kmPorGalon, desgastePorKm: leerPesos(t.desgastePorKm) };
}

function leerGuardado(): string | null {
  try {
    return localStorage.getItem(CLAVE);
  } catch {
    return null;
  }
}

function guardar(ajustes: Ajustes | null) {
  try {
    if (ajustes) localStorage.setItem(CLAVE, JSON.stringify(ajustes));
    else localStorage.removeItem(CLAVE);
  } catch {
    // Sin almacenamiento la app funciona igual, solo no recuerda los ajustes.
  }
}

function validar(crudo: string | null): Ajustes {
  try {
    const a = JSON.parse(crudo ?? "null") as Partial<Record<keyof Ajustes, unknown>> | null;
    const enRango = (n: unknown, min: number, max: number): n is number =>
      typeof n === "number" && Number.isFinite(n) && n >= min && n <= max;
    if (a && enRango(a.precioGalon, 0, 999_999_999) && enRango(a.kmPorGalon, 0.01, 999.99) && enRango(a.desgastePorKm, 0, 999_999_999)) {
      return { precioGalon: a.precioGalon, kmPorGalon: a.kmPorGalon, desgastePorKm: a.desgastePorKm };
    }
  } catch {
    // Dato dañado: se usan los valores iniciales.
  }
  return AJUSTES_INICIALES;
}

export function useAjustes() {
  // En el servidor no hay nada guardado; el celular lo lee después de hidratar.
  const guardado = useSyncExternalStore(sinCambios, leerGuardado, () => null);
  const [editado, setEditado] = useState<AjustesTexto | null>(null);
  const texto = editado ?? aTexto(validar(guardado));

  function cambiar(campo: keyof Ajustes, valor: string) {
    const nuevo = { ...texto, [campo]: valor };
    setEditado(nuevo);
    const ajustes = aAjustes(nuevo);
    if (ajustes) guardar(ajustes);
  }

  function restablecer() {
    setEditado(aTexto(AJUSTES_INICIALES));
    guardar(null);
  }

  return { texto, ajustes: aAjustes(texto), cambiar, restablecer };
}
