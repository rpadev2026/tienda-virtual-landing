import Link from "next/link";
import {
  Check,
  CreditCard,
  FileSpreadsheet,
  Globe,
  Palette,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { FaqSection } from "@/components/FaqSection";
import { PricingSection } from "@/components/PricingSection";

const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL ?? "https://casa-vera.patiopyme.cl"
).replace(/\/$/, "");
const DEMO_URL = (
  process.env.NEXT_PUBLIC_DEMO_URL ?? "https://casa-vera.patiopyme.cl"
).replace(/\/$/, "");

export default function LandingPage() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#" aria-label="PatioPyme inicio" className="brand-link">
            <BrandLogo />
          </a>

          <nav className="header-nav" aria-label="Navegación principal">
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#caracteristicas">Características</a>
            <a href="#planes">Planes</a>
            <a href="#faq">Preguntas frecuentes</a>
          </nav>

          <div className="header-actions">
            <Link href="/ingresar" className="btn btn--outline">
              Ingresar
            </Link>
            <a href={`${APP_URL}/crear-tienda`} className="btn btn--ink">
              Crear tienda gratis
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero: Settled on Coral felt desk */}
        <section className="hero desk">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1>Tu propia tienda online, con tu marca y sin comisiones</h1>
              <p className="lead hero-sub">
                Cada negocio tiene su espacio independiente —sin compartir vitrina con otros ni pagar comisiones por venta. Conecta Webpay, Flow o Mercado Pago y vende hoy.
              </p>

              <div className="hero-ctas">
                <a href={`${APP_URL}/crear-tienda`} className="btn btn--ink">
                  Crear mi tienda gratis
                </a>
                <a href={DEMO_URL} className="btn btn--outline">
                  Ver tienda demo
                </a>
              </div>

              <ul className="hero-trust">
                <li>
                  <Check size={16} aria-hidden="true" className="trust-check" />
                  <span>Sin tarjeta de crédito</span>
                </li>
                <li>
                  <Check size={16} aria-hidden="true" className="trust-check" />
                  <span>Webpay, Flow y Mercado Pago</span>
                </li>
                <li>
                  <Check size={16} aria-hidden="true" className="trust-check" />
                  <span>Lista en minutos</span>
                </li>
              </ul>
            </div>

            <div
              className="hero-slot"
              data-slot="hero"
              data-kind="product"
              data-alt="Panel de administración de PatioPyme con liquidación directa, medios de pago en Chile y despacho por comuna"
            >
              <div className="sheet stock" aria-hidden="true">
                <div className="sheet-head">
                  <div>
                    <span className="sheet-kicker">Liquidación directa</span>
                    <strong className="sheet-domain">tumarca.patiopyme.cl</strong>
                  </div>
                  <span className="coral-stamp">0% comisión</span>
                </div>

                <div className="sheet-figure-row">
                  <span className="sheet-figure-label">Comisión plataforma</span>
                  <strong className="sheet-figure fig">0%</strong>
                </div>

                <dl className="sheet-ledger">
                  <div className="sheet-row">
                    <dt>Pasarelas</dt>
                    <dd>Flow.cl (Webpay, Servipag, Mach) y Mercado Pago</dd>
                  </div>
                  <div className="sheet-row">
                    <dt>Despacho</dt>
                    <dd>Tarifas por comuna y retiro en tienda</dd>
                  </div>
                  <div className="sheet-row">
                    <dt>Inventario</dt>
                    <dd>Reserva transaccional por talla en checkout</dd>
                  </div>
                  <div className="sheet-row">
                    <dt>Panel unificado</dt>
                    <dd>Pedidos, stock, cupones y portada editable</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Cómo funciona: numbered sequence, no cards */}
        <section id="como-funciona" className="section">
          <div className="container">
            <div className="section-head">
              <h2>Tu tienda funcionando en 3 pasos</h2>
              <p className="lead">
                Diseñado para emprendedores y marcas que quieren vender hoy mismo.
              </p>
            </div>

            <ol className="steps-list">
              <li className="step-row">
                <h3>Elige tu nombre y subdominio</h3>
                <p>
                  Completa el registro en segundos, selecciona tu paleta de colores inicial y accede de inmediato a tu tienda y panel.
                </p>
              </li>

              <li className="step-row">
                <h3>Sube tus prendas y precios</h3>
                <p>
                  Publica manualmente o carga tu catálogo por Excel con tallas, fotos, categorías, colecciones y tarifas por comuna.
                </p>
              </li>

              <li className="step-row">
                <h3>Conecta tu pasarela y vende</h3>
                <p>
                  Ingresa tus llaves de Flow.cl o Mercado Pago y recibe el 100% de tus ventas directo en tu cuenta, sin comisiones extras.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* Características: ruled 2-column specification list */}
        <section id="caracteristicas" className="section section-paper-2">
          <div className="container">
            <div className="section-head">
              <h2>Herramientas reales para vender en Chile</h2>
              <p className="lead">
                Todo lo que necesitas para operar tu catálogo, pagos y despachos cada día.
              </p>
            </div>

            <dl className="features-rows">
              <div className="feature-row">
                <dt>
                  <CreditCard size={20} aria-hidden="true" className="feature-icon" />
                  <span>Pagos locales sin intermediarios</span>
                </dt>
                <dd>
                  Compatible con Flow.cl (Webpay, Servipag, Mach) y Mercado Pago Checkout Pro usando tus propias credenciales cifradas.
                </dd>
              </div>

              <div className="feature-row">
                <dt>
                  <Truck size={20} aria-hidden="true" className="feature-icon" />
                  <span>Despachos por comuna y retiro</span>
                </dt>
                <dd>
                  Configura retiro en tienda gratuito, tarifas por región o comuna en Chile y envío gratis sobre cierto monto.
                </dd>
              </div>

              <div className="feature-row">
                <dt>
                  <ShieldCheck size={20} aria-hidden="true" className="feature-icon" />
                  <span>Stock protegido por talla</span>
                </dt>
                <dd>
                  Reserva transaccional en checkout para evitar sobreventa cuando dos clientas compran la última unidad al mismo tiempo.
                </dd>
              </div>

              <div className="feature-row">
                <dt>
                  <Palette size={20} aria-hidden="true" className="feature-icon" />
                  <span>Diseño 100% administrable</span>
                </dt>
                <dd>
                  Edita logo, favicon, paleta de colores, portada, menús desplegables, pie de página y secciones destacadas sin código.
                </dd>
              </div>

              <div className="feature-row">
                <dt>
                  <FileSpreadsheet size={20} aria-hidden="true" className="feature-icon" />
                  <span>Excel, cupones y newsletter</span>
                </dt>
                <dd>
                  Exporta tus productos, crea cupones de primera compra o campañas de ofertas y envía novedades a tus suscriptores.
                </dd>
              </div>

              <div className="feature-row">
                <dt>
                  <Globe size={20} aria-hidden="true" className="feature-icon" />
                  <span>Dominio propio .cl o .com</span>
                </dt>
                <dd>
                  Empieza con tu subdominio y conecta tu dominio personalizado directamente desde el panel cuando pases a Pro.
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <PricingSection appUrl={APP_URL} />

        <FaqSection />
      </main>

      {/* Statement Footer */}
      <footer className="site-footer section-board">
        <div className="container">
          <div className="footer-statement">
            <div>
              <h2>Lleva tu marca al siguiente nivel hoy</h2>
              <p className="lead">
                Prueba la plataforma gratis durante 14 días, sube tus primeras prendas y vende sin pagar comisiones por transacción.
              </p>
            </div>
            <a href={`${APP_URL}/crear-tienda`} className="btn btn--card">
              Crear mi tienda gratis
            </a>
          </div>

          <div className="footer-inner">
            <BrandLogo dark />
            <nav className="footer-links" aria-label="Enlaces del pie de página">
              <a href="#como-funciona">Cómo funciona</a>
              <a href="#caracteristicas">Características</a>
              <a href="#planes">Planes</a>
              <Link href="/ingresar">Ingresar</Link>
              <a href={`${APP_URL}/crear-tienda`}>Crear tienda</a>
            </nav>
            <span className="footer-legal">
              © {new Date().getFullYear()} PatioPyme, Chile
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
