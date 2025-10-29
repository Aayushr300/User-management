import { useEffect, useState } from "react";
import { Eye, RefreshCw } from "lucide-react"; // icons from lucide-react
import API from "../../api/api";

export default function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await API.get("/users"); // Fetch users from backend
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  console.log("Fetched Users:", users);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-8">
      <div className="max-w-6xl mx-auto bg-gray-800/60 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-gray-700">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-cyan-400 tracking-wide">
            Admin Dashboard
          </h1>
          <button
            onClick={fetchUsers}
            className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg transition-all duration-200"
          >
            <RefreshCw size={18} /> Refresh
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          {loading ? (
            <div className="text-center py-8 text-gray-400 animate-pulse">
              Loading users...
            </div>
          ) : users.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              No users found.
            </div>
          ) : (
            <table className="min-w-full text-sm border border-gray-700 rounded-xl overflow-hidden">
              <thead className="bg-cyan-600 text-gray-100 sticky top-0">
                <tr>
                  <th className="py-3 px-4 text-left">#</th>
                  <th className="py-3 px-4 text-left">Name</th>
                  <th className="py-3 px-4 text-left">Email</th>
                  <th className="py-3 px-4 text-left">Phone</th>
                  <th className="py-3 px-4 text-left">Date of Birth</th>
                  <th className="py-3 px-4 text-left">Password</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {users.map((u, i) => (
                  <tr
                    key={u._id}
                    className="hover:bg-gray-700/40 transition-colors duration-150"
                  >
                    <td className="py-3 px-4 text-gray-400">{i + 1}</td>
                    <td className="py-3 px-4 font-medium">{u.name}</td>
                    <td className="py-3 px-4 text-gray-300">{u.email}</td>
                    <td className="py-3 px-4 text-gray-300">
                      {u.phone_number || "-"}
                    </td>
                    <td className="py-3 px-4 text-gray-300">{u.dob || "-"}</td>
                    <td className="py-3 px-4 text-gray-400 font-mono">
                      {u.hashed_password || "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
