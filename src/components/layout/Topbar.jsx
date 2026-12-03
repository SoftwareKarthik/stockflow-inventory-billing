import { useState } from "react";
import {
  Boxes, LayoutDashboard, Package, Tags, ReceiptText,
  History, Users, Bell, LogOut, Mail, Store, Phone, CheckCircle2,
} from "lucide-react";
import "./Topbar.css";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Package },
  { id: "categories", label: "Categories", icon: Tags },
  { id: "billing", label: "Generate Bill", icon: ReceiptText },
  { id: "transactions", label: "Transactions", icon: History },
  { id: "staff", label: "Staff", icon: Users },
];

const logoThemes = ["logo-crimson", "logo-ocean", "logo-emerald", "logo-violet"];

export default function Topbar({
  activePage,
  setActivePage,
  admin,
  lowStockProducts,
  onLogout,
}) {
  const [openNotif, setOpenNotif] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const [seenLowKey, setSeenLowKey] = useState("");
  const [themeIdx, setThemeIdx] = useState(0);

  const lowKey = lowStockProducts.map((p) => `${p.id}:${p.stock}`).join(",");
  const isUnreadRed = lowStockProducts.length > 0 && seenLowKey !== lowKey;

  const handleLogoClick = () => {
    setThemeIdx((prev) => (prev + 1) % logoThemes.length);
    setActivePage("dashboard");
  };

  const handleBellClick = () => {
    setOpenProfile(false);
    setOpenNotif((prev) => !prev);
    if (lowStockProducts.length > 0) {
      setSeenLowKey(lowKey);
    }
  };

  const handleProfileClick = () => {
    setOpenNotif(false);
    setOpenProfile((prev) => !prev);
  };

  return (
    <header className="app-topnav">
      <div className="app-topnav-inner">
        <div
          className={`topnav-brand ${logoThemes[themeIdx]}`}
          onClick={handleLogoClick}
          title="Click to switch 3D logo color"
        >
          <div className="topnav-logo">
            <Boxes size={21} />
          </div>
          <div>
            <p className="topnav-brand-title">
              Stock<span className="flow-accent">Flow</span>
            </p>
            <p className="topnav-brand-sub">{admin.storeName}</p>
          </div>
        </div>

        <nav className="topnav-dock">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActivePage(item.id);
                  setOpenNotif(false);
                  setOpenProfile(false);
                }}
                className={`topnav-btn ${activePage === item.id ? "active" : ""}`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="topnav-right">
          <div className="bell-wrap">
            <button
              onClick={handleBellClick}
              className={`smart-bell-btn ${isUnreadRed ? "bell-red" : "bell-green"}`}
              title={isUnreadRed ? "Unread Low Stock Alerts!" : "All Alerts Checked"}
            >
              <Bell size={18} />
              {lowStockProducts.length > 0 && (
                <span className="bell-badge">{lowStockProducts.length}</span>
              )}
            </button>

            {openNotif && (
              <div className="dropdown-3d">
                <h4 style={{ fontSize: "14px", fontWeight: 800, marginBottom: "10px", display: "flex", justifyContent: "space-between" }}>
                  <span>Stock Notifications</span>
                  <span style={{ color: lowStockProducts.length ? "#dc2626" : "#059669" }}>
                    {lowStockProducts.length} Alerts
                  </span>
                </h4>
                {lowStockProducts.length === 0 ? (
                  <p style={{ fontSize: "13px", color: "#059669", display: "flex", alignItems: "center", gap: "6px", padding: "8px 0" }}>
                    <CheckCircle2 size={16} /> All products are well stocked!
                  </p>
                ) : (
                  lowStockProducts.map((p) => (
                    <div
                      key={p.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "9px 11px",
                        borderRadius: "10px",
                        background: "#fef2f2",
                        border: "1px solid #fecaca",
                        marginBottom: "7px",
                        fontSize: "12.5px",
                      }}
                    >
                      <strong>{p.name}</strong>
                      <span style={{ color: "#dc2626", fontWeight: 700 }}>Only {p.stock} left</span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="profile-wrap">
            <button onClick={handleProfileClick} className="profile-pill-btn">
              <div className="profile-avatar-3d">
                {admin.name?.charAt(0).toUpperCase() || "A"}
              </div>
              <span className="profile-name">{admin.name}</span>
            </button>

            {openProfile && (
              <div className="dropdown-3d">
                <div style={{ display: "flex", alignItems: "center", gap: "12px", paddingBottom: "12px", borderBottom: "1px solid #f1f5f9", marginBottom: "8px" }}>
                  <div className="profile-avatar-3d" style={{ width: "44px", height: "44px", fontSize: "17px" }}>
                    {admin.name?.charAt(0).toUpperCase() || "A"}
                  </div>
                  <div>
                    <h4 style={{ fontSize: "15px", fontWeight: 800 }}>{admin.name}</h4>
                    <span style={{ fontSize: "11.5px", color: "#059669", fontWeight: 700 }}>● Active Store Admin</span>
                  </div>
                </div>

                <div className="profile-card-row">
                  <Store size={15} color="#dc2626" />
                  <span><strong>Store:</strong> {admin.storeName}</span>
                </div>
                <div className="profile-card-row">
                  <Mail size={15} color="#dc2626" />
                  <span><strong>Email:</strong> {admin.email}</span>
                </div>
                <div className="profile-card-row">
                  <Phone size={15} color="#dc2626" />
                  <span><strong>Phone:</strong> {admin.phone || "+91 98765 43210"}</span>
                </div>

                <button onClick={onLogout} className="profile-signout-btn">
                  <LogOut size={15} /> Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}