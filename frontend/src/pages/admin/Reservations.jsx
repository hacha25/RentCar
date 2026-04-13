import { useState, useEffect } from "react";
import api from "../../services/api";
import AdminLayout from "../../components/AdminLayout";

export default function Reservations() {
  const [reservations, setReservations] = useState([]);

  const fetchReservations = async () => {
    const { data } = await api.get("/reservations");
    setReservations(data);
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/reservations/${id}/${status}`);
    fetchReservations();
  };

  //   format date
  const formatDate = (date) => {
    const newDate = new Date(date);
    const formatted = new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "long",
    }).format(newDate);
    return formatted
  };

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold  mb-4">Reservations</h1>

      <table className="w-full bg-white">
        <thead>
          <tr>
            <th>User</th>
            <th>Vehicle</th>
            <th>Dates</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {reservations.map((r) => (
            <tr key={r._id} className="border border-gray-300 text-center p-2">
              <td>
                <p>{r.userId?.name}</p>
                <p className="text-sm text-gray-300">{r.userId?.email}</p>
              </td>
              <td>
                <p>{r.vehicleId?.name}</p>
                <p className="text-sm text-gray-300">{r.vehicleId?.brand}</p>
              </td>
              <td>
                {formatDate(r.startDate)} →{" "}
                {formatDate(r.endDate)}
              </td>
              <td
                className={
                  r.status === "confirmed"
                    ? "text-green-500"
                    : r.status === "cancelled"
                      ? "text-red-500"
                      : "text-yellow-500"
                }
              >
                {r.status}
              </td>
              <td className="space-x-2">
                <button
                  onClick={() => updateStatus(r._id, "confirm")}
                  className="bg-green-500 text-white m-2 rounded px-2 py-1 disabled:bg-green-300"
                  disabled={r.status == 'confirmed' }
                >
                  Confirm
                </button>
                <button
                  onClick={() => updateStatus(r._id, "cancel")}
                  className="bg-red-500 text-white m-2 rounded px-2 py-1 disabled:bg-red-300"
                  disabled={r.status == 'cancelled' }
                >
                  Cancel
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
}
