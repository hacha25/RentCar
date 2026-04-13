import toast from "react-hot-toast";
import api from "../services/api";
import { useState } from "react";

export default function PaymentModel({isOpen, onClose, data}) {
    const [loading, setLoading] = useState(false)
    if (!isOpen) return null

    const handlePayment = async() => {
        try{
            setLoading(true)
            await api.post('/reservations', {
                vehicleId: data.id,
                startDate:data.startDate,
                endDate: data.endDate

            })
            toast.success("Payment successful")
            onClose()
        }catch(err) {
            toast.error("Error de payment")
        }finally {
            setLoading(false)
        }
    }

    return (
        <div className="fixed inset-0 flex  items-center justify-center z-50">
            {/* overlay */}
            <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
            ></div>

            {/* model */}
            <div className="relative bg-white p-6 rounded-xl shadow-xl w-96 z-10">
                <h1 className="text-xl font-bold mb-6  text-center">Payment</h1>
                <p>Vehicle: {data.vehicleName}</p>
                <p>Total: {data.totalPrice} MAD</p>

                <button
                onClick={handlePayment}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 mt-4 w-full rounded"
                >
                    {loading ? "processising" : "Pay now"}
                </button>
                <button
                onClick={onClose}
                className="mt-2 w-full text-gray-500">Cancel</button>
            </div>

        </div>
    )

}