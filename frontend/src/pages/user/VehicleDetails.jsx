import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../services/api";
import PaymentModel from "../../components/PaymentModel";
import toast from "react-hot-toast";
import { ArrowLeft, Star, Calendar, CreditCard, MessageSquare, Plus, Car } from "lucide-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";
import { cn } from "../../utils/cn";
import { Skeleton } from "../../components/ui/Skeleton";

export default function VehicleDetails() {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [openPayment, setOpenPayment] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const [dateRange, setDateRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;
  const [activeImage, setActiveImage] = useState("");

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        const { data } = await api.get(`/vehicles/${id}`);
        setVehicle(data);
        setActiveImage(data.image);
      } catch (error) {
        toast.error("Failed to load vehicle details");
      }
    };
    fetchVehicle();
  }, [id]);

  if (!vehicle) return (
    <div className="max-w-6xl mx-auto pb-12 pt-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          <Skeleton className="h-96 w-full rounded-3xl" />
          <Skeleton className="h-10 w-1/2" />
          <Skeleton className="h-6 w-1/3" />
        </div>
        <div>
          <Skeleton className="h-[400px] w-full rounded-3xl" />
        </div>
      </div>
    </div>
  );

  const days = startDate && endDate ? Math.max(1, Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24))) : 0;
  const totalPrice = days > 0 ? (days * vehicle.pricePerDay).toFixed(2) : 0;

  const handleReservation = async () => {
    if (!startDate || !endDate || days <= 0) {
      toast.error("Please select a valid date range");
      return;
    }
    setOpenPayment(true);
  };

  const SendReview = async () => {
    if (!comment.trim()) {
      toast.error("Please enter a review comment");
      return;
    }
    try {
      await api.post(`/vehicles/${id}/reviews`, {
        rating,
        comment,
      });
      toast.success("Thanks for your review!");
      setComment("");
      const { data } = await api.get(`/vehicles/${id}`);
      setVehicle(data);
    } catch (error) {
      toast.error("Error submitting review");
    }
  };

  return (
    <>
      <PaymentModel
        isOpen={openPayment}
        onClose={() => setOpenPayment(false)}
        data={{
          id,
          startDate: startDate?.toISOString(),
          endDate: endDate?.toISOString(),
          totalPrice,
          vehicleName: vehicle.name,
        }}
      />
      <div className="max-w-6xl mx-auto pb-12">
        <Link to="/" className="inline-flex flex-row items-center gap-2 text-sm font-medium text-text-muted hover:text-gray-900 transition-colors mb-6">
          <ArrowLeft size={16} /> Back to fleet
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Left Column: Image & Details */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div className="bg-surface rounded-3xl border border-border overflow-hidden shadow-sm flex flex-col relative">
              <div className="aspect-[16/9] w-full bg-gray-100 flex items-center justify-center relative">
                {activeImage ? (
                  <img src={activeImage} alt={vehicle.name} className="w-full h-full object-cover transition-opacity duration-300" />
                ) : (
                  <Car size={64} className="text-gray-300" />
                )}

                <div className="absolute top-6 left-6 flex gap-2">
                  <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-semibold shadow-sm text-gray-900 uppercase">
                    {vehicle.brand}
                  </span>
                  <span className="bg-primary-600/90 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-semibold shadow-sm text-white flex items-center gap-1">
                    <Star size={14} className="fill-white" /> {(vehicle.rating || 0).toFixed(1)}
                  </span>
                </div>
              </div>

              {/* Gallery Thumbnails */}
              {vehicle.images && vehicle.images.length > 0 && (
                <div className="flex gap-3 p-4 overflow-x-auto bg-surface border-t border-border">
                  <button
                    onClick={() => setActiveImage(vehicle.image)}
                    className={cn("w-24 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 relative group", activeImage === vehicle.image ? "border-primary-600 ring-2 ring-primary-500/20" : "border-transparent hover:border-gray-300")}
                  >
                    <img src={vehicle.image} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                  </button>
                  {vehicle.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(img)}
                      className={cn("w-24 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 relative group", activeImage === img ? "border-primary-600 ring-2 ring-primary-500/20" : "border-transparent hover:border-gray-300")}
                    >
                      <img src={img} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-2">{vehicle.name}</h1>
              <p className="text-xl text-text-muted mb-6">Experience the thrill with our pristine {vehicle.brand}.</p>

              <div className="h-px bg-border w-full mb-8"></div>

              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <MessageSquare size={24} className="text-primary-600" /> Reviews ({vehicle.numReviews || 0})
                </h2>
              </div>

              <div className="space-y-4">
                {vehicle.reviews?.map((r) => (
                  <div key={r._id} className="bg-surface border border-border p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-bold text-gray-900">{r.name}</p>
                        {r.createdAt && (
                          <p className="text-xs text-text-muted mt-0.5 font-medium">{format(new Date(r.createdAt), "MMM d, yyyy")}</p>
                        )}
                      </div>
                      <div className="flex gap-0.5 text-yellow-400 bg-yellow-50 px-2.5 py-1 rounded-full border border-yellow-100 items-center">
                        <span className="text-xs font-bold text-yellow-700 mr-1.5">{Number(r.rating).toFixed(1)}</span>
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={12} className={i < r.rating ? "fill-yellow-400 text-yellow-400" : "text-yellow-200 fill-yellow-100"} />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">{r.comment}</p>
                  </div>
                ))}

                {(!vehicle.reviews || vehicle.reviews.length === 0) && (
                  <p className="text-text-muted italic bg-surface-muted p-8 rounded-2xl text-center border border-dashed border-border text-sm flex flex-col items-center gap-3">
                    <Star size={24} className="text-gray-400" />
                    No reviews yet. Be the first to review!
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Booking & Add Review */}
          <div className="flex flex-col gap-6">

            {/* Booking Card */}
            <div className="bg-surface rounded-3xl border border-border shadow-lg shadow-black/5 p-6 sticky top-24">
              <div className="mb-6 pb-6 border-b border-border">
                <span className="text-3xl font-bold text-gray-900">{vehicle.pricePerDay}</span>
                <span className="text-text-muted"> MAD / Day</span>
              </div>

              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Calendar size={18} className="text-primary-600" /> Select Dates
              </h3>

              <div className="flex flex-col gap-4 mb-6">
                <div className="w-full">
                  <DatePicker
                    selectsRange={true}
                    startDate={startDate}
                    endDate={endDate}
                    onChange={(update) => setDateRange(update)}
                    minDate={new Date()}
                    placeholderText="Pick-up → Drop-off"
                    className="w-full bg-surface-muted border border-border p-3 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all text-gray-900 font-medium placeholder:text-gray-400"
                    dateFormat="MMM d, yyyy"
                  />
                </div>
              </div>

              {days > 0 && (
                <div className="bg-primary-50 text-primary-900 p-4 rounded-xl mb-6 flex justify-between items-center text-sm font-medium border border-primary-100">
                  <span>Total for {days} day{days > 1 ? 's' : ''}</span>
                  <span className="text-lg font-bold">{totalPrice} MAD</span>
                </div>
              )}

              <button
                onClick={handleReservation}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-xl font-medium transition-all shadow-md shadow-primary-600/20 flex justify-center items-center gap-2"
              >
                <CreditCard size={18} /> Reserve Now
              </button>
            </div>

            {/* Leave Review Card */}
            <div className="bg-surface rounded-3xl border border-border p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Plus size={18} className="text-primary-600" /> Leave a Review
              </h3>

              <div className="flex items-center gap-3 mb-4">
                <span className="text-sm font-medium text-gray-700">Rating:</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setRating(star)}
                      className="focus:outline-none transition-transform hover:scale-110"
                    >
                      <Star size={20} className={star <= rating ? "fill-yellow-400 text-yellow-400" : "fill-gray-100 text-gray-200"} />
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                placeholder="Share your experience..."
                value={comment}
                className="w-full bg-surface-muted border border-border p-3 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all resize-none h-24 mb-4 text-sm"
                onChange={(e) => setComment(e.target.value)}
              />

              <button
                onClick={SendReview}
                className="w-full bg-gray-900 hover:bg-black text-white p-3 rounded-xl font-medium transition-all text-sm"
              >
                Submit Review
              </button>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}
