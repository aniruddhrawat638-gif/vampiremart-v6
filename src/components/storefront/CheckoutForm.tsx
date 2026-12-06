"use client";
import { useEffect, useState } from "react";
import { readCart, writeCart, CartItem } from "@/lib/cart";
export default function CheckoutForm() {
  const [items, setItems] = useState<CartItem[] | null>(null); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  useEffect(() => setItems(readCart()), []);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (busy || !items?.length) return; setBusy(true); setErr("");
    const f = new FormData(e.currentTarget); const email = String(f.get("email"));
    try {
      const r = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        customer: { name: f.get("name"), email, discord: f.get("discord") || undefined }, deliveryPreference: f.get("delivery"), provider: f.get("provider"),
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })) }) });
      const d = await r.json();
      if (!r.ok) { setErr(d.error?.toString?.() ?? "Checkout failed"); setBusy(false); return; }
      writeCart([]);
      location.href = d.paymentUrl ?? `/order-status?o=${encodeURIComponent(d.orderNumber)}&e=${encodeURIComponent(email.toLowerCase())}`;
    } catch { setErr("Network error"); setBusy(false); }
  }
  if (!items) return <p>Loading…</p>;
  if (!items.length) return <p>Your cart is empty.</p>;
  return (<form onSubmit={submit} style={{ display: "grid", gap: 10, maxWidth: 420 }}>
    <label>Name<input name="name" required maxLength={100} style={{ width: "100%" }} /></label>
    <label>Email<input name="email" type="email" required style={{ width: "100%" }} /></label>
    <label>Discord user ID (numeric, optional; needed for Discord notices)<input name="discord" maxLength={64} style={{ width: "100%" }} /></label>
    <label>Delivery<select name="delivery"><option value="website">Website only</option><option value="discord">Discord</option></select></label>
    <label>Payment<select name="provider"><option value="famgateway">FamGateway (INR)</option><option value="atlos">ATLOS (crypto)</option></select></label>
    <ul>{items.map((i) => <li key={i.productId}>{i.title} × {i.quantity}</li>)}</ul>
    <p className="muted">Prices and stock are validated by the server when you place the order.</p>
    <button className="btn" disabled={busy}>{busy ? "Placing order…" : "Place order"}</button>{err && <p role="alert">{err}</p>}</form>);
}
