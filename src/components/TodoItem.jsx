import React, { useState } from "react";
import { useTodos } from "../context/TodoProvider";
import { FiEdit, FiTrash2 } from "react-icons/fi";

const TodoItem = ({ todo }) => {
  const { toggleTodo, deleteTodo, editTodo } = useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(todo.name);
  const [details, setDetails] = useState(todo.details);

  const handleSave = () => {
    if (name.trim()) {
      editTodo(todo.id, name, details);
      setIsEditing(false);
    }
  };
   const formattedDate = new Date(todo.date).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  return (
    <li
      className={`flex flex-col gap-2 p-3 border rounded mb-2 bg-gray-600 shadow ${
        todo.status === "completed"
          ? " line-through text-gray-400"
          : "text-white"
      }`}
    >
      {isEditing ? (
        <>
          <input
            className="border p-1 rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <textarea
            className="border p-1 rounded"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={handleSave}
              className="px-2 py-1 bg-blue-900 text-white rounded"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="px-2 py-1 bg-gray-400 text-white rounded"
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg">{todo.name}</h3>
              {todo.details && <p className="text-gray-300">{todo.details}</p>}
               <p className="text-xs text-gray-400 mt-1">
                {todo.status === "completed" ? "Completed on" : "Last updated"}:{" "}
                {formattedDate}
              </p>
            </div>
            <div >
              <button
                onClick={() => toggleTodo(todo.id)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                  todo.status === "pending"
                    ? "bg-gray-400 text-black hover:bg-gray-600 hover:text-white"
                    : "bg-blue-200 text-black hover:bg-blue-400"
                }`}
              >
                {todo.status === "pending" ? "Pending" : "Completed"}
              </button>
              <button
                onClick={() => setIsEditing(true)}
                className="px-2 py-1 rounded text-black hover:text-white"
              >
                <FiEdit />
              </button>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="px-2 py-1 rounded text-black hover:text-white"
              >
                <FiTrash2 />
              </button>
            </div>
          </div>
        </>
      )}
    </li>
  );
};
export default React.memo(TodoItem);
