"use client";

import React, { useState } from "react";

function toSlug(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

export function HeroSubdomainForm({ appUrl }: { appUrl: string }) {
  const [storeName, setStoreName] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = storeName.trim();
    const slug = toSlug(cleanName);
    const target = new URL(`${appUrl}/crear-tienda`);
    if (cleanName) target.searchParams.set("name", cleanName);
    if (slug) target.searchParams.set("slug", slug);
    window.location.href = target.toString();
  };

  return (
    <form className="hero-domain-form" onSubmit={handleSubmit} aria-label="Crear tu tienda con subdominio">
      <div className="hero-domain-input-wrap">
        <label htmlFor="hero-store-name" className="sr-only">
          Nombre de tu tienda o marca
        </label>
        <input
          id="hero-store-name"
          type="text"
          className="hero-domain-input"
          placeholder="tumarca"
          value={storeName}
          onChange={(e) => setStoreName(e.target.value)}
          maxLength={60}
          autoComplete="off"
        />
        <span className="hero-domain-suffix" aria-hidden="true">
          .patiopyme.cl
        </span>
      </div>
      <button type="submit" className="hero-domain-submit">
        Crear mi tienda
      </button>
    </form>
  );
}
