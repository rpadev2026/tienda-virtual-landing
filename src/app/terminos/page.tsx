import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

export const metadata = {
  title: "Términos y condiciones · PatioPyme",
};

export default function TerminosPage() {
  return (
    <div className="container section">
      <div style={{ maxWidth: "68ch", display: "grid", gap: "1.25rem" }}>
        <Link href="/" className="brand-link" aria-label="Volver al inicio de PatioPyme">
          <BrandLogo />
        </Link>
        <h1>Términos y condiciones</h1>
        <p>
          PatioPyme provee infraestructura SaaS para que tiendas de vestuario y boutiques en Chile operen su catálogo online, inventario por talla y pasarelas de pago propias (Flow.cl, Mercado Pago y transferencia bancaria directa).
        </p>
        <p>
          Cada tienda es responsable por sus productos, precios publicados, cumplimiento tributario ante el SII y despacho de sus pedidos. PatioPyme no retiene dinero de tus ventas ni cobra comisiones por transacción.
        </p>
        <p>
          Puedes cancelar tu suscripción o exportar tu catálogo a Excel en cualquier momento desde tu panel de administración.
        </p>
        <div>
          <Link href="/" className="btn btn--outline">
            Volver a PatioPyme
          </Link>
        </div>
      </div>
    </div>
  );
}
