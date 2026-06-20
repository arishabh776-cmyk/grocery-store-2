import { Plus, Minus } from "lucide-react";
import FreshStamp from "./FreshStamp.jsx";

export default function ProductCard({ product, qty, onAdd, onRemove, index = 0 }) {
  return (
    <div
      className="group relative flex flex-col gap-3 rounded-2xl border border-[#E8E2D4] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(20,36,26,0.10)] animate-riseIn"
      style={{ animationDelay: `${Math.min(index * 40, 400)}ms` }}
    >
      <FreshStamp text={product.stamp} color={product.color} />

      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl bg-sage">
        <span className="text-5xl transition-transform duration-300 group-hover:scale-110">{product.emoji}</span>
      </div>

      <div>
        <div className="font-display text-[17px] font-semibold leading-tight text-charcoal">{product.name}</div>
        <div className="mt-1 font-body text-[13px] text-umber">
          ${product.price.toFixed(2)} <span className="opacity-70">/ {product.unit}</span>
        </div>
      </div>

      {qty === 0 ? (
        <button
          onClick={() => onAdd(product)}
          className="mt-1 flex items-center justify-center gap-1.5 rounded-xl bg-forest py-2.5 font-body text-[13.5px] font-semibold text-cream transition-colors hover:bg-forestlight"
        >
          <Plus size={15} /> Add to basket
        </button>
      ) : (
        <div className="mt-1 flex items-center justify-between rounded-xl bg-forest px-2.5 py-1.5">
          <button
            onClick={() => onRemove(product)}
            aria-label={`Remove one ${product.name}`}
            className="flex items-center justify-center rounded-lg p-1 text-cream/90 transition-colors hover:bg-white/10"
          >
            <Minus size={16} />
          </button>
          <span className="font-body text-[14px] font-semibold text-cream">{qty}</span>
          <button
            onClick={() => onAdd(product)}
            aria-label={`Add one ${product.name}`}
            className="flex items-center justify-center rounded-lg p-1 text-cream/90 transition-colors hover:bg-white/10"
          >
            <Plus size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
