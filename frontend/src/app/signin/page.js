"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import API from "@/lib/axios";

import {
  useAuth,
} from "@/store/AuthContext";

export default function SigninPage() {

  const router = useRouter();

  const { login } = useAuth();

  const [identifier, setIdentifier] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await API.post(
        "/api/auth/local",
        {
          identifier,
          password,
        }
      );

      login(
        res.data.user,
        res.data.jwt
      );

      router.push("/dashboard");

    } catch (err) {

      setError(
        err.response?.data?.error
          ?.message ||
          "Login failed"
      );
    }
  };

  return (

    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md"
      >

        <h1 className="text-3xl font-bold mb-6">
          Sign In
        </h1>

        <input
          type="text"
          placeholder="Email or Username"
          className="w-full border p-3 rounded mb-4"
          onChange={(e) =>
            setIdentifier(
              e.target.value
            )
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded mb-4"
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        {error && (
          <p className="text-red-500 mb-4">
            {error}
          </p>
        )}

        <button className="w-full bg-black text-white p-3 rounded cursor-pointer">
          Login
        </button>

      </form>

    </div>
  );
}