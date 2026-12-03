export const initialCategories = [
  "Electronics",
  "Groceries",
  "Stationery",
  "Beverages",
  "Personal Care",
];

export const initialProducts = [
  { id: 1, sku: "EL-101", name: "Wireless Mouse Pro", category: "Electronics", price: 899, gst: 18, stock: 42, minStock: 10 },
  { id: 2, sku: "EL-102", name: "USB-C Fast Charger 65W", category: "Electronics", price: 1499, gst: 18, stock: 4, minStock: 10 },
  { id: 3, sku: "GR-201", name: "Basmati Rice 5kg Pack", category: "Groceries", price: 620, gst: 5, stock: 28, minStock: 8 },
  { id: 4, sku: "GR-202", name: "Cold Pressed Groundnut Oil 1L", category: "Groceries", price: 280, gst: 5, stock: 5, minStock: 12 },
  { id: 5, sku: "ST-301", name: "A4 Copier Paper (500 Sheets)", category: "Stationery", price: 340, gst: 12, stock: 65, minStock: 15 },
  { id: 6, sku: "BV-401", name: "Premium Filter Coffee 500g", category: "Beverages", price: 410, gst: 12, stock: 3, minStock: 10 },
];

export const initialTransactions = [
  { id: "INV-2026-101", customer: "Ramesh Kumar", date: "01 Dec 2026", itemsCount: 3, gstAmount: 312, total: 2680, paymentMode: "UPI" },
  { id: "INV-2026-102", customer: "Sneha Enterprises", date: "01 Dec 2026", itemsCount: 5, gstAmount: 780, total: 5420, paymentMode: "Card" },
  { id: "INV-2026-103", customer: "Anil Reddy", date: "30 Nov 2026", itemsCount: 2, gstAmount: 95, total: 1150, paymentMode: "Cash" },
];