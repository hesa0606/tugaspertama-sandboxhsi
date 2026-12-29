import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-80px)] max-w-3xl flex-col items-center justify-center px-4 py-12">
      <section className="w-full rounded-2xl border border-slate-200/80 bg-white/80 p-8 text-center shadow-sm backdrop-blur-sm sm:p-10">
        <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          cetak sante, tanpa antre
        </span>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Selamat Datang di <span className="text-emerald-600">Hesa Print Online</span>
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-sm font-normal text-slate-600 sm:text-base">
          Solusi cetak dokumen, fotokopi, dan kebutuhan print harian dengan mudah. Ajukan pesananmu
          langsung lewat menu Etalase Toko kami.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/etalasetoko"
            className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
          >
            Buka Etalase Toko
          </Link>
          <Link
            href="/kontak"
            className="rounded-xl border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Hubungi Kami
          </Link>
        </div>
      </section>

      <section className="mt-6 grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200/80 bg-white/80 p-4 text-center shadow-sm backdrop-blur-sm">
          <h2 className="text-sm font-bold text-slate-900">Pesan Online</h2>
          <p className="mt-1 text-xs font-normal text-slate-600">
            Ajukan pesanan dari rumah tanpa ribet.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white/80 p-4 text-center shadow-sm backdrop-blur-sm">
          <h2 className="text-sm font-bold text-slate-900">Tanpa Antre</h2>
          <p className="mt-1 text-xs font-normal text-slate-600">
            Datang saat hasil cetak sudah siap diambil.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white/80 p-4 text-center shadow-sm backdrop-blur-sm">
          <h2 className="text-sm font-bold text-slate-900">Cepat &amp; Rapi</h2>
          <p className="mt-1 text-xs font-normal text-slate-600">
            Cocok untuk tugas, berkas kantor, dan dokumen harian.
          </p>
        </div>
      </section>
    </main>
  );
}
