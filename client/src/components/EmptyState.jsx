import React from "react";
import Button from "./Button.jsx";

export default function EmptyState({ title, desc, actionLabel, onAction }) {
  return (
    <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
      <div className="text-base font-semibold">{title}</div>
      <div className="mt-1 text-sm text-slate-600">{desc}</div>
      {actionLabel ? (
        <div className="mt-4">
          <Button onClick={onAction}>{actionLabel}</Button>
        </div>
      ) : null}
    </div>
  );
}
