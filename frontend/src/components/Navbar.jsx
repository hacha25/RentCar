import { Link } from "react-router-dom";
import { AuthContext } from "../context/authContext";
import { useContext } from "react";

export default function Navbar() {
//   const user = JSON.parse(localStorage.getItem("user"));
    const {user, setUser} = useContext(AuthContext)

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null)
  };

  return (
    <nav className="bg-black text-white p-4 flex justify-between">
      <Link to="/" className="font-bold text-xl">
        {" "}
        CarRent
      </Link>

      <div className="flex gap-4">
        {user ? (
          <>
          <Link to="/my-reservations">My reservations</Link>
            <span className="text-white/50">{user.name.toUpperCase()}</span>
            <button onClick={logout} className="bg-gray-200 text-black px-3 rounded">logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Sign in</Link>
            <Link to="/register">create account</Link>
          </>
        )}
      </div>
    </nav>
  );
}
