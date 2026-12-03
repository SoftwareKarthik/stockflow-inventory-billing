import { useState } from "react";
import { X } from "lucide-react";
import "./ProductModal.css";

export default function ProductModal({ editingProduct, categories, onSave, onClose }) {
  const [form, setForm] = useState(
    editingProduct || {
      sku: "",
      name: "",
      category: categories[0] || "",
      price: "",
      gst: 18,
      stock: "",
      minStock: 10,
    }
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      id: editingProduct ? editingProduct.id : undefined,
      category: form.category.trim() || "General",
      price: Number(form.price),
      gst: Number(form.gst),
      stock: Number(form.stock),
      minStock: Number(form.minStock),
    });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        <div className="modal-header">
          <h3>{editingProduct ? "Edit Product" : "Add New Product"}</h3>
          <button onClick={onClose} className="close-btn"><X size={16} /></button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-grid-2">
            <div className="field-wrap">
              <label>SKU Code</label>
              <input name="sku" value={form.sku} onChange={handleChange} placeholder="e.g. EL-101" required />
            </div>
            <div className="field-wrap">
              <label>Category (Select or Type New)</label>
              <input
                name="category"
                list="store-category-list"
                value={form.category}
                onChange={handleChange}
                placeholder="e.g. Electronics, Groceries"
                required
              />
              <datalist id="store-category-list">
                {categories.map((cat) => (
                  <option key={cat} value={cat} />
                ))}
              </datalist>
            </div>
          </div>

          <div className="field-wrap">
            <label>Product Name</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Bluetooth Keyboard" required />
          </div>

          <div className="form-grid-2">
            <div className="field-wrap">
              <label>Price (₹)</label>
              <input type="number" name="price" value={form.price} onChange={handleChange} min="1" required />
            </div>
            <div className="field-wrap">
              <label>GST Rate (%)</label>
              <select name="gst" value={form.gst} onChange={handleChange}>
                <option value={0}>0% (Exempt)</option>
                <option value={5}>5%</option>
                <option value={12}>12%</option>
                <option value={18}>18%</option>
                <option value={28}>28%</option>
              </select>
            </div>
          </div>

          <div className="form-grid-2">
            <div className="field-wrap">
              <label>Opening Stock Qty</label>
              <input type="number" name="stock" value={form.stock} onChange={handleChange} min="0" required />
            </div>
            <div className="field-wrap">
              <label>Min Stock Alert Level</label>
              <input type="number" name="minStock" value={form.minStock} onChange={handleChange} min="1" required />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="cancel-btn">Cancel</button>
            <button type="submit" className="add-primary-btn">
              {editingProduct ? "Save Changes" : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}