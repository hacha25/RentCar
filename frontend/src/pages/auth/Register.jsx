import { useContext, useState } from "react";
import api from "../../services/api";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../../context/authContext";
import { Car, Mail, Lock, User as UserIcon, UserPlus } from "lucide-react";
import toast from 'react-hot-toast';

export default function Register() {
  const { setUser } = useContext(AuthContext)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) return;
    setLoading(true);

    try {
      const { data } = await api.post("/auth/register", {
        name,
        email,
        password,
      });
      localStorage.setItem("user", JSON.stringify(data));
      setUser(data)
      toast.success("Account created successfully!");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-surface p-10 rounded-3xl border border-border shadow-xl shadow-black/5">

        <div className="flex flex-col items-center mb-8">
          <Link to="/" className="bg-primary-100 p-3 rounded-2xl mb-4 hover:scale-105 transition-transform">
            <Car size={32} className="text-primary-600" />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 mb-1">Create an account</h1>
          <p className="text-text-muted text-sm text-center">Join us today to book premium vehicles.</p>
        </div>

        <form onSubmit={handleRegister} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">Full Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <UserIcon size={18} className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Ayoub Hacha"
                className="w-full bg-surface-muted border border-border pl-10 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all placeholder:text-gray-400"
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">Email address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail size={18} className="text-gray-400" />
              </div>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full bg-surface-muted border border-border pl-10 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all placeholder:text-gray-400"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock size={18} className="text-gray-400" />
              </div>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-surface-muted border border-border pl-10 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all placeholder:text-gray-400"
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full bg-primary-600 hover:bg-primary-700 text-white px-4 py-3.5 rounded-xl font-medium transition-all shadow-md flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed border border-primary-500"
          >
            {loading ? <div className="w-5 h-5 border-2 border-gray-400 border-t-white rounded-full animate-spin"></div> : <><UserPlus size={18} /> Create Account</>}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-text-muted">
          Already have an account? <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-700 transition-colors">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
