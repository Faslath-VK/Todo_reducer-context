import React, { useState } from "react";
import { useTodos } from "../context/TodoProvider";

const TodoForm = () => {
  const { addTodo } = useTodos();
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addTodo(name, details);
    setName("");
    setDetails("");
  };

  return (
    <form className="mb-4  p-4 rounded shadow" onSubmit={handleSubmit}>
      <div className="flex gap-2">
        <input
          value={name}
          placeholder="Task Name"
          onChange={(e) => setName(e.target.value)}
          className="flex-1 p-2 border bg-gray-50 border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-900 text-white font-semibold rounded hover:bg-blue-800 transition"
        >
          Add
        </button>
      </div>

      <textarea
        value={details}
        placeholder="Add description"
        onChange={(e) => setDetails(e.target.value)}
        className="w-full mt-2 p-2 border bg-gray-50 border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
      ></textarea>
    </form>
  );
};
export default React.memo(TodoForm);
