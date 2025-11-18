import React, { useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getTodosApi,
  createTodoApi,
  toggleTodoApi,
  softDeleteApi,
} from "../api/todos";

import Sidebar from "../components/Sidebar";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";

/* ------------------------------------------------------
   Pastel Sticky Note Colors
------------------------------------------------------- */
const PASTEL_COLORS = [
  { bg: "#FFF7CF", border: "#F0E19A" },
  { bg: "#FFE7EB", border: "#F6C7D0" },
  { bg: "#E8FBFF", border: "#CDEFF4" },
  { bg: "#E8FFE9", border: "#CFF2D5" },
  { bg: "#FFF3E0", border: "#FFE0B2" },
];

function pickColor(seed: string, idx: number) {
  if (!seed) return PASTEL_COLORS[idx % PASTEL_COLORS.length];
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h << 5) - h + seed.charCodeAt(i);
  const n = Math.abs(h);
  return PASTEL_COLORS[n % PASTEL_COLORS.length];
}

/* ------------------------------------------------------
   MAIN STICKY WALL PAGE
------------------------------------------------------- */
export default function TodosSticky() {
  const qc = useQueryClient();
  const navigate = useNavigate();

  const token = useAuthStore((s) => s.token);
  const setAuth = useAuthStore((s) => s.setAuth);

  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  /* ---------------------- Fetch Todos ---------------------- */
  const { data: todos = [], isLoading } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodosApi,
    enabled: !!token,
  });

  /* ---------------------- Create Todo ---------------------- */
  const create = useMutation({
    mutationFn: (body: { title: string; description?: string }) =>
      createTodoApi(body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["todos"] });
      setShowAdd(false);
      setTitle("");
      setDescription("");
    },
  });

  /* ---------------------- Toggle Todo ---------------------- */
  const toggle = useMutation({
    mutationFn: (id: string) => toggleTodoApi(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todos"] }),
  });

  /* ---------------------- Soft Delete ---------------------- */
  const del = useMutation({
    mutationFn: (id: string) => softDeleteApi(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todos"] }),
  });

  /* ---------------------- Logout ---------------------- */
  const logout = () => {
    setAuth(null);
    navigate("/login");
  };

  /* ---------------------- Save Note ---------------------- */
  const onSave = () => {
    if (!title.trim()) return alert("Title is required");

    create.mutate({
      title: title.trim(),
      description: description.trim() || undefined,
    });
  };

  const mapped = useMemo(() => (Array.isArray(todos) ? todos : []), [todos]);

  /* ------------------------------------------------------
     RENDER
  ------------------------------------------------------- */
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ padding: 28, width: "100%", marginLeft: 260 }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 18,
          }}
        >
          <div>
            <h2 style={{ margin: 0 }}>Sticky Wall</h2>
            <div className="small" style={{ marginTop: 6 }}>
              Your notes & tasks — pastel sticky grid
            </div>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <button className="btn secondary" onClick={() => setShowAdd(true)}>
              New Note
            </button>
            <button className="btn" onClick={logout}>
              Logout
            </button>
          </div>
        </div>

        {/* Sticky Grid */}
        <div className="sticky-grid">
          {mapped.map((t: any, i: number) => {
            const c = pickColor(String(t._id) + t.title, i);

            return (
              <div
                key={t._id}
                className="sticky-note"
                style={{ background: c.bg, borderColor: c.border }}
              >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <strong>{t.title}</strong>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      className={`tiny-chip ${t.completed ? "done" : ""}`}
                      onClick={() => toggle.mutate(t._id)}
                    >
                      {t.completed ? "✓" : "○"}
                    </button>
                    <button
                      className="tiny-delete"
                      onClick={() => del.mutate(t._id)}
                    >
                      🗑
                    </button>
                  </div>
                </div>

                {t.description && (
                  <div className="small" style={{ marginTop: 10 }}>
                    {t.description}
                  </div>
                )}

                <div className="small" style={{ marginTop: 16, textAlign: "right" }}>
                  #{t._id?.slice(-4)}
                </div>
              </div>
            );
          })}

          {/* Add Note Card */}
          <div
            className="sticky-add"
            onClick={() => setShowAdd(true)}
            role="button"
          >
            <div className="plus">+</div>
            <div className="small">Add note</div>
          </div>
        </div>

        {/* Add Modal */}
        {showAdd && (
          <div className="modal-backdrop" onClick={() => setShowAdd(false)}>
            <div
              className="modal-card"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
            >
              <h3>Add Note</h3>

              <input
                className="auth-input"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <textarea
                className="auth-input"
                placeholder="Description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={{ minHeight: 120 }}
              />

              <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                <button
                  className="btn-primary"
                  onClick={onSave}
                  disabled={create.isLoading}
                >
                  {create.isLoading ? "Saving…" : "Save"}
                </button>

                <button className="btn-ghost" onClick={() => setShowAdd(false)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
