"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

interface PlanDef {
  id: "starter" | "pro" | "boutique";
  name: string;
  tagline: string;
  monthlyClp: number;
  popular?: boolean;
  features: string[];
}

const PLANS: PlanDef[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Ideal para lanzar tu primera tienda y validar tus ventas.",
    monthlyClp: 14900,
    features: [
      "Hasta 30 prendas activas",
      "Hasta 2 usuarios en tu equipo",
      "Despacho por comuna y cupones",
      "Pagos directos con Flow o Mercado Pago",
      "Subdominio incluido y 0% comisión",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "Para marcas en crecimiento con dominio propio y más catálogo.",
    monthlyClp: 39900,
    popular: true,
    features: [
      "Hasta 250 prendas activas",
      "Hasta 5 usuarios con roles",
      "Dominio propio (.cl / .com)",
      "Todo lo incluido en Starter",
      "Newsletter y campañas integradas",
    ],
  },
  {
    id: "boutique",
    name: "Boutique",
    tagline: "Operación sin límites para marcas consolidadas.",
    monthlyClp: 69900,
    features: [
      "Catálogo ilimitado de prendas",
      "Equipo y roles ilimitados",
      "Dominio propio (.cl / .com)",
      "Exportación masiva de catálogo a Excel",
      "Soporte prioritario directo",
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
              Todos los planes incluyen 14 días de prueba gratis y 0% comisión por tus ventas.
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
            }`;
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
                    <span>CLP / mes</span>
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
                  Comenzar 14 días gratis
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
