import { useState } from "react";
import type { FormEvent } from "react";
import type { User } from "../types/User";

type LoginProps = {
  users: User[];
  onLogin: (email: string, password: string) => boolean;
  onRegisterClick: () => void;
};

function Login({ users, onLogin, onRegisterClick }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!validEmail.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    const success = onLogin(email.trim(), password);

    if (!success) {
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg"
      >
        <h2 className="mb-2 text-center text-3xl font-bold text-blue-600">
          Welcome Back!
        </h2>

        <p className="mb-6 text-center text-gray-500">
          Login to your ShopIQ account.
        </p>

        {/* Email */}
        <label className="mb-2 block font-medium text-gray-700">
          Email Address
        </label>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="mb-5 w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        {/* Password */}
        <label className="mb-2 block font-medium text-gray-700">Password</label>

        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className="mb-3 w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        {/* Show password */}
        <label className="mb-5 flex cursor-pointer items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={(e) => setShowPassword(e.target.checked)}
          />
          Show password
        </label>

        {/* Error message */}
        {error && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Login button */}
        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Login
        </button>

        {/* Register link */}
        <p className="mt-5 text-center text-gray-600">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={onRegisterClick}
            className="font-semibold text-blue-600 hover:underline"
          >
            Register
          </button>
        </p>
      </form>
    </div>
  );
}

export default Login;
