'use client';

import React, { useState } from 'react';
import { Icon } from '@/components/common';
import { PELAYAN } from '../content';

/** Foto pelayan; jika kosong atau gagal dimuat, tampilkan siluet. */
function FotoPelayan({ src, nama }: { src: string | null; nama: string }) {
  const [gagal, setGagal] = useState(false);
  if (!src || gagal) {
    return (
      <div className="lp-pel-foto kosong" aria-label={`Foto ${nama} belum tersedia`} role="img">
        <Icon name="person-fill" />
        <small>Foto menyusul</small>
      </div>
    );
  }
  return (
    <div className="lp-pel-foto">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={`Foto ${nama}`} loading="lazy" onError={() => setGagal(true)} />
    </div>
  );
}

/** Pendeta & Majelis. Isi datanya di PELAYAN (content.ts). */
export const PelayanSection: React.FC = () => (
  <section id="pelayan" className="lp-sec lp-pel">
    <div className="lp-wrap">
      <div className="lp-sec-head lp-center">
        <p className="lp-eyebrow">Pelayan jemaat</p>
        <h2 className="lp-h2">Pendeta &amp; Majelis</h2>
        <p>Para pelayan yang dipanggil untuk menggembalakan dan melayani jemaat GKJ Mijen.</p>
      </div>
      <div className="lp-pel-grid">
        {PELAYAN.map((p, k) => (
          <article key={`${p.peran}-${k}`} className={`lp-pel-card ${k === 0 ? 'utama' : ''}`}>
            <FotoPelayan src={p.foto} nama={p.nama} />
            <div className="lp-pel-tx">
              <b>{p.nama}</b>
              <small>{p.peran}</small>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
