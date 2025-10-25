import React, { useState } from "react";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const add = () => {
    if (!text.trim()) return;
    setTodos([...todos, text.trim()]);
    setText("");
  };

  const clearAll = () => setTodos([]);

  return (
    <div style={{ color: "white", padding: 24, fontFamily: "sans-serif" }}>
      <h1>Todo App</h1>
      <input
        aria-label="todo input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a task"
      />
      <button onClick={add} style={{ marginLeft: 8 }}>Add</button>
      <button onClick={clearAll} style={{ marginLeft: 8 }}>Clear</button>

      <ul style={{ marginTop: 16 }}>
        {todos.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}
