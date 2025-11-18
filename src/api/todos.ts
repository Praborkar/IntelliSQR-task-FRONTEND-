import api from "./axios";

export const getTodosApi = async () => {
  const res = await api.get("/todos");
  return res.data;
};

export const getCompletedApi = async () => {
  const res = await api.get("/todos/completed");
  return res.data;
};

export const getPendingApi = async () => {
  const res = await api.get("/todos/pending");
  return res.data;
};

export const getDeletedApi = async () => {
  const res = await api.get("/todos/deleted");
  return res.data;
};

export const getHistoryApi = async () => {
  const res = await api.get("/todos/history");
  return res.data;
};

export const createTodoApi = async (body: { title: string; description?: string }) => {
  const res = await api.post("/todos", body);
  return res.data;
};

export const toggleTodoApi = async (id: string) => {
  const res = await api.patch(`/todos/${id}/toggle`);
  return res.data;
};

export const softDeleteApi = async (id: string) => {
  const res = await api.patch(`/todos/${id}/delete`);
  return res.data;
};

export const restoreTodoApi = async (id: string) => {
  const res = await api.patch(`/todos/${id}/restore`);
  return res.data;
};

export const hardDeleteApi = async (id: string) => {
  const res = await api.delete(`/todos/${id}/permanent`);
  return res.data;
};
