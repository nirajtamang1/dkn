import React, { useState } from "react";
import { http } from "../api/http.js";

export default function UploadAsset() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("General");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [file, setFile] = useState(null);

  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setMsg("");
    setErr("");
    setLoading(true);

    try {
      const fd = new FormData();
      fd.append("file", file);

      const payload = {
        title,
        category,
        description,
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };
      fd.append("payload", JSON.stringify(payload));

      const { data } = await http.post("/assets", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMsg(
        `Uploaded: ${data.asset.title} (redundancy ${data.asset.redundancyScore})`
      );
      setTitle("");
      setCategory("General");
      setDescription("");
      setTags("");
      setFile(null);
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h2 className="text-xl font-semibold">Upload Knowledge Asset</h2>

      <form onSubmit={submit} className="mt-4 grid gap-3 max-w-xl">
        <input
          className="border rounded-xl px-3 py-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />
        <input
          className="border rounded-xl px-3 py-2"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Category"
        />
        <textarea
          className="border rounded-xl px-3 py-2"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
        />
        <input
          className="border rounded-xl px-3 py-2"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="Tags (comma separated)"
        />
        <input
          className="border rounded-xl px-3 py-2 bg-white"
          type="file"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />

        <button
          className="rounded-xl px-3 py-2 bg-black text-white hover:bg-gray-900 disabled:opacity-60"
          disabled={loading || !file || title.trim().length < 2}
          type="submit"
        >
          {loading ? "Uploading..." : "Upload"}
        </button>

        {err && <div className="text-sm text-red-600">{err}</div>}
        {msg && <div className="text-sm text-green-700">{msg}</div>}
      </form>
    </div>
  );
}
