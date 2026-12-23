import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PatioPyme · Tiendas online para boutiques y venta mayorista B2B en Chile",
  description:
    "Plataformas listas para tu rubro en Chile con 0% comisión por venta: Moda y Boutique o E-commerce de Productos y Venta Mayorista B2B (aseo, librerías, distribuidoras). Planes desde $7.990 CLP/mes IVA incluido.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
