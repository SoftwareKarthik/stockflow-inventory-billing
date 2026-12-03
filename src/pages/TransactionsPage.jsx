import { useState } from "react";
import { Search, Eye } from "lucide-react";
import InvoiceModal from "../components/billing/InvoiceModal";
import "./TransactionsPage.css";

export default function TransactionsPage({ transactions, storeName }) {
  const [search, setSearch] = useState("");
  const [modeFilter, setModeFilter] = useState("All");
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const filtered = transactions.filter((tx) => {
    const matchText =
      tx.id.toLowerCase().includes(search.toLowerCase()) ||
      tx.customer.toLowerCase().includes(search.toLowerCase());
    const matchMode = modeFilter === "All" || tx.paymentMode === modeFilter;
    return matchText && matchMode;
  });

  const totalRevenue = filtered.reduce((sum, tx) => sum + tx.total, 0);
  const totalGst = filtered.reduce((sum, tx) => sum + (tx.gstAmount || 0), 0);

  return (
    <div className="transactions-page">
      {/* 3D Warm Header + Live Revenue & GST Summary Chips */}
      <div className="tx-hero-banner">
        <div>
          <h2>Transaction History</h2>
          <p>Review past customer invoices, GST collected, and reprint receipts anytime.</p>
        </div>

        <div className="tx-stats-row">
          <div className="tx-stat-chip">
            <span>Total Bills</span>
            <strong>{filtered.length}</strong>
          </div>
          <div className="tx-stat-chip">
            <span>Total Revenue</span>
            <strong style={{ color: "#059669" }}>₹{totalRevenue.toLocaleString("en-IN")}</strong>
          </div>
          <div className="tx-stat-chip">
            <span>GST Collected</span>
            <strong style={{ color: "#dc2626" }}>₹{totalGst.toLocaleString("en-IN")}</strong>
          </div>
        </div>
      </div>

      {/* Aligned 3D Search + Payment Mode Pills */}
      <div className="tx-filter-bar">
        <div className="search-box" style={{ flex: 1, maxWidth: "360px" }}>
          <Search size={15} className="search-icon" />
          <input
            type="text"
            placeholder="Search Invoice ID or Customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="tx-mode-pills">
          {["All", "UPI", "Cash", "Card"].map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setModeFilter(mode)}
              className={`cat-filter-pill ${modeFilter === mode ? "active" : ""}`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* 3D Transactions Table */}
      <div className="table-card">
        <table className="prod-table">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Items</th>
              <th>GST</th>
              <th>Payment</th>
              <th>Total</th>
              <th>Invoice</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((tx) => (
              <tr key={tx.id}>
                <td><span className="sku-badge">{tx.id}</span></td>
                <td><strong>{tx.customer}</strong></td>
                <td>{tx.date}</td>
                <td>{tx.itemsCount}</td>
                <td>₹{(tx.gstAmount || 0).toLocaleString("en-IN")}</td>
                <td><span className="status-pill status-ok">{tx.paymentMode}</span></td>
                <td><strong>₹{tx.total.toLocaleString("en-IN")}</strong></td>
                <td>
                  <button
                    type="button"
                    className="tx-view-btn"
                    onClick={() => setSelectedInvoice(tx)}
                  >
                    <Eye size={14} /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <InvoiceModal
        invoice={selectedInvoice}
        storeName={storeName}
        onClose={() => setSelectedInvoice(null)}
      />
    </div>
  );
}