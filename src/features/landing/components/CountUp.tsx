'use client';

import React, { useEffect, useState } from 'react';
import { prefersReducedMotion, useInView } from '@/hooks/useInView';

/** Angka yang naik perlahan dari 0 saat pertama kali terlihat. */
export function CountUp({ to, durasi = 1600 }: { to: number; durasi?: number }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.5);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) return setN(to);
    const mulai = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - mulai) / durasi);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, durasi]);

  return (
    <span ref={ref} aria-label={to.toLocaleString('id-ID')}>
      {n.toLocaleString('id-ID')}
    </span>
  );
}
