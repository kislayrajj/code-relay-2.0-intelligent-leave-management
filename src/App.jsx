import { Routes, Route, Link } from "react-router-dom";
import LeavePage from "./pages/LeavePage";
import AnalyzerPage from "./pages/AnalyzerPage";
import DashboardPage from "./pages/DashboardPage";
import Home from "./pages/Home";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/leaves" element={<LeavePage />} />
      <Route path="/analyzer" element={<AnalyzerPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
    </Routes>
  );
}