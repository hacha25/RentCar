import { useEffect, useState } from "react";
import api from "../../services/api";
import AdminLayout from "../../components/AdminLayout";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      const { data } = await api.get("/dashboard");
      setStats(data);
    };

    fetchStats();
  }, []);

  if (!stats) return <p>Loading ...</p>;

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold mb-6 text-center">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded shadow border-l-7 border-green-500">
          <h2>Users</h2>
          <p>{stats.userCount}</p>
        </div>

        <div className="bg-white p-4 rounded shadow border-l-7 border-blue-500">
          <h2>Vehicles</h2>
          <p>{stats.vehicleCount}</p>
        </div>

        <div className="bg-white p-4 rounded shadow border-l-7 border-yellow-500">
          <h2>Reservations</h2>
          <p>{stats.reservationCount}</p>
        </div>

        <div className="bg-white p-4 rounded shadow border-l-7 border-red-500">
          <h2>Revenu</h2>
          <p>{stats.totalRevenu}</p>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-2">Latest Reservations</h2>

        {stats.latestReservations.map((r) => (
          <div key={r._id} className="bg-white p-3 mb-2 rounded shadow">
            <p>
              {r.userId?.name} → {r.vehicleId?.name}
            </p>
            <span className="bg-green-500 text-white rounded px-2">
              {r.status}
            </span>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
