import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Sidebar from "../components/Sidebar";
import { getCompletedApi, toggleTodoApi, softDeleteApi } from "../api/todos";

export default function CompletedTodos() {
  const qc = useQueryClient();

  const { data: todos = [], isLoading } = useQuery({
    queryKey: ["todos", "completed"],
    queryFn: getCompletedApi,
  });

  const toggle = useMutation({
    mutationFn: (id: string) => toggleTodoApi(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todos"] }),
  });

  const softDelete = useMutation({
    mutationFn: (id: string) => softDeleteApi(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todos"] }),
  });

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: 260, padding: 28 }}>
        <h2>Completed Todos</h2>
        <div className="small">All completed tasks</div>

        {isLoading ? (
          <div className="small">Loading…</div>
        ) : (
          <div className="sticky-grid">
            {todos.map((t: any) => (
              <div className="sticky-note" key={t._id} style={{background:"#E8FBFF"}}>
                <div style={{display:"flex",justifyContent:"space-between"}}>
                  <div style={{fontWeight:700}}>{t.title}</div>
                  <div style={{display:"flex",gap:8}}>
                    <button className="tiny-chip" onClick={() => toggle.mutate(t._id)}>↺</button>
                    <button className="tiny-delete" onClick={() => softDelete.mutate(t._id)}>🗑</button>
                  </div>
                </div>

                {t.description && <div className="small" style={{marginTop:8}}>{t.description}</div>}
              </div>
            ))}

            {todos.length === 0 && <div className="small">No completed todos.</div>}
          </div>
        )}
      </div>
    </div>
  );
}
