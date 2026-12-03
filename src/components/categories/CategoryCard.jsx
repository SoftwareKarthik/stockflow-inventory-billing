import { Tags, Trash2 } from "lucide-react";
import "./CategoryCard.css";

export default function CategoryCard({ name, productCount, totalStock, onDelete }) {
  return (
    <div className="cat-card">
      <div className="cat-card-top">
        <div className="cat-icon"><Tags size={18} /></div>
        <button
          className="icon-action del-btn"
          onClick={() => onDelete(name)}
          title="Delete Category"
        >
          <Trash2 size={14} />
        </button>
      </div>
      <h4 className="cat-name">{name}</h4>
      <div className="cat-stats">
        <span><strong>{productCount}</strong> Products</span>
        <span><strong>{totalStock}</strong> Stock Units</span>
      </div>
    </div>
  );
}