import type { Metadata } from "next";
import { Figtree, Gabarito } from "next/font/google";
import { esMuestra } from "@/lib/negocio";
import "./globals.css";

const titulo = Gabarito({ variable: "--font-titulo", subsets: ["latin", "latin-ext"] });
const texto = Figtree({ variable: "--font-texto", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Kalfú Terapias Holísticas | Masajes y terapias en Curicó",
  description:
    "Masajes relajantes, descontracturantes y exprés, aromaterapia y más en Paseo Montt 637, local 16, Curicó. También vamos a empresas, colegios y ferias.",
  icons: { icon: "/images/kalfu/flor-azul.png" },
  robots: esMuestra ? { index: false, follow: false } : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${titulo.variable} ${texto.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
