import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import "./GstShowcaseSection.css";

const tabsData = {
  gst: {
    label: "GST & TAXES",
    title: "Automatic GST Calculation",
    desc: "Assign 0%, 5%, 12%, 18%, or 28% GST per product and let StockFlow compute accurate tax totals on every customer bill.",
    points: [
      "Product-wise GST slabs built right into catalog",
      "Auto-applies discounts before computing net GST",
      "Instant GST breakdown shown on every printed invoice",
    ],
    rows: [
      ["GST Treatment", "Registered Retail Business"],
      ["Default Tax Slabs", "5% / 12% / 18% / 28%"],
      ["Currency", "INR - Indian Rupee (₹)"],
      ["Invoice Format", "GST Compliant Tax Bill"],
    ],
  },
  invoices: {
    label: "INVOICES",
    title: "Print & Download Invoices",
    desc: "Generate clean customer bills in seconds and print or download ready-to-share tax invoices with one click.",
    points: [
      "Fast POS product picker with live stock check",
      "1-click Print / Save PDF & HTML Download",
      "Complete searchable transaction history",
    ],
    rows: [
      ["Invoice Number", "INV-2026-104 (Auto)"],
      ["Payment Modes", "UPI / Cash / Card"],
      ["Stock Deduction", "Instant & Automatic"],
      ["Export Options", "Print PDF & Download"],
    ],
  },
  alerts: {
    label: "STOCK ALERTS",
    title: "Smart Low Stock Alerts",
    desc: "Never lose a supermarket sale because an item ran out. Set custom minimum thresholds and get notified immediately.",
    points: [
      "Real-time low stock bell notifications in header",
      "One-click quick restock directly from Dashboard",
      "Color-coded stock status badges across inventory",
    ],
    rows: [
      ["Alert Trigger", "Qty <= Min Stock Level"],
      ["Quick Action", "+10 Instant Restock"],
      ["Category Filter", "Track Fast-Moving Items"],
      ["Live Sync", "Updates Across All Pages"],
    ],
  },
};

export default function GstShowcaseSection() {
  const [activeKey, setActiveKey] = useState("gst");
  const current = tabsData[activeKey];

  return (
    <section id="gst" className="gst-section">
      <h2 className="section-heading">What makes StockFlow GST Compliant</h2>

      <div className="gst-tabs-bar">
        {Object.entries(tabsData).map(([key, item]) => (
          <button
            key={key}
            onClick={() => setActiveKey(key)}
            className={`gst-tab ${activeKey === key ? "active" : ""}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="gst-content-grid">
        <div className="gst-visual-wrap">
          <div className="gst-blob" />
          <div className="gst-float-card">
            {current.rows.map(([label, val]) => (
              <div key={label} className="gst-field-row">
                <span>{label}</span>
                <div className="gst-field-val">{val}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="gst-info">
          <h3>{current.title}</h3>
          <p>{current.desc}</p>
          <ul className="gst-points">
            {current.points.map((pt) => (
              <li key={pt}>
                <CheckCircle2 size={18} color="#f59e0b" />
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}