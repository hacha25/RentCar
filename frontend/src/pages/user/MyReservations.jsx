import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import toast from "react-hot-toast";
import { Calendar, Ban, CheckCircle2, Clock, Car, ChevronRight } from "lucide-react";
import { Badge } from "../../components/ui/Badge";
import { Card, CardContent } from "../../components/ui/Card";
import { Skeleton } from "../../components/ui/Skeleton";

export default function MyReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    try {
      const { data } = await api.get("/reservations/my");
      setReservations(data);
    } catch (error) {
      toast.error("Failed to load reservations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const cancelReservation = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this reservation?')) return

    try {
      await api.put(`/reservations/${id}/cancel`)
      toast.success("Reservation cancelled")
      fetchReservations()
    } catch (error) {
      toast.error("Error cancelling reservation")
    }
  }

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case 'confirmed':
        return <Badge variant="success"><CheckCircle2 size={12} /> Confirmed</Badge>;
      case 'completed':
        return <Badge variant="success"><CheckCircle2 size={12} /> Completed</Badge>;
      case 'pending':
        return <Badge variant="warning"><Clock size={12} /> Pending</Badge>;
      case 'expired':
        return <Badge variant="default"><Clock size={12} /> Expired</Badge>;
      case 'cancelled':
        return <Badge variant="danger"><Ban size={12} /> Cancelled</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  }

  if (loading) return (
    <div className="max-w-4xl mx-auto pb-12 pt-8 space-y-6">
      <Skeleton className="h-10 w-1/3 mb-8" />
      {[1, 2, 3].map(i => <Skeleton key={i} className="h-48 w-full rounded-2xl" />)}
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto pb-12 pt-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">My Reservations</h1>
        <p className="text-text-muted mt-2">Manage and track your vehicle bookings.</p>
      </div>

      {reservations.length === 0 ? (
        <div className="bg-surface border border-dashed border-border rounded-3xl p-12 text-center flex flex-col items-center">
          <div className="bg-gray-100 p-4 rounded-full mb-4">
            <Calendar size={32} className="text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">No reservations yet</h3>
          <p className="text-text-muted mb-6">Looks like you haven't booked any vehicles.</p>
          <Link to="/" className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-full font-medium transition-colors shadow-sm">
            Browse Fleet
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {reservations.map((res) => (
            <Card key={res._id} className="hover:shadow-md transition-all">
              <CardContent className="p-0 sm:p-0 flex flex-col sm:flex-row gap-0 sm:gap-6">
                {/* Vehicle Image */}
                <div className="sm:w-64 h-48 sm:h-auto overflow-hidden bg-gray-100 flex-shrink-0 relative">
                  {res.vehicleId?.image ? (
                    <img src={res.vehicleId.image} alt={res.vehicleId.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <Car size={40} />
                    </div>
                  )}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold rounded-full shadow-sm text-gray-900 uppercase">
                    {res.vehicleId?.brand || "Brand"}
                  </div>
                </div>

                {/* Details section */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h2 className="text-xl font-bold text-gray-900">{res.vehicleId?.name || "Premium Vehicle"}</h2>
                      {getStatusBadge(res.status || 'pending')}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6 bg-surface-muted px-4 py-2 rounded-lg w-fit">
                      <div className="flex items-center gap-2 text-primary-700">
                        <Calendar size={16} />
                        <span className="font-semibold">{new Date(res.startDate).toLocaleDateString()}</span>
                      </div>
                      <span className="text-gray-400">→</span>
                      <div className="flex items-center gap-2 text-primary-700">
                        <Calendar size={16} />
                        <span className="font-semibold">{new Date(res.endDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between sm:items-end border-t border-border pt-4 gap-4">
                    <div>
                      <p className="text-xs text-text-muted uppercase font-semibold">Total Price</p>
                      <p className="text-2xl font-bold text-gray-900">{res.totalPrice} <span className="text-sm font-normal text-text-muted">MAD</span></p>
                    </div>

                    <div className="flex gap-3">
                      {(res.status === 'pending' || !res.status) && (
                        <button
                          onClick={() => cancelReservation(res._id)}
                          className="text-red-600 hover:text-white border border-red-200 hover:bg-red-600 hover:border-red-600 text-sm font-medium px-4 py-2 rounded-lg transition-all flex items-center gap-2"
                        >
                          <Ban size={16} /> Cancel
                        </button>
                      )}

                      {res.vehicleId && (
                        <Link to={`/vehicle/${res.vehicleId._id}`} className="bg-primary-50 text-primary-700 hover:bg-primary-100 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                          Book Again <ChevronRight size={16} />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
