import { Routes, Route, Navigate } from "react-router-dom";
import { AppProvider, useApp } from "@/context/AppContext";
import Welcome from "@/pages/Welcome";
import Home from "@/pages/Home";
import OrderSetup from "@/pages/OrderSetup";
import OrderReview from "@/pages/OrderReview";
import MyOrders from "@/pages/MyOrders";
import LiveTracking from "@/pages/LiveTracking";
import Profile from "@/pages/Profile";
import RiderJobs from "@/pages/RiderJobs";
import RiderJobDetail from "@/pages/RiderJobDetail";
import RiderLogTag from "@/pages/RiderLogTag";
import RiderOrderComplete from "@/pages/RiderOrderComplete";
import AdminDashboard from "@/pages/AdminDashboard";
import AdminOrders from "@/pages/AdminOrders";
import AdminPricing from "@/pages/AdminPricing";
import AdminFleet from "@/pages/AdminFleet";
import AdminAudit from "@/pages/AdminAudit";

function AppRoutes() {
  const { userType } = useApp();

  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route
        path="/home"
        element={userType === "individual" ? <Home /> : <Navigate to="/" />}
      />
      <Route
        path="/order-setup"
        element={
          userType === "individual" ? <OrderSetup /> : <Navigate to="/" />
        }
      />
      <Route
        path="/order-review"
        element={
          userType === "individual" ? <OrderReview /> : <Navigate to="/" />
        }
      />
      <Route
        path="/orders"
        element={userType === "individual" ? <MyOrders /> : <Navigate to="/" />}
      />
      <Route
        path="/track/:orderId"
        element={
          userType === "individual" ? <LiveTracking /> : <Navigate to="/" />
        }
      />
      <Route
        path="/profile"
        element={
          userType === "individual" || userType === "rider" ? (
            <Profile />
          ) : (
            <Navigate to="/" />
          )
        }
      />
      <Route
        path="/rider/jobs"
        element={userType === "rider" ? <RiderJobs /> : <Navigate to="/" />}
      />
      <Route
        path="/rider/job/:id"
        element={
          userType === "rider" ? <RiderJobDetail /> : <Navigate to="/" />
        }
      />
      <Route
        path="/rider/log-tag"
        element={userType === "rider" ? <RiderLogTag /> : <Navigate to="/" />}
      />
      <Route
        path="/rider/complete/:id"
        element={
          userType === "rider" ? <RiderOrderComplete /> : <Navigate to="/" />
        }
      />
      <Route
        path="/admin"
        element={
          userType === "admin" ? <AdminDashboard /> : <Navigate to="/" />
        }
      />
      <Route
        path="/admin/orders"
        element={userType === "admin" ? <AdminOrders /> : <Navigate to="/" />}
      />
      <Route
        path="/admin/pricing"
        element={userType === "admin" ? <AdminPricing /> : <Navigate to="/" />}
      />
      <Route
        path="/admin/fleet"
        element={userType === "admin" ? <AdminFleet /> : <Navigate to="/" />}
      />
      <Route
        path="/admin/audit"
        element={userType === "admin" ? <AdminAudit /> : <Navigate to="/" />}
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  );
}
