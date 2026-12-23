"use client";

import React, { useState } from "react";
import { ExternalLink, Shirt, Package } from "lucide-react";

type NicheTab = "ropa" | "productos";

export function HeroShowcase({
  demoRopaUrl,
  demoB2bUrl,
}: {
  demoRopaUrl: string;
  demoB2bUrl: string;
}) {
  const [tab, setTab] = useState<NicheTab>("ropa");

  return (
    <div
      className="hero-slot"
      aria-label="Vista previa interactiva de tiendas creadas con PatioPyme"
    >
      <div className="sheet stock store-preview">
        <div className="niche-tabs" role="tablist" aria-label="Rubros disponibles">
          <button
            type="button"
            role="tab"
            id="tab-ropa"
            aria-selected={tab === "ropa"}
            aria-controls="panel-ropa"
            className={`niche-tab ${tab === "ropa" ? "niche-tab-active" : ""}`}
            onClick={() => setTab("ropa")}
          >
            <Shirt size={14} aria-hidden="true" />
            <span>Moda y Boutique</span>
          </button>
          <button
            type="button"
            role="tab"
            id="tab-productos"
            aria-selected={tab === "productos"}
            aria-controls="panel-productos"
            className={`niche-tab ${tab === "productos" ? "niche-tab-active" : ""}`}
            onClick={() => setTab("productos")}
          >
            <Package size={14} aria-hidden="true" />
            <span>Productos y B2B</span>
          </button>
        </div>

        {tab === "ropa" ? (
          <div role="tabpanel" id="panel-ropa" aria-labelledby="tab-ropa" className="preview-panel">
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
                <strong className="preview-brand">Colección Otoño · Boutique</strong>
                <span className="preview-meta">Ejemplo ilustrativo · Stock por talla en vivo</span>
              </div>
              <span className="preview-badge">Retiro + Despacho comuna</span>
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
              <span>Flow · Mercado Pago · Transferencia</span>
              <a
                href={demoRopaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="preview-demo-link"
              >
                <span>Ver demo</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : (
          <div role="tabpanel" id="panel-productos" aria-labelledby="tab-productos" className="preview-panel">
            <div className="preview-chrome">
              <div className="preview-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="sheet-domain">distribuidora.patiopyme.cl</span>
              <span className="coral-stamp">B2C + B2B</span>
            </div>

            <div className="preview-store-head">
              <div>
                <strong className="preview-brand">Artículos de Aseo · Distribuidora</strong>
                <span className="preview-meta">Ejemplo ilustrativo · Detalle y mayorista</span>
              </div>
              <span className="preview-badge">Crédito empresa + Excel</span>
            </div>

            <div className="preview-catalog-list">
              <div className="preview-item">
                <div className="preview-swatch swatch-b1" aria-hidden="true">C</div>
                <div className="preview-item-info">
                  <strong>Cloro Gel Industrial 5 L</strong>
                  <span>Mayorista desde 6 un · SKU ASE-014</span>
                </div>
                <strong className="fig preview-price">$4.990</strong>
              </div>
              <div className="preview-item">
                <div className="preview-swatch swatch-b2" aria-hidden="true">P</div>
                <div className="preview-item-info">
                  <strong>Papel Higiénico Jumbo ×6</strong>
                  <span>Cuenta empresa · Crédito 30 días</span>
                </div>
                <strong className="fig preview-price">$14.490</strong>
              </div>
              <div className="preview-item">
                <div className="preview-swatch swatch-b3" aria-hidden="true">D</div>
                <div className="preview-item-info">
                  <strong>Detergente Líquido 5 L</strong>
                  <span>Stock en vivo · Despacho RM / Regiones</span>
                </div>
                <strong className="fig preview-price">$6.290</strong>
              </div>
            </div>

            <div className="preview-checkout-bar">
              <span>Flow · Mercado Pago · Transferencia</span>
              <a
                href={demoB2bUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="preview-demo-link"
              >
                <span>Ver demo</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
