"use client";

import { useState } from "react";
import { useTodos } from "@/context/todo-context";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/data-state";
import TodoCardList from "./todo-card-list";
import TodoFilter from "./todo-filter";
import TodoForm from "./todo-form";
import TodoPagination from "./todo-pagination";
import TodoTable from "./todo-table";

const PILIHAN_LIMIT = [2, 5, 10, 20, 50];

export default function TodoApp() {
  const {
    todos,
    total,
    sedangMemuat,
    error,
    q,
    setQ,
    status,
    setStatus,
    page,
    totalHalaman,
    setPage,
    limit,
    setLimit,
    segarkan,
    tambahTodo,
    ubahSelesai,
    hapusTodo,
  } = useTodos();
  const [bentukDaftar, setBentukDaftar] = useState<"kartu" | "tabel">("kartu");

  return (
    <div className="mx-auto flex w-full max-w-[640px] flex-col gap-4 rounded-xl bg-slate-100 p-6">
      <TodoForm saatTambah={tambahTodo} />

      <input
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-500 focus:outline-none"
        value={q}
        onChange={(event) => setQ(event.target.value)}
        placeholder="Cari tugas..."
        aria-label="Cari tugas"
      />

      <TodoFilter pilihan={status} saatPilih={setStatus} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2" role="group" aria-label="Bentuk daftar">
          <span className="text-sm text-slate-600">Tampilan</span>
          <button
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              bentukDaftar === "kartu"
                ? "bg-slate-900 text-white"
                : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
            type="button"
            aria-pressed={bentukDaftar === "kartu"}
            onClick={() => setBentukDaftar("kartu")}
          >
            Kartu
          </button>
          <button
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              bentukDaftar === "tabel"
                ? "bg-slate-900 text-white"
                : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
            type="button"
            aria-pressed={bentukDaftar === "tabel"}
            onClick={() => setBentukDaftar("tabel")}
          >
            Tabel
          </button>
        </div>

        <div className="flex items-center gap-2" role="group" aria-label="Jumlah tugas per halaman">
          <span className="text-sm text-slate-600">Tugas per halaman</span>
          <select
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
            value={limit}
            onChange={(event) => setLimit(Number(event.target.value))}
          >
            {PILIHAN_LIMIT.map((jumlah) => (
              <option key={jumlah} value={jumlah}>
                {jumlah}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-sm text-slate-500" aria-live="polite">
        Menampilkan {todos.length} dari {total} tugas yang cocok
      </p>

      {sedangMemuat ? (
        <LoadingState label="Memuat daftar tugas dari server..." />
      ) : error ? (
        <ErrorState message={error} saatCobaLagi={() => void segarkan()} />
      ) : todos.length === 0 ? (
        <EmptyState
          title="Tidak ada tugas yang cocok"
          description="Coba ubah kata kunci pencarian, ganti filter status, atau tambah tugas baru."
        />
      ) : (
        <>
          {bentukDaftar === "kartu" ? (
            <TodoCardList
              todos={todos}
              saatDiubah={(id) => void ubahSelesai(id)}
              saatDihapus={(id) => void hapusTodo(id)}
            />
          ) : (
            <TodoTable
              todos={todos}
              saatDiubah={(id) => void ubahSelesai(id)}
              saatDihapus={(id) => void hapusTodo(id)}
            />
          )}
          <TodoPagination
            page={page}
            totalHalaman={totalHalaman}
            total={total}
            saatPindah={setPage}
          />
        </>
      )}
    </div>
  );
}
