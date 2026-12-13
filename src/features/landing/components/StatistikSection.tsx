'use client';

import React from 'react';
import { Icon } from '@/components/common';
import { STATISTIK_JEMAAT } from '../content';
import { CountUp } from './CountUp';

const persen = (n: number, dari: number) => (dari > 0 ? Math.round((n / dari) * 1000) / 10 : 0);
const fmtPersen = (n: number) => n.toLocaleString('id-ID', { maximumFractionDigits: 1 });

/**
 * Statistik warga jemaat: total besar, rincian Dewasa/Anak, dan perbandingan laki-laki/perempuan.
 * Semua jumlah dihitung dari STATISTIK_JEMAAT di content.ts.
 */
export const StatistikSection: React.FC = () => {
  const kelompok = STATISTIK_JEMAAT.kelompok.map((k) => ({ ...k, total: k.laki + k.perempuan }));
  const laki = kelompok.reduce((s, k) => s + k.laki, 0);
  const perempuan = kelompok.reduce((s, k) => s + k.perempuan, 0);
  const total = laki + perempuan;
  const pL = persen(laki, total);
  const pP = Math.round((100 - pL) * 10) / 10;

  return (
    <section id="statistik" className="lp-count lp-stat" aria-labelledby="statistik-judul">
      <div className="lp-aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="lp-floaters" aria-hidden="true">
        {Array.from({ length: 14 }, (_, k) => (
          <span
            key={k}
            style={{ '--x': `${(k * 37 + 7) % 100}%`, '--d': `${14 + (k % 5) * 3}s`, '--delay': `${-k * 2.3}s`, '--s': `${0.5 + (k % 4) * 0.25}` } as React.CSSProperties}
          />
        ))}
      </div>
      <div className="lp-count-sheen" aria-hidden="true" />

      <div className="lp-wrap lp-stat-in">
        <div className="lp-stat-total">
          <p className="lp-stat-k" id="statistik-judul">
            Statistik Jemaat
          </p>
          <div className="lp-count-n">
            <CountUp to={total} />
          </div>
          <div className="lp-count-l">Warga jemaat GKJ Mijen</div>
          <p className="lp-stat-upd">Data per {STATISTIK_JEMAAT.diperbarui}</p>
        </div>

        <div className="lp-stat-cards">
          {kelompok.map((k) => {
            const kl = persen(k.laki, k.total);
            return (
              <article key={k.id} className="lp-stat-card">
                <header>
                  <span className="lp-stat-ic" aria-hidden="true">
                    <Icon name={k.ikon} />
                  </span>
                  <span>
                    <small>Kelompok</small>
                    <b>{k.label}</b>
                  </span>
                  <strong>
                    <CountUp to={k.total} durasi={1200} />
                  </strong>
                </header>
                <div className="lp-stat-bar" role="img" aria-label={`${k.label}: ${k.laki} laki-laki, ${k.perempuan} perempuan`}>
                  <i className="l" style={{ width: `${kl}%` }} />
                  <i className="p" style={{ width: `${100 - kl}%` }} />
                </div>
                <dl>
                  <div>
                    <dt>
                      <span className="dot l" aria-hidden="true" /> Laki-laki
                    </dt>
                    <dd>{k.laki}</dd>
                  </div>
                  <div>
                    <dt>
                      <span className="dot p" aria-hidden="true" /> Perempuan
                    </dt>
                    <dd>{k.perempuan}</dd>
                  </div>
                </dl>
              </article>
            );
          })}

          <article className="lp-stat-card gender">
            <header>
              <span className="lp-stat-ic" aria-hidden="true">
                <Icon name="gender-ambiguous" />
              </span>
              <span>
                <small>Keseluruhan</small>
                <b>Jenis kelamin</b>
              </span>
            </header>
            <div className="lp-stat-split">
              <div>
                <b>{fmtPersen(pL)}%</b>
                <small>Laki-laki · {laki}</small>
              </div>
              <div>
                <b>{fmtPersen(pP)}%</b>
                <small>Perempuan · {perempuan}</small>
              </div>
            </div>
            <div className="lp-stat-bar" aria-hidden="true">
              <i className="l" style={{ width: `${pL}%` }} />
              <i className="p" style={{ width: `${pP}%` }} />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
