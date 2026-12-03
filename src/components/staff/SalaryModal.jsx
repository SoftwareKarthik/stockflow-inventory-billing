import { useState } from "react";
import { X, IndianRupee } from "lucide-react";
import "../products/ProductModal.css";

export default function SalaryModal({ staff, onPay, onClose }) {
  const today = new Date().toISOString().split("T")[0];
  const [amount, setAmount] = useState(staff?.monthlySalary || "");
  const [paidDate, setPaidDate] = useState(today);
  const [paymentMode, setPaymentMode] = useState("Cash");
  const [note, setNote] = useState("");

  if (!staff) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onPay({
      staffId: staff.id,
      amount: Number(amount),
      paidDate,
      paymentMode,
      note: note.trim() || "Salary Payment",
    });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        <div className="modal-header">
          <h3 style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <IndianRupee size={18} color="#dc2626" />
            Pay Salary — {staff.name}
          </h3>
          <button type="button" onClick={onClose} className="close-btn"><X size={16} /></button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-grid-2">
            <div className="field-wrap">
              <label>Amount Paid (₹)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="1"
                required
              />
            </div>
            <div className="field-wrap">
              <label>Payment Date</label>
              <input
                type="date"
                value={paidDate}
                onChange={(e) => setPaidDate(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="field-wrap">
              <label>Payment Mode</label>
              <select value={paymentMode} onChange={(e) => setPaymentMode(e.target.value)}>
                <option value="Cash">Cash</option>
                <option value="UPI">UPI</option>
                <option value="Bank Transfer">Bank Transfer</option>
              </select>
            </div>
            <div className="field-wrap">
              <label>Note (Optional)</label>
              <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Monthly Salary / Advance"
              />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="cancel-btn">Cancel</button>
            <button type="submit" className="add-primary-btn">Record Payment</button>
          </div>
        </form>
      </div>
    </div>
  );
}