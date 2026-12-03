import { useState } from "react";
import { Plus } from "lucide-react";
import "./LowStockPanel.css";

export default function LowStockPanel({ products, onQuickRestock }) {
  const [qtyMap, setQtyMap] = useState({});
  const sorted = [...products].sort((a, b) => a.stock - b.stock).slice(0, 6);

  const handleAdd = (id) => {
    const qty = Number(qtyMap[id]);
    if (!qty || qty <= 0) return;
    onQuickRestock(id, qty);
    setQtyMap((prev) => ({ ...prev, [id]: "" }));
  };

  return (
    <div className="dash-card">
      <div className="dash-card-header">
        <h3 className="dash-card-title">Stock Alert & Quick Restock</h3>
        <span className="pill-select">Custom Qty</span>
      </div>

      <table className="tx-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Stock</th>
            <th style={{ textAlign: "right" }}>Add Stock</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((item) => {
            const isLow = item.stock <= item.minStock;
            return (
              <tr key={item.id}>
                <td style={{ fontWeight: 700 }}>{item.name}</td>
                <td>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "999px",
                      fontSize: "12px",
                      fontWeight: 800,
                      background: isLow ? "#fee2e2" : "#dcfce7",
                      color: isLow ? "#dc2626" : "#15803d",
                    }}
                  >
                    {item.stock}
                  </span>
                </td>
                <td style={{ textAlign: "right" }}>
                  <div className="restock-inline-form">
                    <input
                      type="number"
                      min="1"
                      placeholder="Qty"
                      value={qtyMap[item.id] || ""}
                      onChange={(e) =>
                        setQtyMap((prev) => ({ ...prev, [item.id]: e.target.value }))
                      }
                      className="restock-qty-input"
                    />
                    <button
                      type="button"
                      onClick={() => handleAdd(item.id)}
                      className="restock-add-btn"
                    >
                      <Plus size={12} /> Add
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}