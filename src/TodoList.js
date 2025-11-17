import React, { useState } from "react";
import TodoItem from "./TodoItem";
import "bootstrap/dist/css/bootstrap.min.css";

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Practice Bootstrap", completed: false },
    { id: 3, text: "Build a Project", completed: false },
  ]);

  const handleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: true } : todo
      )
    );
  };

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-3">Todo List</h3>
      <ul className="list-group">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onComplete={handleComplete} />
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
