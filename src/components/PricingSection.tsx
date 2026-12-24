"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

interface PlanDef {
  id: "emprende" | "pro" | "empresa";
  name: string;
  tagline: string;
  monthlyClp: number;
  popular?: boolean;
  ctaLabel: string;
  features: string[];
}

const PLANS: PlanDef[] = [
  {
    id: "emprende",
    name: "Emprende",
    tagline: "Para lanzar tu tienda online y empezar a vender con tu propia marca.",
    monthlyClp: 7990,
    ctaLabel: "Comenzar 14 días gratis",
    features: [
      "Hasta 100 productos activos",
      "Hasta 2 usuarios en tu equipo",
      "Subdominio incluido (.patiopyme.cl)",
      "Despacho por comuna, retiro y cupones",
      "Pagos con Flow, Mercado Pago o transferencia",
      "0% comisión por venta",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "Para tiendas en crecimiento con dominio propio y catálogo más amplio.",
    monthlyClp: 19990,
    popular: true,
    ctaLabel: "Elegir plan Pro",
    features: [
      "Hasta 500 productos activos",
      "Hasta 5 usuarios con roles y permisos",
      "Dominio propio (.cl o .com)",
      "Importación y exportación masiva Excel",
      "Newsletter, campañas y ofertas",
      "Todo lo incluido en Emprende",
    ],
  },
  {
    id: "empresa",
    name: "Empresa / B2B",
    tagline: "Para distribuidoras y marcas con venta mayorista y crédito empresa.",
    monthlyClp: 39990,
    ctaLabel: "Elegir Empresa / B2B",
    features: [
      "Catálogo ilimitado de productos",
      "Clientes empresa (RUT, giro, aprobación)",
      "Precios mayoristas y límite de crédito",
      "Pagos con transferencia B2B y crédito",
      "Equipo y roles ilimitados",
      "Soporte prioritario directo por WhatsApp",
    ],
  },
];

function formatClp(amount: number): string {
  return `$${amount.toLocaleString("es-CL")}`;
}

export function PricingSection({ appUrl }: { appUrl: string }) {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="planes" className="section section-board">
      <div className="container">
        <div className="section-head section-head-split">
          <div>
            <h2>Precios transparentes en pesos chilenos</h2>
            <p className="lead">
              Planes pensados para competir en Chile: 14 días de prueba gratis y 0% comisión por venta.
            </p>
          </div>

          <div className="billing-toggle" role="group" aria-label="Frecuencia de pago">
            <button
              type="button"
              aria-pressed={!annual}
              className={!annual ? "billing-btn billing-btn-active" : "billing-btn"}
              onClick={() => setAnnual(false)}
            >
              Mensual
            </button>
            <button
              type="button"
              aria-pressed={annual}
              className={annual ? "billing-btn billing-btn-active" : "billing-btn"}
              onClick={() => setAnnual(true)}
            >
              Anual <span className="discount-tag">-20%</span>
            </button>
          </div>
        </div>

        <div className="pricing-grid">
          {PLANS.map((plan) => {
            const price = annual ? Math.round(plan.monthlyClp * 0.8) : plan.monthlyClp;
            const annualTotal = price * 12;
            const ctaHref = `${appUrl}/crear-tienda?plan=${plan.id}&billing=${
              annual ? "annual" : "monthly"
            }${plan.id === "empresa" ? "&vertical=productos" : ""}`;
            return (
              <article
                key={plan.id}
                className={`plan-card stock ${plan.popular ? "plan-card-popular" : ""}`}
              >
                <div className="plan-top">
                  <div className="plan-title-row">
                    <h3>{plan.name}</h3>
                    {plan.popular ? <span className="popular-stamp">Más popular</span> : null}
                  </div>
                  <p className="plan-tagline">{plan.tagline}</p>
                </div>

                <div className="plan-price-wrap">
                  <div className="plan-price">
                    <strong className="fig">{formatClp(price)}</strong>
                    <span>CLP / mes · IVA incl.</span>
                    {annual ? (
                      <s className="plan-price-old fig">{formatClp(plan.monthlyClp)}</s>
                    ) : null}
                  </div>
                  {annual ? (
                    <p className="plan-annual-note">
                      Facturado anualmente ({formatClp(annualTotal)} CLP/año)
                    </p>
                  ) : null}
                </div>

                <ul className="plan-features">
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <Check size={16} aria-hidden="true" className="feat-icon" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={ctaHref}
                  className={`btn ${plan.popular ? "btn--ink" : "btn--outline"} btn-full`}
                >
                  {plan.ctaLabel}
                </a>
              </article>
            );
          })}
        </div>

        <p className="pricing-footnote">
          Valores finales en pesos chilenos (CLP), IVA incluido. Sin contratos de permanencia ni cobro extra por venta.
          Las pasarelas externas (Flow o Mercado Pago) aplican solo su propia tarifa por transacción.
        </p>
      </div>
    </section>
  );
}
