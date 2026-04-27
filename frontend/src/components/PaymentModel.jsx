import toast from "react-hot-toast";
import api from "../services/api";
import { useState } from "react";
import { CreditCard, CheckCircle2, ShieldCheck, Calendar, ArrowRight } from "lucide-react";

export default function PaymentModel({ isOpen, onClose, data }) {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    if (!isOpen) {
        if (step !== 1) setTimeout(() => setStep(1), 300);
        return null;
    }

    const handlePayment = async () => {
        try {
            setLoading(true);
            await api.post('/reservations', {
                vehicleId: data.id,
                startDate: data.startDate,
                endDate: data.endDate
            });
            toast.success("Payment successful! Reservation confirmed.");
            onClose();
        } catch (err) {
            toast.error("Error processing payment");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="fixed inset-0 flex items-center justify-center z-[100] p-4">
            <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

            <div className="relative bg-surface rounded-3xl shadow-2xl w-full max-w-md z-10 overflow-hidden transform animate-in fade-in zoom-in-95 duration-200">
                {step === 1 ? (
                    <div className="p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-primary-100 p-2.5 rounded-xl">
                                <Calendar className="text-primary-600" size={24} />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-gray-900">Confirm Booking</h1>
                                <p className="text-sm text-text-muted">Review your reservation details</p>
                            </div>
                        </div>

                        <div className="bg-surface-muted rounded-2xl p-5 mb-6 border border-border space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-text-muted text-sm font-medium">Vehicle</span>
                                <span className="font-semibold text-gray-900">{data.vehicleName}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-text-muted text-sm font-medium">Pick-up</span>
                                <span className="font-semibold text-gray-900">{new Date(data.startDate).toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-text-muted text-sm font-medium">Drop-off</span>
                                <span className="font-semibold text-gray-900">{new Date(data.endDate).toLocaleDateString()}</span>
                            </div>
                            <div className="pt-4 border-t border-border flex justify-between items-center">
                                <span className="text-gray-900 font-bold">Total Amount</span>
                                <span className="font-bold text-xl text-primary-600">{data.totalPrice} <span className="text-sm">MAD</span></span>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button onClick={onClose} className="flex-1 text-gray-600 hover:text-gray-900 font-medium py-3 rounded-xl transition-colors bg-gray-100 hover:bg-gray-200">
                                Cancel
                            </button>
                            <button onClick={() => setStep(2)} className="flex-[2] bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-xl font-medium transition-all shadow-md flex justify-center items-center gap-2">
                                Continue to Payment <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="p-8">
                        <div className="text-center mb-6">
                            <div className="mx-auto bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                                <CreditCard size={32} className="text-green-600" />
                            </div>
                            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Checkout</h1>
                            <p className="text-text-muted mt-1 text-sm flex items-center justify-center gap-1">
                                <ShieldCheck size={16} className="text-green-600" /> Secure payment processing
                            </p>
                        </div>

                        <div className="bg-surface-muted rounded-2xl p-5 mb-8 border border-border text-center">
                            <span className="text-text-muted text-sm font-medium block mb-1">Amount to Pay</span>
                            <span className="font-bold text-3xl text-gray-900">{data.totalPrice} <span className="text-lg text-text-muted">MAD</span></span>
                        </div>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={handlePayment}
                                disabled={loading}
                                className="bg-gray-900 hover:bg-black text-white px-4 py-3.5 w-full rounded-xl font-medium transition-all shadow-md flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <div className="w-5 h-5 border-2 border-gray-400 border-t-white rounded-full animate-spin"></div>
                                ) : (
                                    <><CheckCircle2 size={18} /> Complete Payment</>
                                )}
                            </button>
                            <button
                                onClick={() => setStep(1)}
                                disabled={loading}
                                className="w-full text-gray-500 hover:text-gray-900 font-medium py-3 rounded-xl transition-colors disabled:opacity-50"
                            >
                                Back to Details
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}