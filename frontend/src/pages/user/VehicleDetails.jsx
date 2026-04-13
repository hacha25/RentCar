import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";
import PaymentModel from "../../components/PaymentModel";
import toast from "react-hot-toast";

export default function VehicleDetails() {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [openPayment, setOpenPayment] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    const fetchVehicle = async () => {
      const { data } = await api.get(`/vehicles/${id}`);
      setVehicle(data);
    };

    fetchVehicle();
  }, [id]);

  if (!vehicle) return <p className="text-xl mx-auto mt-20">Loading...</p>;
  //   calcul total
  const days =
    (new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24);

  const totalPrice = days * vehicle.pricePerDay;

  //   reserver un vehicle
  const handleReservation = async () => {
    setOpenPayment(true);
    // try{
    //     await api.post('/reservations',{
    //         vehicleId: id,
    //         startDate,
    //         endDate
    //     })
    //     alert('Reservation successful')
    // }catch(error) {
    //     alert(error.response?.data?.message ||  "Error")
    // }
  };

  // Send review
  const SendReview = async () => {
    try {
      await api.post(`/vehicles/${id}/reviews`, {
        rating,
        comment,
      });
      toast.success("thanks for your review");
      setComment("");
    } catch (error) {
      toast.error("Error");
    }
  };

  return (
    <>
      {/* Payment Model */}
      <PaymentModel
        isOpen={openPayment}
        onClose={() => setOpenPayment(false)}
        data={{
          id,
          startDate,
          endDate,
          totalPrice,
          vehicleName: vehicle.name,
        }}
      />
      <div className="max-w-3xl mx-auto">
        <div className="flex gap-3">
          <img
            src={vehicle.image}
            alt={vehicle.name}
            className="h-64 object-cover rounded"
          />

          <div>
            <h1 className="text-3xl font-bold mt-4">{vehicle.name}</h1>
            <p className="text-gray-500">{vehicle.brand}</p>

            <p className="text-xl font-bold text-blue-400 mt-2">
              {vehicle.pricePerDay}{" "}
              <span className="text-sm text-gray-300">MAD/DAY</span>
            </p>
            <p className="text-yellow-500 font-bold">
              Reviews: {vehicle.rating.toFixed(1) || "No rating"}⭐
            </p>
          </div>
        </div>

        <div className="mt-6 border p-4 rounded">
          <h2 className="text-xl font-semibold mb-2">Book this car</h2>

          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="border p-2 mr-2"
          />

          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="border p-2 mr-2"
          />
          <p className="mt-2 font-bold">Total : {totalPrice || 0} MAD</p>

          <button
            onClick={handleReservation}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Reserve
          </button>
        </div>

        <div className="mt-6 border rounded p-4">
          <h2 className="text-xl font-semibold mb-2">Leave a review</h2>

          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="border border-gray-200 p2 mr-2 rounded"
          >
            <option value="5">⭐⭐⭐⭐⭐</option>
            <option value="4">⭐⭐⭐⭐</option>
            <option value="3">⭐⭐⭐</option>
            <option value="2">⭐⭐</option>
            <option value="1">⭐</option>
          </select>

          <textarea
            placeholder="your review..."
            className="border p-2 w-full mt-2 rounded"
            onChange={(e) => setComment(e.target.value)}
          />

          <button
            onClick={SendReview}
            className="bg-yellow-500 text-white px-4 py-2 mt-2 rounded"
          >
            Send
          </button>

          <div className="mt-6">
            <h2 className="text-xl font-bold mb-2">
              Reviews ({vehicle.numReviews})
            </h2>

            {vehicle.reviews.map((r) => (
              <div key={r._id} className="border p-3 mb-2 rounded border-gray-200">
                <div className="flex justify-between">
                  <p className="font-bold">{r.name}</p>
                  <p className="ml-2">{"⭐".repeat(r.rating)}</p>
                </div>
                <p className="ml-2">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
