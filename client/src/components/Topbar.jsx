import React from "react";
import Button from "./Button.jsx";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Topbar() {
  const { user, logout } = useAuth();
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-slate-200 bg-white/70 backdrop-blur">
      <div>
        <div className="text-sm font-semibold">DKN Portal</div>
        <div className="text-xs text-slate-600">
          Knowledge Repository • Validation • Governance
        </div>
      </div>

      <div className="flex items-center gap-3">
        {user ? (
          <div className="text-right">
            <div className="text-sm font-semibold">{user.fullName}</div>
            <div className="text-xs text-slate-600">{user.role}</div>
          </div>
        ) : null}
        {user ? (
          <Button variant="secondary" onClick={logout}>
            Logout
          </Button>
        ) : null}
      </div>
    </div>
  );
}
