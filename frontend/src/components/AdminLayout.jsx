import { Link } from "react-router-dom";

export default function AdminLayout({children}) {
    return(
        <div className="flex">
            {/* == SideBar */}
            <div className="w-64 bg-black text-white min-h-screen p-4">
                <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

                <nav className="flex flex-col gap-3">
                    <Link to="/admin/dashboard">Dashboard</Link>
                    <Link to="/admin/vehicles">Vehicles</Link>
                    <Link to="/admin/reservations">Reservations</Link>
                </nav>

            </div>

            <div className="flex-1 p-6 bg-gray-100">
                {children}
            </div>
        </div>
    )
}