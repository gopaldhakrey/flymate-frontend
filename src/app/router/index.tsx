import {
  createBrowserRouter,
  Navigate,
} from "react-router-dom";
import type { ReactNode } from "react";

import RegisterPage from "../../features/auth/RegisterPage";
import LoginPage from "../../features/auth/LoginPage";
import DashboardLayout from "../../features/dashboard/DashboardLayout";
import DashboardOverview from "../../features/dashboard/DashboardOverview";
import CreateRideRequestPage from "../../features/ride-requests/CreateRideRequestPage";
import MyRequestsPage from "../../features/ride-requests/MyRequestsPage";
import MatchingPage from "../../features/matching/MatchingPage";
import MyGroupsPage from "../../features/group-proposals/MyGroupsPage";
import MyRidesPage from "../../features/rides/MyRidesPage";
import RideDetailsPage from "../../features/rides/RideDetailsPage";
import { useAuth } from "../../features/auth/context/AuthContext";
import NotificationsPage from "../../features/notifications/NotificationsPage";
import ProfilePage from "../../features/profile/ProfilePage";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f7fa]">
        <p className="text-sm text-slate-500">Restoring your session...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },

  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <DashboardOverview />,
      },
      {
        path: "matching",
        element: <MatchingPage />,
      },
      {
        path: "requests",
        element: <MyRequestsPage />,
      },
      {
        path: "requests/new",
        element: <CreateRideRequestPage />,
      },
      {
        path: "groups",
        element: <MyGroupsPage />,
      },
      {
        path: "rides",
        element: <MyRidesPage />,
      },
      {
        path: "rides/:rideId",
        element: <RideDetailsPage />,
      },
      {
        path: "notifications",
        element: <NotificationsPage />,
      },
      {
        path: "profile",
        element: <ProfilePage />,
      },
    ],
  },
]);

export { router };
