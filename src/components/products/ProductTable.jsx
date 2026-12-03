import { Minus, Plus, Pencil, Trash2 } from "lucide-react";
import "./ProductTable.css";

export default function ProductTable({ products, onUpdateQty, onEdit, onDelete }) {
  if (products.length === 0) {
    return (
      <div className="table-card" style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>
        No products match your search. Click <strong>Add Product</strong> to create one.
      </div>
    );
  }

  return (
    <div className="table-card">
      <table className="prod-table">
        <thead>
          <tr>
            <th>SKU</th>
            <th>Product Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>GST</th>
            <th>Quantity</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => {
            const isLow = p.stock <= p.minStock;
            return (
              <tr key={p.id}>
                <td><span className="sku-badge">{p.sku}</span></td>
                <td><strong>{p.name}</strong></td>
                <td><span className="cat-pill">{p.category}</span></td>
                <td>₹{p.price.toLocaleString("en-IN")}</td>
                <td>{p.gst}%</td>
                <td>
                  <div className="qty-control">
                    <button
                      className="qty-btn"
                      onClick={() => onUpdateQty(p.id, -1)}
                      title="Decrease quantity"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="qty-num">{p.stock}</span>
                    <button
                      className="qty-btn"
                      onClick={() => onUpdateQty(p.id, 1)}
                      title="Increase quantity"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </td>
                <td>
                  <span className={`status-pill ${isLow ? "status-low" : "status-ok"}`}>
                    {isLow ? "Low Stock" : "In Stock"}
                  </span>
                </td>
                <td>
                  <div className="action-btns">
                    <button className="icon-action edit-btn" onClick={() => onEdit(p)} title="Edit">
                      <Pencil size={14} />
                    </button>
                    <button className="icon-action del-btn" onClick={() => onDelete(p.id)} title="Delete">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}