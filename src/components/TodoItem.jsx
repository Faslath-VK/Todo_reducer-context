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
  return (
    <li
      className={`flex flex-col gap-2 p-3 border rounded mb-2 bg-gray-600 shadow ${
        todo.status === "completed"
          ? "bg-gray-200 line-through text-gray-500"
          : ""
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
              <h3>{todo.name}</h3>
              {todo.details && <p>{todo.details}</p>}
            </div>
            <div>
              <button onClick={() => toggleTodo(todo.id)}>
                {todo.status === "pending" ? "pending" : "Completed"}
              </button>
              <button
                onClick={() => setIsEditing(true)}
                className="px-2 py-1 rounded"
              >
                <FiEdit />
              </button>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="px-2 py-1 rounded"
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
