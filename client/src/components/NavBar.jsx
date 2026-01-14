import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

function Item({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `px-3 py-2 rounded-xl text-sm ${
          isActive ? "bg-black text-white" : "text-gray-800 hover:bg-gray-100"
        }`
      }
    >
      {children}
    </NavLink>
  );
}

export default function NavBar() {
  const { user, logout } = useAuth();

  return (
    <div className="border-b bg-white">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-2">
        <Link to="/" className="font-semibold mr-2 text-gray-900">
          DKN
        </Link>

        <Item to="/">Dashboard</Item>
        <Item to="/upload">Upload</Item>
        <Item to="/search">Search</Item>

        {(user?.role === "SeniorConsultant" ||
          user?.role === "KnowledgeChampion") && (
          <Item to="/validation">Validation</Item>
        )}
        {user?.role === "KnowledgeChampion" && (
          <Item to="/training">Training</Item>
        )}
        {(user?.role === "GovernanceCouncil" ||
          user?.role === "Leadership" ||
          user?.role === "SystemAdmin") && <Item to="/audit">Audit</Item>}

        <div className="ml-auto flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-gray-600">
                {user.fullName}{" "}
                <span className="text-gray-400">({user.role})</span>
              </span>
              <button
                onClick={logout}
                className="px-3 py-2 rounded-xl bg-gray-900 text-white text-sm hover:bg-black"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="flex gap-2">
              <Link className="text-sm underline" to="/login">
                Login
              </Link>
              <Link className="text-sm underline" to="/register">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
