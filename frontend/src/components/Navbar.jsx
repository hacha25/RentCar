import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/authContext";
import { useContext } from "react";
import { Car, LogOut, User as UserIcon } from "lucide-react";

export default function Navbar() {
  const { user, setUser } = useContext(AuthContext)
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-border/50 transition-all text-gray-800 px-6 py-4 flex justify-between items-center shadow-sm">
      <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary-600 hover:scale-105 transition-transform duration-300">
        <div className="bg-primary-50 p-1.5 rounded-xl border border-primary-100 shadow-sm">
          <Car size={24} className="text-primary-600" />
        </div>
        CarRent <span className="font-light text-text-muted text-sm hidden sm:inline-block tracking-widest uppercase ml-1">Pro</span>
      </Link>

      <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-600">
        <Link to="/" className="hover:text-primary-600 hover:-translate-y-0.5 transition-all">Home</Link>
        <Link to="/vehicles" className="hover:text-primary-600 hover:-translate-y-0.5 transition-all">Vehicles</Link>
        <Link to="/about" className="hover:text-primary-600 hover:-translate-y-0.5 transition-all">About</Link>
        <Link to="/contact" className="hover:text-primary-600 hover:-translate-y-0.5 transition-all">Contact</Link>
      </div>

      <div className="flex items-center gap-6">
        {user ? (
          <>
            <Link to="/profile" className="text-sm font-semibold text-primary-600 hover:text-white hover:bg-primary-600 transition-all border-2 border-primary-600 px-5 py-2 rounded-xl hidden sm:block shadow-sm hover:shadow-md active:scale-95 duration-200">
              My Profile
            </Link>
            <div className="flex items-center gap-4 border-l pl-4 border-border">
              <Link to="/profile" className="flex items-center gap-2 text-sm font-semibold bg-gray-50 hover:bg-white transition-all px-4 py-2 rounded-xl text-gray-700 cursor-pointer shadow-sm border border-gray-100 hover:-translate-y-0.5 hover:shadow-md duration-300">
                <UserIcon size={16} className="text-primary-600" />
                <span className="hidden sm:inline">{user.name}</span>
              </Link>
              <button
                onClick={logout}
                className="flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-700 transition-colors hover:bg-red-50 px-3 py-1.5 rounded-lg"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-semibold hover:text-primary-600 transition-colors px-4 py-2 hover:bg-gray-50 rounded-xl">
              Sign In
            </Link>
            <Link to="/register" className="text-sm font-semibold bg-primary-600 text-white hover:bg-primary-700 transition-colors px-6 py-2.5 rounded-xl shadow-md hover:shadow-lg active:scale-95 duration-200">
              Create Account
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
