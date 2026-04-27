import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserLayout from "./components/UserLayout";
import AdminRoute from "./components/AdminRoute";
import Home from "./pages/user/Home";
import VehicleDetails from "./pages/user/VehicleDetails";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import MyReservations from "./pages/user/MyReservations";
import Profile from "./pages/user/Profile";
import Contact from "./pages/user/Contact";
import About from "./pages/user/About";
import UserVehicles from "./pages/user/Vehicles";
// admin
import Dashboard from "./pages/admin/Dashboard";
import Vehicles from "./pages/admin/Vehicles";
import { AddVehicle } from "./pages/admin/AddVehicle";
import Reservations from "./pages/admin/Reservations";

function App() {
  return (
    <Router>
      <Routes>

        {/* ===== AUTH ===== */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ===== USER ===== */}
        <Route path="/" element={<UserLayout><Home /></UserLayout>} />
        <Route path="/vehicles" element={<UserLayout><UserVehicles /></UserLayout>} />
        <Route path="/vehicle/:id" element={<UserLayout><VehicleDetails /></UserLayout>} />
        <Route path="/my-reservations" element={<UserLayout><MyReservations /></UserLayout>} />
        <Route path="/profile" element={<UserLayout><Profile /></UserLayout>} />
        <Route path="/contact" element={<UserLayout><Contact /></UserLayout>} />
        <Route path="/about" element={<UserLayout><About /></UserLayout>} />

        {/* ===== ADMIN ===== */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <Dashboard />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/vehicles"
          element={
            <AdminRoute>
              <Vehicles />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/vehicles/add"
          element={
            <AdminRoute>
              <AddVehicle />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/reservations"
          element={
            <AdminRoute>
              <Reservations />
            </AdminRoute>
          }
        />


      </Routes>
    </Router>
  );
}

export default App;
