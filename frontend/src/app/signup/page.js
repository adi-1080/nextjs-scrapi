"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import API from "@/lib/axios";

export default function SignupPage() {
    const router = useRouter();

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post("/api/auth/local/register", form);
            router.push("/signin");
        } catch (err) {
            setError(
                err.response?.data?.error?.message || "Signup failed"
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
                    Sign Up
                </h1>

                <input
                    type="text"
                    placeholder="Username"
                    className="w-full border p-3 rounded mb-4"
                    onChange={(e) =>
                        setForm({
                            ...form,
                            username:
                                e.target.value,
                        })
                    }
                />

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full border p-3 rounded mb-4"
                    onChange={(e) =>
                        setForm({
                            ...form,
                            email:
                                e.target.value,
                        })
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full border p-3 rounded mb-4"
                    onChange={(e) =>
                        setForm({
                            ...form,
                            password:
                                e.target.value,
                        })
                    }
                />

                {error && (
                    <p className="text-red-500 mb-4">
                        {error}
                    </p>
                )}

                <button className="w-full bg-black text-white p-3 rounded cursor-pointer">
                    Create Account
                </button>
            </form>
        </div>
    );
}