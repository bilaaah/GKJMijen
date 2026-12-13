'use client';

import React, { useState } from 'react';
import { Icon } from '@/components/common';
import { GEREJA, IBADAH_RUTIN, TEMPAT_IBADAH, petaEmbed, petaTautan } from '../content';

const jam = (s: string) => s.replace(':', '.');

/** Jadwal Minggu untuk satu tempat ibadah, diambil dari IBADAH_RUTIN. */
const jadwalTempat = (id: string) =>
  (IBADAH_RUTIN.find((r) => r.hari === 0)?.items ?? [])
    .filter((it) => (it.tempat ?? 'induk') === id)
    .sort((a, b) => a.mulai.localeCompare(b.mulai));

/** Lokasi ibadah: gereja induk + pepanthan, masing-masing dengan foto, peta, alamat, dan jadwal. */
export const LokasiSection: React.FC = () => {
  const [aktif, setAktif] = useState(TEMPAT_IBADAH[0].id);
  const t = TEMPAT_IBADAH.find((x) => x.id === aktif) ?? TEMPAT_IBADAH[0];
  const jadwal = jadwalTempat(t.id);
  const induk = t.id === 'induk';

  return (
    <section id="lokasi" className="lp-sec lp-lok">
      <div className="lp-wrap">
        <div className="lp-sec-head lp-center">
          <p className="lp-eyebrow">Kunjungi kami</p>
          <h2 className="lp-h2">Lokasi Ibadah</h2>
          <p>Gereja induk dan dua pepanthan GKJ Mijen menantikan kehadiran Anda dan keluarga.</p>
        </div>

        <div className="lp-lok-tabs" role="tablist" aria-label="Pilih tempat ibadah">
          {TEMPAT_IBADAH.map((x) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              id={`tab-${x.id}`}
              aria-selected={x.id === aktif}
              aria-controls="panel-lokasi"
              className={x.id === aktif ? 'on' : ''}
              onClick={() => setAktif(x.id)}
            >
              <Icon name={x.id === 'induk' ? 'house-heart' : 'geo-alt'} /> {x.label}
            </button>
          ))}
        </div>

        <div className="lp-lok-grid" id="panel-lokasi" role="tabpanel" aria-labelledby={`tab-${t.id}`} key={t.id}>
          <div className="lp-lok-map">
            <iframe src={petaEmbed(t.kueriPeta)} title={`Peta lokasi ${t.nama}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>

          <div className="lp-lok-card">
            {t.foto && (
              <div className="lp-lok-foto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.foto} alt={`Gedung ${t.nama}`} loading="lazy" />
                <span className="lp-lok-badge">{induk ? 'Gereja induk' : 'Pepanthan'}</span>
              </div>
            )}
            <h3>{t.nama}</h3>
            <ul className="lp-lok-list">
              <li>
                <Icon name="geo-alt" />
                <span>{t.alamat}</span>
              </li>
              {induk && (
                <>
                  <li>
                    <Icon name="telephone" />
                    <a href={`tel:${GEREJA.telp.replace(/[^\d+]/g, '')}`}>{GEREJA.telp}</a>
                  </li>
                  <li>
                    <Icon name="envelope" />
                    <a href={`mailto:${GEREJA.email}`}>{GEREJA.email}</a>
                  </li>
                </>
              )}
            </ul>

            {jadwal.length > 0 && (
              <div className="lp-lok-jadwal">
                <small>Ibadah setiap Minggu</small>
                {jadwal.map((it) => (
                  <div key={it.nama}>
                    <b>{jam(it.mulai)}</b>
                    <span>
                      {it.nama} <em>s.d. {jam(it.selesai)}</em>
                    </span>
                  </div>
                ))}
              </div>
            )}

            <a href={t.tautan ?? petaTautan(t.kueriPeta)} target="_blank" rel="noreferrer" className="btn btn-primary w-100">
              <Icon name="sign-turn-right" /> Petunjuk arah di Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
