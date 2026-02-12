"use client";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";

export default function RegisterForm({
  action,
}: {
  action: (prevState: any, formData: FormData) => Promise<any>;
}) {
  const [visiblepass, setvisiblepass] = useState(false);
  const [password, setpassword] = useState("");
  const [confirmpassword, setconfirmpassword] = useState("");
  const [error, seterror] = useState("");

  const [state, formAction] = useActionState(action, null);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (password != confirmpassword) {
      e.preventDefault();
      seterror("password mismatch");
      return;
    }

    seterror("");
  };

  useEffect(() => {
    if (state?.success) {
      router.push("/contact");
    }
  }, [state]);

  return (
    <form action={formAction} onSubmit={handleSubmit}>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Name
        </label>
        <input
          type="text"
          name="name"
          placeholder="Name"
          required
          className="w-full block border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 px-3 py-2"
        />
      </div>

      <div className="mt-2">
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

      <div className="mt-2">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <div className="relative">
          <input
            type={visiblepass ? "text" : "password"}
            value={password}
            onChange={(e) => {
              setpassword(e.target.value);
            }}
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

      <div className="mt-2">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Confirm Password
        </label>
        <div className="relative">
          <input
            type={visiblepass ? "text" : "password"}
            value={confirmpassword}
            onChange={(e) => {
              setconfirmpassword(e.target.value);
            }}
            name="confirmpassword"
            placeholder="Confirm Password"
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

      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}

      

      <button
        type="submit"
        className="w-full mt-4 py-2 px-4 text-sm font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Register
      </button>
      {state?.error && (
        <p className="text-red-600 text-sm mt-1">{state.error}</p>
      )}
    </form>
  );
}
