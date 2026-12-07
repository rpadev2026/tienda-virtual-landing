"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";

interface TenantOption {
  slug: string;
  name: string;
}

type ViewMode = "login" | "recover_request" | "recover_confirm";

export function LoginFormClient({
  appUrl,
  initialExpiredError = false,
}: {
  appUrl: string;
  initialExpiredError?: boolean;
}) {
  const [mode, setMode] = useState<ViewMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [requiresEmailCode, setRequiresEmailCode] = useState(false);
  const [twoFactorToken, setTwoFactorToken] = useState<string | null>(null);
  const [tenantSlug, setTenantSlug] = useState("");
  const [tenants, setTenants] = useState<TenantOption[]>([]);
  const [resetCode, setResetCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(
    initialExpiredError
      ? "El enlace de acceso expiró. Ingresa tus datos nuevamente."
      : null
  );

  const handleSubmitLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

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

    if (requiresEmailCode && !twoFactorToken && verificationCode.trim().length < 6) {
      setErrorMsg("Ingresa el código de 6 dígitos enviado a tu correo.");
      document.getElementById("login-code")?.focus();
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
          verificationCode: requiresEmailCode ? verificationCode.trim() : undefined,
          twoFactorToken: twoFactorToken || undefined,
          tenantSlug: tenantSlug || undefined,
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        requiresEmailCode?: boolean;
        requiresTenantSelection?: boolean;
        twoFactorToken?: string;
        tenants?: TenantOption[];
        redirectUrl?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        setErrorMsg(
          data?.error ?? "No pudimos verificar tus credenciales. Intenta nuevamente."
        );
        return;
      }

      if (data.requiresEmailCode) {
        setRequiresEmailCode(true);
        setInfoMsg("Enviamos un código de 6 dígitos a tu correo electrónico.");
        return;
      }

      if (data.requiresTenantSelection && data.tenants && data.tenants.length > 0) {
        if (data.twoFactorToken) setTwoFactorToken(data.twoFactorToken);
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

  const handleResendCode = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    setResendLoading(true);
    try {
      const res = await fetch(`${appUrl}/api/auth`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "staff_handoff_login",
          email: email.trim(),
          password,
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !data?.ok) {
        setErrorMsg(data?.error ?? "No pudimos reenviar el código.");
        return;
      }
      setInfoMsg("Enviamos un nuevo código a tu correo electrónico.");
    } catch {
      setErrorMsg("No pudimos conectar con el servidor de tiendas.");
    } finally {
      setResendLoading(false);
    }
  };

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Ingresa un correo electrónico válido.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${appUrl}/api/auth`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "request_password_reset",
          email: trimmedEmail,
          isAdminFlow: true,
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !data?.ok) {
        setErrorMsg(data?.error ?? "No pudimos enviar el código de recuperación.");
        return;
      }
      setMode("recover_confirm");
      setInfoMsg("Enviamos un código de recuperación a tu correo.");
    } catch {
      setErrorMsg("No pudimos conectar con el servidor de tiendas.");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    if (resetCode.trim().length < 6) {
      setErrorMsg("Ingresa el código de 6 dígitos enviado a tu correo.");
      return;
    }
    if (newPassword.length < 8) {
      setErrorMsg("La nueva contraseña debe tener al menos 8 caracteres.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${appUrl}/api/auth`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "confirm_password_reset",
          email: email.trim(),
          code: resetCode.trim(),
          newPassword,
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !data?.ok) {
        setErrorMsg(data?.error ?? "No pudimos actualizar la contraseña.");
        return;
      }
      setMode("login");
      setPassword("");
      setResetCode("");
      setNewPassword("");
      setRequiresEmailCode(false);
      setTwoFactorToken(null);
      setInfoMsg("Contraseña actualizada. Ya puedes ingresar con tu nueva clave.");
    } catch {
      setErrorMsg("No pudimos conectar con el servidor de tiendas.");
    } finally {
      setLoading(false);
    }
  };

  if (mode === "recover_request") {
    return (
      <form onSubmit={handleRequestReset} className="login-form" noValidate>
        <div className="field-group">
          <label htmlFor="recover-email" className="field-label">
            Correo electrónico
          </label>
          <input
            id="recover-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu-correo@ejemplo.cl"
            className="field-input"
            disabled={loading}
          />
        </div>

        <div className="field-feedback" role="alert" aria-live="polite">
          {errorMsg ? (
            <p className="field-error">
              <AlertCircle size={16} aria-hidden="true" />
              <span>{errorMsg}</span>
            </p>
          ) : null}
        </div>

        <button type="submit" className="btn btn--ink btn-full" disabled={loading}>
          {loading ? "Enviando código…" : "Enviar código de recuperación"}
        </button>

        <button
          type="button"
          className="login-inline-link"
          style={{ background: "none", border: 0, padding: 0, textAlign: "left", cursor: "pointer" }}
          onClick={() => {
            setMode("login");
            setErrorMsg(null);
            setInfoMsg(null);
          }}
        >
          Volver a iniciar sesión
        </button>
      </form>
    );
  }

  if (mode === "recover_confirm") {
    return (
      <form onSubmit={handleConfirmReset} className="login-form" noValidate>
        <div className="field-group">
          <label htmlFor="recover-code" className="field-label">
            Código recibido en tu correo
          </label>
          <input
            id="recover-code"
            type="text"
            inputMode="numeric"
            maxLength={6}
            required
            value={resetCode}
            onChange={(e) => setResetCode(e.target.value.replace(/\D+/g, ""))}
            placeholder="000000"
            className="field-input"
            disabled={loading}
          />
        </div>

        <div className="field-group">
          <label htmlFor="recover-password" className="field-label">
            Nueva contraseña
          </label>
          <input
            id="recover-password"
            type="password"
            autoComplete="new-password"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Mínimo 8 caracteres"
            className="field-input"
            disabled={loading}
          />
        </div>

        <div className="field-feedback" role="alert" aria-live="polite">
          {infoMsg ? (
            <p style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--color-success)", fontSize: "0.9rem" }}>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>{infoMsg}</span>
            </p>
          ) : null}
          {errorMsg ? (
            <p className="field-error">
              <AlertCircle size={16} aria-hidden="true" />
              <span>{errorMsg}</span>
            </p>
          ) : null}
        </div>

        <button type="submit" className="btn btn--ink btn-full" disabled={loading}>
          {loading ? "Actualizando…" : "Actualizar contraseña"}
        </button>

        <button
          type="button"
          className="login-inline-link"
          style={{ background: "none", border: 0, padding: 0, textAlign: "left", cursor: "pointer" }}
          onClick={() => {
            setMode("login");
            setErrorMsg(null);
            setInfoMsg(null);
          }}
        >
          Volver a iniciar sesión
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmitLogin} className="login-form" noValidate>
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
          onChange={(e) => {
            setEmail(e.target.value);
            setErrorMsg(null);
            setInfoMsg(null);
            setRequiresEmailCode(false);
            setTwoFactorToken(null);
            setTenants([]);
          }}
          placeholder="dueno@tutienda.cl"
          className="field-input"
          disabled={loading}
        />
      </div>

      <div className="field-group">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
          <label htmlFor="login-password" className="field-label">
            Contraseña
          </label>
          <button
            type="button"
            className="login-inline-link"
            style={{ background: "none", border: 0, padding: 0, fontSize: "0.85rem", cursor: "pointer" }}
            onClick={() => {
              setMode("recover_request");
              setErrorMsg(null);
              setInfoMsg(null);
            }}
          >
            ¿Olvidaste tu contraseña?
          </button>
        </div>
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

      {requiresEmailCode && !twoFactorToken ? (
        <div className="field-group">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
            <label htmlFor="login-code" className="field-label">
              Código de verificación (enviado a tu correo)
            </label>
            <button
              type="button"
              className="login-inline-link"
              style={{ background: "none", border: 0, padding: 0, fontSize: "0.85rem", cursor: "pointer" }}
              onClick={handleResendCode}
              disabled={loading || resendLoading}
            >
              {resendLoading ? "Reenviando…" : "Reenviar código"}
            </button>
          </div>
          <input
            id="login-code"
            name="verificationCode"
            type="text"
            inputMode="numeric"
            maxLength={6}
            required
            value={verificationCode}
            onChange={(e) => setVerificationCode(e.target.value.replace(/\D+/g, ""))}
            placeholder="000000"
            className="field-input"
            disabled={loading}
          />
        </div>
      ) : null}

      {tenants.length > 0 ? (
        <div className="field-group">
          <label htmlFor="login-tenant" className="field-label">
            Elige dónde entrar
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
        {infoMsg ? (
          <p style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--color-success)", fontSize: "0.9rem" }}>
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>{infoMsg}</span>
          </p>
        ) : null}
        {errorMsg ? (
          <p className="field-error">
            <AlertCircle size={16} aria-hidden="true" />
            <span>{errorMsg}</span>
          </p>
        ) : null}
      </div>

      <button type="submit" className="btn btn--ink btn-full" disabled={loading}>
        {loading
          ? "Verificando acceso…"
          : requiresEmailCode && !twoFactorToken
          ? "Verificar código e ingresar"
          : "Entrar a mi panel"}
      </button>
    </form>
  );
}
