import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { http } from "../api/http.js";

export default function Dashboard() {
  const [assets, setAssets] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    http
      .get("/assets/mine")
      .then(({ data }) => setAssets(data.assets || []))
      .catch((e) =>
        setErr(e?.response?.data?.message || "Failed to load assets")
      );
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">My Assets</h2>
        <Link className="text-sm underline" to="/upload">
          Upload new
        </Link>
      </div>

      {err && <div className="text-sm text-red-600 mt-3">{err}</div>}

      <div className="mt-4 grid gap-3">
        {assets.length === 0 ? (
          <div className="border rounded-2xl p-5 bg-white text-sm text-gray-600">
            No uploads yet.
          </div>
        ) : (
          assets.map((a) => (
            <Link
              key={a._id}
              to={`/assets/${a._id}`}
              className="border rounded-2xl p-4 bg-white hover:bg-gray-50"
            >
              <div className="font-semibold">{a.title}</div>
              <div className="text-sm text-gray-600 mt-1">
                {a.validationStatus} • redundancy {a.redundancyScore}
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
