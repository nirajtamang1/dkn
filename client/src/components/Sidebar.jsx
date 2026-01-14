import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

function Item({ to, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `block rounded-xl px-3 py-2 text-sm font-semibold transition ${
          isActive
            ? "bg-slate-900 text-white"
            : "text-slate-700 hover:bg-slate-100"
        }`
      }
    >
      {label}
    </NavLink>
  );
}

export default function Sidebar() {
  const { user } = useAuth();

  const isValidator =
    user &&
    (user.role === "SeniorConsultant" || user.role === "KnowledgeChampion");
  const isAudit =
    user &&
    (user.role === "GovernanceCouncil" ||
      user.role === "Leadership" ||
      user.role === "SystemAdmin");
  const isTraining = user && user.role === "KnowledgeChampion";
  const canUpload =
    user && (user.role === "Consultant" || user.role === "SeniorConsultant");

  return (
    <aside className="p-4">
      <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200 shadow-soft">
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Menu
        </div>
        <div className="mt-3 grid gap-2">
          <Item to="/" label="Dashboard" />
          <Item to="/search" label="Search" />
          {canUpload ? <Item to="/upload" label="Upload Asset" /> : null}
          {isValidator ? (
            <Item to="/validation" label="Validation Queue" />
          ) : null}
          {isTraining ? <Item to="/training" label="Training" /> : null}
          {isAudit ? <Item to="/audit" label="Audit Logs" /> : null}
        </div>
      </div>

      <div className="mt-4 rounded-2xl bg-slate-900 text-white p-4 shadow-soft">
        <div className="text-sm font-semibold">Tips</div>
        <div className="mt-1 text-xs opacity-85">
          Use Search to find assets quickly. Upload with clear titles and tags
          for better reuse.
        </div>
      </div>
    </aside>
  );
}
