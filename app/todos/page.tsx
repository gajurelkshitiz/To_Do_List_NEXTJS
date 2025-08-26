"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function TodosPage() {
  const [todos, setTodos] = useState<any[]>([]);

  useEffect(() => {
    const fetchTodos = async () => {
      const { data } = await supabase.from("todos").select("*");
      setTodos(data || []);
    };
    fetchTodos();
  }, []);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Todos</h1>
      <ul className="space-y-2">
        {todos.map((todo) => (
          <li key={todo.id} className="p-2 border rounded">
            {todo.task} {todo.completed ? "✅" : ""}
          </li>
        ))}
      </ul>
    </main>
  );
}
