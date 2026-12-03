import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import "./LandingNavbar.css";

const logoThemes = ["theme-red", "theme-blue", "theme-emerald", "theme-purple"];

export default function LandingNavbar({ onOpenAuth }) {
  const [activeLink, setActiveLink] = useState("preview");
  const [themeIndex, setThemeIndex] = useState(0);

  const handleLogoClick = () => {
    setThemeIndex((prev) => (prev + 1) % logoThemes.length);
  };

  const navItems = [
    { id: "preview", label: "Dashboard" },
    { id: "gst", label: "GST Compliance" },
    { id: "features", label: "Features" },
    { id: "cta", label: "Get Started" },
  ];

  return (
    <header className="landing-nav">
      <div className="landing-nav-inner">
        <a
          href="#top"
          onClick={handleLogoClick}
          className={`landing-brand ${logoThemes[themeIndex]}`}
          title="Click to switch brand color"
        >
          <div className="landing-brand-icon">
            <ShoppingCart size={19} />
          </div>
          <div className="landing-brand-text">
            StockFlow
            <span>Inventory & Billing</span>
          </div>
        </a>

        <nav className="landing-links">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveLink(item.id)}
              className={activeLink === item.id ? "nav-link-active" : ""}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="landing-nav-actions">
          <button onClick={() => onOpenAuth("login")} className="nav-signin-btn">
            Sign In
          </button>
          <button onClick={() => onOpenAuth("signup")} className="nav-signup-btn">
            Sign Up Now
          </button>
        </div>
      </div>
    </header>
  );
}