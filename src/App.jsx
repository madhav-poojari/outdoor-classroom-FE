// App: maps each URL to a page. Pages not converted yet live as plain HTML in public/.
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import AppLayout from "./layout/AppLayout.jsx";
import HomePage from "./pages/Home/HomePage.jsx";
import SchoolsPage from "./pages/Schools/SchoolsPage.jsx";
import ProgramsPage from "./pages/Programs/ProgramsPage.jsx";
import CalendarPage from "./pages/Calendar/CalendarPage.jsx";

export default function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/schools" element={<SchoolsPage />} />
        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/calendar" element={<CalendarPage />} />

        {/* Old addresses from before the React pages: send them to the clean URL */}
        <Route path="/index.html" element={<RedirectTo path="/" />} />
        <Route path="/schools.html" element={<RedirectTo path="/schools" />} />
        <Route path="/programs.html" element={<RedirectTo path="/programs" />} />
        <Route path="/calendar.html" element={<RedirectTo path="/calendar" />} />
      </Routes>
    </AppLayout>
  );
}

// Sends the visitor to "path", keeping any ?query and #anchor (e.g. /programs.html#flagship → /programs#flagship).
function RedirectTo({ path }) {
  const { search, hash } = useLocation();
  return <Navigate to={path + search + hash} replace />;
}
