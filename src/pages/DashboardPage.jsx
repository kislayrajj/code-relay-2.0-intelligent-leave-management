import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API = "http://localhost:8000/api";

export default function DashboardPage() {
  const [stats, setStats] = useState({ total: 0, approved: 0, pending: 0 });

  useEffect(() => {
    fetch(`${API}/leaves`).then(r=>r.json()).then(j => {
      const data = j.data;
      setStats({
        total: data.length,
        approved: data.filter(x => x.status === "approved").length,
        pending: data.filter(x => x.status === "pending").length,
      });
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white p-4 rounded shadow">
        <div className="flex justify-between mb-4">
          <h1 className="text-xl font-bold">Visual Dashboard</h1>
          <Link to="/" className="text-blue-600">← Back</Link>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="border rounded p-4 text-center">
            <p className="text-sm text-gray-500">Total</p>
            <p className="text-2xl font-bold">{stats.total}</p>
          </div>
          <div className="border rounded p-4 text-center">
            <p className="text-sm text-gray-500">Approved</p>
            <p className="text-2xl font-bold text-green-600">{stats.approved}</p>
          </div>
          <div className="border rounded p-4 text-center">
            <p className="text-sm text-gray-500">Pending</p>
            <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
          </div>
        </div>
      </div>
    </div>
  );
}