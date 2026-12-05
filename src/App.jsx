// App: maps each URL to a page. Pages not converted yet live as plain HTML in public/.
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Layout from "./shared/layout/Layout.jsx";
import HomePage from "./features/home/HomePage.jsx";
import SchoolsPage from "./features/schools/SchoolsPage.jsx";
import ProgramsPage from "./features/programs/ProgramsPage.jsx";
import CalendarPage from "./features/calendar/CalendarPage.jsx";

export default function App() {
  return (
    <Layout>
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
    </Layout>
  );
}

// Sends the visitor to "path", keeping any ?query and #anchor (e.g. /programs.html#flagship → /programs#flagship).
function RedirectTo({ path }) {
  const { search, hash } = useLocation();
  return <Navigate to={path + search + hash} replace />;
}
