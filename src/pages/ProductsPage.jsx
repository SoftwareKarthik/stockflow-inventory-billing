import { useState } from "react";
import { Search, Plus } from "lucide-react";
import ProductTable from "../components/products/ProductTable";
import ProductModal from "../components/products/ProductModal";
import "./ProductsPage.css";

export default function ProductsPage({
  products,
  categories,
  onSaveProduct,
  onDeleteProduct,
  onUpdateQty,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const filtered = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const totalUnits = products.reduce((s, p) => s + p.stock, 0);
  const lowCount = products.filter((p) => p.stock <= p.minStock).length;
  const totalValue = products.reduce((s, p) => s + p.price * p.stock, 0);

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleSave = (productData) => {
    onSaveProduct(productData);
    setModalOpen(false);
  };

  return (
    <div className="products-page">
      {/* 3D Warm Inventory Summary Banner */}
      <div className="prod-hero-banner">
        <div className="prod-hero-left">
          <h2>Products & Stock Inventory</h2>
          <p>Manage catalog items, GST slabs, prices, and live shelf quantities.</p>
        </div>

        <div className="prod-mini-stats">
          <div className="prod-stat-chip">
            <span>Total SKUs</span>
            <strong>{products.length}</strong>
          </div>
          <div className="prod-stat-chip">
            <span>Stock Units</span>
            <strong>{totalUnits}</strong>
          </div>
          <div className="prod-stat-chip">
            <span>Low Stock</span>
            <strong style={{ color: lowCount > 0 ? "#dc2626" : "#059669" }}>{lowCount}</strong>
          </div>
          <div className="prod-stat-chip">
            <span>Stock Value</span>
            <strong style={{ color: "#dc2626" }}>₹{totalValue.toLocaleString("en-IN")}</strong>
          </div>
        </div>
      </div>

      {/* 3D Search + Category Pills + Add Button */}
      <div className="prod-filter-bar">
        <div className="prod-cat-pills">
          {["All", ...categories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`cat-filter-pill ${selectedCategory === cat ? "active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
          <div className="search-box" style={{ minWidth: "230px" }}>
            <Search size={15} className="search-icon" />
            <input
              type="text"
              placeholder="Search name or SKU..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <button onClick={handleOpenAdd} className="add-primary-btn" style={{ padding: "10px 18px" }}>
            <Plus size={17} /> Add Product
          </button>
        </div>
      </div>

      <ProductTable
        products={filtered}
        onUpdateQty={onUpdateQty}
        onEdit={handleOpenEdit}
        onDelete={onDeleteProduct}
      />

      {modalOpen && (
        <ProductModal
          editingProduct={editingProduct}
          categories={categories}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}