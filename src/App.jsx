// App: maps each URL to a page. Pages not converted yet live as plain HTML in public/.
import { Routes, Route } from "react-router-dom";
import HomePage from "./features/home/HomePage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/index.html" element={<HomePage />} />
    </Routes>
  );
}
