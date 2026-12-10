import { useState } from "react";

type RegisterProps = {
  onRegister: (name: string, email: string, password: string) => boolean;
  onLoginClick: () => void;
};

function Register({ onRegister, onLoginClick }: RegisterProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please fill all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const success = onRegister(name.trim(), email.trim(), password);

    if (!success) {
      setError("This email is already registered.");
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg"
      >
        <h2 className="mb-2 text-center text-3xl font-bold text-blue-600">
          Create Account
        </h2>

        <p className="mb-6 text-center text-gray-500">
          Join ShopIQ and start shopping!
        </p>

        <label className="mb-1 block font-medium">Full Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="mb-4 w-full rounded-lg border p-3 outline-none focus:border-blue-500"
        />

        <label className="mb-1 block font-medium">Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="mb-4 w-full rounded-lg border p-3 outline-none focus:border-blue-500"
        />

        <label className="mb-1 block font-medium">Password</label>
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Minimum 8 characters"
          className="mb-4 w-full rounded-lg border p-3 outline-none focus:border-blue-500"
        />

        <label className="mb-1 block font-medium">Confirm Password</label>
        <input
          type={showPassword ? "text" : "password"}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Re-enter your password"
          className="mb-3 w-full rounded-lg border p-3 outline-none focus:border-blue-500"
        />

        <label className="mb-4 flex items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={(e) => setShowPassword(e.target.checked)}
          />
          Show password
        </label>

        {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Create Account
        </button>

        <p className="mt-5 text-center text-gray-600">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onLoginClick}
            className="font-semibold text-blue-600"
          >
            Login
          </button>
        </p>
      </form>
    </div>
  );
}

export default Register;
