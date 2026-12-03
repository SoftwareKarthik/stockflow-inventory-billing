import "./PaymentsLineChart.css";

export default function PaymentsLineChart({ transactions = [] }) {
  const recent = [...transactions].slice(0, 8).reverse();

  if (recent.length === 0) {
    return (
      <div className="dash-card">
        <div className="dash-card-header">
          <h3 className="dash-card-title">Billing & GST Trend</h3>
          <span className="pill-select">Live</span>
        </div>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: "13.5px", padding: "65px 16px" }}>
          Generate your first customer bill to see live revenue & GST trend lines.
        </p>
      </div>
    );
  }

  const maxVal = Math.max(...recent.map((tx) => tx.total), 1);
  const step = recent.length > 1 ? 480 / (recent.length - 1) : 0;

  const getY = (val) => 165 - (val / maxVal) * 130;

  const totalPoints = recent.map((tx, i) => `${25 + i * step},${getY(tx.total)}`).join(" ");
  const gstPoints = recent.map((tx, i) => `${25 + i * step},${getY(tx.gstAmount || 0)}`).join(" ");

  return (
    <div className="dash-card">
      <div className="dash-card-header">
        <h3 className="dash-card-title">Billing & GST Trend</h3>
        <span className="pill-select">Last {recent.length} Bills</span>
      </div>

      <svg viewBox="0 0 540 185" className="line-svg">
        {[35, 78, 121, 165].map((y) => (
          <line key={y} x1="15" y1={y} x2="525" y2={y} stroke="#f1f5f9" strokeWidth="1" />
        ))}
        {recent.length > 1 && (
          <>
            <polyline fill="none" stroke="#6366f1" strokeWidth="2.5" points={totalPoints} />
            <polyline fill="none" stroke="#f43f5e" strokeWidth="2.5" points={gstPoints} />
          </>
        )}
        {recent.map((tx, i) => (
          <g key={tx.id}>
            <circle cx={25 + i * step} cy={getY(tx.total)} r="4.5" fill="#fff" stroke="#6366f1" strokeWidth="2.5">
              <title>{`${tx.id}: ₹${tx.total}`}</title>
            </circle>
            <circle cx={25 + i * step} cy={getY(tx.gstAmount || 0)} r="4.5" fill="#fff" stroke="#f43f5e" strokeWidth="2.5">
              <title>{`${tx.id} GST: ₹${tx.gstAmount || 0}`}</title>
            </circle>
          </g>
        ))}
      </svg>

      <div className="chart-legend">
        <span className="legend-item">
          <span className="legend-dot" style={{ background: "#6366f1" }} /> Bill Total (₹)
        </span>
        <span className="legend-item">
          <span className="legend-dot" style={{ background: "#f43f5e" }} /> GST Collected (₹)
        </span>
      </div>
    </div>
  );
}