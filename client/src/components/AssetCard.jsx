import React from "react";
import { Link } from "react-router-dom";
import Badge from "./Badge.jsx";

export default function AssetCard({ a }) {
  return (
    <Link
      to={`/assets/${a._id}`}
      className="group block rounded-2xl bg-white p-5 ring-1 ring-slate-200 shadow-soft hover:ring-slate-300 transition"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-base font-semibold group-hover:underline">
            {a.title}
          </div>
          <div className="mt-1 text-sm text-slate-600 line-clamp-2">
            {a.description || "No description."}
          </div>
        </div>
        <Badge tone={a.validationStatus}>{a.validationStatus}</Badge>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs rounded-full px-2.5 py-1 bg-slate-100 text-slate-700">
          Category: {a.category || "General"}
        </span>
        <span className="text-xs rounded-full px-2.5 py-1 bg-slate-100 text-slate-700">
          Redundancy: {a.redundancyScore ?? 0}
        </span>
        {a.recommendation?.relevance != null ? (
          <span className="text-xs rounded-full px-2.5 py-1 bg-slate-100 text-slate-700">
            Relevance: {a.recommendation.relevance}
          </span>
        ) : null}
      </div>

      {a.tags?.length ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {a.tags.slice(0, 6).map((t) => (
            <span
              key={t}
              className="text-xs rounded-full px-2.5 py-1 bg-slate-50 text-slate-600 ring-1 ring-slate-200"
            >
              {t}
            </span>
          ))}
        </div>
      ) : null}
    </Link>
  );
}
