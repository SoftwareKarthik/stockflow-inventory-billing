import { useState } from "react";
import { Plus, Tags, Trash2, Package, ArrowRight } from "lucide-react";
import "./CategoriesPage.css";

const cubeGradients = [
  "linear-gradient(145deg, #f87171, #dc2626)",
  "linear-gradient(145deg, #34d399, #059669)",
  "linear-gradient(145deg, #38bdf8, #0284c7)",
  "linear-gradient(145deg, #fbbf24, #d97706)",
  "linear-gradient(145deg, #a78bfa, #7c3aed)",
];

export default function CategoriesPage({
  categories,
  products,
  onAddCategory,
  onDeleteCategory,
}) {
  const [newCat, setNewCat] = useState("");
  const [selectedCat, setSelectedCat] = useState(categories[0] || null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = newCat.trim();
    if (!trimmed) return;
    onAddCategory(trimmed);
    setSelectedCat(trimmed);
    setNewCat("");
  };

  const selectedProducts = products.filter((p) => p.category === selectedCat);

  return (
    <div className="categories-page">
      {/* 3D Warm Header + Add Category Form */}
      <div className="cat-hero-banner">
        <div>
          <h2>Product Categories</h2>
          <p>Click any category card below to inspect all products inside it.</p>
        </div>

        <form onSubmit={handleSubmit} className="cat-add-form">
          <input
            type="text"
            value={newCat}
            onChange={(e) => setNewCat(e.target.value)}
            placeholder="New category (e.g. Dairy, Snacks)..."
            className="cat-add-input"
          />
          <button type="submit" className="add-primary-btn" style={{ padding: "11px 18px" }}>
            <Plus size={16} /> Add Category
          </button>
        </form>
      </div>

      {/* 3D Colorful Category Cards */}
      <div className="cat-grid">
        {categories.map((cat, idx) => {
          const catProducts = products.filter((p) => p.category === cat);
          const totalStock = catProducts.reduce((sum, p) => sum + p.stock, 0);
          const isSelected = selectedCat === cat;

          return (
            <div
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`cat-card-3d ${isSelected ? "selected" : ""}`}
            >
              <div className="cat-card-header">
                <div
                  className="cat-cube-icon"
                  style={{
                    background: cubeGradients[idx % cubeGradients.length],
                    boxShadow: "0 4px 12px rgba(15,23,42,0.18)",
                  }}
                >
                  <Tags size={19} />
                </div>

                <button
                  type="button"
                  className="icon-action del-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteCategory(cat);
                  }}
                  title="Delete Category"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <div>
                <h4 className="cat-title">{cat}</h4>
                <span className="cat-view-hint">
                  {isSelected ? "Viewing Products" : "View Products"} <ArrowRight size={13} />
                </span>
              </div>

              <div className="cat-meta-row">
                <span><strong>{catProducts.length}</strong> Products</span>
                <span><strong>{totalStock}</strong> Stock Units</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Products Table for Clicked Category */}
      {selectedCat && (
        <div className="table-card cat-products-panel">
          <div className="cat-panel-header">
            <h3 style={{ fontSize: "17px", fontWeight: 800, display: "flex", alignItems: "center", gap: "8px", color: "#0b1b3b" }}>
              <Package size={19} color="#dc2626" />
              {selectedCat} Products ({selectedProducts.length})
            </h3>
            <span className="sku-badge">Category Filter Active</span>
          </div>

          {selectedProducts.length === 0 ? (
            <p style={{ color: "#64748b", fontSize: "14px", padding: "16px 0" }}>
              No products added in <strong>{selectedCat}</strong> yet. Go to <strong>Products</strong> tab to add items here.
            </p>
          ) : (
            <table className="prod-table">
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Product Name</th>
                  <th>Price</th>
                  <th>GST</th>
                  <th>Stock Qty</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {selectedProducts.map((p) => {
                  const isLow = p.stock <= p.minStock;
                  return (
                    <tr key={p.id}>
                      <td><span className="sku-badge">{p.sku}</span></td>
                      <td><strong>{p.name}</strong></td>
                      <td><strong>₹{p.price.toLocaleString("en-IN")}</strong></td>
                      <td>{p.gst}%</td>
                      <td><strong>{p.stock}</strong></td>
                      <td>
                        <span className={`status-pill ${isLow ? "status-low" : "status-ok"}`}>
                          {isLow ? "Low Stock" : "In Stock"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}