import { useState } from "react";
import { X } from "lucide-react";
import "../products/ProductModal.css";

export default function StaffModal({ onSave, onClose }) {
  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState({
    name: "",
    phone: "",
    role: "Helper",
    monthlySalary: "",
    joiningDate: today,
    pin: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.pin.trim().length < 4) {
      alert("Please enter a 4-digit PIN for staff login.");
      return;
    }
    onSave({
      name: form.name.trim(),
      phone: form.phone.trim(),
      role: form.role,
      monthlySalary: Number(form.monthlySalary),
      joiningDate: form.joiningDate,
      pin: form.pin.trim(),
    });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        <div className="modal-header">
          <h3>Add Staff Member</h3>
          <button type="button" onClick={onClose} className="close-btn"><X size={16} /></button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-grid-2">
            <div className="field-wrap">
              <label>Staff Name</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Raju" required />
            </div>
            <div className="field-wrap">
              <label>Role</label>
              <select name="role" value={form.role} onChange={handleChange}>
                <option value="Helper">Helper</option>
                <option value="Cashier">Cashier</option>
                <option value="Sales">Sales</option>
                <option value="Stock Manager">Stock Manager</option>
                <option value="Delivery">Delivery</option>
              </select>
            </div>
          </div>

          <div className="form-grid-2">
            <div className="field-wrap">
              <label>Phone Number (For Login)</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="e.g. 9876543210"
                required
              />
            </div>
            <div className="field-wrap">
              <label>4-Digit Login PIN</label>
              <input
                type="text"
                maxLength={6}
                name="pin"
                value={form.pin}
                onChange={(e) => setForm({ ...form, pin: e.target.value.replace(/\D/g, "") })}
                placeholder="e.g. 1234"
                required
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="field-wrap">
              <label>Monthly Salary (₹)</label>
              <input
                type="number"
                name="monthlySalary"
                value={form.monthlySalary}
                onChange={handleChange}
                placeholder="e.g. 10000"
                min="0"
                required
              />
            </div>
            <div className="field-wrap">
              <label>Joining Date</label>
              <input
                type="date"
                name="joiningDate"
                value={form.joiningDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="cancel-btn">Cancel</button>
            <button type="submit" className="add-primary-btn">Add Staff</button>
          </div>
        </form>
      </div>
    </div>
  );
}