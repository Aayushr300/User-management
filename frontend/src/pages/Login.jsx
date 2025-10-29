import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import { useAuth } from "../context/AuthContext";
import { User, Lock } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/login", { email, password });
      login(data);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#00bcd4] to-[#007c91]">
      <div className="bg-[#1c2b3a] rounded-xl shadow-2xl w-[360px] p-8 text-white">
        <h2 className="text-center text-2xl font-bold mb-6 text-cyan-300">
          SIGN IN
        </h2>

        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-cyan-400 rounded-full flex items-center justify-center">
            <User className="text-[#1c2b3a]" size={32} />
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="relative mb-4">
            <User className="absolute top-3 left-3 text-gray-400" size={18} />
            <input
              type="email"
              placeholder="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-3 py-2 bg-[#243447] border border-gray-600 rounded focus:outline-none focus:border-cyan-400 placeholder-gray-400"
              required
            />
          </div>

          <div className="relative mb-4">
            <Lock className="absolute top-3 left-3 text-gray-400" size={18} />
            <input
              type="password"
              placeholder="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-3 py-2 bg-[#243447] border border-gray-600 rounded focus:outline-none focus:border-cyan-400 placeholder-gray-400"
              required
            />
          </div>

          <div className="flex justify-between text-sm mb-6 text-gray-400">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-cyan-400" />
              Remember me
            </label>
            <button
              type="button"
              onClick={() => alert("Forgot Password feature not implemented")}
              className="hover:text-cyan-300"
            >
              Forgot your password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-cyan-400 text-[#1c2b3a] py-2 rounded font-semibold hover:bg-cyan-300 transition"
          >
            LOGIN
          </button>

          <p className="mt-4 text-center text-gray-400 text-sm">
            Don’t have an account?{" "}
            <span
              className="text-cyan-400 hover:underline cursor-pointer"
              onClick={() => navigate("/register")}
            >
              Register
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
