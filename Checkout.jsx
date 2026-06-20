import { useState } from "react";
import { ChevronLeft, Check, MapPin, CreditCard } from "lucide-react";

export default function Checkout({ subtotal, onBack, onComplete }) {
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState({ name: "", street: "", city: "", zip: "" });
  const [card, setCard] = useState({ number: "", expiry: "", cvc: "" });

  const delivery = 4.99;
  const total = subtotal + delivery;

  const addressValid = address.name && address.street && address.city && address.zip;
  const cardValid = card.number.length >= 12 && card.expiry && card.cvc.length >= 3;

  const inputClass =
    "w-full rounded-[10px] border border-[#E8E2D4] bg-white px-3.5 py-[11px] font-body text-[14.5px] text-charcoal outline-none focus:border-rust/50";

  if (step === 3) {
    return (
      <div className="mx-auto max-w-md px-5 py-16 text-center font-body animate-riseIn">
        <div className="mx-auto mb-5 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-forest">
          <Check size={36} className="text-cream" />
        </div>
        <div className="font-display text-[28px] font-semibold text-charcoal">Order placed!</div>
        <p className="mt-2 text-[15px] leading-relaxed text-umber">
          Thanks, {address.name.split(" ")[0]}. Your basket is being packed and will arrive at {address.street} within the next 2 hours.
        </p>
        <div className="mt-7 rounded-2xl border border-[#E8E2D4] bg-white p-[18px] text-left">
          <div className="mb-1.5 text-[13px] text-umber">Order total</div>
          <div className="font-display text-2xl font-semibold text-charcoal">${total.toFixed(2)}</div>
        </div>
        <button
          onClick={onComplete}
          className="mt-7 rounded-xl bg-forest px-7 py-3.5 font-semibold text-[14.5px] text-cream transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Back to shopping
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-5 pb-16 pt-8 font-body">
      <button
        onClick={onBack}
        className="mb-5 flex items-center gap-1.5 text-[14px] text-umber transition-colors hover:text-charcoal"
      >
        <ChevronLeft size={18} /> Back to basket
      </button>

      <div className="mb-7 flex items-center gap-2">
        <div className="flex items-center gap-1.5">
          <div className={`flex h-[26px] w-[26px] items-center justify-center rounded-full text-[12.5px] font-bold ${step >= 1 ? "bg-forest text-cream" : "bg-[#E8E2D4] text-umber"}`}>
            <MapPin size={13} />
          </div>
          <span className={`text-[13px] ${step === 1 ? "font-semibold text-charcoal" : "text-umber"}`}>Delivery</span>
        </div>
        <div className="h-px flex-1 bg-[#E8E2D4]" />
        <div className="flex items-center gap-1.5">
          <div className={`flex h-[26px] w-[26px] items-center justify-center rounded-full text-[12.5px] font-bold ${step >= 2 ? "bg-forest text-cream" : "bg-[#E8E2D4] text-umber"}`}>
            <CreditCard size={13} />
          </div>
          <span className={`text-[13px] ${step === 2 ? "font-semibold text-charcoal" : "text-umber"}`}>Payment</span>
        </div>
      </div>

      {step === 1 && (
        <div className="animate-riseIn">
          <div className="mb-4 font-display text-[22px] font-semibold text-charcoal">Where should we deliver?</div>
          {[
            { key: "name", label: "Full name", ph: "Jamie Rivera" },
            { key: "street", label: "Street address", ph: "123 Orchard Lane" },
            { key: "city", label: "City", ph: "Portland" },
            { key: "zip", label: "ZIP code", ph: "97201" },
          ].map((f) => (
            <div key={f.key} className="mb-3.5">
              <label className="mb-1.5 block text-[12.5px] text-umber">{f.label}</label>
              <input
                value={address[f.key]}
                onChange={(e) => setAddress({ ...address, [f.key]: e.target.value })}
                placeholder={f.ph}
                className={inputClass}
              />
            </div>
          ))}
          <button
            disabled={!addressValid}
            onClick={() => setStep(2)}
            className={`mt-2.5 w-full rounded-xl py-3.5 font-bold text-[15px] transition-transform ${
              addressValid ? "bg-rust text-white hover:scale-[1.01] active:scale-[0.99]" : "cursor-not-allowed bg-[#E8E2D4] text-umber/60"
            }`}
          >
            Continue to payment
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-riseIn">
          <div className="mb-4 font-display text-[22px] font-semibold text-charcoal">Payment details</div>
          <div className="mb-3.5">
            <label className="mb-1.5 block text-[12.5px] text-umber">Card number</label>
            <input
              value={card.number}
              onChange={(e) => setCard({ ...card, number: e.target.value.replace(/[^0-9]/g, "") })}
              placeholder="4242 4242 4242 4242"
              maxLength={16}
              className={inputClass}
            />
          </div>
          <div className="mb-5 flex gap-3">
            <div className="flex-1">
              <label className="mb-1.5 block text-[12.5px] text-umber">Expiry</label>
              <input value={card.expiry} onChange={(e) => setCard({ ...card, expiry: e.target.value })} placeholder="MM/YY" className={inputClass} />
            </div>
            <div className="flex-1">
              <label className="mb-1.5 block text-[12.5px] text-umber">CVC</label>
              <input
                value={card.cvc}
                onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/[^0-9]/g, "") })}
                placeholder="123"
                maxLength={4}
                className={inputClass}
              />
            </div>
          </div>

          <div className="mb-5 rounded-2xl border border-[#E8E2D4] bg-white p-4">
            <div className="mb-1.5 flex justify-between text-[13.5px] text-umber">
              <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="mb-2.5 flex justify-between text-[13.5px] text-umber">
              <span>Delivery</span><span>${delivery.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t border-[#F0EBDD] pt-2.5 text-[16px] font-bold text-charcoal">
              <span>Total</span><span>${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            disabled={!cardValid}
            onClick={() => setStep(3)}
            className={`w-full rounded-xl py-3.5 font-bold text-[15px] transition-transform ${
              cardValid ? "bg-forest text-cream hover:scale-[1.01] active:scale-[0.99]" : "cursor-not-allowed bg-[#E8E2D4] text-umber/60"
            }`}
          >
            Place order · ${total.toFixed(2)}
          </button>
        </div>
      )}
    </div>
  );
}
