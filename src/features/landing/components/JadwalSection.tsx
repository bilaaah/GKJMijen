'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Icon, Modal } from '@/components/common';
import { useData, type Kegiatan } from '@/lib/data';
import { useNow } from '@/hooks/useInView';
import { formatHariTanggal, formatJam } from '@/utils/formatters';
import { IBADAH_RUTIN } from '../content';

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const byDateTime = (a: Kegiatan, b: Kegiatan) => (a.tanggal + a.jam).localeCompare(b.tanggal + b.jam);

/** "Peran: Nama" per baris → [{peran, nama}] */
const bacaPetugas = (s: string) =>
  s
    .split('\n')
    .map((b) => b.split(':'))
    .filter((x) => x.length >= 2)
    .map(([peran, ...nama]) => ({ peran: peran.trim(), nama: nama.join(':').trim() }));

export const JadwalSection: React.FC = () => {
  const { db } = useData();
  const now = useNow(60000);
  const [indeks, setIndeks] = useState(0);
  const [jeda, setJeda] = useState(false);
  const [poster, setPoster] = useState<Kegiatan | null>(null);
  const sentuhX = useRef<number | null>(null);

  const tglSekarang = useMemo(() => (now ? iso(now) : ''), [now]);

  // Ambil kegiatan hari ini ke depan; jika belum ada, tampilkan kegiatan terbaru agar tidak kosong
  const daftar = useMemo(() => {
    if (!db.kegiatan.length) return [];
    const mendatang = tglSekarang
      ? db.kegiatan.filter((k) => k.tanggal >= tglSekarang).sort(byDateTime)
      : [...db.kegiatan].sort(byDateTime);
    if (mendatang.length > 0) return mendatang;
    return [...db.kegiatan].sort(byDateTime).slice(-5).reverse();
  }, [db.kegiatan, tglSekarang]);

  const total = daftar.length;
  const posisi = total > 0 ? indeks % total : 0;
  const aktif = daftar[posisi] ?? null;

  // Reset indeks bila jumlah kegiatan berubah
  useEffect(() => {
    if (indeks >= total && total > 0) setIndeks(0);
  }, [indeks, total]);

  // Auto-slide lembut setiap 7 detik (berhenti saat kursor di atas kartu atau modal poster terbuka)
  useEffect(() => {
    if (total <= 1 || jeda || poster) return;
    const t = setInterval(() => {
      setIndeks((i) => (i + 1) % total);
    }, 7000);
    return () => clearInterval(t);
  }, [total, jeda, poster]);

  const geser = (arah: number) => {
    if (total <= 1) return;
    setIndeks((i) => (i + arah + total) % total);
  };

  const petugas = aktif ? bacaPetugas(aktif.petugas) : [];

  return (
    <section id="jadwal" className="lp-sec lp-jadwal">
      <div className="lp-wrap">
        <div className="lp-sec-head">
          <h2 className="lp-h2">Jadwal Ibadah &amp; Kegiatan</h2>
          <p>Jadwal diperbarui langsung oleh pengurus gereja. Tidak perlu login untuk melihatnya.</p>
        </div>

        <div className="lp-jadwal-grid">
          <div className="lp-rutin">
            <h3>Ibadah rutin</h3>
            <div className="lp-rutin-tbl">
              {IBADAH_RUTIN.map((r) => (
                <div key={r.label} className="lp-rutin-row">
                  <div className="lp-rutin-day">{r.label}</div>
                  <ul>
                    {r.items.map((it) => (
                      <li key={it.nama}>
                        <span className="lp-rutin-time">
                          {formatJam(it.mulai)}–{formatJam(it.selesai)}
                        </span>
                        <span>{it.nama}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div
            className="lp-agenda lp-slide-box"
            onMouseEnter={() => setJeda(true)}
            onMouseLeave={() => setJeda(false)}
            onTouchStart={(e) => {
              sentuhX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (sentuhX.current === null) return;
              const dx = (e.changedTouches[0]?.clientX ?? 0) - sentuhX.current;
              sentuhX.current = null;
              if (Math.abs(dx) > 40) geser(dx < 0 ? 1 : -1);
            }}
          >
            <div className="lp-agenda-head">
              <div>
                <h3>Kegiatan Mendatang</h3>
                <span className="muted">
                  {total > 0 ? `${posisi + 1} dari ${total} kegiatan` : 'Belum ada kegiatan'}
                </span>
              </div>
              {total > 1 && (
                <div className="lp-agenda-nav" aria-label="Navigasi kegiatan">
                  <button type="button" className="lp-nav-btn" aria-label="Kegiatan sebelumnya" onClick={() => geser(-1)}>
                    <Icon name="chevron-left" />
                  </button>
                  <button type="button" className="lp-nav-btn" aria-label="Kegiatan berikutnya" onClick={() => geser(1)}>
                    <Icon name="chevron-right" />
                  </button>
                </div>
              )}
            </div>

            {!aktif ? (
              <div className="lp-agenda-empty">
                <Icon name="calendar3" />
                <span>Belum ada jadwal kegiatan mendatang.</span>
              </div>
            ) : (
              <article key={aktif.id} className="lp-slide-card">
                {aktif.url_poster ? (
                  <button
                    type="button"
                    className="lp-slide-poster"
                    onClick={() => setPoster(aktif)}
                    aria-label={`Perbesar poster ${aktif.nama_kegiatan}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={aktif.url_poster} alt={`Poster ${aktif.nama_kegiatan}`} />
                    <span className="lp-slide-zoom">
                      <Icon name="arrows-fullscreen" /> Perbesar poster
                    </span>
                  </button>
                ) : (
                  <div className={`lp-slide-fallback ${/ibadah|natal/i.test(aktif.nama_kegiatan) ? 'ibadah' : ''}`}>
                    <span className="lp-slide-eyebrow">GKJ Mijen Semarang</span>
                    <h4>{aktif.nama_kegiatan}</h4>
                    <p>
                      {formatHariTanggal(aktif.tanggal)} · {formatJam(aktif.jam)} WIB
                    </p>
                  </div>
                )}

                <div className="lp-slide-info">
                  <div className="lp-slide-meta">
                    <span className="lp-slide-date">
                      <Icon name="calendar3" /> {formatHariTanggal(aktif.tanggal)}
                    </span>
                    <span className="lp-slide-time">
                      <Icon name="clock" /> {formatJam(aktif.jam)} WIB
                    </span>
                  </div>
                  <h4 className="lp-slide-title">{aktif.nama_kegiatan}</h4>
                  <p className="lp-slide-loc">
                    <Icon name="geo-alt" /> {aktif.lokasi}
                  </p>

                  <div className="lp-slide-petugas">
                    <span className="lp-slide-petugas-label">Petugas</span>
                    {petugas.length > 0 ? (
                      <dl>
                        {petugas.map((p, i) => (
                          <div key={i}>
                            <dt>{p.peran}</dt>
                            <dd>{p.nama}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : (
                      <p className="muted">Petugas belum diumumkan.</p>
                    )}
                  </div>
                </div>
              </article>
            )}

            {total > 1 && (
              <div className="lp-slide-dots" role="tablist" aria-label="Pilih kegiatan">
                {daftar.map((k, i) => (
                  <button
                    key={k.id}
                    type="button"
                    role="tab"
                    aria-selected={i === posisi}
                    aria-label={k.nama_kegiatan}
                    className={`lp-slide-dot ${i === posisi ? 'on' : ''}`}
                    onClick={() => setIndeks(i)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Modal
        isOpen={!!poster}
        onClose={() => setPoster(null)}
        title={poster?.nama_kegiatan}
        subtitle={poster ? `${formatHariTanggal(poster.tanggal)} · ${formatJam(poster.jam)} WIB` : ''}
      >
        {poster && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={poster.url_poster} alt={`Poster ${poster.nama_kegiatan}`} className="poster-view" />
        )}
      </Modal>
    </section>
  );
};