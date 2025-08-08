import React, { useEffect, useState } from "react";
import API from "./services/api";
import "./TodoApp.css";

const TodoApp = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const fetchTodos = async () => {
    try {
      const res = await API.get("/todo");
      setTodos(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  const addTodo = async () => {
    if (!newTodo.trim()) return;
    await API.post("/todo/add", { text: newTodo });
    setNewTodo("");
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await API.delete(`/todo/delete/${id}`);
    fetchTodos();
  };

  const startEditing = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  const updateTodo = async () => {
    if (!editingText.trim()) return;
    await API.put(`/todo/update/${editingId}`, { text: editingText });
    setEditingId(null);
    setEditingText("");
    fetchTodos();
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="todo-container">
      <h1>My Todo App</h1>

      <div className="input-section">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Enter todo"
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            {editingId === todo._id ? (
              <>
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                />
                <div className="todo-actions">
                  <button onClick={updateTodo}>Save</button>
                  <button onClick={() => setEditingId(null)}>Cancel</button>
                </div>
              </>
            ) : (
              <>
                <span className="todo-text">{todo.text}</span>
                <div className="todo-actions">
                  <button
                    className="edit-btn"
                    onClick={() => startEditing(todo._id, todo.text)}
                  >
                    ✏️
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteTodo(todo._id)}
                  >
                    ❌
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;
