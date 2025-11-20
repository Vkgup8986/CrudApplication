import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User } from "../types/User";

// yeh page naya user banane ke liye hai — mene form banaya aur POST request beja
export default function CreateUser() {
  const navigate = useNavigate();
  const [form, setForm] = useState<User>({
    username: "",
    email: "",
    phone: "",
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // input change par form state update ho rhai h
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // submit karne par POST request bhejunga, agar error aaya to show karunga
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      setError(null);
      const res = await fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok)
        throw new Error(`Create failed: ${res.status} ${res.statusText}`);
      navigate("/");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 text-white flex items-center justify-center p-6">
      <div className="min-h-screen bg-gray-900 text-white p-6">
        <h1 className="text-3xl font-bold mb-6">Create New User</h1>
        {error && (
          <div className="mb-4 p-3 bg-red-600 text-white rounded">
            <strong className="mr-2">Error:</strong>
            <span>{error}</span>
          </div>
        )}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 w-80 bg-gray-800 p-6 rounded-lg shadow"
        >
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            className="border p-2 w-full rounded bg-gray-700 text-white focus:ring-2 focus:ring-green-500"
            placeholder="Username"
          />
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            className="border p-2 w-full rounded bg-gray-700 text-white focus:ring-2 focus:ring-green-500"
            placeholder="Email"
          />
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="border p-2 w-full rounded bg-gray-700 text-white focus:ring-2 focus:ring-green-500"
            placeholder="Phone"
          />

          <button
            type="submit"
            className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded w-full flex justify-center"
          >
            {loading ? (
              <div className="h-6 w-2 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              "Create"
            )}
          </button>

          <div className=" mb-2 justify-items-center">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-2 px-3 py-1 bg-gray-800 hover:bg-gray-700 rounded text-sm"
            >
              <span aria-hidden>←</span>
              <span>Back</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
