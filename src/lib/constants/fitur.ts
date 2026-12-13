/**
 * Saklar fitur. Ubah ke `true` untuk mengaktifkan kembali.
 *
 * LAYANAN_SURAT: pengajuan & pemrosesan surat gerejawi (portal warga + panel pengurus).
 * Saat `false`: menu, tombol, dan kartu surat disembunyikan, dan halaman
 * /portal/ajukan, /portal/status, /surat dialihkan oleh middleware.
 * Kode & data surat tetap utuh, jadi bisa dinyalakan lagi kapan saja.
 */
export const FITUR = {
  LAYANAN_SURAT: false,
} as const;

/** Awalan URL yang ditutup selama layanan surat nonaktif → tujuan pengalihannya. */
export const RUTE_SURAT_NONAKTIF: { awalan: string; ke: string }[] = [
  { awalan: '/portal/ajukan', ke: '/portal' },
  { awalan: '/portal/status', ke: '/portal' },
  { awalan: '/surat', ke: '/dashboard' },
];
