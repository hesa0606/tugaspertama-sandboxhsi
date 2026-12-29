"use client";

import { useState, type FormEvent } from "react";
import Tombol from "@/components/tombol";

export default function TodoForm({ saatTambah }: { saatTambah: (teks: string) => Promise<void> }) {
  const [teks, setTeks] = useState("");
  const [sedangMengirim, setSedangMengirim] = useState(false);
  const [errorForm, setErrorForm] = useState<string | null>(null);

  async function kirimTodo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (teks.trim().length < 3 || sedangMengirim) return;
    setSedangMengirim(true);
    setErrorForm(null);
    try {
      await saatTambah(teks.trim());
      setTeks("");
    } catch {
      setErrorForm("Gagal menyimpan tugas ke server. Coba lagi.");
    } finally {
      setSedangMengirim(false);
    }
  }

  return (
    <>
      <form className="flex flex-col gap-3 sm:flex-row" onSubmit={kirimTodo}>
        <input
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-500 focus:outline-none"
          value={teks}
          onChange={(event) => setTeks(event.target.value)}
          placeholder="Tugas baru..."
          aria-label="Tugas baru"
        />
        <Tombol type="submit" varian="utama" disabled={sedangMengirim}>
          {sedangMengirim ? "Menyimpan..." : "Tambah"}
        </Tombol>
      </form>
      {errorForm && <p className="text-sm text-red-600">{errorForm}</p>}
    </>
  );
}
