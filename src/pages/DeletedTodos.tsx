import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Sidebar from "../components/Sidebar";
import { getDeletedApi, restoreTodoApi, hardDeleteApi } from "../api/todos";

export default function DeletedTodos() {
  const qc = useQueryClient();

  const { data: todos = [], isLoading } = useQuery({
    queryKey: ["todos", "deleted"],
    queryFn: getDeletedApi,
  });

  const restore = useMutation({
    mutationFn: (id: string) => restoreTodoApi(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todos"] }),
  });

  const hardDelete = useMutation({
    mutationFn: (id: string) => hardDeleteApi(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todos"] }),
  });

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ marginLeft: 260, padding: 28 }}>
        <h2>Trash Bin</h2>
        <div className="small">Restore items or delete permanently.</div>

        {isLoading ? (
          <div className="small">Loading…</div>
        ) : (
          <div className="sticky-grid">
            {todos.map((t: any) => (
              <div className="sticky-note" key={t._id} style={{ background: "#F3F4F7" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div style={{ fontWeight: 700 }}>{t.title}</div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="tiny-chip" onClick={() => restore.mutate(t._id)}>↺</button>
                    <button className="tiny-delete" onClick={() => hardDelete.mutate(t._id)}>🗑</button>
                  </div>
                </div>

                {t.description && <div className="small" style={{ marginTop: 10 }}>{t.description}</div>}

                <div className="small" style={{ marginTop: 10 }}>
                  Deleted at: {new Date(t.deletedAt).toLocaleString()}
                </div>
              </div>
            ))}

            {todos.length === 0 && <div className="small">Trash is empty.</div>}
          </div>
        )}
      </div>
    </div>
  );
}
