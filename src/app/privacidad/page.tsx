import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

export const metadata = {
  title: "Política de privacidad · PatioPyme",
};

export default function PrivacidadPage() {
  return (
    <div className="container section">
      <div style={{ maxWidth: "68ch", display: "grid", gap: "1.25rem" }}>
        <Link href="/" className="brand-link" aria-label="Volver al inicio de PatioPyme">
          <BrandLogo />
        </Link>
        <h1>Política de privacidad</h1>
        <p>
          En PatioPyme tratamos los datos de cada tienda de forma aislada. Las credenciales de pasarelas de pago (Flow.cl y Mercado Pago) se almacenan cifradas con AES-256-GCM y nunca son visibles por terceros ni por otras tiendas.
        </p>
        <p>
          No vendemos ni compartimos bases de datos de clientes entre comercios. Si tienes consultas sobre privacidad o eliminación de datos, escríbenos a{" "}
          <a href="mailto:contacto@patiopyme.cl" className="login-inline-link">
            contacto@patiopyme.cl
          </a>.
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
