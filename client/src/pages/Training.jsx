import React, { useEffect, useState } from "react";
import { http } from "../api/http.js";

export default function Training() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    setErr("");
    try {
      const { data } = await http.get("/training");
      setItems(data.trainings || []);
    } catch (e) {
      setErr(e?.response?.data?.message || "Failed to load trainings");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function create() {
    setErr("");
    setLoading(true);
    try {
      await http.post("/training", { title, description });
      setTitle("");
      setDescription("");
      await load();
    } catch (e) {
      setErr(e?.response?.data?.message || "Create failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h2 className="text-xl font-semibold">Training Programs</h2>

      <div className="mt-4 border rounded-2xl p-4 bg-white max-w-2xl grid gap-2">
        <input
          className="border rounded-xl px-3 py-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />
        <textarea
          className="border rounded-xl px-3 py-2"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
        />
        <button
          className="px-3 py-2 rounded-xl bg-black text-white text-sm disabled:opacity-60"
          onClick={create}
          disabled={loading || !title.trim()}
        >
          {loading ? "Creating..." : "Create"}
        </button>
        {err && <div className="text-sm text-red-600">{err}</div>}
      </div>

      <div className="mt-4 grid gap-3">
        {items.map((t) => (
          <div key={t._id} className="border rounded-2xl p-4 bg-white">
            <div className="font-semibold">{t.title}</div>
            <div className="text-sm text-gray-600 mt-1">{t.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
