'use client';

import React from 'react';
import { Icon } from '@/components/common';
import { GEREJA, IBADAH_RUTIN, LOKASI } from '../content';

/** Lokasi gereja: peta Google Maps + alamat, kontak, dan ringkasan jam ibadah Minggu. */
export const LokasiSection: React.FC = () => {
  const minggu = IBADAH_RUTIN.find((r) => r.hari === 0);

  return (
    <section id="lokasi" className="lp-sec lp-lok">
      <div className="lp-wrap">
        <div className="lp-sec-head lp-center">
          <p className="lp-eyebrow">Kunjungi kami</p>
          <h2 className="lp-h2">Lokasi Ibadah</h2>
          <p>Kami menantikan kehadiran Anda dan keluarga untuk beribadah bersama.</p>
        </div>

        <div className="lp-lok-grid">
          <div className="lp-lok-map">
            <iframe
              src={LOKASI.embed}
              title={`Peta lokasi ${GEREJA.nama}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="lp-lok-card">
            <h3>{GEREJA.nama}</h3>
            <ul className="lp-lok-list">
              <li>
                <Icon name="geo-alt" />
                <span>{GEREJA.alamat}</span>
              </li>
              <li>
                <Icon name="telephone" />
                <a href={`tel:${GEREJA.telp.replace(/[^\d+]/g, '')}`}>{GEREJA.telp}</a>
              </li>
              <li>
                <Icon name="envelope" />
                <a href={`mailto:${GEREJA.email}`}>{GEREJA.email}</a>
              </li>
            </ul>

            {minggu && (
              <div className="lp-lok-jadwal">
                <small>Ibadah Minggu</small>
                {minggu.items.map((it) => (
                  <div key={it.mulai}>
                    <b>{it.mulai.replace(':', '.')}</b>
                    <span>{it.nama.replace('Ibadah Minggu ', '').replace(/^\((.*)\)$/, '$1')}</span>
                  </div>
                ))}
              </div>
            )}

            <a href={LOKASI.tautan} target="_blank" rel="noreferrer" className="btn btn-primary w-100">
              <Icon name="sign-turn-right" /> Petunjuk arah di Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
