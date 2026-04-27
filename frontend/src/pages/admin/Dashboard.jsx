import { useEffect, useState } from "react";
import api from "../../services/api";
import AdminLayout from "../../components/AdminLayout";
import { Users, Car, CalendarClock, DollarSign, TrendingUp } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Badge } from "../../components/ui/Badge";
import { Card, CardContent } from "../../components/ui/Card";

// fake data for graph
const chartData = [
  { name: "Mon", revenue: 1200, reservations: 4 },
  { name: "Tue", revenue: 1900, reservations: 5 },
  { name: "Wed", revenue: 1500, reservations: 3 },
  { name: "Thu", revenue: 2800, reservations: 8 },
  { name: "Fri", revenue: 3500, reservations: 12 },
  { name: "Sat", revenue: 4200, reservations: 15 },
  { name: "Sun", revenue: 3800, reservations: 10 },
];

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      const { data } = await api.get("/dashboard");
      setStats(data);
    };

    fetchStats();
  }, []);

  if (!stats) return (
    <AdminLayout>
      <div className="flex justify-center items-center h-64">
        <div className="w-12 h-12 border-4 border-gray-200 border-t-primary-600 rounded-full animate-spin"></div>
      </div>
    </AdminLayout>
  );

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard Overview</h1>
        <p className="text-text-muted mt-1">Here is what's happening with your platform today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-muted mb-1">Total Users</p>
              <h2 className="text-3xl font-bold text-gray-900">{stats.userCount}</h2>
            </div>
            <div className="bg-blue-50 text-blue-600 p-4 rounded-2xl shadow-sm border border-blue-100">
              <Users size={24} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-muted mb-1">Total Fleet</p>
              <h2 className="text-3xl font-bold text-gray-900">{stats.vehicleCount}</h2>
            </div>
            <div className="bg-purple-50 text-purple-600 p-4 rounded-2xl shadow-sm border border-purple-100">
              <Car size={24} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-muted mb-1">Reservations</p>
              <h2 className="text-3xl font-bold text-gray-900">{stats.reservationCount}</h2>
            </div>
            <div className="bg-orange-50 text-orange-600 p-4 rounded-2xl shadow-sm border border-orange-100">
              <CalendarClock size={24} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-muted mb-1">Total Revenue</p>
              <h2 className="text-3xl font-bold text-green-600 flex items-baseline gap-1">
                {stats.totalRevenu} <span className="text-sm font-semibold">MAD</span>
              </h2>
            </div>
            <div className="bg-green-50 text-green-600 p-4 rounded-2xl shadow-sm border border-green-100">
              <DollarSign size={24} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Chart Area */}
        <div className="lg:col-span-2">
          <Card className="h-full flex flex-col">
            <div className="p-6 border-b border-border flex justify-between items-center bg-surface">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <TrendingUp className="text-primary-600" size={20} /> Revenue Trends
              </h2>
            </div>
            <CardContent className="p-6 flex-1 flex flex-col justify-center min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value) => [`${value} MAD`, 'Revenue']}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-1">
          <Card className="h-full flex flex-col">
            <div className="p-6 border-b border-border bg-surface">
              <h2 className="text-lg font-bold text-gray-900">Recent Activity</h2>
            </div>
            <div className="flex-1 overflow-y-auto">
              <div className="divide-y divide-border">
                {stats.latestReservations.map((r) => (
                  <div key={r._id} className="p-5 flex flex-col gap-3 hover:bg-gray-100/50 even:bg-gray-50/50 cursor-default transition-colors">
                    <div className="flex justify-between items-start">
                      <p className="font-bold text-gray-900 text-sm">
                        {r.userId?.name}
                      </p>
                      {r.status === 'confirmed' && <Badge variant="success">Confirmed</Badge>}
                      {r.status === 'completed' && <Badge variant="success">Completed</Badge>}
                      {r.status === 'expired' && <Badge variant="default">Expired</Badge>}
                      {r.status === 'cancelled' && <Badge variant="danger">Cancelled</Badge>}
                      {(r.status === 'pending' || !r.status) && <Badge variant="warning">Pending</Badge>}
                    </div>
                    <p className="text-sm text-text-muted flex items-center gap-2">
                      Booked <span className="text-gray-900 font-medium">{r.vehicleId?.name}</span>
                    </p>
                  </div>
                ))}
                {(!stats.latestReservations || stats.latestReservations.length === 0) && (
                  <div className="p-8 text-center text-text-muted text-sm">
                    No recent activity found.
                  </div>
                )}
              </div>
            </div>
          </Card>
        </div>

      </div>
    </AdminLayout>
  );
}
