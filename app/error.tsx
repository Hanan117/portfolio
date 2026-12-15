'use client'

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center">
      <span className="font-mono-code text-xs uppercase tracking-widest" style={{ color: 'var(--nx-accent)' }}>
        Error
      </span>
      <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl">Ada yang tidak berjalan</h1>
      <p className="max-w-md text-sm text-white/70">
        Terjadi kesalahan saat memuat halaman. Coba lagi, atau kembali ke beranda.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-xl px-6 py-3 text-sm font-semibold"
          style={{ backgroundColor: 'var(--nx-accent)', color: 'var(--nx-accent-ink)' }}
        >
          Coba lagi
        </button>
        <a
          href="/"
          className="rounded-xl border border-border bg-surface px-6 py-3 text-sm font-semibold text-white"
        >
          Beranda
        </a>
      </div>
    </div>
  )
}
