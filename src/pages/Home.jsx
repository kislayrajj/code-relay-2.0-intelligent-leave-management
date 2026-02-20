import { Link } from "react-router-dom";

export default function Home() {
  const Card = ({ to, title, desc }) => (
    <Link to={to} className="border rounded-lg p-6 shadow hover:shadow-md transition block">
      <h2 className="text-lg font-semibold mb-2">{title}</h2>
      <p className="text-gray-600 text-sm">{desc}</p>
    </Link>
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Internal Tools</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card to="/leaves" title="Leave Management" desc="Request, approve and track leaves" />
          <Card to="/analyzer" title="Workload Analyzer" desc="View pending workload by team" />
          <Card to="/dashboard" title="Visual Dashboard" desc="Quick stats and charts" />
        </div>
      </div>
    </div>
  );
}