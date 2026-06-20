import { useMemo, useState } from "react";
import { PRODUCTS } from "./data.js";
import Header from "./components/Header.jsx";
import FeaturedBanner from "./components/FeaturedBanner.jsx";
import ProductCard from "./components/ProductCard.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import Checkout from "./components/Checkout.jsx";

export default function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [view, setView] = useState("shop");

  const featured = PRODUCTS.find((p) => p.featured);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCat = category === "All" || p.cat === category;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [category, search]);

  const getQty = (id) => cart.find((c) => c.id === id)?.qty || 0;

  const addToCart = (p) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === p.id);
      if (existing) return prev.map((c) => (c.id === p.id ? { ...c, qty: c.qty + 1 } : c));
      return [...prev, { id: p.id, qty: 1 }];
    });
  };

  const removeFromCart = (p) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === p.id);
      if (!existing) return prev;
      if (existing.qty <= 1) return prev.filter((c) => c.id !== p.id);
      return prev.map((c) => (c.id === p.id ? { ...c, qty: c.qty - 1 } : c));
    });
  };

  const subtotal = cart.reduce((sum, c) => {
    const p = PRODUCTS.find((x) => x.id === c.id);
    return sum + p.price * c.qty;
  }, 0);

  const totalItems = cart.reduce((s, c) => s + c.qty, 0);

  if (view === "checkout") {
    return (
      <div className="min-h-screen bg-cream">
        <Checkout
          subtotal={subtotal}
          onBack={() => setView("shop")}
          onComplete={() => {
            setCart([]);
            setView("shop");
          }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <Header
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        totalItems={totalItems}
        onOpenCart={() => setCartOpen(true)}
      />

      {category === "All" && !search && featured && (
        <div className="mx-auto max-w-5xl px-5 pb-2 pt-8">
          <FeaturedBanner
            product={featured}
            qty={getQty(featured.id)}
            onAdd={addToCart}
            onRemove={removeFromCart}
          />
        </div>
      )}

      <main className="mx-auto max-w-5xl px-5 pb-24 pt-6">
        <div className="mb-3.5 font-body text-[13px] text-umber">
          {filtered.length} {filtered.length === 1 ? "item" : "items"}
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center font-body text-umber">Nothing matches that search. Try another item.</div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {filtered.map((p, i) => (
              <ProductCard key={p.id} product={p} qty={getQty(p.id)} onAdd={addToCart} onRemove={removeFromCart} index={i} />
            ))}
          </div>
        )}
      </main>

      {totalItems > 0 && (
        <div className="fixed bottom-4 left-1/2 z-35 w-[min(420px,calc(100%-32px))] -translate-x-1/2 animate-riseIn">
          <button
            onClick={() => setCartOpen(true)}
            className="flex w-full items-center justify-between rounded-2xl bg-rust px-5 py-[14px] font-body text-[14.5px] font-bold text-white shadow-[0_8px_24px_rgba(217,125,61,0.35)] transition-transform hover:scale-[1.01] active:scale-[0.99]"
          >
            <span>{totalItems} item{totalItems > 1 ? "s" : ""} in basket</span>
            <span>${subtotal.toFixed(2)} →</span>
          </button>
        </div>
      )}

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        products={PRODUCTS}
        onAdd={addToCart}
        onRemove={removeFromCart}
        subtotal={subtotal}
        onCheckout={() => {
          setCartOpen(false);
          setView("checkout");
        }}
      />
    </div>
  );
}
