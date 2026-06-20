import { Search, ShoppingBasket, Leaf } from "lucide-react";
import { CATEGORIES } from "../data.js";

export default function Header({ search, setSearch, category, setCategory, totalItems, onOpenCart }) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E8E2D4] bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center gap-4 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-forest">
            <Leaf size={18} className="text-cream" />
          </div>
          <span className="font-display text-[21px] font-bold tracking-tight text-charcoal">Harvest &amp; Co.</span>
        </div>

        <div className="relative hidden flex-1 max-w-sm sm:block">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-umber" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search the market..."
            className="w-full rounded-[10px] border border-[#E8E2D4] bg-white py-2.5 pl-9 pr-3.5 font-body text-[14px] text-charcoal outline-none placeholder:text-umber/60 focus:border-rust/50"
          />
        </div>

        <button
          onClick={onOpenCart}
          aria-label="Open basket"
          className="relative ml-auto flex h-[42px] w-[42px] flex-shrink-0 items-center justify-center rounded-[10px] bg-forest transition-transform hover:scale-105 active:scale-95"
        >
          <ShoppingBasket size={19} className="text-cream" />
          {totalItems > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex h-[19px] w-[19px] items-center justify-center rounded-full bg-rust font-body text-[10.5px] font-bold text-white animate-popIn">
              {totalItems}
            </span>
          )}
        </button>
      </div>

      <div className="px-5 pb-3.5 sm:hidden">
        <div className="relative">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-umber" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search the market..."
            className="w-full rounded-[10px] border border-[#E8E2D4] bg-white py-2.5 pl-9 pr-3.5 font-body text-[14px] text-charcoal outline-none placeholder:text-umber/60 focus:border-rust/50"
          />
        </div>
      </div>

      <div className="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-5 pb-3.5">
        {CATEGORIES.map((c) => {
          const active = c === category;
          return (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`flex-shrink-0 whitespace-nowrap rounded-full border px-4 py-[7px] font-body text-[13.5px] font-semibold transition-colors ${
                active ? "underline-swipe border-forest bg-forest text-cream" : "border-[#E8E2D4] bg-white text-[#5B5346] hover:border-umber/40"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>
    </header>
  );
}
