import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PatioPyme · Tu tienda de ropa online en Chile con 0% comisión",
  description:
    "Crea tu propia tienda de ropa online independiente con tu marca, control de tallas, pagos en Chile (Flow, Webpay, Mercado Pago), despachos por comuna y 0% comisión por venta.",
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
