import { useState } from "react";
import type { FormEvent } from "react";

type ProfileProps = {
  user: {
    name: string;
    email: string;
  };
  onSaveName: (name: string) => void;
  onBack: () => void;
};

function Profile({ user, onSaveName, onBack }: ProfileProps) {
  const [name, setName] = useState(user.name);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) {
      setMessage("Name cannot be empty.");
      return;
    }

    onSaveName(name.trim());
    setMessage("Profile updated successfully!");
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <h2 className="mb-6 text-center text-3xl font-bold text-blue-600">
          My Profile
        </h2>

        <form onSubmit={handleSubmit}>
          <label className="mb-2 block font-medium">Full Name</label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mb-5 w-full rounded-lg border p-3"
          />

          <label className="mb-2 block font-medium">Email Address</label>

          <input
            type="email"
            value={user.email}
            readOnly
            className="mb-5 w-full rounded-lg border bg-gray-100 p-3"
          />

          {message && <p className="mb-4 text-sm text-green-600">{message}</p>}

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white"
          >
            Save Changes
          </button>
        </form>

        <button
          onClick={onBack}
          className="mt-4 w-full rounded-lg border py-3 font-semibold"
        >
          Back to Shop
        </button>
      </div>
    </div>
  );
}

export default Profile;
