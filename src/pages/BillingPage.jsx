import { useState } from "react";
import ProductPicker from "../components/billing/ProductPicker";
import BillCartSummary from "../components/billing/BillCartSummary";
import PaymentModal from "../components/billing/PaymentModal";
import InvoiceModal from "../components/billing/InvoiceModal";
import "./BillingPage.css";

export default function BillingPage({ products, storeName, onCompleteSale }) {
  const [cart, setCart] = useState([]);
  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [discountPct, setDiscountPct] = useState(0);
  const [paymentMode, setPaymentMode] = useState("UPI");
  const [pendingBill, setPendingBill] = useState(null);
  const [generatedInvoice, setGeneratedInvoice] = useState(null);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        if (existing.qty >= product.stock) return prev;
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleChangeQty = (id, delta) => {
    const prod = products.find((p) => p.id === id);
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item;
          const nextQty = item.qty + delta;
          if (nextQty > (prod?.stock || 0)) return item;
          return { ...item, qty: nextQty };
        })
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const finalizeSale = async (billData, paymentId) => {
    const invoice = await onCompleteSale({ ...billData, paymentId });
    if (!invoice) return;
    setPendingBill(null);
    setGeneratedInvoice(invoice);
    setCart([]);
    setCustomer("");
    setPhone("");
    setDiscountPct(0);
  };

  const handleGenerateBill = async (billData) => {
    if (billData.paymentMode === "Cash") {
      await finalizeSale(billData, "CASH");
      return;
    }
    setPendingBill(billData);
  };

  return (
    <div className="billing-page">
      <ProductPicker products={products} onAddToCart={handleAddToCart} />

      <BillCartSummary
        cart={cart}
        customer={customer}
        setCustomer={setCustomer}
        phone={phone}
        setPhone={setPhone}
        discountPct={discountPct}
        setDiscountPct={setDiscountPct}
        paymentMode={paymentMode}
        setPaymentMode={setPaymentMode}
        onChangeQty={handleChangeQty}
        onRemoveItem={handleRemoveItem}
        onGenerateBill={handleGenerateBill}
      />

      <PaymentModal
        pendingBill={pendingBill}
        storeName={storeName}
        onConfirmPayment={(paymentId) => finalizeSale(pendingBill, paymentId)}
        onClose={() => setPendingBill(null)}
      />

      <InvoiceModal
        invoice={generatedInvoice}
        storeName={storeName}
        onClose={() => setGeneratedInvoice(null)}
      />
    </div>
  );
}