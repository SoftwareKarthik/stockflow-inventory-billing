import { useState } from "react";
import "./StockHistoryCard.css";

export default function StockHistoryCard({ products = [], transactions = [] }) {
  const [count, setCount] = useState(7);
  const [unit, setUnit] = useState("days"); // "days" | "months" | "years"

  const safeCount = Math.max(1, Number(count) || 1);
  const now = new Date();

  const startDate = new Date(now);
  if (unit === "days") startDate.setDate(now.getDate() - safeCount);
  if (unit === "months") startDate.setMonth(now.getMonth() - safeCount);
  if (unit === "years") startDate.setFullYear(now.getFullYear() - safeCount);

  const filteredTx = transactions.filter((tx) => {
    const d = new Date(tx.createdAt);
    return d >= startDate;
  });

  const itemsSold = filteredTx.reduce((sum, tx) => sum + Number(tx.itemsCount || 0), 0);
  const periodRevenue = filteredTx.reduce((sum, tx) => sum + Number(tx.total || 0), 0);
  const totalUnits = products.reduce((sum, p) => sum + Number(p.stock || 0), 0);
  const lowCount = products.filter((p) => p.stock <= p.minStock).length;

  const tiles = [
    { label: "Items Sold", value: itemsSold, tag: "Units", color: "#059669" },
    { label: "Invoices Generated", value: filteredTx.length, tag: "Bills", color: "#2563eb" },
    { label: "Period Revenue", value: `₹${periodRevenue.toLocaleString("en-IN")}`, tag: "Sales", color: "#059669" },
    { label: "Current Stock / Low", value: `${totalUnits} / ${lowCount}`, tag: lowCount > 0 ? "Alert" : "Healthy", color: lowCount > 0 ? "#dc2626" : "#059669" },
  ];

  return (
    <div className="dash-card">
      <div className="dash-card-header" style={{ flexWrap: "wrap", gap: "8px" }}>
        <h3 className="dash-card-title">Stock & Sales History</h3>

        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Last</span>
          <input
            type="number"
            min="1"
            max="365"
            value={count}
            onChange={(e) => setCount(e.target.value)}
            className="pill-select"
            style={{ width: "56px", textAlign: "center", outline: "none", fontFamily: "inherit" }}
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

      <div className="history-stack">
        {tiles.map((tile) => (
          <div key={tile.label} className="history-tile">
            <div>
              <p className="history-label">{tile.label}</p>
              <p className="history-val">{tile.value}</p>
            </div>
            <span style={{ fontSize: "12px", fontWeight: 800, color: tile.color }}>
              {tile.tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}