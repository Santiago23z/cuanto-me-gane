import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Overpass } from "next/font/google";
import "./globals.css";

const texto = Overpass({ subsets: ["latin"], variable: "--font-texto" });
const vial = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-vial-google" });

const titulo = "¿Cuánto me gané hoy de verdad?";
const descripcion =
  "Para domiciliarios en moto: escribe lo que te entró hoy y mira cuánto te quedó por hora después de gasolina y desgaste.";

export const metadata: Metadata = {
  title: titulo,
  description: descripcion,
  openGraph: { title: titulo, description: descripcion, locale: "es_CO", type: "website" },
};

export const viewport: Viewport = { themeColor: "#ebebe8" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" className={`${texto.variable} ${vial.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
