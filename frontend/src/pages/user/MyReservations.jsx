import { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";

export default function MyReservations() {
  const [reservations, setReservations] = useState([]);

  
    const fetchReservations = async () => {
      const { data } = await api.get("/reservations/my");
      setReservations(data);
    };

    useEffect(() => {
    fetchReservations();
  }, []);
  // cancel reservation
  const cancelReservation = async (id) => {
    if(!window.confirm('Cancel this reservation?')) return

    try{
      await api.put(`/reservations/${id}/cancel`)
      fetchReservations()
    } catch(error) {
      toast.error("Error")
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-center">My Reservations</h1>

      {reservations.length === 0 ? (
        <p>No reservations yet</p>
      ) : (
        <div className="space-y-4">
          {reservations.map((res) => (
            <div key={res._id} className="border p-4 rounded shadow">
              <h2 className="text-xl font-semibold">{res.vehicleId?.name}</h2>
              <p>{res.vehicleId?.brand}</p>

              <p>
                {new Date(res.startDate).toLocaleDateString()} →{" "}
                {new Date(res.endDate).toLocaleDateString()}
              </p>

              <p className="font-bold text-green-500">{res.totalPrice} MAD</p>

              <p>Status : <span className='bg-green-700 text-white px-2 py-1 rounded'>{res.status}</span></p>
              {res.status == 'pending' && 
              <button className="bg-red-500 text-white px-2 py-1 mt-3 rounded"
              onClick={() =>cancelReservation(res._id)}
              >Cancel</button>
              }
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
