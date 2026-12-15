import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center">
      <span className="font-mono-code text-xs uppercase tracking-widest" style={{ color: 'var(--nx-accent)' }}>
        404
      </span>
      <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl">Halaman tidak ditemukan</h1>
      <p className="max-w-md text-sm text-white/70">
        Alamat yang kamu buka tidak ada. Kembali ke beranda untuk melihat profil, proyek, dan pengalaman.
      </p>
      <Link
        href="/"
        className="rounded-xl px-6 py-3 text-sm font-semibold"
        style={{ backgroundColor: 'var(--nx-accent)', color: 'var(--nx-accent-ink)' }}
      >
        Kembali ke beranda
      </Link>
    </div>
  )
}
