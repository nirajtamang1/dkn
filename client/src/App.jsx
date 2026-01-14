import React from "react";
import { Routes, Route } from "react-router-dom";

import NavBar from "./components/NavBar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import UploadAsset from "./pages/UploadAsset.jsx";
import Search from "./pages/Search.jsx";
import AssetDetails from "./pages/AssetDetails.jsx";
import ValidationQueue from "./pages/ValidationQueue.jsx";
import Audit from "./pages/Audit.jsx";
import Training from "./pages/Training.jsx";

export default function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/upload"
          element={
            <ProtectedRoute roles={["Consultant", "SeniorConsultant"]}>
              <UploadAsset />
            </ProtectedRoute>
          }
        />
        <Route
          path="/search"
          element={
            <ProtectedRoute>
              <Search />
            </ProtectedRoute>
          }
        />
        <Route
          path="/assets/:id"
          element={
            <ProtectedRoute>
              <AssetDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/validation"
          element={
            <ProtectedRoute roles={["SeniorConsultant", "KnowledgeChampion"]}>
              <ValidationQueue />
            </ProtectedRoute>
          }
        />
        <Route
          path="/audit"
          element={
            <ProtectedRoute
              roles={["GovernanceCouncil", "Leadership", "SystemAdmin"]}
            >
              <Audit />
            </ProtectedRoute>
          }
        />
        <Route
          path="/training"
          element={
            <ProtectedRoute roles={["KnowledgeChampion"]}>
              <Training />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}
