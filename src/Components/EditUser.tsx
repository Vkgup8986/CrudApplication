// EditUser.jsx - Edit Page
//  mene user ka data fetch kiya aur yahan edit karne ka UI hai
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { User } from "../types/User";

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState<User>({
    username: "",
    email: "",
    phone: "",
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    //  useEffect se API call karke user ka data le liya
    const fetchUser = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );
        if (!res.ok)
          throw new Error(`Request failed: ${res.status} ${res.statusText}`);
        const data: User = await res.json();
        setUser(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  //  input change hone par local state update ho rhai h
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // Hinglish: form submit karne par PUT request bhejta/bhejte hain, aur error handle karta/karti hoon
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(user),
        }
      );
      if (!res.ok)
        throw new Error(`Save failed: ${res.status} ${res.statusText}`);
      // API won't actually persist, but treat 2xx as success
      navigate("/");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-gray-900 text-white flex items-center justify-center p-6">
      <div className="min-h-screen bg-gray-900 text-white p-6">
        <h1 className="text-3xl font-bold mb-6">Edit User</h1>

        {error && (
          <div className="mb-4 p-3 bg-red-600 text-white rounded">
            <strong className="mr-2">Error:</strong>
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center mt-10">
            <div className="h-10 w-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="space-y-4 w-80 bg-gray-800 p-6 rounded-lg shadow"
          >
            <input
              name="username"
              value={user.username}
              onChange={handleChange}
              className="border p-2 w-full rounded bg-gray-700 text-white focus:ring-2 focus:ring-green-500"
            />
            <input
              name="email"
              value={user.email}
              onChange={handleChange}
              className="border p-2 w-full rounded bg-gray-700 text-white focus:ring-2 focus:ring-green-500"
            />
            <input
              name="phone"
              value={user.phone}
              onChange={handleChange}
              className="border p-2 w-full rounded bg-gray-700 text-white focus:ring-2 focus:ring-green-500"
            />

            <button
              type="submit"
              className="w-full md:w-auto px-4 py-2 bg-green-600 hover:bg-green-700 transition rounded"
            >
              {saving ? (
                <div className="h-6 w-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                "Save"
              )}
            </button>

            <div className="mb-1">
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
        )}
      </div>
    </div>
  );
}
