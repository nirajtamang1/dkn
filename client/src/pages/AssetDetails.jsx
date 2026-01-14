import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { http } from "../api/http.js";

export default function AssetDetails() {
  const { id } = useParams();
  const [asset, setAsset] = useState(null);
  const [versions, setVersions] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    http
      .get(`/assets/${id}`)
      .then(({ data }) => {
        setAsset(data.asset);
        setVersions(data.versions || []);
      })
      .catch((e) =>
        setErr(e?.response?.data?.message || "Failed to load asset")
      );
  }, [id]);

  if (err)
    return (
      <div className="max-w-5xl mx-auto px-4 py-6 text-red-600">{err}</div>
    );
  if (!asset)
    return <div className="max-w-5xl mx-auto px-4 py-6">Loading...</div>;

  const serverBase = (
    process.env.REACT_APP_API_BASE || "http://localhost:5000/api"
  ).replace("/api", "");

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="border rounded-2xl p-5 bg-white">
        <h2 className="text-xl font-semibold">{asset.title}</h2>
        <div className="text-sm text-gray-600 mt-2">
          Status: {asset.validationStatus}
        </div>
        <div className="text-sm text-gray-600">Category: {asset.category}</div>
        <div className="text-sm text-gray-600">
          Tags: {(asset.tags || []).join(", ")}
        </div>
        <div className="text-sm text-gray-600">
          Redundancy: {asset.redundancyScore}
        </div>
      </div>

      <div className="mt-4 border rounded-2xl p-5 bg-white">
        <h3 className="font-semibold">Versions</h3>
        <div className="mt-3 grid gap-2">
          {versions.map((v) => (
            <div key={v._id} className="text-sm">
              v{v.versionNumber} • {v.changeNote} •{" "}
              <a
                className="underline"
                href={`${serverBase}/${v.filePath}`}
                target="_blank"
                rel="noreferrer"
              >
                file
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
