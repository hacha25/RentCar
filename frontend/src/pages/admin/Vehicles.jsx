import { useState, useEffect } from "react";
import api from "../../services/api";
import AdminLayout from "../../components/AdminLayout";
import { Link } from "react-router-dom";
import { Plus, Trash2, Search } from "lucide-react";
import { Card } from "../../components/ui/Card";

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchVehicles = async () => {
    const { data } = await api.get("/vehicles");
    setVehicles(data)
    setLoading(false);
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const deleteVehicle = async (id) => {
    if (!window.confirm("Delete this vehicle?")) return;

    await api.delete(`/vehicles/${id}`);
    fetchVehicles();
  };

  const filteredVehicles = vehicles.filter((v) =>
    v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <AdminLayout>
      <div className="flex justify-center items-center h-64">
        <div className="w-12 h-12 border-4 border-gray-200 border-t-primary-600 rounded-full animate-spin"></div>
      </div>
    </AdminLayout>
  )

  return (
    <AdminLayout>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Fleet Management</h1>
          <p className="text-text-muted mt-1">Add, view, and manage your vehicle inventory.</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={16} className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search vehicles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-border rounded-xl bg-surface focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm w-full sm:w-64"
            />
          </div>
          <Link
            to='/admin/vehicles/add'
            className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-xl transition-colors font-medium shadow-sm flex items-center gap-2 flex-shrink-0"
          >
            <Plus size={18} /> Add Vehicle
          </Link>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-muted border-b border-border">
                <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Image</th>
                <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Name</th>
                <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Brand</th>
                <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Price/Day</th>
                <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {filteredVehicles.map((v) => (
                <tr key={v._id} className="hover:bg-gray-100/50 even:bg-gray-50/50 transition-colors cursor-default">
                  <td className="p-4">
                    <div className="h-16 w-24 rounded-lg overflow-hidden border border-border bg-gray-100 relative">
                      <img src={v.image} alt={v.name} className="h-full w-full object-cover" />
                    </div>
                  </td>
                  <td className="p-4 font-semibold text-gray-900">{v.name}</td>
                  <td className="p-4 text-text-muted font-medium">{v.brand}</td>
                  <td className="p-4 font-bold text-gray-900">{v.pricePerDay} <span className="text-xs font-normal text-text-muted">MAD</span></td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => deleteVehicle(v._id)}
                      className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-2 rounded-lg transition-colors inline-block"
                      title="Delete Vehicle"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredVehicles.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-text-muted">
                    No vehicles found {searchTerm ? `matching "${searchTerm}"` : ""}.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </AdminLayout>
  );
}
