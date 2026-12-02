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
      >
        <defs>
          <linearGradient id="tv-logo-grad" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
        <rect width="36" height="36" rx="10" fill="url(#tv-logo-grad)" />
        <path
          d="M11.5 14.5C11.5 11.4624 13.9624 9 17 9H19C22.0376 9 24.5 11.4624 24.5 14.5V15H11.5V14.5Z"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M9.5 15.5C9.5 14.3954 10.3954 13.5 11.5 13.5H24.5C25.6046 13.5 26.5 14.3954 26.5 15.5L25.2 24.8C25.0604 25.8004 24.2054 26.5 23.1955 26.5H12.8045C11.7946 26.5 10.9396 25.8004 10.8 24.8L9.5 15.5Z"
          fill="rgba(255,255,255,0.16)"
          stroke="white"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M15 19.5L17.2 21.7L21.5 17.5"
          stroke="white"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={`brand-wordmark ${dark ? "brand-wordmark-dark" : ""}`}>
        Tienda<span>Virtual</span>
      </span>
    </span>
  );
}
