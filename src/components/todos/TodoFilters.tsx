"use client";

import { FilterStatus, FilterPriority } from "@/types";
import clsx from "clsx";

interface TodoFiltersProps {
  status: FilterStatus;
  priority: FilterPriority;
  onStatusChange: (s: FilterStatus) => void;
  onPriorityChange: (p: FilterPriority) => void;
  counts: {
    all: number;
    active: number;
    completed: number;
  };
}

const statusOptions: { value: FilterStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

const priorityOptions: { value: FilterPriority; label: string }[] = [
  { value: "all", label: "All priorities" },
  { value: "HIGH", label: "High" },
  { value: "MEDIUM", label: "Medium" },
  { value: "LOW", label: "Low" },
];

export default function TodoFilters({
  status,
  priority,
  onStatusChange,
  onPriorityChange,
  counts,
}: TodoFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
      <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800/80 p-1 border border-slate-200 dark:border-slate-700">
        {statusOptions.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onStatusChange(opt.value)}
            className={clsx(
              "px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition",
              status === opt.value
                ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
            )}
          >
            {opt.label}
            <span className="ml-1 opacity-60">
              (
              {opt.value === "all"
                ? counts.all
                : opt.value === "active"
                  ? counts.active
                  : counts.completed}
              )
            </span>
          </button>
        ))}
      </div>

      <select
        value={priority}
        onChange={(e) => onPriorityChange(e.target.value as FilterPriority)}
        className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {priorityOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
