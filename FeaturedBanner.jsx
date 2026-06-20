import { Plus, Minus } from "lucide-react";

export default function FeaturedBanner({ product, qty, onAdd, onRemove }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-forest">
      <div className="absolute -right-6 -top-8 text-[160px] leading-none opacity-[0.08] rotate-[12deg] select-none">
        {product.emoji}
      </div>

      <div className="relative grid gap-8 p-8 sm:p-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div className="animate-riseIn">
          <span className="inline-block rounded-full border border-rust/50 px-3 py-1 font-body text-[11px] font-semibold uppercase tracking-wider text-rust">
            Today's pick
          </span>
          <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-[1.05] tracking-tight text-cream">
            {product.name}
          </h1>
          <p className="mt-3 max-w-sm font-body text-[15px] leading-relaxed text-cream/65">
            {product.tagline}
          </p>

          <div className="mt-6 flex items-center gap-4">
            <span className="font-display text-2xl font-semibold text-cream">
              ${product.price.toFixed(2)}
              <span className="font-body text-sm font-normal text-cream/50"> / {product.unit}</span>
            </span>

            {qty === 0 ? (
              <button
                onClick={() => onAdd(product)}
                className="flex items-center gap-2 rounded-xl bg-rust px-5 py-3 font-body text-[14px] font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                <Plus size={16} /> Add to basket
              </button>
            ) : (
              <div className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-2">
                <button onClick={() => onRemove(product)} className="text-cream" aria-label="Remove one">
                  <Minus size={17} />
                </button>
                <span className="min-w-[1ch] text-center font-body font-semibold text-cream">{qty}</span>
                <button onClick={() => onAdd(product)} className="text-cream" aria-label="Add one">
                  <Plus size={17} />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="hidden md:flex items-center justify-center">
          <div className="flex h-44 w-44 items-center justify-center rounded-full bg-white/5 text-7xl ring-1 ring-white/10">
            {product.emoji}
          </div>
        </div>
      </div>
    </div>
  );
}
