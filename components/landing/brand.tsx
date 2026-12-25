import React from 'react';

interface BrandProps {
  markOnly?: boolean;
}

export function Brand({ markOnly = false }: BrandProps) {
  return (
    <span className="lp-brand-inner">
      <span className="lp-brand-mark" aria-hidden="true">
        <svg viewBox="0 0 20 20" fill="none" width="15" height="15">
          <rect
            x="2.2"
            y="4.2"
            width="15.6"
            height="11.6"
            rx="2.6"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M3.2 6.4 10 11.1l6.8-4.7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {!markOnly && (
        <span className="lp-brand-word">
          Email<span className="lp-brand-suffix">.Pro</span>
        </span>
      )}
    </span>
  );
}
