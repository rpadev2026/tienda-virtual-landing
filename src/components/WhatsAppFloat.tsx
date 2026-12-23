import React from "react";
import { MessageCircle } from "lucide-react";

export function buildWhatsAppUrl(rawPhone: string, message: string): string | null {
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppFloat({ phone }: { phone: string }) {
  const href = buildWhatsAppUrl(
    phone,
    "Hola PatioPyme, quiero consultar por una tienda online para mi negocio."
  );
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Escribir a PatioPyme por WhatsApp"
    >
      <MessageCircle size={18} aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
