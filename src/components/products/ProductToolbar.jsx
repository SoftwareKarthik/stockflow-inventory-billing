import { Search, Plus } from "lucide-react";
import "./ProductToolbar.css";

export default function ProductToolbar({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  categories,
  onAddClick,
}) {
  return (
    <div className="product-toolbar">
      <div className="toolbar-filters">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search by product name or SKU..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="cat-select"
        >
          <option value="All">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <button onClick={onAddClick} className="add-primary-btn">
        <Plus size={17} />
        Add Product
      </button>
    </div>
  );
}