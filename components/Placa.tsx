import { useEffect, useState } from "react";

type Props = {
  /** Cifra ya formateada, sin signo pesos. Null deja la placa en blanco. */
  cifra: string | null;
  /** Qué hacer cuando no hay cifra. */
  indicacion: string;
  /** Resumen que oye quien usa lector de pantalla. */
  resumen: string;
};

const TORNILLOS = [
  { lugar: "left-[8%] top-[10.5%]", giro: 24 },
  { lugar: "right-[8%] top-[10.5%]", giro: -38 },
  { lugar: "left-[8%] bottom-[10.5%]", giro: 71 },
  { lugar: "right-[8%] bottom-[10.5%]", giro: 8 },
];

/** Ancho aproximado de la cifra en em, para que siempre quepa entre los bordes. */
function anchoEnEm(cifra: string) {
  return [...cifra].reduce((suma, c) => suma + (/\d/.test(c) ? 0.49 : c === "." ? 0.24 : 0.46), 0);
}

export function Placa({ cifra, indicacion, resumen }: Props) {
  const [anuncio, setAnuncio] = useState(resumen);

  // Espera a que la persona deje de escribir para no leer cada tecla.
  useEffect(() => {
    const espera = setTimeout(() => setAnuncio(resumen), 900);
    return () => clearTimeout(espera);
  }, [resumen]);

  return (
    <div className="@container">
      <p role="status" className="sr-only">
        {anuncio}
      </p>
      <div aria-hidden="true" className="lamina relative aspect-[2/1] font-vial font-bold select-none">
        {TORNILLOS.map((t) => (
          <Tornillo key={t.lugar} {...t} />
        ))}
        <div className="absolute inset-x-[5%] top-[8%] bottom-[15%] flex items-center justify-center">
          {cifra === null ? (
            <p className="max-w-[72%] text-center text-[7.4cqw] leading-[1.08] font-semibold text-balance">
              {indicacion}
            </p>
          ) : (
            <p
              key={cifra}
              className="troquelado animate-troquel leading-none whitespace-nowrap tabular-nums"
              style={{ fontSize: `${Math.min(35, 85 / anchoEnEm(cifra)).toFixed(2)}cqw` }}
            >
              {cifra}
            </p>
          )}
        </div>
        <p className="absolute inset-x-0 bottom-[7.5%] text-center text-[6.6cqw] leading-none">
          PESOS POR HORA
        </p>
      </div>
    </div>
  );
}

function Tornillo({ lugar, giro }: { lugar: string; giro: number }) {
  return (
    <svg viewBox="0 0 40 28" className={`absolute w-[6.4%] ${lugar}`}>
      <rect x="1" y="4" width="38" height="20" rx="10" fill="#141414" />
      <circle cx="20" cy="15" r="13" fill="#000" opacity=".35" />
      <circle cx="20" cy="14" r="12.500" fill="#8d9094" />
      <circle cx="20" cy="13.300" r="11.300" fill="#c9ccd0" />
      <path d="M12 14h16M20 6v16" stroke="#3c3e41" strokeWidth="3.200" transform={`rotate(${giro} 20 14)`} />
    </svg>
  );
}
