import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { LoginFormClient } from "@/components/LoginFormClient";

const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL ?? "https://tiendavirtual-rho.vercel.app"
).replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Ingresar a tu tienda · Tienda Virtual",
  description:
    "Inicia sesión como dueño o integrante del equipo para administrar tu tienda en Tienda Virtual.",
  robots: { index: false, follow: false },
};

export default async function IngresarPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const expired = sp.error === "expired";

  return (
    <div className="login-page desk">
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" aria-label="Tienda Virtual inicio" className="brand-link">
            <BrandLogo />
          </Link>

          <Link href="/" className="btn btn--outline">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Volver al inicio</span>
          </Link>
        </div>
      </header>

      <main className="login-main">
        <div className="container login-container">
          <section className="login-card sheet stock">
            <div className="login-head">
              <h1>Ingresa a tu panel</h1>
              <p className="lead">
                Accede con tu cuenta de dueño o equipo para ir directo al panel de tu tienda.
              </p>
            </div>

            <LoginFormClient appUrl={APP_URL} initialExpiredError={expired} />

            <p className="login-footer-note">
              ¿Aún no creas tu tienda?{" "}
              <a href={`${APP_URL}/crear-tienda`} className="login-inline-link">
                Comienza tus 14 días gratis
              </a>
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
