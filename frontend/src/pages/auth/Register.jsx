import {  useContext, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/authContext";

export default function Register() {
    const {setUser} = useContext(AuthContext)

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      const { data } = await api.post("/auth/register", {
        name,
        email,
        password,
      });
      localStorage.setItem("user", JSON.stringify(data));
      setUser(data)
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Login Failled");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4 text-center">Create account</h1>

      <input
        type="text"
        placeholder="Ayoub Hacha"
        className="border p-2 w-full mb-3"
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="John@exp.com"
        className="border p-2 w-full mb-3"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="enter a strong password"
        className="border p-2 w-full mb-3"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        onClick={handleRegister}
        className="bg-black text-white px-4 py-2 w-full"
      >
        Create
      </button>
    </div>
  );
}
