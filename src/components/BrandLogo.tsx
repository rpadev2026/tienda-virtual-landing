import React from "react";

export function BrandLogo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="brand-lockup" translate="no">
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="brand-mark"
      >
        <rect
          width="36"
          height="36"
          rx="9"
          className={dark ? "brand-mark-bg-dark" : "brand-mark-bg"}
        />
        <path
          d="M9 13.5C9 10.4624 11.4624 8 14.5 8H21.5C24.5376 8 27 10.4624 27 13.5V15H9V13.5Z"
          fill="#DF7857"
        />
        <path
          d="M10.5 15H25.5V25C25.5 26.3807 24.3807 27.5 23 27.5H13C11.6193 27.5 10.5 26.3807 10.5 25V15Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M15.5 27.5V21C15.5 19.6193 16.6193 18.5 18 18.5C19.3807 18.5 20.5 19.6193 20.5 21V27.5"
          className="brand-mark-check"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className={`brand-wordmark ${dark ? "brand-wordmark-dark" : ""}`}>
        Patio<span>Pyme</span>
      </span>
    </span>
  );
}
