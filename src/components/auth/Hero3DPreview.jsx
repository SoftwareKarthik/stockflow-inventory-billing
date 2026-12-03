import { Package, ReceiptText, AlertTriangle, TrendingUp, ShieldCheck } from "lucide-react";
import BrandHeader from "./BrandHeader";
import "./Hero3DPreview.css";

export default function Hero3DPreview() {
  return (
    <section className="hero-section">
      <div className="glow-top" />
      <div className="glow-bottom" />

      <div className="hero-top">
        <BrandHeader dark />
      </div>

      <div className="hero-center">
        <span className="hero-badge">
          <ShieldCheck size={14} />
          Enterprise Inventory & Billing Platform
        </span>

        <h2 className="hero-heading">
          Control your stock. <br />
          <span className="hero-gradient">Automate GST billing.</span>
        </h2>

        <p className="hero-desc">
          Track products, get instant low-stock alerts, calculate GST & discounts,
          and print customer invoices from one clean admin workspace.
        </p>

        <div className="scene-3d">
          <div className="card-3d">
            <div className="window-bar">
              <div className="window-dots">
                <span className="dot-red" />
                <span className="dot-amber" />
                <span className="dot-green" />
              </div>
              <span className="window-url">stockflow.admin / dashboard</span>
            </div>

            <div className="kpi-grid">
              <div className="kpi-box">
                <div className="kpi-header">
                  <span>Total Stock Value</span>
                  <Package size={16} color="#60a5fa" />
                </div>
                <p className="kpi-value">₹14,82,500</p>
                <p className="kpi-sub-green">
                  <TrendingUp size={12} /> 1,248 active items
                </p>
              </div>

              <div className="kpi-box">
                <div className="kpi-header">
                  <span>Today&apos;s GST Bills</span>
                  <ReceiptText size={16} color="#34d399" />
                </div>
                <p className="kpi-value">₹68,420</p>
                <p className="kpi-sub-blue">34 invoices printed</p>
              </div>
            </div>

            <div className="invoice-preview">
              <div>
                <p className="invoice-title">INV-2026-089 • GST 18% Applied</p>
                <p className="invoice-sub">Discount 5% • Paid via UPI</p>
              </div>
              <span className="invoice-amount">₹4,890</span>
            </div>
          </div>

          <div className="alert-pill">
            <div className="alert-icon-box">
              <AlertTriangle size={16} />
            </div>
            <div>
              <p className="alert-title">Low Stock Alert</p>
              <p className="alert-sub">3 items below threshold</p>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-footer">
        <span>• Real-time Stock Sync</span>
        <span>• Auto GST & Discounts</span>
        <span>• 1-Click PDF Invoices</span>
      </div>
    </section>
  );
}