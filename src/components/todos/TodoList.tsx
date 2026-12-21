"use client";

import { useMemo, useState } from "react";
import { TodoProps, FilterStatus, FilterPriority } from "@/types";
import Todos from "./Todos";
import TodoFilters from "./TodoFilters";
import { FiInbox } from "react-icons/fi";

export default function TodoList({ todos }: { todos: TodoProps[] }) {
  const [status, setStatus] = useState<FilterStatus>("all");
  const [priority, setPriority] = useState<FilterPriority>("all");

  const counts = useMemo(
    () => ({
      all: todos.length,
      active: todos.filter((t) => !t.isCompleted).length,
      completed: todos.filter((t) => t.isCompleted).length,
    }),
    [todos]
  );

  const filtered = useMemo(() => {
    return todos.filter((t) => {
      if (status === "active" && t.isCompleted) return false;
      if (status === "completed" && !t.isCompleted) return false;
      if (priority !== "all" && t.priority !== priority) return false;
      return true;
    });
  }, [todos, status, priority]);

  return (
    <div className="space-y-5">
      <TodoFilters
        status={status}
        priority={priority}
        onStatusChange={setStatus}
        onPriorityChange={setPriority}
        counts={counts}
      />

      <div className="space-y-2.5">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-slate-400 dark:text-slate-500">
            <FiInbox className="text-5xl mb-4 opacity-40" />
            <p className="text-sm">
              {todos.length === 0
                ? "Your task list is empty"
                : "No tasks match these filters"}
            </p>
          </div>
        ) : (
          filtered.map((todo) => <Todos key={todo.id} todo={todo} />)
        )}
      </div>
    </div>
  );
}
