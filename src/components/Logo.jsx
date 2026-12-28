'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Coral tile with a dark F and a gold play triangle (same drawing as public/brand/flixprime-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="12" fill="#ff6f5e" />
      <path d="M18 14h10v36H18z M18 14h30v9H18z M18 28h22v8H18z" fill="#1d0b08" />
      <path d="M38 40l13 7.5-13 7.5z" fill="#e9d9a8" stroke="#ff6f5e" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

/** FlixPrime logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="FlixPrime — home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Flix</span>
        <span className="mi-logo__sub">Prime</span>
      </span>
    </Link>
  );
}
