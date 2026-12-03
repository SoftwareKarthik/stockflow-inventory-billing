import { ReceiptText, Package, Tags, BellRing, FileSpreadsheet } from "lucide-react";
import "./BusinessFeaturesSection.css";

const features = [
  {
    icon: ReceiptText,
    color: "#ef4444",
    title: "Order & GST Billing",
    desc: "Generate fast customer bills with automatic item-wise GST and custom discounts. Track UPI, Cash, and Card payments in one ledger.",
  },
  {
    icon: Package,
    color: "#f97316",
    title: "Live Stock Management",
    desc: "Add, edit, delete products and adjust quantities in a single click. Stock automatically deducts every time you generate a bill.",
  },
  {
    icon: Tags,
    color: "#4f46e5",
    title: "Category Organization",
    desc: "Group Electronics, Groceries, Beverages, and Stationery cleanly so staff can search and bill items without wasting time.",
  },
  {
    icon: BellRing,
    color: "#059669",
    title: "Low Stock Notifications",
    desc: "Get instant visual alerts whenever items fall below your minimum threshold, with 1-click restocking right from the dashboard.",
  },
];

export default function BusinessFeaturesSection({ onOpenAuth }) {
  return (
    <section id="features" className="features-section">
      <div className="einvoice-banner">
        <div className="einvoice-left">
          <div className="einvoice-icon">
            <FileSpreadsheet size={26} />
          </div>
          <div>
            <h4>Instant E-Invoicing & Print</h4>
            <p>Create GST-compliant bills and print or download customer invoices in 1 click.</p>
          </div>
        </div>
        <button onClick={() => onOpenAuth("signup")} className="btn-crimson">
          START FREE
        </button>
      </div>

      <h2 className="section-heading">
        From Kirana Stores to Supermarkets, StockFlow supports all businesses
      </h2>

      <div className="feature-cards-grid">
        {features.map((f) => {
          const Icon = f.icon;
          return (
            <div key={f.title} className="biz-card">
              <div className="biz-card-head">
                <Icon size={22} color={f.color} />
                <h4>{f.title}</h4>
              </div>
              <p>{f.desc}</p>
              <button onClick={() => onOpenAuth("login")} className="biz-link">
                Try it in Dashboard →
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}