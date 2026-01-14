import React from "react";
import Topbar from "./Topbar.jsx";
import Sidebar from "./Sidebar.jsx";

export default function Shell({ children }) {
  return (
    <div className="min-h-screen">
      <Topbar />
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-4">
          <Sidebar />
          <main className="p-4 lg:py-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
