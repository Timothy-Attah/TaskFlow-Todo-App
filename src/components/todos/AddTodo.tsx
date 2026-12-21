"use client";

import * as actions from "@/actions";
import { FiPlus } from "react-icons/fi";
import { useRef } from "react";

const AddTodo = () => {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form
      ref={formRef}
      action={async (fd) => {
        await actions.createTodo(fd);
        formRef.current?.reset();
      }}
      className="w-full space-y-3"
    >
      <div className="flex gap-2 sm:gap-3">
        <input
          name="input"
          type="text"
          placeholder="What needs to be done?"
          required
          maxLength={200}
          className="flex-1 px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-sm sm:text-base"
        />
        <button
          type="submit"
          className="shrink-0 flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-950"
        >
          <FiPlus className="text-lg" />
          <span className="hidden sm:inline">Add</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2 sm:gap-3">
        <select
          name="priority"
          defaultValue="MEDIUM"
          className="px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="LOW">Low priority</option>
          <option value="MEDIUM">Medium priority</option>
          <option value="HIGH">High priority</option>
        </select>

        <input
          name="dueDate"
          type="date"
          className="px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </form>
  );
};

export default AddTodo;
