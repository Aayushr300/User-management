import { useAuth } from "../context/AuthContext";
import API from "../api/api";
import { useState } from "react";
import { useEffect } from "react";

export default function Dashboard() {
  const { user, logout } = useAuth();

  const [userData, setUserData] = useState([]);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        const email = storedUser?.email;

        if (!email) {
          console.error("No email found in localStorage");
          return;
        }
        const response = await API.post("/profile", { email });

        setUserData(response.data);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };
    fetchUserData();
  }, []);

  console.log("User Data in Dashboard:", userData);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#00bcd4] to-[#007c91] p-6">
      <div className="bg-[#1c2b3a] text-white rounded-2xl shadow-2xl w-full h-full p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">
            Welcome,{" "}
            <span className="text-cyan-400">{user?.name || "User"}</span>
          </h1>
          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>

        <div className="bg-[#243447] rounded-xl p-6 shadow-inner">
          <h2 className="text-xl font-semibold mb-4 text-cyan-300 text-center">
            User Details
          </h2>
          <table className="w-full border border-gray-700 text-center rounded-lg overflow-hidden">
            <thead className="bg-cyan-500 text-[#1c2b3a]">
              <tr>
                <th className="py-3 px-4 border border-gray-700">Name</th>
                <th className="py-3 px-4 border border-gray-700">Email</th>
                <th className="py-3 px-4 border border-gray-700">
                  Date of Birth
                </th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              <tr className="hover:bg-[#2d3e50] transition">
                <td className="py-3 px-4 border border-gray-700">
                  {userData?.name || "-"}
                </td>
                <td className="py-3 px-4 border border-gray-700">
                  {userData?.email || "-"}
                </td>
                <td className="py-3 px-4 border border-gray-700">
                  {userData?.dob || "-"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
