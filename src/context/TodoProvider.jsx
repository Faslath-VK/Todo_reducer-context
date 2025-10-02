import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
} from "react";
import { todoReducer, initialState } from "../reducer/todoReducer";

const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const persistedState =
    JSON.parse(localStorage.getItem("todos")) || initialState;
  const [state, dispatch] = useReducer(todoReducer, persistedState);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(state));
  }, [state]);
  
  const addTodo = useCallback((name, details) => {
    if (!name.trim()) return;
    const newTodo = {
      id: String(Date.now()),
      name,
      details,
      status: "pending",
      date: new Date().toISOString(),
    };
    dispatch({ type: "ADD_TODO", payload: newTodo });
  }, []);

  const deleteTodo = useCallback((id) => {
    dispatch({ type: "DELETE_TODO", payload: { id } });
  }, []);

  const toggleTodo = useCallback((id) => {
    dispatch({ type: "TOGGLE_TODO", payload: { id } });
  }, []);

  const editTodo = useCallback((id, name, details) => {
    dispatch({
      type: "EDIT_TODO",
      payload: { id, name, details, date: new Date().toISOString() },
    });
  }, []);

  return (
    <TodoContext.Provider
      value={{ state, addTodo, deleteTodo, toggleTodo, editTodo }}
    >
      {children}
    </TodoContext.Provider>
  );
};

export const useTodos = () => {
  const context = useContext(TodoContext);
  if (!context) throw new Error("useTodos must be used inside TodoProvider");
  return context;
};
