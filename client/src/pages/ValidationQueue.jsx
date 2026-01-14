import React, { useEffect, useState } from "react";
import { http } from "../api/http.js";

export default function ValidationQueue() {
  const [assets, setAssets] = useState([]);
  const [note, setNote] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    setErr("");
    try {
      const { data } = await http.get("/validation/queue");
      setAssets(data.assets || []);
    } catch (e) {
      setErr(e?.response?.data?.message || "Failed to load queue");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function decide(id, decision) {
    setLoading(true);
    setErr("");
    try {
      await http.post(`/validation/${id}/decision`, { decision, note });
      setNote("");
      await load();
    } catch (e) {
      setErr(e?.response?.data?.message || "Decision failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h2 className="text-xl font-semibold">Validation Queue</h2>

      <textarea
        className="mt-4 border rounded-2xl px-3 py-2 w-full max-w-2xl bg-white"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Optional note..."
      />

      {err && <div className="text-sm text-red-600 mt-3">{err}</div>}

      <div className="mt-4 grid gap-3">
        {assets.map((a) => (
          <div key={a._id} className="border rounded-2xl p-4 bg-white">
            <div className="font-semibold">{a.title}</div>
            <div className="text-sm text-gray-600 mt-1">
              redundancy {a.redundancyScore}
            </div>
            <div className="mt-3 flex gap-2">
              <button
                className="px-3 py-2 rounded-xl bg-green-700 text-white text-sm disabled:opacity-60"
                onClick={() => decide(a._id, "Approved")}
                disabled={loading}
              >
                Approve
              </button>
              <button
                className="px-3 py-2 rounded-xl bg-yellow-600 text-white text-sm disabled:opacity-60"
                onClick={() => decide(a._id, "ChangesRequired")}
                disabled={loading}
              >
                Changes Required
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
