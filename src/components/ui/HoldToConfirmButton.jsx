'use client';

import React, { useState, useRef, useEffect } from 'react';

/**
 * Reusable Hold-to-Confirm micro-interaction button.
 * Requires holding pointer or Enter/Space for `holdMs` (default 900ms) to trigger `onConfirm`.
 */
export default function HoldToConfirmButton({
  children,
  onConfirm,
  holdMs = 900,
  className = '',
  progressClassName = 'bg-white/25',
  disabled = false,
  ...rest
}) {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const rafRef = useRef(null);
  const startRef = useRef(0);

  const stop = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    setHolding(false);
    setProgress(0);
  };

  const start = () => {
    if (disabled) return;
    stop();
    setHolding(true);
    startRef.current = performance.now();

    const tick = (now) => {
      const elapsed = now - startRef.current;
      const pct = Math.min(1, elapsed / holdMs);
      setProgress(pct);
      if (pct >= 1) {
        stop();
        if (typeof onConfirm === 'function') onConfirm();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => stop(), []);

  return (
    <button
      type="button"
      disabled={disabled}
      onPointerDown={start}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !holding) {
          e.preventDefault();
          start();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === 'Enter' || e.key === ' ') stop();
      }}
      aria-label={rest['aria-label'] || 'Hold to confirm action'}
      className={`relative overflow-hidden select-none toggle-squash ${className}`}
      {...rest}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 pointer-events-none transition-[width] duration-75 ${progressClassName}`}
        style={{ width: `${Math.round(progress * 100)}%` }}
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-1.5">
        {children}
      </span>
    </button>
  );
}
