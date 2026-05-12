"use client";

import {
  useEffect,
  useState,
} from "react";

import Cookies from "js-cookie";

import API from "@/lib/axios";

import {
  useAuth,
} from "@/store/AuthContext";

export default function DashboardPage() {
  const { user, logout } =
    useAuth();

  const [todos, setTodos] =
    useState([]);

  const [title, setTitle] =
    useState("");

  const token =
    Cookies.get("jwt");

  const fetchTodos = async () => {
    try {
      const res =
        await API.get(
          "/api/todos",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

      setTodos(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const createTodo = async () => {
    if (!title) return;

    await API.post(
      "/api/todos",
      {
        data: {
          title,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setTitle("");

    fetchTodos();
  };

  const toggleTodo = async (
    todo
  ) => {
    await API.put(
      `/api/todos/${todo.documentId}`,
      {
        data: {
          isCompleted:
            !todo.isCompleted,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchTodos();
  };

  const deleteTodo = async (
    documentId
  ) => {
    await API.delete(
      `/api/todos/${documentId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchTodos();
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">
          Welcome{" "}
          {user?.username}
        </h1>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer"
        >
          Logout
        </button>
      </div>

      <div className="flex gap-4 mb-8">
        <input
          type="text"
          value={title}
          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }
          placeholder="Add Todo"
          className="flex-1 border p-3 rounded"
        />

        <button
          onClick={createTodo}
          className="bg-black text-white px-6 rounded cursor-pointer"
        >
          Add
        </button>
      </div>

      <div className="space-y-4">
        {todos.map((todo) => (
          <div
            key={todo.documentId || todo.id}
            className="border rounded p-4 flex justify-between items-center"
          >
            <p
              onClick={() =>
                toggleTodo(todo)
              }
              className={`cursor-pointer text-lg ${
                todo.isCompleted
                  ? "line-through text-green-500"
                  : ""
              }`}
            >
              {todo.title} {todo.isCompleted ? "(Completed)" : "(Pending)"}
            </p>

            <button
              onClick={() =>
                deleteTodo(todo.documentId)
              }
              className="bg-red-500 text-white px-3 py-1 rounded cursor-pointer"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}