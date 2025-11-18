import React from "react";

export default function TodoItem({ todo, onToggle, onDelete }: any) {
  return (
    <div className="todo-item">
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo._id)} />
        <div style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
          <div style={{ fontWeight: 600 }}>{todo.title}</div>
          <div className="small">{todo.description}</div>
        </div>
      </div>
      <div>
        <button className="btn" onClick={() => onDelete(todo._id)}>Delete</button>
      </div>
    </div>
  );
}
