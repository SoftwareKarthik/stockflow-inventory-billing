import { useState, useEffect } from "react";
import { Package, Boxes, IndianRupee, AlertTriangle } from "lucide-react";
import StatCard from "../components/dashboard/StatCard";
import SalesBarChart from "../components/dashboard/SalesBarChart";
import CategoryPieChart from "../components/dashboard/CategoryPieChart";
import RecentTransactionsCard from "../components/dashboard/RecentTransactionsCard";
import StockHistoryCard from "../components/dashboard/StockHistoryCard";
import PaymentsLineChart from "../components/dashboard/PaymentsLineChart";
import LowStockPanel from "../components/dashboard/LowStockPanel";
import "./DashboardPage.css";

export default function DashboardPage({
  admin,
  products,
  transactions,
  onQuickRestock,
  onNavigate,
}) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const totalProducts = products.length;
  const totalStockUnits = products.reduce((sum, p) => sum + p.stock, 0);
  const totalStockValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);
  const lowStockCount = products.filter((p) => p.stock <= p.minStock).length;
  const healthyPct = totalProducts
    ? Math.round(((totalProducts - lowStockCount) / totalProducts) * 100)
    : 100;

  const timeString = now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const dateString = now.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  });

  return (
    <div className="dashboard-page">
      <div className="dash-hero-banner">
        <div className="hero-orb-1" />
        <div className="hero-orb-2" />

        <div className="dash-hero-content">
          <div className="live-status-pill">
            <span className="live-dot" />
            LIVE STORE • {dateString} • {timeString}
          </div>
          <h2>Welcome back, {admin.name} 👋</h2>
          <p>
            Real-time stock control & GST billing command deck for{" "}
            <strong style={{ color: "#fde047" }}>{admin.storeName}</strong>.
          </p>
        </div>

        <div className="dash-hero-right">
          <div className="hero-glass-stat">
            <span>Stock Health</span>
            <strong>{healthyPct}% OK</strong>
          </div>

          <button onClick={() => onNavigate("products")} className="hero-glass-btn">
            + Manage Stock
          </button>
          <button onClick={() => onNavigate("billing")} className="hero-gold-btn">
            + Generate New Bill
          </button>
        </div>
      </div>

      <div className="kpi-wrapper-card">
        <StatCard
          label="Total Products"
          value={totalProducts}
          trend="Live"
          trendUp
          subtext="Active SKUs"
          icon={Package}
          gradient="purple"
        />
        <StatCard
          label="Total Stock Units"
          value={totalStockUnits}
          trend="Synced"
          trendUp
          subtext="Available Quantity"
          icon={Boxes}
          gradient="blue"
        />
        <StatCard
          label="Inventory Value"
          value={`₹${totalStockValue.toLocaleString("en-IN")}`}
          trend="Real-Time"
          trendUp
          subtext="Retail Valuation"
          icon={IndianRupee}
          gradient="cyan"
        />
        <StatCard
          label="Low Stock Alerts"
          value={lowStockCount}
          trend={lowStockCount > 0 ? `${lowStockCount} Low` : "0 Low"}
          trendUp={lowStockCount === 0}
          subtext="Threshold Check"
          icon={AlertTriangle}
          gradient="lime"
        />
      </div>

      <div className="dash-row-split">
        <SalesBarChart transactions={transactions} />
        <CategoryPieChart products={products} />
      </div>

      <div className="dash-row-split">
        <RecentTransactionsCard transactions={transactions} />
        <StockHistoryCard products={products} transactions={transactions} />
      </div>

      <div className="dash-row-split">
        <PaymentsLineChart transactions={transactions} />
        <LowStockPanel products={products} onQuickRestock={onQuickRestock} />
      </div>
    </div>
  );
}