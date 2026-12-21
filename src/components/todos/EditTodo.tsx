"use client";

import * as actions from "@/actions";
import { useState } from "react";
import { TodoProps } from "@/types";
import { MdEdit, MdClose } from "react-icons/md";

function toDateInputValue(dueDate?: Date | string | null) {
  if (!dueDate) return "";
  const d = new Date(dueDate);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10);
}

const EditTodo = ({ todo }: { todo: TodoProps }) => {
  const [isEditing, setIsEditing] = useState(false);

  if (todo.isCompleted) {
    return (
      <button
        disabled
        className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 dark:text-slate-600 cursor-not-allowed"
        title="Cannot edit completed todo"
      >
        <MdEdit className="text-sm" />
      </button>
    );
  }

  if (isEditing) {
    return (
      <form
        action={async (formData) => {
          await actions.editTodo(formData);
          setIsEditing(false);
        }}
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5"
      >
        <input name="inputId" value={todo.id} type="hidden" />
        <input
          type="text"
          name="newTitle"
          defaultValue={todo.title ?? ""}
          required
          maxLength={200}
          autoFocus
          className="w-36 sm:w-48 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          name="priority"
          defaultValue={todo.priority}
          className="px-2 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
        <input
          type="date"
          name="dueDate"
          defaultValue={toDateInputValue(todo.dueDate)}
          className="px-2 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="flex gap-1">
          <button
            type="submit"
            className="px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium transition"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition"
          >
            <MdClose />
          </button>
        </div>
      </form>
    );
  }

  return (
    <button
      onClick={() => setIsEditing(true)}
      className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-blue-500 hover:bg-blue-500/10 transition"
      title="Edit"
    >
      <MdEdit className="text-sm" />
    </button>
  );
};

export default EditTodo;
