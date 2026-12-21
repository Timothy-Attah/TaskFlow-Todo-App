import { TodoProps } from "@/types";
import * as actions from "@/actions";
import { FaCheck } from "react-icons/fa";
import clsx from "clsx";

const ChangeTodo = ({ todo }: { todo: TodoProps }) => {
  return (
    <form action={actions.changeStatus}>
      <input name="inputId" value={todo.id} type="hidden" />
      <button
        type="submit"
        className={clsx(
          "w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center transition shrink-0",
          todo.isCompleted
            ? "bg-emerald-500 border-emerald-500 text-white"
            : "border-slate-400 dark:border-slate-500 hover:border-blue-400 text-transparent hover:text-blue-400"
        )}
        title={todo.isCompleted ? "Mark incomplete" : "Mark complete"}
      >
        <FaCheck className="text-xs" />
      </button>
    </form>
  );
};

export default ChangeTodo;
