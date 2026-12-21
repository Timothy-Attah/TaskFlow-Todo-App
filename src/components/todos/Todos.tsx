import { TodoProps, Priority } from "@/types";
import ChangeTodo from "./ChangeTodo";
import EditTodo from "./EditTodo";
import DeleteTodo from "./DeleteTodo";
import clsx from "clsx";

const priorityStyles: Record<
  Priority,
  { badge: string; label: string }
> = {
  HIGH: {
    badge: "bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30",
    label: "High",
  },
  MEDIUM: {
    badge: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
    label: "Medium",
  },
  LOW: {
    badge: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
    label: "Low",
  },
};

function formatDueDate(dueDate?: Date | string | null) {
  if (!dueDate) return null;
  const d = new Date(dueDate);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: d.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined,
  });
}

function isOverdue(dueDate?: Date | string | null, isCompleted?: boolean) {
  if (!dueDate || isCompleted) return false;
  const d = new Date(dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  d.setHours(0, 0, 0, 0);
  return d < today;
}

const Todos = ({ todo }: { todo: TodoProps }) => {
  const p = priorityStyles[todo.priority] ?? priorityStyles.MEDIUM;
  const dueLabel = formatDueDate(todo.dueDate);
  const overdue = isOverdue(todo.dueDate, todo.isCompleted);

  return (
    <div
      className={clsx(
        "group w-full flex items-start sm:items-center gap-3 sm:gap-4 bg-white/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700/80 rounded-xl px-3 sm:px-5 py-3.5 transition hover:border-slate-300 dark:hover:border-slate-600",
        todo.isCompleted && "opacity-60"
      )}
    >
      <div className="pt-0.5">
        <ChangeTodo todo={todo} />
      </div>

      <div className="flex-1 min-w-0 space-y-1">
        <p
          className={clsx(
            "text-sm sm:text-base text-slate-800 dark:text-slate-100 break-words",
            todo.isCompleted && "line-through text-slate-400 dark:text-slate-500"
          )}
        >
          {todo.title}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={clsx(
              "inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium border",
              p.badge
            )}
          >
            {p.label}
          </span>
          {dueLabel && (
            <span
              className={clsx(
                "inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium border",
                overdue
                  ? "bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30"
                  : "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20"
              )}
            >
              {overdue ? "Overdue · " : "Due · "}
              {dueLabel}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1 shrink-0 opacity-80 group-hover:opacity-100 transition">
        <EditTodo todo={todo} />
        <DeleteTodo todo={todo} />
      </div>
    </div>
  );
};

export default Todos;
