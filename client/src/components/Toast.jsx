import React from "react";

export default function Toast({ tone = "info", title, message, onClose }) {
  const cls =
    tone === "success"
      ? "bg-emerald-600"
      : tone === "error"
      ? "bg-rose-600"
      : "bg-slate-900";

  return (
    <div
      className={`w-full max-w-sm rounded-2xl p-4 text-white shadow-soft ${cls}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-semibold">{title}</div>
          {message ? (
            <div className="mt-1 text-sm/5 opacity-90">{message}</div>
          ) : null}
        </div>
        <button
          onClick={onClose}
          className="opacity-80 hover:opacity-100 text-lg leading-none"
        >
          ×
        </button>
      </div>
    </div>
  );
}
