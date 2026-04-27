import { useState } from "react";
import api from "../../services/api";
import AdminLayout from "../../components/AdminLayout";
import { useNavigate } from "react-router-dom";
import toast from 'react-hot-toast';
import { PlusCircle, Image as ImageIcon } from "lucide-react";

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
    e.preventDefault()
    try {
      await api.post("/vehicles", form);
      toast.success("Vehicle added successfully");
      navigate("/admin/vehicles");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Add New Vehicle</h1>
          <p className="text-text-muted mt-1">Fill in the details to add a new car to the fleet.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-surface p-8 rounded-3xl border border-border shadow-sm flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">Vehicle Name</label>
              <input
                type="text"
                name="name"
                placeholder="e.g. Model S Plaid"
                onChange={handleChange}
                className="w-full bg-surface-muted border border-border px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all placeholder:text-gray-400"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">Brand</label>
              <input
                type="text"
                name="brand"
                placeholder="e.g. Tesla"
                onChange={handleChange}
                className="w-full bg-surface-muted border border-border px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all placeholder:text-gray-400"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">Vehicle Type</label>
              <input
                type="text"
                name="type"
                placeholder="e.g. Sedan, SUV"
                onChange={handleChange}
                className="w-full bg-surface-muted border border-border px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all placeholder:text-gray-400"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">Price Per Day (MAD)</label>
              <input
                type="number"
                name="pricePerDay"
                placeholder="e.g. 500"
                onChange={handleChange}
                className="w-full bg-surface-muted border border-border px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all placeholder:text-gray-400"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1 flex items-center gap-2"><ImageIcon size={16} /> Image URL</label>
            <input
              type="url"
              name="image"
              placeholder="https://example.com/image.jpg"
              onChange={handleChange}
              className="w-full bg-surface-muted border border-border px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all placeholder:text-gray-400"
              required
            />
          </div>

          {form.image && (
            <div className="mt-2 rounded-xl overflow-hidden border border-border aspect-video bg-gray-100 flex items-center justify-center">
              <img src={form.image} alt="Preview" className="w-full h-full object-cover" onError={(e) => e.target.style.display = 'none'} />
            </div>
          )}

          <div className="pt-4 border-t border-border mt-2">
            <button
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white px-4 py-3.5 rounded-xl font-medium transition-all shadow-md flex items-center justify-center gap-2"
            >
              <PlusCircle size={20} /> Add Vehicle to Fleet
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
