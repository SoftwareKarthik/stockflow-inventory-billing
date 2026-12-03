import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { X, CheckCircle2, Smartphone, CreditCard } from "lucide-react";
import "./PaymentModal.css";

export default function PaymentModal({ pendingBill, storeName, onConfirmPayment, onClose }) {
  const [upiId, setUpiId] = useState(
    () => localStorage.getItem("stockflow_store_upi") || "merchant@upi"
  );
  const [txnRef, setTxnRef] = useState("");
  const [cardLast4, setCardLast4] = useState("");
  const [cardNetwork, setCardNetwork] = useState("Visa");

  if (!pendingBill) return null;

  const isUpi = pendingBill.paymentMode === "UPI";

  // Real NPCI UPI Deep-Link QR (PhonePe / GPay / Paytm auto-fills exact amount!)
  const upiUri = `upi://pay?pa=${encodeURIComponent(upiId.trim())}&pn=${encodeURIComponent(
    storeName
  )}&am=${pendingBill.total}&cu=INR&tn=${encodeURIComponent(
    `Bill for ${pendingBill.customer}`
  )}`;

  const handleUpiChange = (val) => {
    setUpiId(val);
    localStorage.setItem("stockflow_store_upi", val);
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    const generatedRef = isUpi
      ? txnRef.trim() || `UPI-${Date.now().toString().slice(-6)}`
      : `${cardNetwork.toUpperCase()}-${cardLast4 || "XXXX"}-${Date.now().toString().slice(-4)}`;

    onConfirmPayment(generatedRef);
  };

  return (
    <div className="modal-backdrop">
      <div className="pay-modal-box">
        <div className="modal-header">
          <h3 style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {isUpi ? <Smartphone size={18} color="#dc2626" /> : <CreditCard size={18} color="#dc2626" />}
            {isUpi ? "Scan & Pay via UPI" : "Card POS Terminal"}
          </h3>
          <button type="button" onClick={onClose} className="close-btn"><X size={16} /></button>
        </div>

        <div className="pay-amount-banner">
          <div>
            <span>Payable Amount ({pendingBill.customer})</span>
            <p style={{ fontSize: "11px", color: "#94a3b8", marginTop: "2px" }}>
              Incl. GST ₹{pendingBill.gstAmount}
            </p>
          </div>
          <strong>₹{pendingBill.total.toLocaleString("en-IN")}</strong>
        </div>

        <form onSubmit={handleConfirm}>
          {isUpi ? (
            <>
              <div className="field-wrap" style={{ marginBottom: "14px" }}>
                <label>Store UPI ID (Saved Automatically)</label>
                <input
                  value={upiId}
                  onChange={(e) => handleUpiChange(e.target.value)}
                  placeholder="e.g. yourshop@ybl or 9876543210@okaxis"
                  required
                />
              </div>

              <div className="upi-qr-card">
                <div className="upi-qr-frame">
                  <QRCodeSVG value={upiUri} size={168} level="M" />
                </div>
                <p style={{ fontSize: "12px", color: "#475569", fontWeight: 600 }}>
                  Customer scans with any UPI app to pay exact ₹{pendingBill.total}
                </p>
                <div className="upi-apps-strip">
                  <span>PhonePe</span>
                  <span>Google Pay</span>
                  <span>Paytm</span>
                  <span>BHIM</span>
                </div>
              </div>

              <div className="field-wrap" style={{ marginBottom: "16px" }}>
                <label>UTR / Reference No. (Optional)</label>
                <input
                  value={txnRef}
                  onChange={(e) => setTxnRef(e.target.value)}
                  placeholder="Auto-generated if left blank"
                />
              </div>
            </>
          ) : (
            <div className="card-form-stack">
              <div className="field-wrap">
                <label>Card Network</label>
                <select value={cardNetwork} onChange={(e) => setCardNetwork(e.target.value)}>
                  <option value="Visa">Visa</option>
                  <option value="Mastercard">Mastercard</option>
                  <option value="RuPay">RuPay</option>
                </select>
              </div>
              <div className="field-wrap">
                <label>Card Last 4 Digits (from POS Machine)</label>
                <input
                  maxLength={4}
                  value={cardLast4}
                  onChange={(e) => setCardLast4(e.target.value.replace(/\D/g, ""))}
                  placeholder="e.g. 4242"
                  required
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="add-primary-btn"
            style={{ width: "100%", padding: "13px", fontSize: "14.5px" }}
          >
            <CheckCircle2 size={17} />
            Confirm Payment & Print Invoice
          </button>
        </form>
      </div>
    </div>
  );
}