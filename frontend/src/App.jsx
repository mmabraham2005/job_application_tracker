import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import DashboardLayout from "./components/DashboardLayout";
import LoadingScreen from "./components/LoadingScreen";
import { getCurrentUser, logout } from "./services/ApplicationApi";
import DashboardView from "./view/DashboardView";
import LoginPage from "./view/LoginPage";
import PrivacyPolicy from "./view/PrivacyPolicy";
import ProfileSettings from "./view/ProfileSettings";
import TermsOfService from "./view/TermsOfService";

function RootRedirect() {
  const { search } = useLocation();

  return <Navigate to={`/dashboard${search}`} replace />;
}

function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const { pathname } = useLocation();

  useEffect(() => {
    getCurrentUser()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setChecking(false));
  }, []);

  async function handleLogout() {
    try {
      await logout();
    } finally {
      setUser(null);
    }
  }

  if (pathname === "/privacy" || pathname === "/privacy/") {
    return <PrivacyPolicy />;
  }

  if (pathname === "/terms" || pathname === "/terms/") {
    return <TermsOfService />;
  }

  if (checking) return <LoadingScreen />;

  if (!user) return <LoginPage onLogin={setUser} />;

  return (
    <Routes>
      <Route element={<DashboardLayout user={user} onLogout={handleLogout} />}>
        <Route path="/" element={<RootRedirect />} />
        <Route
          path="/dashboard"
          element={<DashboardView user={user} onLogout={handleLogout} />}
        />
        <Route
          path="/applications"
          element={<DashboardView user={user} onLogout={handleLogout} />}
        />
        <Route
          path="/reminders"
          element={<DashboardView user={user} onLogout={handleLogout} />}
        />
        <Route
          path="/profile"
          element={<ProfileSettings user={user} onUserUpdated={setUser} />}
        />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;
