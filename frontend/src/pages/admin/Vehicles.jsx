import { useState, useEffect } from "react";
import api from "../../services/api";
import AdminLayout from "../../components/AdminLayout";
import { Link } from "react-router-dom";


export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true)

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

  if(loading) return <p className="bg-gray-300 text-center mt-50%">loading...</p>

  return (
    <AdminLayout>
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold mb-4">Vehicles</h1>
        <Link
        to='/admin/vehicles/add' 
        className="bg-blue-500 text-white px-4 py-2 mb-4 hover:bg-blue-700 rounded "
        >Add vehicle</Link>
      </div>

      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Image</th>
            <th>Name</th>
            <th>Brand</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {vehicles.map((v) => (
            <tr key={v._id} className="text-center border-t">
              <td>
                <img src={v.image} alt="not found" className="h-12 mx-auto my-2" />
              </td>
              <td>{v.name}</td>
              <td>{v.brand}</td>
              <td>{v.pricePerDay} MAD</td>
              <td>
                <button
                  onClick={() => deleteVehicle(v._id)}
                  className="bg-red-400 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
}
