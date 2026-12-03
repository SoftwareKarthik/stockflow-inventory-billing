import { useState } from "react";
import { Mail, Lock, User, Building2, Phone, KeyRound, ArrowRight, X } from "lucide-react";
import InputField from "../auth/InputField";
import { supabase } from "../../lib/supabaseClient";
import "./AuthModal.css";

export default function AuthModal({
  isOpen,
  initialMode,
  onClose,
  onAuthSuccess,
  onStaffAuthSuccess,
}) {
  const [overrideMode, setOverrideMode] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    storeName: "",
    phone: "",
    email: "",
    password: "",
    staffPhone: "",
    staffPin: "",
  });
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  if (!isOpen) return null;

  const mode = overrideMode ?? initialMode;

  const handleClose = () => {
    setOverrideMode(null);
    setError("");
    setInfo("");
    onClose();
  };

  const handleChange = (e) => {
    setError("");
    setInfo("");
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");
    setLoading(true);

    try {
      if (mode === "staff") {
        const cleanPhone = formData.staffPhone.trim();
        const cleanPin = formData.staffPin.trim();
        const { data, error: rpcError } = await supabase.rpc("get_staff_portal", {
          p_phone: cleanPhone,
          p_pin: cleanPin,
        });

        if (rpcError) throw rpcError;

        setOverrideMode(null);
        onStaffAuthSuccess({
          ...data,
          credentials: { phone: cleanPhone, pin: cleanPin },
        });
        return;
      }

      if (mode === "signup") {
        if (formData.password.length < 6) {
          setError("Password must be at least 6 characters.");
          setLoading(false);
          return;
        }

        const { data, error: signUpError } = await supabase.auth.signUp({
          email: formData.email.trim(),
          password: formData.password,
          options: {
            data: {
              name: formData.name.trim(),
              store_name: formData.storeName.trim(),
              phone: formData.phone.trim(),
            },
          },
        });

        if (signUpError) throw signUpError;

        if (!data.session) {
          setInfo("Account created! Please confirm your email, then Sign In.");
          setOverrideMode("login");
          setLoading(false);
          return;
        }

        const profileRow = {
          id: data.user.id,
          name: formData.name.trim(),
          store_name: formData.storeName.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
        };

        const { error: profileError } = await supabase.from("profiles").upsert(profileRow);
        if (profileError) throw profileError;

        setOverrideMode(null);
        onAuthSuccess({
          id: profileRow.id,
          name: profileRow.name,
          storeName: profileRow.store_name,
          phone: profileRow.phone,
          email: profileRow.email,
        });
        return;
      }

      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: formData.email.trim(),
        password: formData.password,
      });

      if (signInError) throw signInError;

      const { data: profile, error: fetchError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", data.user.id)
        .maybeSingle();

      if (fetchError) throw fetchError;

      const meta = data.user.user_metadata || {};
      const resolvedAdmin = {
        id: data.user.id,
        name: profile?.name || meta.name || "Store Admin",
        storeName: profile?.store_name || meta.store_name || "My Store",
        phone: profile?.phone || meta.phone || "",
        email: profile?.email || data.user.email,
      };

      if (!profile) {
        await supabase.from("profiles").upsert({
          id: resolvedAdmin.id,
          name: resolvedAdmin.name,
          store_name: resolvedAdmin.storeName,
          phone: resolvedAdmin.phone,
          email: resolvedAdmin.email,
        });
      }

      setOverrideMode(null);
      onAuthSuccess(resolvedAdmin);
    } catch (err) {
      setError(err.message || "Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="auth-modal-box">
        <button onClick={handleClose} className="auth-modal-close"><X size={16} /></button>

        <h3 style={{ fontSize: "22px", fontWeight: 800, color: "#0b1b3b" }}>
          {mode === "staff"
            ? "Staff Portal Login"
            : mode === "login"
            ? "Admin Sign In"
            : "Register Your Store"}
        </h3>
        <p style={{ fontSize: "13px", color: "#64748b", marginTop: "4px" }}>
          {mode === "staff"
            ? "Check your attendance, absent dates & salary payouts."
            : "Secure cloud workspace for your shop inventory & GST billing."}
        </p>

        <div className="auth-modal-tabs">
          <button
            type="button"
            onClick={() => { setOverrideMode("login"); setError(""); setInfo(""); }}
            className={`auth-modal-tab ${mode === "login" ? "active" : ""}`}
          >
            Admin Login
          </button>
          <button
            type="button"
            onClick={() => { setOverrideMode("staff"); setError(""); setInfo(""); }}
            className={`auth-modal-tab ${mode === "staff" ? "active" : ""}`}
          >
            Staff Login
          </button>
          <button
            type="button"
            onClick={() => { setOverrideMode("signup"); setError(""); setInfo(""); }}
            className={`auth-modal-tab ${mode === "signup" ? "active" : ""}`}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <div style={{ marginBottom: "14px", padding: "10px 12px", borderRadius: "9px", background: "#fff1f2", color: "#e11d48", fontSize: "12px", fontWeight: 600 }}>
            {error}
          </div>
        )}

        {info && (
          <div style={{ marginBottom: "14px", padding: "10px 12px", borderRadius: "9px", background: "#ecfdf5", color: "#059669", fontSize: "12px", fontWeight: 600 }}>
            {info}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {mode === "staff" ? (
            <>
              <InputField
                label="Staff Phone Number"
                type="tel"
                name="staffPhone"
                value={formData.staffPhone}
                onChange={handleChange}
                placeholder="e.g. 9876543210"
                icon={Phone}
              />
              <InputField
                label="4-Digit Staff PIN"
                type="password"
                name="staffPin"
                value={formData.staffPin}
                onChange={handleChange}
                placeholder="••••"
                icon={KeyRound}
              />
            </>
          ) : (
            <>
              {mode === "signup" && (
                <>
                  <InputField label="Admin Name" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Karthik" icon={User} />
                  <InputField label="Shop / Supermarket Name" name="storeName" value={formData.storeName} onChange={handleChange} placeholder="e.g. Sri Sai Supermarket" icon={Building2} />
                  <InputField label="Phone Number" type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="e.g. +91 98765 43210" icon={Phone} />
                </>
              )}
              <InputField label="Admin Email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="owner@yourshop.com" icon={Mail} />
              <InputField label="Password" type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Min. 6 characters" icon={Lock} />
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-crimson"
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginTop: "4px", opacity: loading ? 0.7 : 1 }}
          >
            {loading
              ? "Please wait..."
              : mode === "staff"
              ? "Open Staff Portal"
              : mode === "login"
              ? "Sign In to Workspace"
              : "Create Store Account"}
            {!loading && <ArrowRight size={16} />}
          </button>
        </form>
      </div>
    </div>
  );
}