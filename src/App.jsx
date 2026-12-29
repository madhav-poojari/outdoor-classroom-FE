// App: maps each URL to a page. Pages not converted yet live as plain HTML in public/.
import { lazy, Suspense } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import AppLayout from "./layout/AppLayout.jsx";
import HomePage from "./pages/Home/HomePage.jsx";
import SchoolsPage from "./pages/Schools/SchoolsPage.jsx";
import ProgramsPage from "./pages/Programs/ProgramsPage.jsx";
import CalendarPage from "./pages/Calendar/CalendarPage.jsx";
import EventPage from "./pages/Event/EventPage.jsx";
import AlbumPage from "./pages/Journal/AlbumPage.jsx";
import AdminApp from "./pages/Admin/AdminApp.jsx";

// loaded only when visited: its photo stacks bring the "motion" library, which other pages don't need
const JournalPage = lazy(() => import("./pages/Journal/JournalPage.jsx"));

export default function App() {
  const { pathname } = useLocation();
  // the staff area has its own top bar, without the website's nav, footer and intro
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return (
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
      </Routes>
    );
  }

  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/schools" element={<SchoolsPage />} />
        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/event" element={<EventPage />} />
        <Route path="/journal" element={<Suspense fallback={null}><JournalPage /></Suspense>} />
        <Route path="/journal/:slug" element={<AlbumPage />} />

        {/* Old addresses from before the React pages: send them to the clean URL */}
        <Route path="/index.html" element={<RedirectTo path="/" />} />
        <Route path="/schools.html" element={<RedirectTo path="/schools" />} />
        <Route path="/programs.html" element={<RedirectTo path="/programs" />} />
        <Route path="/calendar.html" element={<RedirectTo path="/calendar" />} />
        <Route path="/event.html" element={<RedirectTo path="/event" />} />
      </Routes>
    </AppLayout>
  );
}

// Sends the visitor to "path", keeping any ?query and #anchor (e.g. /programs.html#flagship → /programs#flagship).
function RedirectTo({ path }) {
  const { search, hash } = useLocation();
  return <Navigate to={path + search + hash} replace />;
}
