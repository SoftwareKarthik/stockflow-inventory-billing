import { ReceiptText } from "lucide-react";
import "./RecentTransactionsCard.css";

export default function RecentTransactionsCard({ transactions }) {
  return (
    <div className="dash-card">
      <div className="dash-card-header">
        <h3 className="dash-card-title" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <ReceiptText size={18} color="#dc2626" />
          Recent Customer Bills
        </h3>
        <span className="pill-select">Sales Invoice</span>
      </div>

      <table className="tx-table">
        <thead>
          <tr>
            <th>Invoice ID</th>
            <th>Customer</th>
            <th>Date</th>
            <th>Mode</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {transactions.slice(0, 5).map((tx) => (
            <tr key={tx.id}>
              <td className="tx-id" style={{ color: "#dc2626" }}>{tx.id}</td>
              <td><strong>{tx.customer}</strong></td>
              <td>{tx.date}</td>
              <td><span className="tx-mode">{tx.paymentMode}</span></td>
              <td><strong>₹{tx.total.toLocaleString("en-IN")}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}