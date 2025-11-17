import React from "react";

function TodoItem({ todo, onComplete }) {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <span style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
        {todo.text}
      </span>
      <button
        className="btn btn-success btn-sm"
        onClick={() => onComplete(todo.id)}
        disabled={todo.completed}
      >
        {todo.completed ? "Completed" : "Mark Complete"}
      </button>
    </li>
  );
}

export default TodoItem;
