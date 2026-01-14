// client/src/pages/Search.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { http } from "../api/http.js";

export default function Search() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function run() {
    setErr("");
    setLoading(true);
    try {
      const { data } = await http.get("/search", { params: { q } });
      setResults(data.results || []);
    } catch (e) {
      setErr(e?.response?.data?.message || "Search failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h2 className="text-xl font-semibold">Search Repository</h2>

      <div className="mt-4 flex gap-2 max-w-xl">
        <input
          className="border rounded-xl px-3 py-2 flex-1"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="keywords..."
        />
        <button
          className="rounded-xl px-3 py-2 bg-black text-white hover:bg-gray-900 disabled:opacity-60"
          onClick={run}
          disabled={loading}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {err && <div className="text-sm text-red-600 mt-3">{err}</div>}

      <div className="mt-4 grid gap-3">
        {results.map((a) => (
          <Link
            key={a._id}
            to={`/assets/${a._id}`}
            className="border rounded-2xl p-4 bg-white hover:bg-gray-50"
          >
            <div className="font-semibold">{a.title}</div>
            <div className="text-sm text-gray-600 mt-1">
              relevance {a.recommendation?.relevance ?? 0} •{" "}
              {a.validationStatus}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
