import { useState, useEffect, useCallback } from "react";
import AdminAuthPage from "./pages/AdminAuthPage";
import StaffPortalPage from "./pages/StaffPortalPage";
import DashboardPage from "./pages/DashboardPage";
import ProductsPage from "./pages/ProductsPage";
import CategoriesPage from "./pages/CategoriesPage";
import BillingPage from "./pages/BillingPage";
import TransactionsPage from "./pages/TransactionsPage";
import StaffPage from "./pages/StaffPage";
import Topbar from "./components/layout/Topbar";
import { supabase } from "./lib/supabaseClient";

const mapProductFromDb = (row) => ({
  id: row.id,
  sku: row.sku,
  name: row.name,
  category: row.category,
  price: Number(row.price),
  gst: Number(row.gst),
  stock: Number(row.stock),
  minStock: Number(row.min_stock),
});

const mapInvoiceFromDb = (row) => ({
  id: row.invoice_number,
  dbId: row.id,
  customer: row.customer_name,
  phone: row.customer_phone || "-",
  paymentMode: row.payment_mode,
  paymentId: row.payment_id || "-",
  itemsCount: Number(row.items_count),
  subtotal: Number(row.subtotal),
  discountPct: Number(row.discount_pct),
  discountAmount: Number(row.discount_amount),
  gstAmount: Number(row.gst_amount),
  total: Number(row.total),
  items: row.items || [],
  createdAt: row.created_at,
  date: new Date(row.created_at).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }),
});

export default function App() {
  const [admin, setAdmin] = useState(null);
  const [staffSession, setStaffSession] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [dataLoading, setDataLoading] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [staffMembers, setStaffMembers] = useState([]);
  const [staffAttendance, setStaffAttendance] = useState([]);
  const [staffSalaries, setStaffSalaries] = useState([]);

  const loadStoreData = useCallback(async (userId) => {
    setDataLoading(true);
    try {
      const [catRes, prodRes, invRes, staffRes, attRes, salRes] = await Promise.all([
        supabase.from("categories").select("name").eq("user_id", userId).order("created_at", { ascending: true }),
        supabase.from("products").select("*").eq("user_id", userId).order("created_at", { ascending: false }),
        supabase.from("invoices").select("*").eq("user_id", userId).order("created_at", { ascending: false }),
        supabase.from("staff_members").select("*").eq("user_id", userId).order("created_at", { ascending: false }),
        supabase.from("staff_attendance").select("*").eq("user_id", userId).order("att_date", { ascending: false }),
        supabase.from("staff_salaries").select("*").eq("user_id", userId).order("paid_date", { ascending: false }),
      ]);

      if (catRes.error) throw catRes.error;
      if (prodRes.error) throw prodRes.error;
      if (invRes.error) throw invRes.error;
      if (staffRes.error) throw staffRes.error;
      if (attRes.error) throw attRes.error;
      if (salRes.error) throw salRes.error;

      setCategories((catRes.data || []).map((c) => c.name));
      setProducts((prodRes.data || []).map(mapProductFromDb));
      setTransactions((invRes.data || []).map(mapInvoiceFromDb));
      setStaffMembers(staffRes.data || []);
      setStaffAttendance(attRes.data || []);
      setStaffSalaries(salRes.data || []);
    } catch (err) {
      console.error("Failed to load store data:", err.message);
    } finally {
      setDataLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const restoreSession = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        const user = data?.session?.user;
        if (!user) {
          if (active) setAuthChecking(false);
          return;
        }

        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .maybeSingle();

        const meta = user.user_metadata || {};
        const resolvedAdmin = {
          id: user.id,
          name: profile?.name || meta.name || "Store Admin",
          storeName: profile?.store_name || meta.store_name || "My Store",
          phone: profile?.phone || meta.phone || "",
          email: profile?.email || user.email,
        };

        if (active) {
          setAdmin(resolvedAdmin);
          setAuthChecking(false);
        }
        await loadStoreData(user.id);
      } catch (err) {
        console.error("Session restore error:", err.message);
        if (active) setAuthChecking(false);
      }
    };

    restoreSession();
    return () => {
      active = false;
    };
  }, [loadStoreData]);

  const handleAuthSuccess = async (adminData) => {
    setStaffSession(null);
    setAdmin(adminData);
    setActivePage("dashboard");
    await loadStoreData(adminData.id);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setAdmin(null);
    setCategories([]);
    setProducts([]);
    setTransactions([]);
    setStaffMembers([]);
    setStaffAttendance([]);
    setStaffSalaries([]);
  };

  const handleSaveProduct = async (productData) => {
    if (
      productData.category &&
      !categories.some((c) => c.toLowerCase() === productData.category.toLowerCase())
    ) {
      await supabase.from("categories").insert({
        user_id: admin.id,
        name: productData.category,
      });
      setCategories((prev) => [...prev, productData.category]);
    }

    const isEdit = products.some((p) => p.id === productData.id);

    if (isEdit) {
      const { data, error } = await supabase
        .from("products")
        .update({
          sku: productData.sku,
          name: productData.name,
          category: productData.category,
          price: Number(productData.price),
          gst: Number(productData.gst),
          stock: Number(productData.stock),
          min_stock: Number(productData.minStock),
        })
        .eq("id", productData.id)
        .select()
        .single();

      if (error) {
        alert("Failed to update product: " + error.message);
        return;
      }
      setProducts((prev) =>
        prev.map((p) => (p.id === data.id ? mapProductFromDb(data) : p))
      );
      return;
    }

    const { data, error } = await supabase
      .from("products")
      .insert({
        user_id: admin.id,
        sku: productData.sku,
        name: productData.name,
        category: productData.category,
        price: Number(productData.price),
        gst: Number(productData.gst),
        stock: Number(productData.stock),
        min_stock: Number(productData.minStock),
      })
      .select()
      .single();

    if (error) {
      alert("Failed to add product: " + error.message);
      return;
    }
    setProducts((prev) => [mapProductFromDb(data), ...prev]);
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Delete this product from inventory?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) {
      alert("Failed to delete product: " + error.message);
      return;
    }
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleUpdateQty = async (productId, delta) => {
    const target = products.find((p) => p.id === productId);
    if (!target) return;
    const nextStock = Math.max(0, target.stock + delta);
    const { error } = await supabase
      .from("products")
      .update({ stock: nextStock })
      .eq("id", productId);

    if (error) {
      alert("Failed to update stock: " + error.message);
      return;
    }
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stock: nextStock } : p))
    );
  };

  const handleAddCategory = async (name) => {
    if (categories.some((c) => c.toLowerCase() === name.toLowerCase())) {
      alert("Category already exists!");
      return;
    }
    const { error } = await supabase.from("categories").insert({ user_id: admin.id, name });
    if (error) {
      alert("Failed to add category: " + error.message);
      return;
    }
    setCategories((prev) => [...prev, name]);
  };

  const handleDeleteCategory = async (name) => {
    if (products.some((p) => p.category === name)) {
      alert("Cannot delete: products are currently using this category.");
      return;
    }
    const { error } = await supabase.from("categories").delete().eq("user_id", admin.id).eq("name", name);
    if (error) {
      alert("Failed to delete category: " + error.message);
      return;
    }
    setCategories((prev) => prev.filter((c) => c !== name));
  };

  const handleCompleteSale = async (billData) => {
    const year = new Date().getFullYear();
    const invoiceNumber = `INV-${year}-${String(transactions.length + 1).padStart(3, "0")}`;

    const { data, error } = await supabase
      .from("invoices")
      .insert({
        user_id: admin.id,
        invoice_number: invoiceNumber,
        customer_name: billData.customer,
        customer_phone: billData.phone,
        payment_mode: billData.paymentMode,
        payment_id: billData.paymentId || "CASH",
        items_count: billData.itemsCount,
        subtotal: billData.subtotal,
        discount_pct: billData.discountPct,
        discount_amount: billData.discountAmount,
        gst_amount: billData.gstAmount,
        total: billData.total,
        items: billData.items,
      })
      .select()
      .single();

    if (error) {
      alert("Failed to save invoice: " + error.message);
      return null;
    }

    await Promise.all(
      billData.items.map((sold) => {
        const current = products.find((p) => p.id === sold.id);
        const nextStock = Math.max(0, (current?.stock || 0) - sold.qty);
        return supabase.from("products").update({ stock: nextStock }).eq("id", sold.id);
      })
    );

    const newInvoice = mapInvoiceFromDb(data);
    setProducts((prev) =>
      prev.map((p) => {
        const sold = billData.items.find((i) => i.id === p.id);
        return sold ? { ...p, stock: Math.max(0, p.stock - sold.qty) } : p;
      })
    );
    setTransactions((prev) => [newInvoice, ...prev]);
    return newInvoice;
  };

  const handleAddStaff = async (staffData) => {
    const { data, error } = await supabase
      .from("staff_members")
      .insert({
        user_id: admin.id,
        name: staffData.name,
        phone: staffData.phone,
        role: staffData.role,
        monthly_salary: staffData.monthlySalary,
        joining_date: staffData.joiningDate,
        pin: staffData.pin,
      })
      .select()
      .single();

    if (error) {
      alert("Failed to add staff: " + error.message);
      return false;
    }
    setStaffMembers((prev) => [data, ...prev]);
    return true;
  };

  const handleDeleteStaff = async (id) => {
    if (!window.confirm("Remove this staff member and their records?")) return;
    const { error } = await supabase.from("staff_members").delete().eq("id", id);
    if (error) {
      alert("Failed to remove staff: " + error.message);
      return;
    }
    setStaffMembers((prev) => prev.filter((s) => s.id !== id));
    setStaffAttendance((prev) => prev.filter((a) => a.staff_id !== id));
    setStaffSalaries((prev) => prev.filter((s) => s.staff_id !== id));
  };

  const handleMarkAttendance = async (staffId, attDate, status) => {
    const { data, error } = await supabase
      .from("staff_attendance")
      .upsert(
        { user_id: admin.id, staff_id: staffId, att_date: attDate, status },
        { onConflict: "staff_id,att_date" }
      )
      .select()
      .single();

    if (error) {
      alert("Failed to mark attendance: " + error.message);
      return;
    }
    setStaffAttendance((prev) => {
      const rest = prev.filter((a) => !(a.staff_id === staffId && a.att_date === attDate));
      return [data, ...rest];
    });
  };

  const handlePaySalary = async (payData) => {
    const { data, error } = await supabase
      .from("staff_salaries")
      .insert({
        user_id: admin.id,
        staff_id: payData.staffId,
        amount: payData.amount,
        paid_date: payData.paidDate,
        payment_mode: payData.paymentMode,
        note: payData.note,
      })
      .select()
      .single();

    if (error) {
      alert("Failed to record salary: " + error.message);
      return false;
    }
    setStaffSalaries((prev) => [data, ...prev]);
    return true;
  };

  if (authChecking) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f8f6f5", fontWeight: 700, color: "#0b1b3b" }}>
        Loading StockFlow Workspace...
      </div>
    );
  }

  if (staffSession) {
    return (
      <StaffPortalPage
        staffSession={staffSession}
        onLogout={() => setStaffSession(null)}
      />
    );
  }

  if (!admin) {
    return (
      <AdminAuthPage
        onAuthSuccess={handleAuthSuccess}
        onStaffAuthSuccess={(data) => setStaffSession(data)}
      />
    );
  }

  const lowStockProducts = products.filter((p) => p.stock <= p.minStock);

  return (
    <div style={{ minHeight: "100vh", background: "#f8f6f5", display: "flex", flexDirection: "column" }}>
      <Topbar
        activePage={activePage}
        setActivePage={setActivePage}
        admin={admin}
        lowStockProducts={lowStockProducts}
        onLogout={handleLogout}
      />

      <main style={{ maxWidth: "1360px", width: "100%", margin: "0 auto", padding: "26px 24px", flex: 1 }}>
        {dataLoading ? (
          <div style={{ textAlign: "center", padding: "60px 20px", fontWeight: 700, color: "#64748b" }}>
            Syncing live store data from cloud...
          </div>
        ) : (
          <>
            {activePage === "dashboard" && (
              <DashboardPage
                admin={admin}
                products={products}
                transactions={transactions}
                onQuickRestock={handleUpdateQty}
                onNavigate={setActivePage}
              />
            )}

            {activePage === "products" && (
              <ProductsPage
                products={products}
                categories={categories}
                onSaveProduct={handleSaveProduct}
                onDeleteProduct={handleDeleteProduct}
                onUpdateQty={handleUpdateQty}
              />
            )}

            {activePage === "categories" && (
              <CategoriesPage
                categories={categories}
                products={products}
                onAddCategory={handleAddCategory}
                onDeleteCategory={handleDeleteCategory}
              />
            )}

            {activePage === "billing" && (
              <BillingPage
                products={products}
                storeName={admin.storeName}
                onCompleteSale={handleCompleteSale}
              />
            )}

            {activePage === "transactions" && (
              <TransactionsPage
                transactions={transactions}
                storeName={admin.storeName}
              />
            )}

            {activePage === "staff" && (
              <StaffPage
                staffMembers={staffMembers}
                attendance={staffAttendance}
                salaries={staffSalaries}
                onAddStaff={handleAddStaff}
                onDeleteStaff={handleDeleteStaff}
                onMarkAttendance={handleMarkAttendance}
                onPaySalary={handlePaySalary}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}