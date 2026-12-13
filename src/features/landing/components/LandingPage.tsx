'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useData } from '@/lib/data';
import { ROUTES } from '@/lib/constants/routes';
import { FITUR } from '@/lib/constants/fitur';
import { PublicNavbar, SECTIONS } from './PublicNavbar';
import { Hero } from './Hero';
import { TentangSection } from './TentangSection';
import { StatistikSection } from './StatistikSection';
import { JadwalSection } from './JadwalSection';
import { PelayanSection } from './PelayanSection';
import { WartaSection } from './WartaSection';
import { KeAtas, PublicFooter } from './LandingExtras';
import { SiaranSection } from './SiaranSection';
import { RenunganSection } from './RenunganSection';
import { LokasiSection } from './LokasiSection';
import { LoginPerluModal } from './LoginPerluModal';

/** Halaman publik (UC01): bisa dibuka siapa saja tanpa login. */
export const LandingPage: React.FC = () => {
  const { user } = useData();
  const router = useRouter();
  const [active, setActive] = useState<string>('beranda');
  const [perluLogin, setPerluLogin] = useState(false);

  // Scrollspy: tandai menu sesuai bagian yang sedang terlihat
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Hanya dipakai bila FITUR.LAYANAN_SURAT aktif
  const layananSurat = FITUR.LAYANAN_SURAT
    ? () => {
        if (!user) return setPerluLogin(true);
        router.push(user.peran === 'pengurus' ? ROUTES.DASHBOARD.SURAT : ROUTES.PORTAL.AJUKAN);
      }
    : undefined;

  return (
    <div className="lp">
      <a href="#jadwal" className="lp-skip">
        Langsung ke jadwal
      </a>
      <PublicNavbar active={active} onLayananSurat={layananSurat} />
      <main>
        <Hero onAjukan={layananSurat} />
        <TentangSection />
        <StatistikSection />
        <JadwalSection />
        <PelayanSection />
        <WartaSection />
        <SiaranSection />
        <RenunganSection />
        <LokasiSection />
      </main>
      <PublicFooter />
      <KeAtas />
      {FITUR.LAYANAN_SURAT && <LoginPerluModal isOpen={perluLogin} onClose={() => setPerluLogin(false)} />}
    </div>
  );
};
