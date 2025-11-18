import React from "react";
import { useQuery } from "@tanstack/react-query";
import Sidebar from "../components/Sidebar";
import { getHistoryApi } from "../api/todos";

export default function TodoHistory() {
  const { data: todos = [], isLoading } = useQuery({
    queryKey: ["todos", "history"],
    queryFn: getHistoryApi,
  });

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ marginLeft: 260, padding: 28 }}>
        <h2>Todo History</h2>
        <div className="small">View all actions performed on todos</div>

        {isLoading ? (
          <div className="small">Loading…</div>
        ) : (
          <div style={{ display: "grid", gap: 16 }}>
            {todos.length === 0 && <div className="small">No history available.</div>}

            {todos.map((t: any) => (
              <div className="todo-card" key={t._id}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <strong>{t.title}</strong>
                  <div className="small">{new Date(t.updatedAt).toLocaleString()}</div>
                </div>

                <div className="small" style={{ marginTop: 8 }}>
                  {t.history?.slice().reverse().map((h: any, idx: number) => (
                    <div key={idx} style={{ marginTop: 6 }}>
                      • <strong>{h.action}</strong> —{" "}
                      {new Date(h.at).toLocaleString()}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
