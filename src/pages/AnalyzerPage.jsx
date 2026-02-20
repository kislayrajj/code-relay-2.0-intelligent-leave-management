import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API = "http://localhost:8000/api";

export default function AnalyzerPage() {
  const [workload, setWorkload] = useState({ pending: 0, byTeam: {} });

  useEffect(() => {
    fetch(`${API}/workload`).then(r=>r.json()).then(setWorkload);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white p-4 rounded shadow">
        <div className="flex justify-between mb-4">
          <h1 className="text-xl font-bold">Workload Analyzer</h1>
          <Link to="/" className="text-blue-600">← Back</Link>
        </div>

        <p>Pending Requests: <b>{workload.pending}</b></p>

        <h2 className="font-semibold mt-3">Pending by Team</h2>
        <ul className="mt-2">
          {Object.entries(workload.byTeam).map(([team, count]) => (
            <li key={team} className="border p-2 rounded mb-1">
              {team}: {count}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}