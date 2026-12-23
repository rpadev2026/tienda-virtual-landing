import Link from "next/link";
import {
  Building2,
  Check,
  Coffee,
  CreditCard,
  ExternalLink,
  FileSpreadsheet,
  Globe,
  Mail,
  MessageCircle,
  Package,
  Palette,
  Scale,
  Scissors,
  ShieldCheck,
  Shirt,
  Truck,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { FaqSection } from "@/components/FaqSection";
import { HeroShowcase } from "@/components/HeroShowcase";
import { PricingSection } from "@/components/PricingSection";
import { SiteHeader } from "@/components/SiteHeader";
import { WhatsAppFloat, buildWhatsAppUrl } from "@/components/WhatsAppFloat";

const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL ?? "https://app.patiopyme.cl"
).replace(/\/$/, "");
const DEMO_ROPA_URL = (
  process.env.NEXT_PUBLIC_DEMO_ROPA_URL ??
  process.env.NEXT_PUBLIC_DEMO_URL ??
  "https://casa-vera.patiopyme.cl"
).replace(/\/$/, "");
const DEMO_B2B_URL = (
  process.env.NEXT_PUBLIC_DEMO_B2B_URL ?? "https://productos.patiopyme.cl"
).replace(/\/$/, "");
const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").trim();

const WAITLIST_NICHES = [
  {
    name: "Cafeterías",
    desc: "Carta digital, pedidos para retiro y control de mesas.",
    Icon: Coffee,
  },
  {
    name: "Barberías",
    desc: "Agenda de horas, servicios por barbero y recordatorios.",
    Icon: Scissors,
  },
  {
    name: "Estudios Jurídicos",
    desc: "Perfil profesional, reservas de consulta y seguimiento de casos.",
    Icon: Scale,
  },
];

export default function LandingPage() {
  const waHeroUrl = buildWhatsAppUrl(
    WHATSAPP_NUMBER,
    "Hola PatioPyme, quiero asesoría para elegir el mejor plan para mi negocio."
  );
  const waFounderUrl = buildWhatsAppUrl(
    WHATSAPP_NUMBER,
    "Hola PatioPyme, me interesa el programa Tiendas Fundadoras con carga inicial de catálogo Excel gratis."
  );

  return (
    <>
      <SiteHeader appUrl={APP_URL} />

      <main>
        {/* Hero: Settled on Coral felt desk with interactive 2-niche switcher */}
        <section className="hero desk">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1>Tu tienda online lista para tu rubro en Chile, sin comisiones</h1>
              <p className="lead hero-sub">
                Elige la plataforma diseñada para tu negocio —<strong>boutique de ropa</strong> o{" "}
                <strong>e-commerce de productos y venta mayorista B2B</strong>—. Con tu marca,
                0% comisión por venta y planes desde $7.990 CLP/mes (IVA incluido).
              </p>

              <div className="hero-ctas">
                <a href={`${APP_URL}/crear-tienda`} className="btn btn--ink">
                  Crear mi tienda gratis
                </a>
                {waHeroUrl ? (
                  <a
                    href={waHeroUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    <span>Hablar por WhatsApp</span>
                  </a>
                ) : (
                  <a href="#rubros" className="btn btn--outline">
                    <span>Explorar rubros y demos</span>
                  </a>
                )}
              </div>

              <ul className="hero-trust">
                <li>
                  <Check size={16} aria-hidden="true" className="trust-check" />
                  <span>14 días gratis, sin tarjeta</span>
                </li>
                <li>
                  <Check size={16} aria-hidden="true" className="trust-check" />
                  <span>Flow, Mercado Pago, transferencia y cheque B2B</span>
                </li>
                <li>
                  <Check size={16} aria-hidden="true" className="trust-check" />
                  <span>Planes finales desde $7.990 (IVA incl.)</span>
                </li>
              </ul>
            </div>

            <HeroShowcase demoRopaUrl={DEMO_ROPA_URL} demoB2bUrl={DEMO_B2B_URL} />
          </div>
        </section>

        {/* Compact ecosystem & local readiness strip */}
        <section className="ecosystem-strip" aria-label="Medios y herramientas compatibles en Chile">
          <div className="container ecosystem-inner">
            <span className="ecosystem-label">Listo para operar en Chile</span>
            <ul className="ecosystem-list">
              <li>Flow.cl</li>
              <li>Mercado Pago</li>
              <li>Webpay (vía pasarela)</li>
              <li>Transferencia / Cheque B2B</li>
              <li>Despacho por comuna</li>
              <li>Dominio propio .cl</li>
            </ul>
          </div>
        </section>

        {/* Rubros: 2 activos + 3 próximamente (lista de espera) */}
        <section id="rubros" className="section">
          <div className="container">
            <div className="section-head">
              <h2>Elige la plataforma según tu negocio</h2>
              <p className="lead">
                En lugar de una plantilla vacía, partes con una tienda ya pensada para cómo vende tu rubro.
              </p>
            </div>

            <div className="niches-grid">
              <article className="niche-card stock">
                <div className="niche-card-head">
                  <span className="niche-icon-wrap" aria-hidden="true">
                    <Shirt size={20} />
                  </span>
                  <span className="niche-status niche-status-live">Disponible</span>
                </div>
                <h3>Moda y Boutique</h3>
                <p>
                  Pensado para tiendas de vestuario femenino, calzado y accesorios que necesitan una presentación editorial y control exacto por talla.
                </p>
                <ul className="niche-points">
                  <li><Check size={15} aria-hidden="true" /><span>Variantes por talla y color con stock protegido</span></li>
                  <li><Check size={15} aria-hidden="true" /><span>Colecciones, campañas y lookbook visual</span></li>
                  <li><Check size={15} aria-hidden="true" /><span>Retiro en tienda y tarifas por comuna</span></li>
                </ul>
                <div className="niche-actions">
                  <a href={`${APP_URL}/crear-tienda?vertical=ropa`} className="btn btn--ink">
                    Crear tienda de ropa
                  </a>
                  <a
                    href={DEMO_ROPA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline"
                  >
                    <span>Ver demo</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </article>

              <article className="niche-card stock">
                <div className="niche-card-head">
                  <span className="niche-icon-wrap niche-icon-b2b" aria-hidden="true">
                    <Package size={20} />
                  </span>
                  <span className="niche-status niche-status-live">Disponible</span>
                </div>
                <h3>Productos y Venta Mayorista (B2B)</h3>
                <p>
                  Ideal para artículos de aseo, librerías, ferreterías, insumos y distribuidoras que venden tanto a público final como a empresas.
                </p>
                <ul className="niche-points">
                  <li><Check size={15} aria-hidden="true" /><span>Precio detalle y mayorista por SKU / marca</span></li>
                  <li><Check size={15} aria-hidden="true" /><span>Clientes empresa (RUT, giro), crédito y aprobación</span></li>
                  <li><Check size={15} aria-hidden="true" /><span>Carga masiva Excel, transferencia y cheque</span></li>
                </ul>
                <div className="niche-actions">
                  <a href={`${APP_URL}/crear-tienda?vertical=productos`} className="btn btn--ink">
                    Crear tienda de productos
                  </a>
                  <a
                    href={DEMO_B2B_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline"
                  >
                    <span>Ver demo</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </article>
            </div>

            <div className="roadmap-block">
              <div className="roadmap-head">
                <span className="roadmap-eyebrow">Próximamente en PatioPyme</span>
                <p>Escríbenos para anotarte en la lista de espera y priorizar el próximo rubro.</p>
              </div>
              <div className="roadmap-grid">
                {WAITLIST_NICHES.map(({ name, desc, Icon }) => {
                  const waitlistHref =
                    buildWhatsAppUrl(
                      WHATSAPP_NUMBER,
                      `Hola PatioPyme, quiero anotarme en la lista de espera para ${name}.`
                    ) ?? `mailto:contacto@patiopyme.cl?subject=${encodeURIComponent(`Lista de espera: ${name}`)}`;
                  return (
                    <article key={name} className="roadmap-card">
                      <div className="roadmap-card-top">
                        <Icon size={18} aria-hidden="true" className="feature-icon" />
                        <strong>{name}</strong>
                        <span className="roadmap-pill">Pronto</span>
                      </div>
                      <p>{desc}</p>
                      <a
                        href={waitlistHref}
                        target={waitlistHref.startsWith("https://") ? "_blank" : undefined}
                        rel={waitlistHref.startsWith("https://") ? "noopener noreferrer" : undefined}
                        className="roadmap-link"
                      >
                        Unirme a la lista →
                      </a>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Honest comparison against market alternatives */}
        <section id="comparativa" className="section section-paper-2">
          <div className="container">
            <div className="section-head">
              <h2>Lo que realmente te cuesta vender online en Chile</h2>
              <p className="lead">
                Sin sorpresas en dólares, sin recargo por usar pasarelas locales y sin armar un puzle de apps pagas.
              </p>
            </div>

            <div className="compare-wrap stock">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th scope="col">Qué incluye</th>
                    <th scope="col" className="compare-ours">PatioPyme</th>
                    <th scope="col">Tiendanube</th>
                    <th scope="col">Shopify Chile</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Precio de entrada</th>
                    <td className="compare-ours"><strong>$7.990 CLP (IVA incl.)</strong></td>
                    <td>$7.999 + IVA (~$9.519)</td>
                    <td>Desde US$25 + IVA</td>
                  </tr>
                  <tr>
                    <th scope="row">Comisión extra por venta</th>
                    <td className="compare-ours"><strong>0%</strong></td>
                    <td>0%</td>
                    <td>2% en plan Basic</td>
                  </tr>
                  <tr>
                    <th scope="row">Venta mayorista / B2B nativo</th>
                    <td className="compare-ours"><strong>Incluido (Empresa)</strong></td>
                    <td>Requiere apps / plan alto</td>
                    <td>Requiere apps en USD</td>
                  </tr>
                  <tr>
                    <th scope="row">Crédito empresa + cheque</th>
                    <td className="compare-ours"><strong>Incluido (Empresa)</strong></td>
                    <td>No nativo</td>
                    <td>No nativo</td>
                  </tr>
                  <tr>
                    <th scope="row">Carga masiva Excel</th>
                    <td className="compare-ours"><strong>Desde Pro ($19.990 IVA incl.)</strong></td>
                    <td>En planes medios/altos</td>
                    <td>CSV básico / apps</td>
                  </tr>
                  <tr>
                    <th scope="row">Soporte cercano en Chile</th>
                    <td className="compare-ours"><strong>Directo en español</strong></td>
                    <td>Chat / WA (según plan)</td>
                    <td>Global</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="compare-note">
              Valores referenciales públicos en Chile a la fecha. Todas las plataformas aplican además la comisión propia de la pasarela de pago externa que elijas (Flow, Mercado Pago o Transbank).
            </p>
          </div>
        </section>

        {/* Cómo funciona */}
        <section id="como-funciona" className="section">
          <div className="container">
            <div className="section-head">
              <h2>Tu tienda funcionando en 3 pasos</h2>
              <p className="lead">
                Sin depender de programadores ni configuraciones interminables.
              </p>
            </div>

            <ol className="steps-list">
              <li className="step-row">
                <h3>Elige tu rubro y subdominio</h3>
                <p>
                  Selecciona Moda y Boutique o Productos y B2B, define tu nombre y accede de inmediato a tu tienda y panel visual.
                </p>
              </li>

              <li className="step-row">
                <h3>Carga tus productos y precios</h3>
                <p>
                  Publica a mano o importa cientos de SKUs desde Excel con stock, marcas, tallas o precios mayoristas y tarifas por comuna.
                </p>
              </li>

              <li className="step-row">
                <h3>Conecta tu pasarela y vende</h3>
                <p>
                  Configura Flow.cl, Mercado Pago o transferencia bancaria y recibe el 100% de tus ventas directo en tu cuenta.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* Características */}
        <section id="caracteristicas" className="section section-paper-2">
          <div className="container">
            <div className="section-head">
              <h2>Herramientas reales para B2C y B2B</h2>
              <p className="lead">
                Todo lo necesario para operar catálogo, pagos, crédito empresa y despachos en Chile.
              </p>
            </div>

            <dl className="features-rows">
              <div className="feature-row">
                <dt>
                  <CreditCard size={20} aria-hidden="true" className="feature-icon" />
                  <span>Pagos locales sin intermediarios</span>
                </dt>
                <dd>
                  Flow.cl, Mercado Pago Checkout Pro, transferencia bancaria directa y pago con cheque para clientes empresa aprobados.
                </dd>
              </div>

              <div className="feature-row">
                <dt>
                  <Building2 size={20} aria-hidden="true" className="feature-icon" />
                  <span>Clientes empresa y crédito</span>
                </dt>
                <dd>
                  Registro con RUT, razón social y giro, flujo de aprobación, límite de crédito y días de pago para distribuidoras B2B.
                </dd>
              </div>

              <div className="feature-row">
                <dt>
                  <Truck size={20} aria-hidden="true" className="feature-icon" />
                  <span>Despachos por comuna y retiro</span>
                </dt>
                <dd>
                  Configura retiro gratuito en tienda, tarifas diferenciadas por región o comuna y envío gratis sobre el monto que definas.
                </dd>
              </div>

              <div className="feature-row">
                <dt>
                  <ShieldCheck size={20} aria-hidden="true" className="feature-icon" />
                  <span>Stock protegido en checkout</span>
                </dt>
                <dd>
                  Reserva transaccional mientras el cliente paga para evitar sobreventa por talla o por SKU en productos de alta rotación.
                </dd>
              </div>

              <div className="feature-row">
                <dt>
                  <FileSpreadsheet size={20} aria-hidden="true" className="feature-icon" />
                  <span>Excel masivo, cupones y campañas</span>
                </dt>
                <dd>
                  Importa y exporta tu catálogo en Excel, activa campañas de descuento, cupones y correos a tus clientes.
                </dd>
              </div>

              <div className="feature-row">
                <dt>
                  <Palette size={20} aria-hidden="true" className="feature-icon" />
                  <span>Marca y dominio propio .cl</span>
                </dt>
                <dd>
                  Edita logo, paleta de colores, banners y secciones sin código. Conecta tu dominio personalizado .cl o .com desde el plan Pro.
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Founder program instead of fake testimonials */}
        <section className="section founder-section">
          <div className="container">
            <div className="founder-card stock">
              <div className="founder-copy">
                <span className="coral-stamp">Programa Fundadores · 20 cupos</span>
                <h2>Te ayudamos a migrar tu catálogo desde Excel gratis</h2>
                <p className="lead">
                  Si estás entre las primeras 20 pymes que lanzan su tienda en PatioPyme, cargamos tu catálogo inicial sin costo y congelas tu precio de lanzamiento mientras mantengas el plan activo.
                </p>
              </div>
              <div className="founder-actions">
                <a href={`${APP_URL}/crear-tienda`} className="btn btn--ink">
                  Reservar mi cupo
                </a>
                {waFounderUrl ? (
                  <a
                    href={waFounderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    <span>Consultar por WhatsApp</span>
                  </a>
                ) : (
                  <a href="mailto:contacto@patiopyme.cl" className="btn btn--outline">
                    <Mail size={16} aria-hidden="true" />
                    <span>Escribir por correo</span>
                  </a>
                )}
              </div>
            </div>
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
              <h2>Lleva tu negocio online sin pagar comisiones</h2>
              <p className="lead">
                Prueba gratis 14 días, elige tu rubro y empieza a vender directo a tus clientes o empresas en Chile.
              </p>
            </div>
            <div className="footer-cta-group">
              <a href={`${APP_URL}/crear-tienda`} className="btn btn--card">
                Crear mi tienda gratis
              </a>
              <span className="footer-cta-note">
                <Globe size={14} aria-hidden="true" />
                <span>Subdominio incluido · Dominio .cl desde Pro</span>
              </span>
            </div>
          </div>

          <div className="footer-inner">
            <BrandLogo dark />
            <nav className="footer-links" aria-label="Enlaces del pie de página">
              <a href="#rubros">Rubros</a>
              <a href="#comparativa">Comparativa</a>
              <a href="#como-funciona">Cómo funciona</a>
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

      <WhatsAppFloat phone={WHATSAPP_NUMBER} />
    </>
  );
}
