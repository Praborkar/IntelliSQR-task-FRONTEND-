import api from "./axios";

export type LoginReq = { email: string; password: string };
export type SignupReq = { name: string; email: string; password: string };

export const loginApi = async (body: LoginReq) => {
  const res = await api.post("/auth/login", body);
  return res.data;
};

export const signupApi = async (body: SignupReq) => {
  const res = await api.post("/auth/signup", body);
  return res.data;
};
