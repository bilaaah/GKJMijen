'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/common';
import { prefersReducedMotion } from '@/hooks/useInView';
import { PILAR, TENTANG } from '../content';

/** Foto yang miring 3D mengikuti kursor. Jika gkjmijen.png belum ada, pakai foto gedung. */
function FotoTilt() {
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [src, setSrc] = useState(TENTANG.foto);

  // Gambar yang gagal dimuat sebelum React siap tidak memicu onError: cek ulang sekali
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setSrc(TENTANG.fotoCadangan);
  }, []);

  const gerak = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
    el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`);
  };
  const reset = () => {
    ref.current?.style.setProperty('--rx', '0deg');
    ref.current?.style.setProperty('--ry', '0deg');
  };

  return (
    <div className="lp-photo" ref={ref} onPointerMove={gerak} onPointerLeave={reset}>
      <div className="lp-photo-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={imgRef} src={src} alt="Jemaat dan gedung GKJ Mijen Semarang" onError={() => src !== TENTANG.fotoCadangan && setSrc(TENTANG.fotoCadangan)} />
        <span className="lp-photo-glare" aria-hidden="true" />
      </div>
      <div className="lp-photo-badge year">
        <b>{TENTANG.tahun}</b>
        <small>Didewasakan dari {TENTANG.induk}</small>
      </div>
      <div className="lp-photo-badge motto">
        <small>Semangat kami</small>
        <b>“{TENTANG.motto}”</b>
      </div>
    </div>
  );
}

export const TentangSection: React.FC = () => (
  <section id="tentang" className="lp-sec lp-about">
    <div className="lp-wrap">
      <div className="lp-about-in">
        <div className="lp-about-tx">
          <p className="lp-eyebrow">Tentang kami</p>
          <h2 className="lp-h2">Mengenal GKJ Mijen</h2>
          {TENTANG.paragraf.map((p, k) => (
            <p key={k}>{p}</p>
          ))}
        </div>
        <FotoTilt />
      </div>

      <div className="lp-pilar" aria-label="Pilar pelayanan">
        {PILAR.map((p, k) => (
          <article key={p.judul} className="lp-pilar-card">
            <span className="lp-pilar-no" aria-hidden="true">
              {String(k + 1).padStart(2, '0')}
            </span>
            <span className="lp-pilar-ic" aria-hidden="true">
              <Icon name={p.ikon} />
            </span>
            <h3>{p.judul}</h3>
            <p>{p.teks}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
