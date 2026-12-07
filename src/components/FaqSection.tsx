"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "¿Cobran comisión por cada venta que realizo?",
    a: "No. Tu tienda paga una suscripción mensual fija y el 100% de tus ventas va directo a tu cuenta de Flow.cl o Mercado Pago (solo aplican las comisiones propias de la pasarela que elijas).",
  },
  {
    q: "¿Necesito conocimientos técnicos o de programación?",
    a: "Para nada. Creas tu tienda en minutos y administras portada, colores, menú, productos, tallas, cupones y pedidos desde un panel visual en español.",
  },
  {
    q: "¿Puedo conectar mi dominio propio (.cl o .com)?",
    a: "Sí. Desde el plan Pro puedes conectar tu dominio personalizado directamente desde el panel de tu tienda, además de contar con subdominio desde el primer día.",
  },
  {
    q: "¿Cómo funcionan los despachos en Chile?",
    a: "Puedes activar retiro en tienda y configurar tarifas diferenciadas por región o comuna en Chile, con envío gratis configurable desde el monto que tú definas.",
  },
  {
    q: "¿Qué pasa al terminar los 14 días de prueba?",
    a: "Puedes activar tu plan mensual o anual desde tu panel de administración pagando con Flow o Mercado Pago. Tus prendas y configuración se mantienen intactos.",
  },
  {
    q: "¿Cómo funcionan las boletas o facturas ante el SII?",
    a: "Cada tienda recibe sus pagos directo en su propia cuenta de Flow.cl, Mercado Pago o transferencia bancaria, y emite su boleta o factura electrónica al cliente como en cualquier venta de su comercio.",
  },
  {
    q: "¿Puedo cancelar o exportar mi catálogo si me cambio?",
    a: "Sí. No hay contratos de permanencia ni multas. Puedes exportar tus prendas a Excel o cancelar tu suscripción cuando quieras desde tu panel.",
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
            Respuestas directas sobre comisiones, dominios y despachos en Chile.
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
