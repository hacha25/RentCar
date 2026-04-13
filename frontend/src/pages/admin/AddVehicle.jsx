import { useState } from "react";
import api from "../../services/api";
import AdminLayout from "../../components/AdminLayout";
import { useNavigate } from "react-router-dom";
import toast from 'react-hot-toast'

export function AddVehicle() {
  const [form, setForm] = useState({
    name: "",
    brand: "",
    type: "",
    pricePerDay: "",
    image: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventdefault()
    try {
      await api.post("/vehicles", form);
      toast.success("vehicle added successfully");
      navigate("/admin/vehicles");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  return (
    <AdminLayout>
      <form className="max-w-xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">Add vehicle </h1>

        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="border p-2 w-full mb-3"
          required
        />

        <input
          type="text"
          name="brand"
          placeholder="Brand"
          className="border p-2 w-full mb-3"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="type"
          placeholder="Type"
          className="border p-2 w-full mb-3"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="pricePerDay"
          placeholder="Price Per Day"
          className="border p-2 w-full mb-3"
          onChange={handleChange}
          required
        />

        <div className="flex gap-3">
          <input
            type="text"
            name="image"
            placeholder="Image URL"
            className="border p-2 w-full mb-3"
            onChange={handleChange}
            required
          />
          {form.image && <img src={form.image} className="h-32 mt-2 rounded" />}
        </div>

        <button
          onClick={handleSubmit}
          className="bg-blue-500 text-white px-4 py-2 w-full rounded hover:bg-blue-400 transition"
        >
          Add vehicle
        </button>
      </form>
    </AdminLayout>
  );
}
