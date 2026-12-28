// Admin dashboard (/admin): staff log in here, then manage the calendar and the photo journal.
// The backend checks the login on every change; this screen only decides what to show.
import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { refresh, logout, setLoggedOutHandler } from "../../api/client.js";
import PageMeta from "../../components/common/PageMeta.jsx";
import AdminLayout from "./components/AdminLayout.jsx";
import LoginPage from "./LoginPage.jsx";
import CalendarAdminPage from "./CalendarAdminPage.jsx";
import JournalAdminPage from "./JournalAdminPage.jsx";
import AlbumAdminPage from "./AlbumAdminPage.jsx";
import "./admin.css";

export default function AdminApp() {
  const [email, setEmail] = useState(undefined); // undefined = checking, null = logged out

  useEffect(() => {
    setLoggedOutHandler(() => setEmail(null));
    refresh().then(setEmail).catch(() => setEmail(null)); // still logged in from last time?
  }, []);

  async function handleLogout() {
    try {
      await logout();
      setEmail(null);
    } catch {
      window.alert("Could not log out. Check your connection and try again.");
    }
  }

  return (
    <>
      <PageMeta meta={{ title: "Admin — Outdoor Classroom", description: "Staff area." }} />
      {email === null && <LoginPage onLogin={setEmail} />}
      {email && (
        <AdminLayout email={email} onLogout={handleLogout}>
          <Routes>
            <Route index element={<Navigate to="calendar" replace />} />
            <Route path="calendar" element={<CalendarAdminPage />} />
            <Route path="journal" element={<JournalAdminPage />} />
            <Route path="journal/:id" element={<AlbumAdminPage />} />
            <Route path="*" element={<Navigate to="/admin/calendar" replace />} />
          </Routes>
        </AdminLayout>
      )}
    </>
  );
}
