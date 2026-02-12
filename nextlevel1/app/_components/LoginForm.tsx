"use client";
import { useState } from "react";
import { loginAction } from "../actions/auth";

export default function LoginForm() {
  const [visiblepass, setvisiblepass] = useState(false);

  return (
    <form action={loginAction} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          className="w-full block border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <div className="relative">
          <input
            type={visiblepass ? "text" : "password"}
            name="password"
            placeholder="Password"
            required
            className="w-full block border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 px-3 py-2 pr-16"
          />

          <button
            type="button"
            onClick={() => setvisiblepass((prev) => !prev)}
            className="absolute right-3 flex items-center text-sm text-blue-600 inset-y-0"
          >
            {visiblepass ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-2 px-4 text-sm font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Login
      </button>
    </form>
  );
}
