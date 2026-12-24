"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DataTodo, schemaTodo } from "@/lib/schema-todo";
import type { Todo } from "@/types/todo";
import styles from "@/styles/todo.module.css";

export default function TodoItemRhf({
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

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<DataTodo>({
    resolver: zodResolver(schemaTodo),
    defaultValues: { teks: todo.teks },
  });

  function bukaFormEdit() {
    reset({ teks: todo.teks });
    setSedangEdit(true);
  }

  function batalEdit() {
    reset({ teks: todo.teks });
    setSedangEdit(false);
  }

  async function simpanEdit(data: DataTodo) {
    try {
      await saatEdit(todo.id, data.teks);
      setSedangEdit(false);
    } catch (error) {
      setError("root.server", {
        type: "server",
        message: error instanceof Error ? error.message : "Gagal memperbarui Todo.",
      });
    }
  }

  const errorId = `edit-error-${todo.id}`;

  return (
    <li className={styles.item}>
      {sedangEdit ? (
        <form className={styles.form} onSubmit={handleSubmit(simpanEdit)} noValidate>
          <div>
            <input
              className={styles.input}
              aria-label="Edit Todo"
              aria-invalid={Boolean(errors.teks)}
              aria-describedby={errors.teks ? errorId : undefined}
              disabled={isSubmitting}
              {...register("teks")}
            />
            {errors.teks && (
              <p className={styles.note} id={errorId} role="alert">
                {errors.teks.message}
              </p>
            )}
            {errors.root?.server && (
              <p className={styles.note} role="alert">
                {errors.root.server.message}
              </p>
            )}
          </div>

          <div className={styles.actions}>
            <button className={styles.button} type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Menyimpan…" : "Simpan"}
            </button>
            <button
              className={styles.button}
              type="button"
              onClick={batalEdit}
              disabled={isSubmitting}
            >
              Batal
            </button>
          </div>
        </form>
      ) : (
        <div className={styles.itemRow}>
          <label className={styles.checkboxLabel}>
            <input type="checkbox" checked={todo.selesai} onChange={() => saatDicentang(todo.id)} />
            <span className={todo.selesai ? styles.done : undefined}>{todo.teks}</span>
          </label>

          <div className={styles.actions}>
            <button className={styles.editButton} type="button" onClick={bukaFormEdit}>
              Edit
            </button>
            <button
              className={styles.deleteButton}
              type="button"
              onClick={() => saatDelete(todo.id)}
            >
              Hapus
            </button>
          </div>
        </div>
      )}
    </li>
  );
}
