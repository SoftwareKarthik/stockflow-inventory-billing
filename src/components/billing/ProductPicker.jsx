import { useState } from "react";
import { Search, Plus } from "lucide-react";
import "./ProductPicker.css";

export default function ProductPicker({ products, onAddToCart }) {
  const [query, setQuery] = useState("");
  const [catFilter, setCatFilter] = useState("All");

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filtered = products.filter((p) => {
    const matchText =
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.sku.toLowerCase().includes(query.toLowerCase());
    const matchCat = catFilter === "All" || p.category === catFilter;
    return matchText && matchCat;
  });

  return (
    <div className="picker-card">
      <div className="picker-top-bar">
        <div className="picker-heading">
          <h3>POS Product Catalog</h3>
          <p>Click any product card to add it to the customer bill</p>
        </div>

        <div className="search-box" style={{ maxWidth: "260px" }}>
          <Search size={15} className="search-icon" />
          <input
            type="text"
            placeholder="Search name or SKU..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      <div className="picker-cat-pills">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCatFilter(cat)}
            className={`cat-filter-pill ${catFilter === cat ? "active" : ""}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="picker-grid">
        {filtered.map((p) => (
          <button
            key={p.id}
            type="button"
            disabled={p.stock === 0}
            onClick={() => onAddToCart(p)}
            className="pick-item"
          >
            <div>
              <div className="pick-top-row">
                <span className="pick-sku">{p.sku}</span>
                <span className="pick-gst-tag">GST {p.gst}%</span>
              </div>
              <p className="pick-name">{p.name}</p>
              <p className="pick-cat">{p.category}</p>
            </div>

            <div>
              <p className={`pick-stock-bar ${p.stock <= p.minStock ? "low" : ""}`}>
                ● {p.stock === 0 ? "Out of Stock" : `${p.stock} units available`}
              </p>
              <div className="pick-bottom" style={{ marginTop: "6px" }}>
                <span className="pick-price">₹{p.price.toLocaleString("en-IN")}</span>
                <span className="pick-add-chip">
                  <Plus size={13} /> Add
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}