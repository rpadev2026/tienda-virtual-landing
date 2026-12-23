"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export function SiteHeader({ appUrl }: { appUrl: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#" aria-label="PatioPyme inicio" className="brand-link">
          <BrandLogo />
        </a>

        <nav className="header-nav" aria-label="Navegación principal">
          <a href="#rubros">Rubros</a>
          <a href="#comparativa">Comparativa</a>
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#planes">Planes</a>
          <a href="#faq">FAQ</a>
        </nav>

        <div className="header-actions">
          <Link href="/ingresar" className="btn btn--outline">
            Ingresar
          </Link>
          <a href={`${appUrl}/crear-tienda`} className="btn btn--ink">
            Crear tienda gratis
          </a>
          <button
            type="button"
            className="header-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav-drawer"
          className="mobile-nav-drawer"
          aria-label="Navegación móvil"
        >
          <a href="#rubros" onClick={() => setMenuOpen(false)}>
            Rubros
          </a>
          <a href="#comparativa" onClick={() => setMenuOpen(false)}>
            Comparativa
          </a>
          <a href="#como-funciona" onClick={() => setMenuOpen(false)}>
            Cómo funciona
          </a>
          <a href="#planes" onClick={() => setMenuOpen(false)}>
            Planes
          </a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>
            Preguntas frecuentes
          </a>
          <Link href="/ingresar" onClick={() => setMenuOpen(false)}>
            Ingresar a mi tienda
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
