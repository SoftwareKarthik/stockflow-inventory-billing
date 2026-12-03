import { CheckCircle2 } from "lucide-react";
import "./LandingHero.css";

export default function LandingHero({ onOpenAuth }) {
  return (
    <section id="top" className="landing-hero">
      <div className="hero-container">
        <h1 className="hero-title">
          Inventory & GST billing software designed for Indian businesses
        </h1>
        <p className="hero-subtitle">
          Manage stock, track low-stock alerts, calculate GST & discounts, and print
          customer invoices. One clean workspace built for retail shops & supermarkets.
        </p>

        <div className="hero-cta-row">
          <button onClick={() => onOpenAuth("signup")} className="btn-crimson">
            REGISTER YOUR STORE - FREE
          </button>
          <button onClick={() => onOpenAuth("login")} className="btn-outline-crimson">
            ADMIN SIGN IN
          </button>
        </div>

        <div id="preview" className="mockup-stage">
          <div className="floating-gst-pill">
            <CheckCircle2 size={16} color="#10b981" />
            <span>Auto GST & Discount Engine</span>
          </div>

          <div className="desktop-mockup flash-card">
            <div className="mock-sidebar">
              <strong style={{ color: "#fff", marginBottom: "8px", fontSize: "13px" }}>
                StockFlow
              </strong>
              <div className="mock-side-active">Dashboard</div>
              <div className="mock-side-item">Products & Stock</div>
              <div className="mock-side-item">Categories</div>
              <div className="mock-side-item">GST Billing</div>
              <div className="mock-side-item">Transactions</div>
            </div>

            <div className="mock-main">
              <p style={{ fontSize: "13px", fontWeight: 700, marginBottom: "12px", color: "#0f172a" }}>
                Sales & Inventory Activity
              </p>
              <div className="mock-kpi-row">
                <div className="mock-kpi">
                  <strong style={{ color: "#2563eb" }}>228</strong>
                  <span>Total SKUs</span>
                </div>
                <div className="mock-kpi">
                  <strong style={{ color: "#dc2626" }}>6</strong>
                  <span>Low Stock</span>
                </div>
                <div className="mock-kpi">
                  <strong style={{ color: "#10b981" }}>48</strong>
                  <span>Bills Today</span>
                </div>
                <div className="mock-kpi">
                  <strong style={{ color: "#0284c7" }}>₹84.2k</strong>
                  <span>Today Sales</span>
                </div>
              </div>

              <div className="mock-bottom-grid">
                <div className="mock-panel">
                  <h5>Product Details</h5>
                  <div className="mock-detail-row">
                    <span style={{ color: "#dc2626", fontWeight: 600 }}>Low Stock Items</span>
                    <strong style={{ color: "#dc2626" }}>6</strong>
                  </div>
                  <div className="mock-detail-row">
                    <span>Product Categories</span>
                    <strong>12</strong>
                  </div>
                  <div className="mock-detail-row">
                    <span>Total Stock Units</span>
                    <strong>1,480</strong>
                  </div>
                </div>

                <div className="mock-panel" style={{ textAlign: "center" }}>
                  <h5>Healthy Stock Ratio</h5>
                  <div className="mock-ring">
                    <div className="mock-ring-inner">78%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="phone-mockup">
            <div className="phone-screen">
              <div className="phone-top">Store Live Mobile</div>
              <div className="phone-body">
                <div className="phone-stat">
                  <strong>₹68,420</strong>
                  <span>Today&apos;s GST Bills</span>
                </div>
                <div className="phone-stat">
                  <strong style={{ color: "#10b981" }}>34 Invoices</strong>
                  <span>Printed & Paid</span>
                </div>
                <div className="phone-stat">
                  <strong style={{ color: "#dc2626" }}>3 Alerts</strong>
                  <span>Restock Needed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}