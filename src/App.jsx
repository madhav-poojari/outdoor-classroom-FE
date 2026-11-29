// App: maps each URL to a page. Pages not converted yet live as plain HTML in public/.
import { Routes, Route } from "react-router-dom";
import Layout from "./shared/layout/Layout.jsx";
import HomePage from "./features/home/HomePage.jsx";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/index.html" element={<HomePage />} />
      </Routes>
    </Layout>
  );
}
