import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import TodosSticky from "./pages/Todos";
import CompletedTodos from "./pages/CompletedTodos";
import PendingTodos from "./pages/PendingTodos";
import DeletedTodos from "./pages/DeletedTodos";
import TodoHistory from "./pages/TodoHistory";

import { useAuthStore } from "./store/authStore";

function PrivateRoute({ children }: { children: JSX.Element }) {
  const token = useAuthStore((s) => s.token);
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected */}
      <Route
        path="/todos"
        element={
          <PrivateRoute>
            <TodosSticky />
          </PrivateRoute>
        }
      />

      <Route
        path="/todos/completed"
        element={
          <PrivateRoute>
            <CompletedTodos />
          </PrivateRoute>
        }
      />

      <Route
        path="/todos/pending"
        element={
          <PrivateRoute>
            <PendingTodos />
          </PrivateRoute>
        }
      />

      <Route
        path="/todos/deleted"
        element={
          <PrivateRoute>
            <DeletedTodos />
          </PrivateRoute>
        }
      />

      <Route
        path="/todos/history"
        element={
          <PrivateRoute>
            <TodoHistory />
          </PrivateRoute>
        }
      />

      {/* Default */}
      <Route path="*" element={<Navigate to="/todos" replace />} />
    </Routes>
  );
}
