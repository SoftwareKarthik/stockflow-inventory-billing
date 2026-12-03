import { Minus, Plus, Trash2, ReceiptText, Smartphone, Banknote, CreditCard } from "lucide-react";
import "./BillCartSummary.css";

export default function BillCartSummary({
  cart,
  customer,
  setCustomer,
  phone,
  setPhone,
  discountPct,
  setDiscountPct,
  paymentMode,
  setPaymentMode,
  onChangeQty,
  onRemoveItem,
  onGenerateBill,
}) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountAmount = (subtotal * Number(discountPct || 0)) / 100;
  const gstAmount = cart.reduce((sum, item) => {
    const lineTotal = item.price * item.qty;
    const discountedLine = lineTotal * (1 - Number(discountPct || 0) / 100);
    return sum + (discountedLine * item.gst) / 100;
  }, 0);
  const grandTotal = Math.round(subtotal - discountAmount + gstAmount);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    onGenerateBill({
      customer: customer.trim() || "Walk-in Customer",
      phone: phone.trim() || "-",
      paymentMode,
      items: cart,
      itemsCount: cart.reduce((s, i) => s + i.qty, 0),
      subtotal: Math.round(subtotal),
      discountPct: Number(discountPct || 0),
      discountAmount: Math.round(discountAmount),
      gstAmount: Math.round(gstAmount),
      total: grandTotal,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bill-card">
      <div className="bill-header-strip">
        <h3>POS Billing Counter</h3>
        <span className="bill-count-pill">
          {cart.reduce((s, i) => s + i.qty, 0)} Items
        </span>
      </div>

      <div className="bill-inputs">
        <div className="field-wrap">
          <label>Customer Name</label>
          <input value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder="e.g. Suresh Babu" required />
        </div>
        <div className="field-wrap">
          <label>Phone Number</label>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="9876543210" />
        </div>
      </div>

      <div className="bill-cart-list">
        {cart.length === 0 ? (
          <p style={{ textAlign: "center", color: "#94a3b8", fontSize: "13px", padding: "18px 0" }}>
            Select products from the left catalog to start billing.
          </p>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="cart-row">
              <div>
                <strong style={{ display: "block", color: "#0b1b3b" }}>{item.name}</strong>
                <span style={{ fontSize: "11.5px", color: "#64748b" }}>
                  ₹{item.price} × {item.qty} = <strong>₹{(item.price * item.qty).toLocaleString("en-IN")}</strong> (GST {item.gst}%)
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div className="qty-control">
                  <button type="button" className="qty-btn" onClick={() => onChangeQty(item.id, -1)}>
                    <Minus size={12} />
                  </button>
                  <span className="qty-num">{item.qty}</span>
                  <button type="button" className="qty-btn" onClick={() => onChangeQty(item.id, 1)}>
                    <Plus size={12} />
                  </button>
                </div>
                <button type="button" className="icon-action del-btn" onClick={() => onRemoveItem(item.id)}>
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="field-wrap">
        <label>Quick Discount (%)</label>
        <div className="pill-selector-row">
          {[0, 5, 10, 15].map((pct) => (
            <button
              key={pct}
              type="button"
              onClick={() => setDiscountPct(pct)}
              className={`pos-pill ${Number(discountPct) === pct ? "active" : ""}`}
            >
              {pct}%
            </button>
          ))}
        </div>
      </div>

      <div className="field-wrap">
        <label>Payment Method</label>
        <div className="mode-selector-row">
          <button type="button" onClick={() => setPaymentMode("UPI")} className={`pos-pill ${paymentMode === "UPI" ? "active" : ""}`}>
            <Smartphone size={14} /> UPI
          </button>
          <button type="button" onClick={() => setPaymentMode("Cash")} className={`pos-pill ${paymentMode === "Cash" ? "active" : ""}`}>
            <Banknote size={14} /> Cash
          </button>
          <button type="button" onClick={() => setPaymentMode("Card")} className={`pos-pill ${paymentMode === "Card" ? "active" : ""}`}>
            <CreditCard size={14} /> Card
          </button>
        </div>
      </div>

      <div className="summary-box">
        <div className="summary-line">
          <span>Subtotal</span>
          <span>₹{Math.round(subtotal).toLocaleString("en-IN")}</span>
        </div>
        <div className="summary-line">
          <span>Discount ({discountPct || 0}%)</span>
          <span style={{ color: "#34d399" }}>- ₹{Math.round(discountAmount).toLocaleString("en-IN")}</span>
        </div>
        <div className="summary-line">
          <span>Total GST</span>
          <span>+ ₹{Math.round(gstAmount).toLocaleString("en-IN")}</span>
        </div>
        <div className="summary-total">
          <span>Payable Total</span>
          <span>₹{grandTotal.toLocaleString("en-IN")}</span>
        </div>
      </div>

      <button
        type="submit"
        disabled={cart.length === 0}
        className="add-primary-btn"
        style={{ width: "100%", justifyContent: "center", padding: "14px", fontSize: "15px" }}
      >
        <ReceiptText size={18} />
        Generate GST Invoice
      </button>
    </form>
  );
}