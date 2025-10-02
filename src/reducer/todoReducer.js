export const initialState = { todos: [] };

export const todoReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TODO":
      return {
        ...state,
        todos: [action.payload, ...state.todos],
      };
    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((t) => t.id != action.payload.id),
      };
    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.payload.id
            ? {
                ...t,
                status: t.status === "pending" ? "completed" : "pending",
                date: new Date().toISOString(),
              }
            : t
        ),
      };
    case "EDIT_TODO":
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.payload.id
            ? {
                ...t,
                name: action.payload.name,
                details: action.payload.details,
                date: action.payload.date,
              }
            : t
        ),
      };
    default:
      return state;
  }
};
