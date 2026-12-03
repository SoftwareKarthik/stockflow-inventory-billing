import { Layers } from "lucide-react";
import "./BrandHeader.css";

export default function BrandHeader({ dark = false }) {
  return (
    <div className="brand-header">
      <div className="brand-icon">
        <Layers size={20} />
      </div>
      <div>
        <h1 className={`brand-title ${dark ? "dark" : ""}`}>
          Stock<span>Flow</span>
        </h1>
        <p className={`brand-subtitle ${dark ? "dark" : ""}`}>
          Inventory & GST Billing Suite
        </p>
      </div>
    </div>
  );
}