import {
  ArrowRight,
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
  process.env.NEXT_PUBLIC_APP_URL ?? "https://tiendavirtual-rho.vercel.app"
).replace(/\/$/, "");

export default function LandingPage() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#" aria-label="Tienda Virtual inicio">
            <BrandLogo />
          </a>

          <nav className="header-nav" aria-label="Navegación principal">
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#caracteristicas">Características</a>
            <a href="#planes">Planes</a>
            <a href="#faq">Preguntas frecuentes</a>
          </nav>

          <div className="header-actions">
            <a href={`${APP_URL}/ingresar`} className="btn btn-outline">
              Ingresar
            </a>
            <a href={`${APP_URL}/crear-tienda`} className="btn btn-primary">
              Crear tienda gratis
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <span className="hero-badge">
                0% comisión por venta · 14 días de prueba gratis
              </span>
              <h1>Crea tu tienda virtual en Chile y vende sin comisiones</h1>
              <p className="hero-sub">
                Conecta tu propia cuenta de Flow o Mercado Pago, configura tarifas de despacho por comuna y administra tu catálogo con stock protegido por talla desde un solo panel.
              </p>

              <div className="hero-ctas">
                <a href={`${APP_URL}/crear-tienda`} className="btn btn-emerald">
                  <span>Crear mi tienda gratis</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a href={APP_URL} className="btn btn-ghost-light">
                  Ver tienda demo en vivo
                </a>
              </div>

              <div className="hero-trust">
                <span>
                  <Check size={16} aria-hidden="true" color="#34d399" />
                  Sin tarjeta de crédito
                </span>
                <span>
                  <Check size={16} aria-hidden="true" color="#34d399" />
                  Webpay, Flow y Mercado Pago
                </span>
                <span>
                  <Check size={16} aria-hidden="true" color="#34d399" />
                  Lista en minutos
                </span>
              </div>
            </div>

            <div className="hero-mockup" aria-hidden="true">
              <div className="mockup-bar">
                <span>tutienda.cl/admin</span>
                <span style={{ color: "#34d399", fontWeight: 600 }}>En línea</span>
              </div>
              <div className="mockup-cards">
                <div className="mockup-stat">
                  <span>Comisión plataforma</span>
                  <strong style={{ color: "#059669" }}>0%</strong>
                </div>
                <div className="mockup-stat">
                  <span>Medios de pago</span>
                  <strong>Flow · MP</strong>
                </div>
              </div>
              <div className="mockup-banner">
                <div>
                  <div style={{ fontSize: "0.78rem", opacity: 0.85 }}>Panel unificado</div>
                  <strong style={{ fontSize: "1.05rem" }}>
                    Pedidos, stock, cupones y portada
                  </strong>
                </div>
                <span
                  style={{
                    background: "rgba(255,255,255,0.2)",
                    padding: "6px 12px",
                    borderRadius: 999,
                    fontSize: "0.8rem",
                    fontWeight: 700,
                  }}
                >
                  Chile
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Cómo funciona */}
        <section id="como-funciona" className="section section-alt">
          <div className="container">
            <div className="section-head">
              <span className="pill">Así de rápido</span>
              <h2>Tu tienda online funcionando en 3 pasos</h2>
              <p>Diseñado para emprendedores y marcas que quieren vender hoy mismo.</p>
            </div>

            <div className="steps-grid">
              <article className="step-card">
                <span className="step-num">1</span>
                <h3>Elige tu nombre y subdominio</h3>
                <p>
                  Completa el registro en segundos, selecciona tu paleta de colores inicial y accede de inmediato a tu tienda y panel.
                </p>
              </article>

              <article className="step-card">
                <span className="step-num">2</span>
                <h3>Sube tus prendas y precios</h3>
                <p>
                  Publica manualmente o carga tu catálogo por Excel con tallas, fotos, categorías, colecciones y tarifas por comuna.
                </p>
              </article>

              <article className="step-card">
                <span className="step-num">3</span>
                <h3>Conecta tu pasarela y vende</h3>
                <p>
                  Ingresa tus llaves de Flow.cl o Mercado Pago y recibe el 100% de tus ventas directo en tu cuenta, sin comisiones extras.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Características */}
        <section id="caracteristicas" className="section">
          <div className="container">
            <div className="section-head">
              <span className="pill">Hecho para Chile</span>
              <h2>Todo lo que necesitas para vender con confianza</h2>
              <p>Herramientas reales pensadas para la operación diaria de una tienda moderna.</p>
            </div>

            <div className="features-grid">
              <article className="feature-card">
                <span className="feature-icon">
                  <CreditCard size={20} aria-hidden="true" />
                </span>
                <h3>Pagos locales sin intermediarios</h3>
                <p>
                  Compatible con Flow.cl (Webpay, Servipag, Mach) y Mercado Pago Checkout Pro usando tus propias credenciales cifradas.
                </p>
              </article>

              <article className="feature-card">
                <span className="feature-icon">
                  <Truck size={20} aria-hidden="true" />
                </span>
                <h3>Despachos por comuna y retiro</h3>
                <p>
                  Configura retiro en tienda gratuito, tarifas por región o comuna en Chile y envío gratis sobre cierto monto.
                </p>
              </article>

              <article className="feature-card">
                <span className="feature-icon">
                  <ShieldCheck size={20} aria-hidden="true" />
                </span>
                <h3>Stock protegido por talla</h3>
                <p>
                  Reserva transaccional en checkout para evitar sobreventa cuando dos clientas compran la última unidad al mismo tiempo.
                </p>
              </article>

              <article className="feature-card">
                <span className="feature-icon">
                  <Palette size={20} aria-hidden="true" />
                </span>
                <h3>Diseño 100% administrable</h3>
                <p>
                  Edita logo, favicon, paleta de colores, portada, menús desplegables, pie de página y secciones destacadas sin código.
                </p>
              </article>

              <article className="feature-card">
                <span className="feature-icon">
                  <FileSpreadsheet size={20} aria-hidden="true" />
                </span>
                <h3>Excel, cupones y newsletter</h3>
                <p>
                  Exporta tus productos, crea cupones de primera compra o campañas de ofertas y envía novedades a tus suscriptores.
                </p>
              </article>

              <article className="feature-card">
                <span className="feature-icon">
                  <Globe size={20} aria-hidden="true" />
                </span>
                <h3>Dominio propio `.cl` o `.com`</h3>
                <p>
                  Empieza con tu subdominio y conecta tu dominio personalizado directamente desde el panel cuando pases a Pro.
                </p>
              </article>
            </div>
          </div>
        </section>

        <PricingSection appUrl={APP_URL} />

        <FaqSection />

        {/* CTA final */}
        <section className="cta-band">
          <div className="container">
            <h2>Lleva tu marca al siguiente nivel hoy</h2>
            <p>
              Prueba la plataforma gratis durante 14 días, sube tus primeras prendas y vende sin pagar comisiones por transacción.
            </p>
            <a href={`${APP_URL}/crear-tienda`} className="btn btn-emerald">
              <span>Crear mi tienda gratis ahora</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <BrandLogo dark />
          <div className="footer-links">
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#caracteristicas">Características</a>
            <a href="#planes">Planes</a>
            <a href={`${APP_URL}/ingresar`}>Ingresar</a>
            <a href={`${APP_URL}/crear-tienda`}>Crear tienda</a>
          </div>
          <span>© {new Date().getFullYear()} Tienda Virtual · Chile</span>
        </div>
      </footer>
    </>
  );
}
