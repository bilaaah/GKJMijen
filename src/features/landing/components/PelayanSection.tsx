'use client';

import React, { useState } from 'react';
import { Icon } from '@/components/common';
import { PENDETA } from '../content';

/** Foto pendeta; jika kosong atau gagal dimuat, tampilkan siluet. */
function FotoPendeta({ src, nama }: { src: string | null; nama: string }) {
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

/** Pendeta jemaat. Isi datanya di PENDETA (content.ts). */
export const PelayanSection: React.FC = () => (
  <section id="pendeta" className="lp-sec lp-pel">
    <div className="lp-wrap">
      <div className="lp-pdt">
        <FotoPendeta src={PENDETA.foto} nama={PENDETA.nama} />
        <div className="lp-pdt-tx">
          <p className="lp-eyebrow">Gembala jemaat</p>
          <h2 className="lp-h2">{PENDETA.nama}</h2>
          <span className="lp-pdt-role">{PENDETA.peran}</span>
          <p>{PENDETA.keterangan}</p>
          <a href="#siaran" className="btn btn-outline-primary">
            <Icon name="play-circle" /> Simak khotbah terbaru
          </a>
        </div>
      </div>
    </div>
  </section>
);
