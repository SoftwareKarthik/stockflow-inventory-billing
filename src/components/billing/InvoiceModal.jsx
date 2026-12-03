import { Printer, Download, X, Store, CheckCircle2 } from "lucide-react";
import "./InvoiceModal.css";

export default function InvoiceModal({ invoice, storeName, onClose }) {
  if (!invoice) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const itemsHtml = invoice.items
      ? invoice.items
          .map(
            (i) =>
              `<tr><td>${i.name}</td><td>${i.qty}</td><td>₹${i.price}</td><td>${i.gst}%</td><td>₹${i.price * i.qty}</td></tr>`
          )
          .join("")
      : `<tr><td>Assorted Store Items (${invoice.itemsCount})</td><td>${invoice.itemsCount}</td><td>-</td><td>Incl.</td><td>₹${invoice.total}</td></tr>`;

    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${invoice.id}</title>
      <style>body{font-family:Arial,sans-serif;padding:30px;color:#0f172a}table{width:100%;border-collapse:collapse;margin:18px 0}th,td{border:1px solid #cbd5e1;padding:8px;text-align:left}h2{color:#dc2626;margin:0}</style>
      </head><body>
      <h2>${storeName.toUpperCase()} - TAX INVOICE</h2>
      <p><strong>Invoice ID:</strong> ${invoice.id} | <strong>Date:</strong> ${invoice.date}</p>
      <p><strong>Customer:</strong> ${invoice.customer} | <strong>Payment:</strong> ${invoice.paymentMode} (Ref: ${invoice.paymentId || "-"})</p>
      <table><thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>GST</th><th>Amount</th></tr></thead><tbody>${itemsHtml}</tbody></table>
      <p><strong>Discount:</strong> ₹${invoice.discountAmount || 0} | <strong>GST:</strong> ₹${invoice.gstAmount || 0}</p>
      <h3>Grand Total: ₹${invoice.total.toLocaleString("en-IN")}</h3>
      </body></html>`;

    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${invoice.id}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="modal-backdrop">
      <div className="invoice-box">
        <div className="modal-header">
          <h3>GST Tax Invoice Receipt</h3>
          <button onClick={onClose} className="close-btn"><X size={16} /></button>
        </div>

        <div className="invoice-sheet">
          <div className="inv-banner">
            <div className="inv-store-wrap">
              <div className="inv-store-icon"><Store size={22} /></div>
              <div>
                <p className="inv-store-name">{storeName}</p>
                <p className="inv-store-sub">GST Compliant Retail Tax Invoice</p>
              </div>
            </div>
            <div className="inv-badge-col">
              <span className="inv-tag-pill">TAX INVOICE</span>
              <p className="inv-id-text">{invoice.id}</p>
              <p className="inv-date-text">{invoice.date}</p>
            </div>
          </div>

          <div className="inv-info-grid">
            <div className="inv-info-box">
              <p className="inv-info-label">Billed To</p>
              <p><strong>{invoice.customer}</strong></p>
              {invoice.phone && invoice.phone !== "-" && (
                <p style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>Phone: {invoice.phone}</p>
              )}
            </div>
            <div className="inv-info-box">
              <p className="inv-info-label">Payment Details</p>
              <p>Mode: <strong>{invoice.paymentMode}</strong></p>
              {invoice.paymentId && invoice.paymentId !== "-" && (
                <p style={{ fontSize: "11.5px", color: "#64748b", fontFamily: "monospace", marginTop: "2px" }}>
                  Ref: {invoice.paymentId}
                </p>
              )}
              <span className="inv-paid-stamp">
                <CheckCircle2 size={13} /> PAID IN FULL
              </span>
            </div>
          </div>

          <table className="inv-table">
            <thead>
              <tr>
                <th>Item Description</th>
                <th>Qty</th>
                <th>Rate</th>
                <th>GST</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items ? (
                invoice.items.map((item) => (
                  <tr key={item.id}>
                    <td><strong>{item.name}</strong></td>
                    <td>{item.qty}</td>
                    <td>₹{item.price}</td>
                    <td>{item.gst}%</td>
                    <td><strong>₹{(item.price * item.qty).toLocaleString("en-IN")}</strong></td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td><strong>Billed Items ({invoice.itemsCount})</strong></td>
                  <td>{invoice.itemsCount}</td>
                  <td>-</td>
                  <td>Incl.</td>
                  <td><strong>₹{invoice.total.toLocaleString("en-IN")}</strong></td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="inv-totals-wrap">
            <p className="inv-thankyou">
              Thank you for shopping at <strong>{storeName}</strong>! This is a computer-generated GST invoice.
            </p>
            <div className="inv-totals-box">
              {invoice.subtotal !== undefined && (
                <div className="inv-totals-row">
                  <span>Subtotal</span>
                  <span>₹{invoice.subtotal.toLocaleString("en-IN")}</span>
                </div>
              )}
              {invoice.discountAmount > 0 && (
                <div className="inv-totals-row">
                  <span>Discount ({invoice.discountPct}%)</span>
                  <span style={{ color: "#059669", fontWeight: 700 }}>- ₹{invoice.discountAmount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="inv-totals-row">
                <span>Total GST</span>
                <span>₹{(invoice.gstAmount || 0).toLocaleString("en-IN")}</span>
              </div>
              <div className="inv-grand-bar">
                <span>Grand Total</span>
                <span>₹{invoice.total.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="inv-actions">
          <button onClick={handleDownload} className="nav-signin-btn" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
            <Download size={15} /> Download Invoice
          </button>
          <button onClick={handlePrint} className="add-primary-btn" style={{ padding: "10px 20px", display: "inline-flex", alignItems: "center", gap: "7px" }}>
            <Printer size={15} /> Print / Save PDF
          </button>
        </div>
      </div>
    </div>
  );
}