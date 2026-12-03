import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tienda Virtual · Crea tu tienda online en Chile con 0% comisión",
  description:
    "Lanza tu tienda online en minutos con pagos locales (Flow, Webpay, Mercado Pago), despacho por comuna en Chile y 0% comisión por venta. 14 días gratis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL" className={geistMono.variable}>
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Script id="hallmark-slots" strategy="afterInteractive">{`
          window.hallmarkSlots = (m) => {
            for (const [k, v] of Object.entries(m)) {
              const s = document.querySelector(\`[data-slot="\${k}"]\`);
              if (!s) continue;
              const im = new Image();
              im.src = typeof v === 'string' ? v : v.src;
              im.alt = (typeof v === 'object' && v.alt) || s.dataset.alt || '';
              s.querySelectorAll(':scope > img').forEach((o) => o.remove());
              s.prepend(im);
            }
          };
          document.querySelectorAll('[data-slot] img').forEach((i) => {
            if (i.complete && !i.naturalWidth) i.remove();
            else i.addEventListener('error', () => i.remove(), { once: true });
          });
        `}</Script>
      </body>
    </html>
  );
}
