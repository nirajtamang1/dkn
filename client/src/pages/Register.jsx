import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { http } from "../api/http.js";

export default function Register() {
  const nav = useNavigate();

  const [organizations, setOrganizations] = useState([]);
  const [regions, setRegions] = useState([]);

  const [form, setForm] = useState({
    organizationId: "",
    regionId: "",
    fullName: "",
    email: "",
    password: "",
    role: "Consultant",
    expertise: "",
  });

  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [debug, setDebug] = useState("");

  useEffect(() => {
    http
      .get("/setup/orgs")
      .then(({ data }) => {
        const list = data.organizations || [];
        setOrganizations(list);
        setForm((p) => ({
          ...p,
          organizationId: list[0]?._id || "",
          regionId: "",
        }));
        setDebug((d) => d + `\norgs loaded: ${list.length}`);
      })
      .catch((e) => {
        setDebug(
          (d) =>
            d +
            `\nORG ERROR: ${e?.response?.status} ${JSON.stringify(
              e?.response?.data || e.message
            )}`
        );
      });
  }, []);

  useEffect(() => {
    if (!form.organizationId) return;

    http
      .get("/setup/regions", {
        params: { organizationId: form.organizationId },
      })
      .then(({ data }) => {
        const list = data.regions || [];
        setRegions(list);
        setForm((p) => ({ ...p, regionId: list[0]?._id || "" }));
        setDebug((d) => d + `\nregions loaded: ${list.length}`);
      })
      .catch((e) => {
        setDebug(
          (d) =>
            d +
            `\nREGION ERROR: ${e?.response?.status} ${JSON.stringify(
              e?.response?.data || e.message
            )}`
        );
      });
  }, [form.organizationId]);

  function update(k, v) {
    setForm((p) => ({ ...p, [k]: v }));
  }

  async function submit(e) {
    e.preventDefault();
    setErr("");
    setLoading(true);

    try {
      const payload = {
        organizationId: form.organizationId,
        regionId: form.regionId,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
        role: form.role,
        expertise: form.expertise
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };

      const { data } = await http.post("/auth/register", payload);
      localStorage.setItem("token", data.token);
      nav("/", { replace: true });
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Register failed");
    } finally {
      setLoading(false);
    }
  }

  const canSubmit =
    form.organizationId &&
    form.regionId &&
    form.fullName.trim() &&
    form.email.trim() &&
    form.password.length >= 6 &&
    !loading;

  return (
    <div style={{ maxWidth: 520, margin: "40px auto", padding: 12 }}>
      <h2>Register</h2>

      <form onSubmit={submit} style={{ display: "grid", gap: 10 }}>
        <select
          value={form.organizationId}
          onChange={(e) => update("organizationId", e.target.value)}
        >
          <option value="">-- select organization --</option>
          {organizations.map((o) => (
            <option key={o._id} value={o._id}>
              {o.name}
            </option>
          ))}
        </select>

        <select
          value={form.regionId}
          onChange={(e) => update("regionId", e.target.value)}
        >
          <option value="">-- select region --</option>
          {regions.map((r) => (
            <option key={r._id} value={r._id}>
              {r.name}
            </option>
          ))}
        </select>

        <input
          value={form.fullName}
          onChange={(e) => update("fullName", e.target.value)}
          placeholder="Full name"
        />
        <input
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          placeholder="Email"
        />
        <input
          value={form.password}
          onChange={(e) => update("password", e.target.value)}
          placeholder="Password (min 6)"
          type="password"
        />

        <select
          value={form.role}
          onChange={(e) => update("role", e.target.value)}
        >
          <option value="Consultant">Consultant</option>
          <option value="SeniorConsultant">SeniorConsultant</option>
          <option value="KnowledgeChampion">KnowledgeChampion</option>
          <option value="Leadership">Leadership</option>
          <option value="GovernanceCouncil">GovernanceCouncil</option>
          <option value="SystemAdmin">SystemAdmin</option>
        </select>

        <input
          value={form.expertise}
          onChange={(e) => update("expertise", e.target.value)}
          placeholder="expertise: search, metadata"
        />

        <button type="submit" disabled={!canSubmit}>
          {loading ? "Creating..." : "Register"}
        </button>

        {err && <div style={{ color: "crimson" }}>{err}</div>}
      </form>

      <p style={{ marginTop: 10 }}>
        Already have an account? <Link to="/login">Login</Link>
      </p>

      <pre
        style={{
          whiteSpace: "pre-wrap",
          marginTop: 12,
          background: "#f2f2f2",
          padding: 10,
          borderRadius: 8,
        }}
      >
        {debug || "debug..."}
      </pre>
    </div>
  );
}
