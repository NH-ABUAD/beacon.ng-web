import { createBrowserRouter } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import AdminLayout from "./layouts/AdminLayout";
import DashboardOverview from "./pages/admin/DashboardOverview";
import ReportManagement from "./pages/admin/ReportManagement";
import CrimeMapAnalysis from "./pages/admin/CrimeMapAnalysis";
import UserManagement from "./pages/admin/UserManagement";
import SystemLogs from "./pages/admin/SystemLogs";
import Settings from "./pages/admin/Settings";
import Login from "./auth/AdminLogin";
import ProtectedRoute from "./auth/ProtectedRoute";
import ReportDetail from "./pages/admin/ReportDetail";

export const router = createBrowserRouter([
  { path: "/", element: <LandingPage /> },
  {
    path: "/adminlogin",
    element: <Login />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/admin",
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <DashboardOverview />,
            handle: {
              title: "Dashboard Overview",
              subtitle: "Real-time snapshot across all reporting channels",
            },
          },
          {
            path: "reports",
            element: <ReportManagement />,
            handle: {
              title: "Report Management",
              subtitle: "Review, verify, and manage incoming reports",
            },
          },
          {
            path: "reports/:id",
            element: <ReportDetail />,
            handle: {
              title: "Report Detail",
              subtitle: "",
            },
          },
          {
            path: "crime-map",
            element: <CrimeMapAnalysis />,
            handle: {
              title: "Crime Map & Analysis",
              subtitle: "Geospatial view of incidents and trends",
            },
          },
          {
            path: "users",
            element: <UserManagement />,
            handle: {
              title: "User Management",
              subtitle: "Manage admin and field-agent accounts",
            },
          },
          {
            path: "logs",
            element: <SystemLogs />,
            handle: {
              title: "System Logs",
              subtitle: "Audit trail of system and user activity",
            },
          },
          {
            path: "settings",
            element: <Settings />,
            handle: {
              title: "Settings",
              subtitle: "Configure platform preferences",
            },
          },
        ],
      },
    ],
  },
]);
