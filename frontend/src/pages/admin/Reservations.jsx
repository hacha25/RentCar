import { useState, useEffect } from "react";
import api from "../../services/api";
import AdminLayout from "../../components/AdminLayout";
import { CheckCircle, XCircle, Search, Filter } from "lucide-react";
import { Badge } from "../../components/ui/Badge";
import { Card } from "../../components/ui/Card";

export default function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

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

  const formatDate = (date) => {
    const newDate = new Date(date);
    return new Intl.DateTimeFormat("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric"
    }).format(newDate);
  };

  const filteredReservations = reservations.filter((r) => {
    const matchesStatus = statusFilter === "all" || r.status === statusFilter || (statusFilter === "pending" && !r.status);

    const searchLower = searchTerm.toLowerCase();
    const userName = r.userId?.name?.toLowerCase() || '';
    const vehicleName = r.vehicleId?.name?.toLowerCase() || '';

    const matchesSearch = userName.includes(searchLower) || vehicleName.includes(searchLower);

    return matchesStatus && matchesSearch;
  });

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Reservations</h1>
        <p className="text-text-muted mt-1">Approve, cancel, and oversee all vehicle bookings.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search by User or Vehicle..."
            className="w-full bg-surface border border-border pl-10 pr-4 py-2.5 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all placeholder:text-gray-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="relative min-w-[200px]">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Filter size={18} className="text-gray-400" />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full bg-surface border border-border pl-10 pr-4 py-2.5 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all appearance-none cursor-pointer text-gray-700"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="expired">Expired</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-surface-muted border-b border-border">
                <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider">User</th>
                <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Vehicle</th>
                <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Dates</th>
                <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Status</th>
                <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {filteredReservations.map((r) => (
                <tr key={r._id} className="hover:bg-gray-100/50 even:bg-gray-50/50 transition-colors cursor-default">
                  <td className="p-4">
                    <p className="font-semibold text-gray-900">{r.userId?.name || 'Unknown'}</p>
                    <p className="text-sm text-text-muted">{r.userId?.email || 'N/A'}</p>
                  </td>
                  <td className="p-4">
                    <p className="font-semibold text-gray-900">{r.vehicleId?.name || 'Unknown'}</p>
                    <p className="text-sm text-primary-600 font-medium">{r.vehicleId?.brand || 'N/A'}</p>
                  </td>
                  <td className="p-4 text-sm font-medium text-gray-700">
                    <div className="flex items-center gap-2">
                      <span>{formatDate(r.startDate)}</span>
                      <span className="text-gray-400">→</span>
                      <span>{formatDate(r.endDate)}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    {r.status === "confirmed" && <Badge variant="success">Confirmed</Badge>}
                    {r.status === "completed" && <Badge variant="success">Completed</Badge>}
                    {r.status === "expired" && <Badge variant="default">Expired</Badge>}
                    {r.status === "cancelled" && <Badge variant="danger">Cancelled</Badge>}
                    {(r.status === "pending" || !r.status) && <Badge variant="warning">Pending</Badge>}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => updateStatus(r._id, "confirm")}
                        disabled={r.status !== 'pending'}
                        className="flex items-center gap-1.5 bg-green-50 hover:bg-green-100 text-green-700 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <CheckCircle size={16} /> Confirm
                      </button>
                      <button
                        onClick={() => updateStatus(r._id, "cancel")}
                        disabled={['cancelled', 'completed', 'expired'].includes(r.status)}
                        className="flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-700 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <XCircle size={16} /> Cancel
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredReservations.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-text-muted">No reservations found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </AdminLayout>
  );
}
