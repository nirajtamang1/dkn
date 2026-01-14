import React from "react";

const map = {
  Pending: "bg-amber-50 text-amber-700 ring-amber-200",
  Approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  ChangesRequired: "bg-rose-50 text-rose-700 ring-rose-200",
};

export default function Badge({ children, tone }) {
  const cls = map[tone] || "bg-slate-50 text-slate-700 ring-slate-200";
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${cls}`}
    >
      {children}
    </span>
  );
}
