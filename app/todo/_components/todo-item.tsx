"use client";

import { useState, type FormEvent } from "react";
import type { Todo } from "@/types/todo";
import Tombol from "@/components/tombol";
import Lencana from "@/components/lencana";

export default function TodoItem({
  todo,
  saatDicentang,
  saatEdit,
  saatDelete,
}: {
  todo: Todo;
  saatDicentang: (id: number) => Promise<void>;
  saatEdit: (id: number, teks: string) => Promise<void>;
  saatDelete: (id: number) => Promise<void>;
}) {
  const [sedangEdit, setSedangEdit] = useState(false);
  const [teks, setTeks] = useState(todo.teks);
  const [sedangMengirim, setSedangMengirim] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function simpanEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const teksBersih = teks.trim();
    if (teksBersih.length < 3) {
      setError("Todo minimal 3 karakter.");
      return;
    }

    setSedangMengirim(true);
    setError(null);
    try {
      await saatEdit(todo.id, teksBersih);
      setSedangEdit(false);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Gagal mengedit Todo.");
    } finally {
      setSedangMengirim(false);
    }
  }

  async function saatCentang() {
    setSedangMengirim(true);
    setError(null);
    try {
      await saatDicentang(todo.id);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Request gagal.");
    } finally {
      setSedangMengirim(false);
    }
  }

  async function saatHapus() {
    setSedangMengirim(true);
    setError(null);
    try {
      await saatDelete(todo.id);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Request gagal.");
    } finally {
      setSedangMengirim(false);
    }
  }

  return (
    <li className="flex flex-wrap items-center gap-3 rounded-lg bg-white p-3">
      <input
        type="checkbox"
        className="h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300"
        checked={todo.selesai}
        onChange={saatCentang}
        aria-label={`Tandai ${todo.teks} selesai`}
        disabled={sedangMengirim}
      />
      {sedangEdit ? (
        <form className="flex flex-1 flex-wrap items-center gap-3" onSubmit={simpanEdit}>
          <input
            className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
            value={teks}
            onChange={(event) => setTeks(event.target.value)}
            minLength={3}
            aria-label="Edit teks Todo"
            disabled={sedangMengirim}
          />
          <Tombol type="submit" varian="utama" disabled={sedangMengirim}>
            Simpan
          </Tombol>
          <button
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            type="button"
            onClick={() => {
              setTeks(todo.teks);
              setError(null);
              setSedangEdit(false);
            }}
            disabled={sedangMengirim}
          >
            Batal
          </button>
        </form>
      ) : (
        <>
          <span
            className={`min-w-0 flex-1 text-sm ${
              todo.selesai ? "text-slate-400 line-through" : "text-slate-900"
            }`}
          >
            {todo.teks}
          </span>
          <Lencana
            varian={todo.selesai ? "selesai" : "belum"}
            teks={todo.selesai ? "Selesai" : "Belum"}
          />
          <div className="flex items-center gap-2">
            <button
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              type="button"
              onClick={() => {
                setTeks(todo.teks);
                setError(null);
                setSedangEdit(true);
              }}
              disabled={sedangMengirim}
            >
              Edit
            </button>
            <Tombol type="button" varian="bahaya" onClick={saatHapus} disabled={sedangMengirim}>
              Hapus
            </Tombol>
          </div>
        </>
      )}
      {error && (
        <p className="w-full text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </li>
  );
}
