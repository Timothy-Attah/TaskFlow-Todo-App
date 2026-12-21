import { TodoProps } from "@/types";
import * as actions from "@/actions";
import { FaTrash } from "react-icons/fa";

const DeleteTodo = ({ todo }: { todo: TodoProps }) => {
  return (
    <form action={actions.deleteTodo}>
      <input type="hidden" name="inputId" value={todo.id} />
      <button
        type="submit"
        className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition"
        title="Delete"
      >
        <FaTrash className="text-sm" />
      </button>
    </form>
  );
};

export default DeleteTodo;
