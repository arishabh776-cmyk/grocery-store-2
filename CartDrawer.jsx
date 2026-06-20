import { X, Plus, Minus, ShoppingBasket } from "lucide-react";

export default function CartDrawer({ open, onClose, cart, products, onAdd, onRemove, onCheckout, subtotal }) {
  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-charcoal/35 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <div
        className={`fixed right-0 top-0 z-50 flex h-full w-[min(420px,100vw)] flex-col bg-cream shadow-[-8px_0_30px_rgba(0,0,0,0.12)] transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="relative bg-forest px-6 pb-5 pt-6">
          <div className="flex items-center justify-between">
            <span className="font-display text-[22px] font-semibold text-cream">Your Basket</span>
            <button onClick={onClose} className="text-cream/80 transition-colors hover:text-cream" aria-label="Close basket">
              <X size={22} />
            </button>
          </div>
          <div className="absolute -bottom-[1px] left-0 right-0 h-2.5 torn-edge bg-forest" />
        </div>

        <div className="flex-1 overflow-y-auto px-6 pt-4">
          {cart.length === 0 ? (
            <div className="mt-16 text-center font-body text-umber">
              <ShoppingBasket size={36} className="mx-auto mb-3 opacity-40" />
              <div className="font-medium text-charcoal">Your basket is empty.</div>
              <div className="mt-1 text-[13px]">Add something fresh from the market.</div>
            </div>
          ) : (
            cart.map(({ id, qty }) => {
              const p = products.find((x) => x.id === id);
              return (
                <div key={id} className="flex items-center gap-3 border-b border-[#F0EBDD] py-3.5">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-[10px] bg-sage text-[22px]">
                    {p.emoji}
                  </div>
                  <div className="flex-1 font-body">
                    <div className="text-[14px] font-semibold text-charcoal">{p.name}</div>
                    <div className="text-[12.5px] text-umber">${p.price.toFixed(2)} / {p.unit}</div>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-sage px-2 py-1">
                    <button onClick={() => onRemove(p)} className="text-forest" aria-label={`Remove one ${p.name}`}>
                      <Minus size={14} />
                    </button>
                    <span className="min-w-[14px] text-center text-[13px] font-semibold text-forest">{qty}</span>
                    <button onClick={() => onAdd(p)} className="text-forest" aria-label={`Add one ${p.name}`}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[#E8E2D4] px-6 py-5">
            <div className="mb-3.5 flex items-center justify-between font-body">
              <span className="text-[14px] text-umber">Subtotal</span>
              <span className="text-[16px] font-bold text-charcoal">${subtotal.toFixed(2)}</span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full rounded-xl bg-rust py-3.5 font-body text-[15px] font-bold text-white transition-transform hover:scale-[1.01] active:scale-[0.99]"
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
