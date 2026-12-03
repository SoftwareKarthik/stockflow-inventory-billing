import { useState } from "react";
import "./SalesBarChart.css";

export default function SalesBarChart({ transactions = [] }) {
  const [count, setCount] = useState(7);
  const [unit, setUnit] = useState("days"); // "days" | "months" | "years"

  const safeCount = Math.max(1, Number(count) || 1);
  const now = new Date();

  const buildDynamicBuckets = () => {
    // 1. DAYS MODE
    if (unit === "days") {
      if (safeCount === 1) {
        const labels = ["12-4a", "4-8a", "8-12p", "12-4p", "4-8p", "8-12a"];
        const buckets = labels.map((label, idx) => ({ key: idx, label, sales: 0, gst: 0 }));
        transactions.forEach((tx) => {
          const d = new Date(tx.createdAt);
          if (d.toDateString() === now.toDateString()) {
            const slot = Math.floor(d.getHours() / 4);
            buckets[slot].sales += Number(tx.total || 0);
            buckets[slot].gst += Number(tx.gstAmount || 0);
          }
        });
        return buckets;
      }

      if (safeCount <= 10) {
        const buckets = Array.from({ length: safeCount }, (_, i) => {
          const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (safeCount - 1 - i));
          return {
            key: d.toDateString(),
            label: d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" }),
            sales: 0,
            gst: 0,
          };
        });
        transactions.forEach((tx) => {
          const key = new Date(tx.createdAt).toDateString();
          const slot = buckets.find((b) => b.key === key);
          if (slot) {
            slot.sales += Number(tx.total || 0);
            slot.gst += Number(tx.gstAmount || 0);
          }
        });
        return buckets;
      }

      // If > 10 days (e.g. 15, 30, 90 days), auto-group cleanly into 6 equal ranges
      const totalMs = safeCount * 24 * 60 * 60 * 1000;
      const startMs = now.getTime() - totalMs;
      const stepMs = totalMs / 6;
      const buckets = Array.from({ length: 6 }, (_, i) => {
        const slotStart = new Date(startMs + i * stepMs);
        return {
          key: i,
          start: startMs + i * stepMs,
          end: startMs + (i + 1) * stepMs,
          label: slotStart.toLocaleDateString("en-IN", { day: "2-digit", month: "short" }),
          sales: 0,
          gst: 0,
        };
      });
      transactions.forEach((tx) => {
        const t = new Date(tx.createdAt).getTime();
        const slot = buckets.find((b) => t >= b.start && t <= b.end);
        if (slot) {
          slot.sales += Number(tx.total || 0);
          slot.gst += Number(tx.gstAmount || 0);
        }
      });
      return buckets;
    }

    // 2. MONTHS MODE
    if (unit === "months") {
      const barCount = Math.min(safeCount, 12);
      const buckets = Array.from({ length: barCount }, (_, i) => {
        const d = new Date(now.getFullYear(), now.getMonth() - (barCount - 1 - i), 1);
        return {
          key: `${d.getFullYear()}-${d.getMonth()}`,
          label: d.toLocaleDateString("en-IN", { month: "short", year: "2-digit" }),
          sales: 0,
          gst: 0,
        };
      });
      transactions.forEach((tx) => {
        const d = new Date(tx.createdAt);
        const key = `${d.getFullYear()}-${d.getMonth()}`;
        const slot = buckets.find((b) => b.key === key);
        if (slot) {
          slot.sales += Number(tx.total || 0);
          slot.gst += Number(tx.gstAmount || 0);
        }
      });
      return buckets;
    }

    // 3. YEARS MODE
    const barCount = Math.min(safeCount, 10);
    const buckets = Array.from({ length: barCount }, (_, i) => {
      const yr = now.getFullYear() - (barCount - 1 - i);
      return { key: yr, label: String(yr), sales: 0, gst: 0 };
    });
    transactions.forEach((tx) => {
      const yr = new Date(tx.createdAt).getFullYear();
      const slot = buckets.find((b) => b.key === yr);
      if (slot) {
        slot.sales += Number(tx.total || 0);
        slot.gst += Number(tx.gstAmount || 0);
      }
    });
    return buckets;
  };

  const buckets = buildDynamicBuckets();
  const maxVal = Math.max(...buckets.map((b) => b.sales), 1);

  return (
    <div className="dash-card">
      <div className="dash-card-header" style={{ flexWrap: "wrap", gap: "10px" }}>
        <h3 className="dash-card-title">Sales & GST Overview</h3>

        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Last</span>
          <input
            type="number"
            min="1"
            max="365"
            value={count}
            onChange={(e) => setCount(e.target.value)}
            className="pill-select"
            style={{ width: "58px", textAlign: "center", outline: "none", fontFamily: "inherit" }}
          />
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            className="pill-select"
            style={{ cursor: "pointer", outline: "none", fontFamily: "inherit" }}
          >
            <option value="days">Day(s)</option>
            <option value="months">Month(s)</option>
            <option value="years">Year(s)</option>
          </select>
        </div>
      </div>

      <div className="bar-chart-area">
        {buckets.map((b) => {
          const salesPct = b.sales > 0 ? Math.max(10, Math.round((b.sales / maxVal) * 100)) : 4;
          const gstPct = b.gst > 0 ? Math.max(8, Math.round((b.gst / maxVal) * 100)) : 4;

          return (
            <div key={b.key} className="bar-group">
              <div className="bars-pair">
                <div className="bar-track" title={`${b.label} Sales: ₹${b.sales.toLocaleString("en-IN")}`}>
                  <div className="bar-fill-sales" style={{ height: `${salesPct}%` }} />
                </div>
                <div
                  className="bar-fill-purchase"
                  style={{ height: `${gstPct}%` }}
                  title={`${b.label} GST: ₹${b.gst.toLocaleString("en-IN")}`}
                />
              </div>
              <span className="bar-month">{b.label}</span>
            </div>
          );
        })}
      </div>

      <div className="chart-legend">
        <span className="legend-item">
          <span className="legend-dot" style={{ background: "#f43f5e" }} /> Total Sales
        </span>
        <span className="legend-item">
          <span className="legend-dot" style={{ background: "#6366f1" }} /> GST Collected
        </span>
      </div>
    </div>
  );
}