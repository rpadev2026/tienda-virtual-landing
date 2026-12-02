"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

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
    monthlyClp: 19900,
    features: [
      "Hasta 30 prendas activas",
      "Hasta 2 usuarios en tu equipo",
      "Subdominio incluido",
      "Pagos directos con Flow o Mercado Pago",
      "0% comisión por venta",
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
      "Tarifas por comuna/región en Chile",
      "Cupones, ofertas y newsletter integrado",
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
      "Importación y exportación masiva Excel",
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
    <section id="planes" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <span className="pill">Precios transparentes en CLP</span>
          <h2>Elige el plan que acompaña tu crecimiento</h2>
          <p>
            Todos los planes incluyen <strong>14 días de prueba gratis</strong> y{" "}
            <strong>0% comisión por tus ventas</strong>.
          </p>

          <div className="billing-toggle" role="group" aria-label="Frecuencia de pago">
            <button
              type="button"
              className={!annual ? "billing-btn billing-btn-active" : "billing-btn"}
              onClick={() => setAnnual(false)}
            >
              Mensual
            </button>
            <button
              type="button"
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
            return (
              <article
                key={plan.id}
                className={`plan-card ${plan.popular ? "plan-card-popular" : ""}`}
              >
                {plan.popular ? <span className="popular-badge">Más popular</span> : null}

                <div>
                  <h3>{plan.name}</h3>
                  <p className="plan-tagline">{plan.tagline}</p>
                </div>

                <div className="plan-price">
                  <strong className="tabular-nums">{formatClp(price)}</strong>
                  <span>/ mes</span>
                </div>

                <ul className="plan-features">
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <CheckCircle2 size={17} aria-hidden="true" className="feat-icon" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`${appUrl}/crear-tienda`}
                  className={`btn ${plan.popular ? "btn-primary" : "btn-outline"} btn-full`}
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
