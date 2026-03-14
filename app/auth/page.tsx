"use client";
import { useState } from "react";

export default function AuthPage() {

  const [tab, setTab] = useState("login");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-6">Authentication</h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        <button onClick={() => setTab("login")}>Login</button>
        <button onClick={() => setTab("signup")}>Sign Up</button>
        <button onClick={() => setTab("forgot")}>Forgot Password</button>
      </div>

      {/* LOGIN FORM */}
      {tab === "login" && (
        <div className="flex flex-col w-72">
          <input
            type="email"
            placeholder="Email"
            className="border p-2 mb-3"
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-2 mb-3"
          />

          <button
  onClick={() => window.location.href = "/dashboard"}
  className="bg-blue-500 text-white py-2"
>
  Login
</button>
        </div>
      )}

      {/* SIGNUP FORM */}
      {tab === "signup" && (
        <div className="flex flex-col w-72">
          <input
            placeholder="Username"
            className="border p-2 mb-3"
          />

          <input
            placeholder="Email"
            className="border p-2 mb-3"
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-2 mb-3"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="border p-2 mb-3"
          />

          <button className="bg-green-500 text-white py-2">
            Create Account
          </button>
        </div>
      )}

      {/* FORGOT PASSWORD */}
      {tab === "forgot" && (
        <div className="flex flex-col w-72">
          <input
            placeholder="Enter Email"
            className="border p-2 mb-3"
          />

          <button className="bg-purple-500 text-white py-2">
            Send Reset Link
          </button>
          <p
  onClick={() => setTab("login")}
  className="text-blue-500 mt-3 cursor-pointer"
>
  Back to Login
</p>
        </div>
      )}

    </div>
  );
}