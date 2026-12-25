"use client";

import type { Todo } from "@/types/todo";
import TodoItem from "./todo-item";

export default function TodoList({
  todos,
  saatDicentang,
  saatEdit,
  saatDelete,
}: {
  todos: Todo[];
  saatDicentang: (id: number) => Promise<void>;
  saatEdit: (id: number, teks: string) => Promise<void>;
  saatDelete: (id: number) => Promise<void>;
}) {
  if (todos.length === 0) {
    return (
      <p className="rounded-lg bg-white p-3 text-center text-sm text-slate-500">
        Belum ada Todo di pilihan ini.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          saatDicentang={saatDicentang}
          saatEdit={saatEdit}
          saatDelete={saatDelete}
        />
      ))}
    </ul>
  );
}
