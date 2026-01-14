import React, { useEffect, useState } from "react";
import { http } from "../api/http.js";

export default function Audit() {
  const [logs, setLogs] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    http
      .get("/governance/audits")
      .then(({ data }) => setLogs(data.logs || []))
      .catch((e) =>
        setErr(e?.response?.data?.message || "Failed to load audit logs")
      );
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h2 className="text-xl font-semibold">Audit Logs</h2>
      {err && <div className="text-sm text-red-600 mt-3">{err}</div>}

      <div className="mt-4 border rounded-2xl bg-white overflow-hidden">
        <div className="grid grid-cols-3 gap-2 p-3 text-xs text-gray-500 border-b">
          <div>Time</div>
          <div>Action</div>
          <div>Entity</div>
        </div>
        {logs.map((l) => (
          <div
            key={l._id}
            className="grid grid-cols-3 gap-2 p-3 text-sm border-b last:border-b-0"
          >
            <div className="text-gray-600">
              {new Date(l.createdAt).toLocaleString()}
            </div>
            <div>{l.action}</div>
            <div className="text-gray-600">
              {l.entityType}:{String(l.entityId).slice(-6)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
