import Link from "next/link";
import {
  Check,
  CreditCard,
  ExternalLink,
  FileSpreadsheet,
  Globe,
  Mail,
  Palette,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { FaqSection } from "@/components/FaqSection";
import { PricingSection } from "@/components/PricingSection";
import { SiteHeader } from "@/components/SiteHeader";

const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL ?? "https://app.patiopyme.cl"
).replace(/\/$/, "");
const DEMO_URL = (
  process.env.NEXT_PUBLIC_DEMO_URL ?? "https://casa-vera.patiopyme.cl"
).replace(/\/$/, "");

export default function LandingPage() {
  return (
    <>
      <SiteHeader appUrl={APP_URL} />

      <main>
        {/* Hero: Settled on Coral felt desk */}
        <section className="hero desk">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1>Tu tienda de ropa online, con tu marca y sin comisiones</h1>
              <p className="lead hero-sub">
                Cada tienda de vestuario tiene su espacio independiente —sin compartir vitrina ni pagar comisiones por venta. Controla tallas, stock, Flow o Mercado Pago y despachos por comuna.
              </p>

              <div className="hero-ctas">
                <a href={`${APP_URL}/crear-tienda`} className="btn btn--ink">
                  Crear mi tienda gratis
                </a>
                <a
                  href={DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline"
                >
                  <span>Ver tienda demo</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>

              <ul className="hero-trust">
                <li>
                  <Check size={16} aria-hidden="true" className="trust-check" />
                  <span>Sin tarjeta de crédito</span>
                </li>
                <li>
                  <Check size={16} aria-hidden="true" className="trust-check" />
                  <span>Webpay, Flow, Mercado Pago y transferencia</span>
                </li>
                <li>
                  <Check size={16} aria-hidden="true" className="trust-check" />
                  <span>Lista en minutos</span>
                </li>
              </ul>
            </div>

            <div
              className="hero-slot"
              aria-label="Vista previa ilustrativa de una tienda de ropa creada con PatioPyme"
            >
              <div className="sheet stock store-preview">
                <div className="preview-chrome">
                  <div className="preview-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="sheet-domain">tumarca.patiopyme.cl</span>
                  <span className="coral-stamp">0% comisión</span>
                </div>

                <div className="preview-store-head">
                  <div>
                    <strong className="preview-brand">Colección Otoño · Vista de tienda</strong>
                    <span className="preview-meta">Ejemplo ilustrativo · Stock por talla en vivo</span>
                  </div>
                  <span className="preview-badge">Retiro + Starken / Blue / Chilexpress</span>
                </div>

                <div className="preview-catalog-list">
                  <div className="preview-item">
                    <div className="preview-swatch swatch-1" aria-hidden="true">V</div>
                    <div className="preview-item-info">
                      <strong>Vestido Lino Midi</strong>
                      <span>Tallas S · M · L</span>
                    </div>
                    <strong className="fig preview-price">$29.990</strong>
                  </div>
                  <div className="preview-item">
                    <div className="preview-swatch swatch-2" aria-hidden="true">C</div>
                    <div className="preview-item-info">
                      <strong>Chaleco Tejido Alpaca</strong>
                      <span>Tallas Única · M</span>
                    </div>
                    <strong className="fig preview-price">$24.990</strong>
                  </div>
                  <div className="preview-item">
                    <div className="preview-swatch swatch-3" aria-hidden="true">P</div>
                    <div className="preview-item-info">
                      <strong>Pantalón Sastrero</strong>
                      <span>Tallas 36 · 38 · 40</span>
                    </div>
                    <strong className="fig preview-price">$34.990</strong>
                  </div>
                </div>

                <div className="preview-checkout-bar">
                  <span>Cobro directo a tu cuenta</span>
                  <strong>Flow · Mercado Pago · CuentaRUT</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cómo funciona: numbered sequence, no cards */}
        <section id="como-funciona" className="section">
          <div className="container">
            <div className="section-head">
              <h2>Tu tienda de ropa funcionando en 3 pasos</h2>
              <p className="lead">
                Diseñado para boutiques y marcas de vestuario en Chile que quieren vender hoy mismo.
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
                  Compatible con Flow.cl (Webpay, Servipag, Mach), Mercado Pago Checkout Pro y transferencia bancaria directa (BancoEstado / CuentaRUT).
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
                  Exporta tus productos, sincroniza tu catálogo con Meta y Google Shopping, crea cupones y envía novedades a tus suscriptores.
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
              <Link href="/terminos">Términos</Link>
              <Link href="/privacidad">Privacidad</Link>
              <a href="mailto:contacto@patiopyme.cl" className="footer-contact-link">
                <Mail size={14} aria-hidden="true" />
                <span>contacto@patiopyme.cl</span>
              </a>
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
