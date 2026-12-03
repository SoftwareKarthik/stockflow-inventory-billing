import { useState } from "react";
import { Mail, Lock, User, Building2, ArrowRight } from "lucide-react";
import InputField from "./InputField";
import BrandHeader from "./BrandHeader";
import "./AuthForm.css";

export default function AuthForm({ onAuthSuccess }) {
  const [mode, setMode] = useState("login");
  const [formData, setFormData] = useState({
    name: "",
    storeName: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setError("");
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (mode === "signup") {
      if (formData.password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
      const newAdmin = {
        name: formData.name,
        storeName: formData.storeName || "My Retail Store",
        email: formData.email,
        password: formData.password,
      };
      localStorage.setItem("stockflow_admin", JSON.stringify(newAdmin));
      onAuthSuccess(newAdmin);
      return;
    }

    const savedAdmin = JSON.parse(localStorage.getItem("stockflow_admin"));
    const isDemo =
      formData.email === "admin@stockflow.com" && formData.password === "admin123";
    const isRegistered =
      savedAdmin &&
      savedAdmin.email === formData.email &&
      savedAdmin.password === formData.password;

    if (isDemo) {
      onAuthSuccess({
        name: "Karthik Admin",
        storeName: "StockFlow Mart",
        email: "admin@stockflow.com",
      });
    } else if (isRegistered) {
      onAuthSuccess(savedAdmin);
    } else {
      setError("Invalid credentials. Try demo: admin@stockflow.com / admin123");
    }
  };

  return (
    <section className="auth-section">
      <div className="auth-card">
        <div className="mobile-brand">
          <BrandHeader />
        </div>

        <div className="tab-switcher">
          <button
            type="button"
            onClick={() => { setMode("login"); setError(""); }}
            className={`tab-btn ${mode === "login" ? "active" : ""}`}
          >
            Admin Sign In
          </button>
          <button
            type="button"
            onClick={() => { setMode("signup"); setError(""); }}
            className={`tab-btn ${mode === "signup" ? "active" : ""}`}
          >
            Create Account
          </button>
        </div>

        <div className="auth-header">
          <h3>{mode === "login" ? "Welcome back, Admin" : "Set up your Store"}</h3>
          <p>
            {mode === "login"
              ? "Sign in to manage inventory, stock alerts, and GST billing."
              : "Create your admin workspace in seconds."}
          </p>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {mode === "signup" && (
            <>
              <InputField
                label="Admin Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Karthik"
                icon={User}
              />
              <InputField
                label="Store / Business Name"
                name="storeName"
                value={formData.storeName}
                onChange={handleChange}
                placeholder="e.g. Sri Sai Supermart"
                icon={Building2}
              />
            </>
          )}

          <InputField
            label="Admin Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="admin@stockflow.com"
            icon={Mail}
          />

          <InputField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            icon={Lock}
          />

          <button type="submit" className="submit-btn">
            {mode === "login" ? "Sign In to Dashboard" : "Create Admin Account"}
            <ArrowRight size={16} />
          </button>
        </form>

        {mode === "login" && (
          <div className="demo-box">
            Quick Demo Login: <strong>admin@stockflow.com</strong> / <strong>admin123</strong>
          </div>
        )}
      </div>
    </section>
  );
}