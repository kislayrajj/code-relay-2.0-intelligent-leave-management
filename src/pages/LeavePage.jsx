import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API = "http://localhost:8000/api";

export default function LeavePage() {
  const [leaves, setLeaves] = useState([]);
  const [form, setForm] = useState({
    user: "", email: "", team: "", from: "", to: "", type: "casual",
  });

  const load = async () => {
    const r = await fetch(`${API}/leaves`);
    const j = await r.json();
    setLeaves(j.data);
  };

  const submit = async () => {
    await fetch(`${API}/leaves`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ user: "", email: "", team: "", from: "", to: "", type: "casual" });
    load();
  };

  const approve = async (id) => {
    await fetch(`${API}/leaves/${id}/approve`, { method: "POST" });
    load();
  };

  const daysBetween = (from, to) => {
  const start = new Date(from);
  const end = new Date(to);
  return Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;
};

const reject = async (id) => {
  await fetch(`${API}/leaves/${id}/reject`, { method: "POST" });
  load();
};

  useEffect(() => { load(); }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-4 rounded shadow">
        <div className="flex justify-between mb-4">
          <h1 className="text-xl font-bold">Leave Management</h1>
          <Link to="/" className="text-blue-600">← Back</Link>
        </div>

        {/* Form */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-3">
          <input className="border p-2 rounded" placeholder="Name"
            value={form.user} onChange={e=>setForm({...form, user: e.target.value})} />
          <input className="border p-2 rounded" placeholder="Email"
            value={form.email} onChange={e=>setForm({...form, email: e.target.value})} />
          <input className="border p-2 rounded" placeholder="Team"
            value={form.team} onChange={e=>setForm({...form, team: e.target.value})} />
          <select className="border p-2 rounded"
            value={form.type} onChange={e=>setForm({...form, type: e.target.value})}>
            <option>casual</option><option>sick</option><option>vacation</option>
          </select>
          {/* <input type="date" className="border p-2 rounded"
            value={form.from} onChange={e=>setForm({...form, from: e.target.value})} />
          <input type="date" className="border p-2 rounded"
            value={form.to} onChange={e=>setForm({...form, to: e.target.value})} /> */}

            <input
  type="date"
  className="border p-2 rounded"
  value={form.from}
  onChange={e => setForm({ ...form, from: e.target.value })}
/>

<input
  type="date"
  className="border p-2 rounded"
  value={form.to}
  min={form.from || undefined}  
  onChange={e => setForm({ ...form, to: e.target.value })}
/>
        </div>

        <button onClick={submit} className="bg-blue-600 text-white px-3 py-2 rounded">
          Request Leave
        </button>

        {/* List */}
        <ul className="mt-4 space-y-2">
          {[...leaves].reverse().map(l => (
            <li key={l.id} className="border p-2 rounded flex justify-between items-center">
              <div>
                <b>{l.user}</b> — {l.from} → {l.to} — {daysBetween(l.from, l.to)} day{daysBetween(l.from, l.to)>1 ?"s":""} —  
                <span className={l.status === "approved" ? "text-green-600" : "text-yellow-600"}>
                  {l.status}
                </span>
                  <span className="ml-2 text-sm text-gray-500">
        • {l.type}
      </span>
              </div>
            {l.status === "pending" && (
  <div className="flex gap-2">
    <button
      onClick={() => approve(l.id)}
      className="bg-green-600 text-white px-2 py-1 rounded"
    >
      Approve
    </button>
    <button
      onClick={() => reject(l.id)}
      className="bg-red-600 text-white px-2 py-1 rounded"
    >
      Reject
    </button>
  </div>
)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}