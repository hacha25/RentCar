import { useEffect, useState } from "react";
import api from "../../services/api";
import { Link } from "react-router-dom";

export default function Home() {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    const fetchVehicles = async () => {
      const { data } = await api.get("/vehicles");
      setVehicles(data);
    };
    fetchVehicles();
  }, []);

  return (
    <div>
      <h1 className="text-2xl  font-bold mb-4">Available Cars</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {vehicles.map((veh) => (
          <Link to={`/vehicle/${veh._id}`} key={veh._id}>
            <div
              className="border rounded-xl shadow p-4 hover:scale-105 transition"
            >
              <img
                src={veh.image}
                alt={veh.name}
                className="w-full h-40 object-cover rounded"
              />

              <h2 className="text-xl font-semibold mt-2">{veh.name}</h2>

              <p className="text-gray-500">{veh.brand}</p>

              <p className="font-bold text-blue-500">
                {veh.pricePerDay} MAD /Day
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
