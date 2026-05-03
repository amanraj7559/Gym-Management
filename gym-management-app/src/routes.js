import { lazy } from "react";
import { Navigate } from "react-router-dom";
import DashboardLayout from "./layouts/dashboard";
import LogoOnlyLayout from "./layouts/LogoOnlyLayout";

// Eager-load auth + main dashboard so login → home is instant (no chunk wait).
import Login from "./pages/Login";
import Register from "./pages/Register";
import DashboardApp from "./pages/DashboardApp";

const Members = lazy(() => import("./pages/Members"));
const Callender = lazy(() => import("./pages/Callender"));
const SportTypes = lazy(() => import("./pages/SportTypes"));
const Trainers = lazy(() => import("./pages/Trainers"));
const Payment = lazy(() => import("./pages/Payement"));
const Settings = lazy(() => import("./pages/Settings"));
const Profil = lazy(() => import("./pages/Profil"));
const RegisterReception = lazy(() => import("./pages/RegisterReception"));
const Reports = lazy(() => import("./pages/Reports"));

// ----------------------------------------------------------------------

export default function Router(isAuth) {
  const isAuthenticated = Boolean(isAuth);
  return [
    {
      path: "/dashboard",
      element: isAuthenticated ? <DashboardLayout /> : <Navigate to="/login" />,
      children: [
        { path: "app", element: <DashboardApp /> },
        { path: "members", element: <Members /> },
        { path: "callender", element: <Callender /> },
        { path: "programs", element: <SportTypes /> },
        { path: "sportType", element: <Navigate to="/dashboard/programs" replace /> },
        { path: "trainers", element: <Trainers /> },
        { path: "receptionists", element: <RegisterReception /> },
        { path: "payment", element: <Payment /> },
        { path: "reports", element: <Reports /> },
        { path: "register-user", element: <Register /> },
        { path: "profil", element: <Profil /> },
        { path: "settings", element: <Settings /> },
      ],
    },
    {
      path: "/",
      element:
        !isAuthenticated ? <LogoOnlyLayout /> : <Navigate to="/dashboard/app" />,
      children: [
        { path: "/", element: <Navigate to="/login" /> },
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
        { path: "*", element: <Navigate to="/404" /> },
      ],
    },
    { path: "*", element: <Navigate to="/404" replace /> },
  ];
}
