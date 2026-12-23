"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "¿Cobran comisión por cada venta que realizo?",
    a: "No. Pagas una suscripción fija en pesos chilenos y el 100% de tus ventas va directo a tu cuenta de Flow.cl, Mercado Pago o banco (solo aplican las comisiones propias de la pasarela que elijas).",
  },
  {
    q: "¿Sirve tanto para ropa como para venta de productos o mayorista (B2B)?",
    a: "Sí. Hoy contamos con dos plataformas especializadas: Moda y Boutique (tallas, colores y reserva de stock por variante) y Productos / B2B (ideal para artículos de aseo, librerías, ferreterías y distribuidoras, con precio mayorista, clientes empresa y crédito).",
  },
  {
    q: "¿Puedo cargar cientos de productos de una sola vez?",
    a: "Sí. Desde el plan Pro puedes importar y exportar todo tu catálogo en Excel. Además, para las primeras 20 tiendas fundadoras ofrecemos apoyo gratuito en la carga inicial.",
  },
  {
    q: "¿Puedo conectar mi dominio propio (.cl o .com)?",
    a: "Sí. Desde el plan Pro puedes conectar tu dominio personalizado directamente desde el panel, además de contar con tu subdominio .patiopyme.cl desde el primer día.",
  },
  {
    q: "¿Cómo funcionan los despachos en Chile?",
    a: "Puedes activar retiro en tienda y configurar tarifas por región o comuna en Chile (con envío gratis sobre el monto que tú definas), listas para trabajar con tu courier habitual o reparto propio.",
  },
  {
    q: "¿Cómo funcionan las boletas o facturas ante el SII?",
    a: "Cada tienda recibe los pagos directo en su propia cuenta y emite su boleta o factura electrónica como en cualquier venta de su comercio (especialmente en B2B, los datos de facturación del cliente empresa quedan registrados en el pedido).",
  },
  {
    q: "¿Qué pasa con las cafeterías, barberías y estudios jurídicos?",
    a: "Son los próximos rubros en nuestra hoja de ruta. Puedes dejarnos un mensaje por WhatsApp o correo para anotarte en la lista de espera y tener prioridad al lanzamiento.",
  },
  {
    q: "¿Puedo cancelar o exportar mis datos cuando quiera?",
    a: "Sí. No hay contratos de permanencia ni multas. Puedes exportar tu catálogo a Excel o cancelar tu suscripción desde tu panel en cualquier momento.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <div className="container faq-layout">
        <div className="section-head">
          <h2>Resolvemos tus dudas antes de partir</h2>
          <p className="lead">
            Respuestas claras sobre precios, rubros, B2B, SII y despachos en Chile.
          </p>
        </div>

        <div className="faq-list">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.q} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={isOpen ? "faq-chevron faq-chevron-open" : "faq-chevron"}
                  />
                </button>
                {isOpen ? (
                  <p id={panelId} className="faq-answer">
                    {item.a}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
