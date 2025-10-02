import React from "react";
import { useTodos } from "../context/TodoProvider";
import TodoItem from "./TodoItem";

const TodoList = () => {
  const { state } = useTodos();

  if (state.todos.length === 0) {
    return <p className="text-gray-500">No todos yet. Add one above!</p>;
  }

  return (
    <ul className="mt-4">
      {state.todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
};
export default React.memo(TodoList);
