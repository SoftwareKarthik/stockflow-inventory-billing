import "./CategoryPieChart.css";

const COLORS = ["#a3e635", "#fb7185", "#38bdf8", "#818cf8", "#c084fc"];

export default function CategoryPieChart({ products }) {
  const counts = {};
  products.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + p.stock;
  });

  const entries = Object.entries(counts);
  const total = entries.reduce((sum, [, val]) => sum + val, 0) || 1;

  let current = 0;
  const gradientStops = entries.map(([, val], idx) => {
    const start = current;
    const pct = (val / total) * 100;
    current += pct;
    return `${COLORS[idx % COLORS.length]} ${start.toFixed(1)}% ${current.toFixed(1)}%`;
  });

  return (
    <div className="dash-card">
      <div className="dash-card-header">
        <h3 className="dash-card-title">Category Stock</h3>
      </div>

      <div className="pie-wrapper">
        <div
          className="pie-circle"
          style={{
            background: entries.length
              ? `conic-gradient(${gradientStops.join(", ")})`
              : "#e2e8f0",
          }}
        />
        <div className="pie-legend">
          {entries.map(([cat, val], idx) => (
            <span key={cat} className="pie-legend-item">
              <span
                className="pie-dot"
                style={{ background: COLORS[idx % COLORS.length] }}
              />
              {cat} ({Math.round((val / total) * 100)}%)
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}