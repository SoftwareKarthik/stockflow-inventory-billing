import "./WelcomeCtaFooter.css";

export default function WelcomeCtaFooter({ onOpenAuth }) {
  return (
    <footer id="cta" className="cta-footer-wrap">
      <div className="namaste-banner">
        <div>
          <h2>Hello, Namaste, Vanakkam 🙏</h2>
          <p>We will be happy to have your store on board with StockFlow.</p>
        </div>
        <button onClick={() => onOpenAuth("signup")} className="btn-gold">
          SIGN UP FOR FREE
        </button>
      </div>

      <p className="made-in-india">
        <span>Made in India.</span> Made for Indian Retail.
      </p>
      <p className="footer-copy">
        © 2026 StockFlow Inventory & GST Billing System
      </p>
    </footer>
  );
}