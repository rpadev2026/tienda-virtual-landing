"use client";

import React, { useState } from "react";
import { AlertCircle } from "lucide-react";

interface TenantOption {
  slug: string;
  name: string;
}

export function LoginFormClient({
  appUrl,
  initialExpiredError = false,
}: {
  appUrl: string;
  initialExpiredError?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tenantSlug, setTenantSlug] = useState("");
  const [tenants, setTenants] = useState<TenantOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(
    initialExpiredError
      ? "El enlace de acceso expiró. Ingresa tus datos nuevamente."
      : null
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Ingresa un correo electrónico válido.");
      document.getElementById("login-email")?.focus();
      return;
    }

    if (!password) {
      setErrorMsg("Ingresa tu contraseña.");
      document.getElementById("login-password")?.focus();
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${appUrl}/api/auth`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "staff_handoff_login",
          email: trimmedEmail,
          password,
          tenantSlug: tenantSlug || undefined,
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        requiresTenantSelection?: boolean;
        tenants?: TenantOption[];
        redirectUrl?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        setErrorMsg(
          data?.error ?? "No pudimos verificar tus credenciales. Intenta nuevamente."
        );
        return;
      }

      if (data.requiresTenantSelection && data.tenants && data.tenants.length > 0) {
        setTenants(data.tenants);
        setTenantSlug(data.tenants[0].slug);
        return;
      }

      if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
        return;
      }

      setErrorMsg("No recibimos la dirección de tu tienda. Intenta nuevamente.");
    } catch {
      setErrorMsg("No pudimos conectar con el servidor de tiendas.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="login-form" noValidate>
      <div className="field-group">
        <label htmlFor="login-email" className="field-label">
          Correo electrónico
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="dueno@tutienda.cl"
          className="field-input"
          disabled={loading}
        />
      </div>

      <div className="field-group">
        <label htmlFor="login-password" className="field-label">
          Contraseña
        </label>
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Tu contraseña de acceso"
          className="field-input"
          disabled={loading}
        />
      </div>

      {tenants.length > 0 ? (
        <div className="field-group">
          <label htmlFor="login-tenant" className="field-label">
            Elige tu tienda
          </label>
          <select
            id="login-tenant"
            name="tenantSlug"
            value={tenantSlug}
            onChange={(e) => setTenantSlug(e.target.value)}
            className="field-input"
            disabled={loading}
          >
            {tenants.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.name}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      <div className="field-feedback" role="alert" aria-live="polite">
        {errorMsg ? (
          <p className="field-error">
            <AlertCircle size={16} aria-hidden="true" />
            <span>{errorMsg}</span>
          </p>
        ) : null}
      </div>

      <button type="submit" className="btn btn--ink btn-full" disabled={loading}>
        {loading ? "Verificando acceso…" : "Entrar a mi panel"}
      </button>
    </form>
  );
}
