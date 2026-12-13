import { NextResponse, type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { FITUR, RUTE_SURAT_NONAKTIF } from '@/lib/constants/fitur';

/**
 * Mode demo: selama kunci Supabase di .env.local masih kosong atau masih
 * contoh dari .env.example, pemeriksaan sesi dilewati supaya halaman admin bisa
 * dibuka dengan data contoh. Begitu kunci asli diisi, proteksi Supabase aktif.
 */
export async function middleware(request: NextRequest) {
  // Layanan surat sedang dinonaktifkan: alihkan halamannya (lihat lib/constants/fitur.ts)
  if (!FITUR.LAYANAN_SURAT) {
    const path = request.nextUrl.pathname;
    const tutup = RUTE_SURAT_NONAKTIF.find((r) => path === r.awalan || path.startsWith(`${r.awalan}/`));
    if (tutup) return NextResponse.redirect(new URL(tutup.ke, request.url));
  }

  if (!isSupabaseConfigured()) return NextResponse.next();
  return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Cocokkan semua request path kecuali:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, docs, dll)
     * - api/siaran (daftar siaran YouTube untuk landing page publik)
     */
    '/((?!_next/static|_next/image|favicon.ico|images|docs|api/siaran|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
