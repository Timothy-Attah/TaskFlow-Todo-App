export const dynamic = "force-dynamic";

import AddTodo from "@/components/todos/AddTodo";
import TodoList from "@/components/todos/TodoList";
import Navbar from "@/components/ui/Navbar";
import { getTodos } from "@/actions/todos";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { TodoProps } from "@/types";

export default async function Home() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const rawTodos = await getTodos();
  const todos: TodoProps[] = rawTodos.map((t) => ({
    id: t.id,
    title: t.title,
    isCompleted: t.isCompleted,
    priority: t.priority,
    dueDate: t.dueDate,
    createdAt: t.createdAt,
  }));

  const completedCount = todos.filter((t) => t.isCompleted).length;
  const pendingCount = todos.length - completedCount;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gradient-to-br dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1">
            My Tasks
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">
            {todos.length === 0
              ? "No tasks yet — add one below to get started"
              : `${pendingCount} pending · ${completedCount} completed`}
          </p>
        </div>

        <div className="mb-8">
          <AddTodo />
        </div>

        <TodoList todos={todos} />
      </main>
    </div>
  );
}
