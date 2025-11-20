// Users.tsx - Shows table and handles Delete
//mene data fetch kiya JSON placeholder api se, search aur pagination bhi yahan hai.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { User } from "../types/User";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const usersPerPage = 5;

  // Fetch JSONPlaceholder data with error handling
    //  mene data fetch kiya JSON Placeholder API se aur error handle kar hota hai 
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        // small delay to show loader (keeps existing behavior)
        await new Promise((r) => setTimeout(r, 500));
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok)
          throw new Error(`Request failed: ${res.status} ${res.statusText}`);
        const data: User[] = await res.json();
        setUsers(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const deleteUser = (id: number | undefined) => {
    //  jab user delete karega to hum local state se hata denge (API pe actually delete nahi hoga)
    setUsers(users.filter((u) => u.id !== id));
  };

  // Filter users by search
    //  search input se filteredUsers bana rhai hu
  const filteredUsers = users.filter(
    (u) =>
      u.username.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.phone.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination logic
    //  yahan pagination hai, current page ke users dikhane ke liye
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 md:p-6">
      <div className="justify-items-center">
        <h1 className="text-3xl font-bold mb-6">User List</h1>
      </div>

      <div className="flex justify-between mb-4">
        {/* Search input */}

        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1); // Reset to first page on search
          }}
          placeholder="Search by username, email, or phone"
          className="border p-2 w-full max-w-xs rounded bg-gray-700 text-white focus:ring-2 focus:ring-green-500"
        />

        <Link
          to="/create"
          className="inline-block px-4 py-2 bg-green-600 hover:bg-green-700 rounded"
        >
          + Create User
        </Link>
      </div>

      {/* show error banner when fetch fails */}
      {error ? (
        <div className="mb-4 p-3 bg-red-600 text-white rounded">
          <div className="flex items-center justify-between">
            <div>
              <strong className="mr-2">Error:</strong>
              <span>{error}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  // retry: refetch by re-running effect via manually calling fetch
                  setLoading(true);
                  setError(null);
                  fetch("https://jsonplaceholder.typicode.com/users")
                    .then((res) => {
                      if (!res.ok)
                        throw new Error(`Request failed: ${res.status}`);
                      return res.json();
                    })
                    .then((data: User[]) => setUsers(data))
                    .catch((e) =>
                      setError(e instanceof Error ? e.message : String(e))
                    )
                    .finally(() => setLoading(false));
                }}
                className="px-3 py-1 bg-gray-800 hover:bg-gray-700 rounded"
              >
                Retry
              </button>
            </div>
          </div>
        </div>
      ) : loading ? (
        <div className="flex justify-center mt-10">
          <div className="h-10 w-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-700 mt-4 text-sm md:text-base">
            <thead>
              <tr className="bg-gray-800">
                <th className="border p-2">Username</th>
                <th className="border p-2">Email</th>
                <th className="border p-2">Phone</th>
                <th className="border p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.map((u) => (
                <tr key={u.id} className="hover:bg-gray-800 transition">
                  <td className="border p-2">{u.username}</td>
                  <td className="border p-2">{u.email}</td>
                  <td className="border p-2">{u.phone}</td>
                  <td className="border p-2">
                    <div className="flex flex-col md:flex-row gap-2 md:gap-5">
                      <Link
                        to={`/edit/${u.id}`}
                        className="w-full md:w-auto px-4 py-2 bg-green-600 hover:bg-green-700 transition rounded text-center md:text-left"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => deleteUser(u.id)}
                        className="w-full md:w-auto px-4 py-2 bg-red-600 hover:bg-red-700 transition rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* Pagination controls */}
          <div className="flex justify-center items-center mt-4 space-x-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 bg-gray-700 rounded disabled:opacity-50"
            >
              Prev
            </button>
            <span>
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 bg-gray-700 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
