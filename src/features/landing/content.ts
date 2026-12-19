/**
 * Konten tetap di landing page (bukan dari basis data).
 * Jadwal kegiatan & warta TIDAK di sini: keduanya diambil dari data yang diisi pengurus.
 * Ubah teks di file ini bila ada informasi gereja yang berubah.
 */

export const GEREJA = {
  nama: 'Gereja Kristen Jawa Mijen',
  kota: 'Semarang',
  alamat: 'Jl. Raya Semarang-Boja, Mijen, Kec. Mijen, Kota Semarang, Jawa Tengah 50215',
  telp: '(024) 7711150',
  email: 'gkjmijensemarang@gmail.com',
  sosmed: [
    { label: 'Instagram @gkj_mijensemarang', icon: 'instagram', href: 'https://www.instagram.com/gkj_mijensemarang' },
    { label: 'Facebook GKJ Mijen Semarang', icon: 'facebook', href: 'https://www.facebook.com/search/top?q=GKJ%20Mijen%20Semarang' },
    { label: 'YouTube GKJ Mijen Semarang', icon: 'youtube', href: 'https://www.youtube.com/@gkjmijensemarang7380' },
    { label: 'gkjmijensemarang.blogspot.com', icon: 'globe2', href: 'https://gkjmijensemarang.blogspot.com' },
  ],
};

/**
 * Bagian "Mengenal GKJ Mijen".
 * Foto: simpan berkas di public/images/gkjmijen.png. Selama belum ada, foto gedung dipakai sebagai cadangan.
 */
export const TENTANG = {
  foto: '/images/altar-gkj-mijen.jpg',
  fotoCadangan: '/images/gedung-gkj-mijen.jpg',
  tahun: '1997',
  induk: 'GKJ Karangayu',
  motto: 'Menjadi Gereja yang Berakar',
  paragraf: [
    'Gereja Kristen Jawa (GKJ) Mijen merupakan bagian dari persekutuan Sinode Gereja-gereja Kristen Jawa di lingkup Klasis Semarang Barat yang telah bertumbuh sejak didewasakan dari GKJ Karangayu pada tahun 1997. Hadir sebagai rumah bersama bagi umat untuk bertumbuh dalam iman, kasih, dan pengharapan kepada Tuhan Yesus Kristus, GKJ Mijen merangkul setiap generasi, mulai dari anak, remaja dan pemuda (Korempa), dewasa, hingga adiyuswo, dalam kehangatan keluarga Allah.',
    'Berlandaskan semangat "Menjadi Gereja yang Berakar", kehidupan bergereja dihidupi melalui ibadah yang berpusat pada Firman Tuhan, kebersamaan Persekutuan Blok dan pepanthan, hingga berbagai pelayanan diakonia dan aksi sosial. Dengan tangan terbuka, GKJ Mijen terus berkomitmen menghadirkan gereja yang harmonis, peduli terhadap keutuhan ciptaan, serta menjadi berkat nyata bagi jemaat dan masyarakat sekitar.',
  ],
};

/**
 * Statistik warga jemaat. Cukup ubah angka laki-laki / perempuan per kelompok;
 * subtotal, total keseluruhan, dan persentase dihitung otomatis di halaman.
 */
export const STATISTIK_JEMAAT = {
  diperbarui: 'Desember 2026',
  kelompok: [
    { id: 'dewasa', label: 'Dewasa', ikon: 'person-standing', laki: 111, perempuan: 160 },
    { id: 'anak', label: 'Anak', ikon: 'balloon-heart', laki: 46, perempuan: 42 },
  ],
};

/** Visi & Misi (ditampilkan di bagian "Tentang kami"). */
export const VISI = 'Menjadi gereja yang mandiri, terbuka, dan berpusat pada Kristus.';

export const MISI = {
  judul: 'Menjadi Gereja yang BerAKAR',
  periode: '2027–2031',
  dasar: 'Kolose 2:6–7',
  pengantar: 'Hidup tertanam kuat di dalam Kristus, sehingga setiap ibadah, pelayanan, dan kesaksian menolong jemaat bertumbuh sehat, bersatu dalam kasih, dan memuliakan Tuhan di tengah masyarakat.',
  butir: [
    { huruf: 'Ber', judul: 'Bertumbuh', ikon: 'flower1', teks: 'Dewasa dalam iman, pelayanan, dan kesaksian hidup sehari-hari.' },
    { huruf: 'A', judul: 'Adaptif', ikon: 'phone', teks: 'Hadir dengan cara yang sesuai zaman, onsite maupun online, tetap setia pada Injil.' },
    { huruf: 'K', judul: 'Kolaboratif', ikon: 'puzzle', teks: 'Melayani bersama sebagai satu tubuh Kristus, saling menopang antarkomisi.' },
    { huruf: 'A', judul: 'Antar Generasi', ikon: 'people', teks: 'Anak, remaja, pemuda, dewasa, hingga adiyuswa bersatu dan saling membangun.' },
    { huruf: 'R', judul: 'Relevan', ikon: 'heart', teks: 'Menjadi rumah kehidupan yang berdampak nyata bagi jemaat dan masyarakat.' },
  ],
};

/**
 * Pendeta jemaat.
 * foto: isi dengan path di public/images (mis. '/images/pdt-denny.jpg'),
 * atau biarkan null untuk menampilkan foto kosong (siluet).
 */
export const PENDETA = {
  nama: 'Pdt. Denny Irawan, S.Si.Teol',
  peran: 'Pendeta Jemaat GKJ Mijen',
  foto: '/images/pdt-denny-irawan.jpg' as string | null,
  keterangan: 'Melayani pemberitaan Firman, penggembalaan, dan pendampingan jemaat GKJ Mijen Semarang.',
};

/** Lokasi gereja untuk peta (tanpa API key). */
export const LOKASI = {
  kueriPeta: 'GKJ Mijen Semarang',
  get embed() {
    return petaEmbed(this.kueriPeta);
  },
  get tautan() {
    return petaTautan(this.kueriPeta);
  },
};

export const petaEmbed = (kueri: string) => `https://www.google.com/maps?q=${encodeURIComponent(kueri)}&output=embed`;
export const petaTautan = (kueri: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(kueri)}`;

/**
 * Tempat ibadah: gereja induk + pepanthan (bagian "Lokasi Ibadah").
 * Jadwal tiap tempat diambil otomatis dari IBADAH_RUTIN (lihat kolom `tempat`).
 * kueriPeta: teks yang dicari di Google Maps untuk peta (Plus Code paling akurat).
 * tautan: link "Petunjuk arah" (boleh link bagikan dari Google Maps).
 */
export const TEMPAT_IBADAH: {
  id: string;
  label: string;
  nama: string;
  alamat: string;
  foto: string | null;
  kueriPeta: string;
  tautan?: string;
  keterangan?: string;
}[] = [
  {
    id: 'induk',
    label: 'Gereja Induk',
    nama: 'GKJ Mijen Semarang',
    alamat: 'Jl. Raya Semarang-Boja, Mijen, Kec. Mijen, Kota Semarang, Jawa Tengah 50215',
    foto: '/images/gedung-gkj-mijen.jpg',
    kueriPeta: 'GKJ Mijen Semarang',
  },
  {
    id: 'ngesrep',
    label: 'Pepanthan Ngesrep',
    nama: 'GKJ Mijen Pepanthan Ngesrep',
    alamat: 'Jl. Kyai Ragil, Ngesrep, Ngesrepbalong, Kec. Limbangan, Kabupaten Kendal, Jawa Tengah 51383',
    foto: '/images/pepanthan-ngesrep.jpg',
    kueriPeta: 'V834+9F6 Ngesrepbalong, Limbangan, Kendal',
    tautan: 'https://share.google/b38UDcQbKQkgF7wEe',
  },
  {
    id: 'gempol',
    label: 'Pepanthan Gempol',
    nama: 'GKJ Mijen Pepanthan Gempol',
    alamat: 'Gunungsari, Ngesrepbalong, Kec. Limbangan, Kabupaten Kendal, Jawa Tengah 51383',
    foto: '/images/pepanthan-gempol.jpg',
    kueriPeta: 'V829+9C3 Ngesrepbalong, Limbangan, Kendal',
    tautan: 'https://share.google/03ooDwVkET9ZdMDhq',
  },
];

/** Jadwal ibadah rutin mingguan. hari: 0 = Minggu, 1 = Senin, dst. */
export const IBADAH_RUTIN = [
  { hari: 0, label: 'Minggu', items: [
    { mulai: '07:00', selesai: '08:30', nama: 'Ibadah Minggu', tempat: 'induk' },
    { mulai: '07:00', selesai: '08:30', nama: 'Ibadah Sekolah Minggu', tempat: 'induk' },
    { mulai: '07:00', selesai: '08:30', nama: 'Ibadah Pepanthan Ngesrep', lokasi: 'Gereja GKJ Mijen Pepanthan Ngesrep', tempat: 'ngesrep' },
    { mulai: '06:30', selesai: '07:30', nama: 'Ibadah Pepanthan Gempol', lokasi: 'Gereja GKJ Mijen Pepanthan Gempol', tempat: 'gempol' },
  ] },
  { hari: 1, label: 'Senin – Jumat', items: [{ mulai: '08:00', selesai: '15:00', nama: 'Pelayanan Sekretariat' }] },
] as { hari: number; label: string; items: { mulai: string; selesai: string; nama: string; lokasi?: string; tempat?: string }[] }[];

export const JAM_PELAYANAN = ['Senin–Jumat 08.00–15.00', 'Minggu 07.00–12.00'];

/**
 * Arsip CADANGAN: hanya tampil jika siaran terbaru dari YouTube gagal dimuat (lihat /api/siaran).
 */
const KANAL = 'https://www.youtube.com/@gkjmijensemarang7380/streams';
export const SIARAN = [
  { tanggal: '2026-11-15', tema: 'Setia dalam Terang Keadilan Allah', bacaan: 'Matius 25:14–30', pengkhotbah: 'Pdt. Denny Irawan', durasi: '1.05.15', href: KANAL, warna: 'malam' },
  { tanggal: '2026-11-08', tema: 'Tansah Siyaga', bacaan: 'Matius 25:1–13', pengkhotbah: 'Pdt. Em. Imanuel Agus Purwadi', durasi: '1.48.10', href: KANAL, warna: 'kayu' },
  { tanggal: '2026-11-01', tema: 'Menguasai Diri dalam Kerendahan Hati dan Melayani', bacaan: 'Matius 23:1–12', pengkhotbah: 'Pdt. Denny Irawan', durasi: '1.41.25', href: KANAL, warna: 'fajar' },
  { tanggal: '2026-10-25', tema: 'Meneladankan Kasih, Mewariskan Iman', bacaan: 'Matius 22:34–46', pengkhotbah: 'Pdt. Denny Irawan', durasi: '1.46.42', href: KANAL, warna: 'batu' },
  { tanggal: '2026-10-18', tema: 'Menghadap Tuhan, Menegakkan Altar Keluarga', bacaan: 'Matius 22:15–22', pengkhotbah: 'Pdt. Em. Wiworo Adi K.S.', durasi: '1.52.01', href: KANAL, warna: 'daun' },
  { tanggal: '2026-10-11', tema: 'Nampik Brahala, Milih Setya', bacaan: 'Matius 22:1–14', pengkhotbah: 'Pdt. Timotius Purwanto', durasi: '1.41.34', href: KANAL, warna: 'pasir' },
] as const;

/**
 * Renungan singkat untuk slider. Tulisan sendiri (bukan kutipan ayat utuh),
 * dengan rujukan ayat agar jemaat bisa membaca langsung di Alkitab.
 * TODO: pengurus bisa mengganti isinya sesuai tema bulan berjalan.
 */
export const RENUNGAN = [
  { teks: 'Iman, pengharapan, dan kasih tinggal tetap. Yang paling besar di antaranya ialah kasih.', rujukan: 'Bdk. 1 Korintus 13:13' },
  { teks: 'Bertekun bersama dalam pengajaran, persekutuan, dan doa membuat jemaat bertumbuh setiap hari.', rujukan: 'Bdk. Kisah Para Rasul 2:42' },
  { teks: 'Saling menanggung beban adalah cara sederhana untuk hidup menurut hukum Kristus.', rujukan: 'Bdk. Galatia 6:2' },
  { teks: 'Datanglah dengan hati yang tenang; Tuhan memelihara mereka yang berharap kepada-Nya.', rujukan: 'Bdk. Mazmur 62:2' },
];
