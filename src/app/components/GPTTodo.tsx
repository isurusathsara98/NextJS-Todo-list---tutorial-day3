"use client";

import { useState } from "react";

type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");

  const addTodo = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos(prev => [
      ...prev,
      { id: crypto.randomUUID(), text: trimmed, completed: false },
    ]);
    setText("");
  };

  const toggleTodo = (id: string) => {
    setTodos(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const removeTodo = (id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos(prev => prev.filter(t => !t.completed));
  };

  return (
    <main className="bg-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-3xl font-bold mb-4">Day 3: To-Do List 📝</h1>

        {/* Input + Add */}
        <div className="flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="What needs to be done?"
            className="flex-1 rounded-md border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addTodo}
            className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Add
          </button>
        </div>

        {/* List */}
        <ul className="mt-4 space-y-2">
          {todos.length === 0 && (
            <li className="text-slate-500">No tasks yet. Add one above.</li>
          )}

          {todos.map((t) => (
            <li
              key={t.id}
              className="flex items-center justify-between rounded-md border border-slate-200 p-2"
            >
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => toggleTodo(t.id)}
                  className="h-4 w-4 accent-blue-600"
                />
                <span
                  className={`${
                    t.completed ? "line-through text-slate-400" : "text-slate-800"
                  }`}
                >
                  {t.text}
                </span>
              </label>

              <button
                onClick={() => removeTodo(t.id)}
                className="text-sm px-3 py-1 rounded bg-red-500 text-white hover:bg-red-600 transition"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {/* Footer actions */}
        {todos.length > 0 && (
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-slate-600">
              {todos.filter(t => !t.completed).length} left
            </span>
            <button
              onClick={clearCompleted}
              className="px-3 py-1 rounded bg-slate-200 hover:bg-slate-300 transition"
            >
              Clear completed
            </button>
          </div>
        )}
      </div>
    </main>
  );
}