import "./App.css";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  return (
    <div className="bg-gray-800 min-h-screen">
      <h1 className="text-3xl font-bold  text-center text-white pt-6 mb-6">TodoApp</h1>
    
    <div className="max-w-md mx-auto p-4 bg-gray-500">
      
      <TodoForm />
      <TodoList />
    </div>
    </div>
  );
}

export default App;
