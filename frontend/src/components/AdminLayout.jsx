import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Car, CalendarClock, LogOut } from "lucide-react";

export default function AdminLayout({ children }) {
    const location = useLocation();

    const getLinkClass = (path) => {
        const isActive = location.pathname.includes(path);
        return `flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${isActive ? 'bg-primary-600 text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`;
    };

    return (
        <div className="flex min-h-screen bg-bg font-sans">
            {/* == SideBar */}
            <div className="w-64 bg-gray-900 border-r border-gray-800 text-white p-6 flex flex-col sticky top-0 h-screen">
                <div className="flex items-center gap-2 mb-10">
                    <div className="bg-primary-500 p-2 rounded-xl">
                        <Car size={24} className="text-white" />
                    </div>
                    <h2 className="text-xl font-bold tracking-tight">CarRent <span className="font-light text-primary-200">Admin</span></h2>
                </div>

                <nav className="flex flex-col gap-2 flex-1">
                    <Link to="/admin/dashboard" className={getLinkClass('/admin/dashboard')}>
                        <LayoutDashboard size={20} />
                        Dashboard
                    </Link>
                    <Link to="/admin/vehicles" className={getLinkClass('/admin/vehicles')}>
                        <Car size={20} />
                        Vehicles
                    </Link>
                    <Link to="/admin/reservations" className={getLinkClass('/admin/reservations')}>
                        <CalendarClock size={20} />
                        Reservations
                    </Link>
                </nav>

                <div className="pt-6 border-t border-gray-800 mt-auto">
                    <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 transition-all font-medium text-sm">
                        <LogOut size={20} />
                        Back to Site
                    </Link>
                </div>
            </div>

            <div className="flex-1 p-8 bg-surface-muted overflow-auto">
                <div className="max-w-6xl mx-auto w-full">
                    {children}
                </div>
            </div>
        </div>
    )
}