import { LayoutDashboard, Package, Tags, ReceiptText, History, LogOut } from "lucide-react";
import BrandHeader from "../auth/BrandHeader";
import "./Sidebar.css";

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "products", label: "Products & Stock", icon: Package },
  { id: "categories", label: "Categories", icon: Tags },
  { id: "billing", label: "Generate Bill", icon: ReceiptText },
  { id: "transactions", label: "Transactions", icon: History },
];

export default function Sidebar({ activePage, setActivePage, lowStockCount, onLogout }) {
  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-brand">
          <BrandHeader dark />
        </div>

        <nav className="sidebar-nav">
          <span className="nav-label">Main Menu</span>
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id)}
                className={`nav-item ${activePage === item.id ? "active" : ""}`}
              >
                <span className="nav-item-left">
                  <Icon size={18} />
                  {item.label}
                </span>
                {item.id === "products" && lowStockCount > 0 && (
                  <span className="nav-badge">{lowStockCount}</span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-footer">
        <button onClick={onLogout} className="logout-btn">
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}