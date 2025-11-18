import React from "react";
import { useForm } from "react-hook-form";
import { signupApi } from "../api/auth";
import { useNavigate, Link } from "react-router-dom";

type Form = { name: string; email: string; password: string };

export default function Signup() {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm<Form>();

  const onSubmit = async (data: Form) => {
    try {
      await signupApi(data);
      navigate("/login");
    } catch (err: any) {
      alert(err?.response?.data?.message ?? "Signup failed");
    }
  };

  return (
    <div className="auth-hero-shell">
      <div className="hero-left">
        <div className="hero-badge">
          <div className="logo">IS</div>
          <div style={{ fontWeight: 700 }}>IntelliSQR</div>
        </div>

        <h1 className="hero-title">Create your account — start organizing today</h1>
        <div className="hero-sub">
          Join IntelliSQR and build a beautiful, fast workflow. Use this project for your portfolio and demos.
        </div>

        <div style={{ marginTop: 18 }} className="feature-list">
          <div>• Auto create demo reset links (server console)</div>
          <div>• Simple and clear UX</div>
        </div>
      </div>

      <div className="auth-card-wrap">
        <div className="auth-card" role="region" aria-label="signup form">
          <h3>Create account</h3>
          <div className="muted">Start using IntelliSQR — free demo account</div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <input className="auth-input" placeholder="Full name" {...register("name")} />
            <input className="auth-input" placeholder="Email" {...register("email")} />
            <input className="auth-input" placeholder="Password" type="password" {...register("password")} />

            <div className="form-actions">
              <button type="submit" className="btn-primary">Create account</button>
              <Link to="/login" className="btn-ghost" style={{ marginLeft: 6 }}>
                Sign in
              </Link>
            </div>

            <div className="form-bottom">
              <span>By creating an account you agree to the </span>
              <a href="#" onClick={(e)=>e.preventDefault()}>Terms</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
