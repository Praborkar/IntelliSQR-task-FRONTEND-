import React from "react";
import { useForm } from "react-hook-form";
import { loginApi } from "../api/auth";
import { useAuthStore } from "../store/authStore";
import { useNavigate, Link } from "react-router-dom";

type Form = { email: string; password: string };

export default function Login() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);
  const { register, handleSubmit } = useForm<Form>();

  const onSubmit = async (data: Form) => {
    try {
      const res = await loginApi(data);
      setAuth(res.token, res.user);
      navigate("/todos");
    } catch (err: any) {
      alert(err?.response?.data?.message ?? "Login failed");
    }
  };

  return (
    <div className="auth-hero-shell">
      <div className="hero-left">
        <div className="hero-badge">
          <div className="logo">IS</div>
          <div style={{ fontWeight: 700 }}>IntelliSQR</div>
        </div>

        <h1 className="hero-title">Organize your day. Get things done.</h1>
        <div className="hero-sub">
          A premium todo experience — clean, fast and secure. Built to showcase your full-stack skills with a professional UI.
        </div>

        <div className="hero-cta">
          <a className="learn" href="#">Learn more</a>
        </div>

        <div className="hero-cta" style={{ marginTop: 18 }}>
          <div className="feature-list">
            <div>• Fast sync with a secure backend</div>
            <div>• Clean sticky-note board</div>
            <div>• Production-ready auth flows</div>
          </div>
        </div>
      </div>

      <div className="auth-card-wrap">
        <div className="auth-card" role="region" aria-label="login form">
          <h3>Sign in</h3>
          <div className="muted">Sign in to your IntelliSQR account</div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <input className="auth-input" placeholder="Email" {...register("email")} />
            <input className="auth-input" placeholder="Password" type="password" {...register("password")} />

            <div className="form-actions">
              <button type="submit" className="btn-primary">Sign in</button>

              {/* Create account button — visible and styled */}
              <Link to="/signup" className="btn-ghost" style={{ marginLeft: 6 }}>
                Create account
              </Link>
            </div>

            <div className="form-bottom">
              <span>Forgot password? </span>
              <a href="#" onClick={(e)=>{e.preventDefault(); alert("Reset links are printed to server console for demo.");}}>Reset</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
