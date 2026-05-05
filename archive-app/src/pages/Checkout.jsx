import React from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { cartItems, total } = useCart();
  const shipping = 25.00;

  return (
    <div className="max-w-screen-xl mx-auto px-margin-mobile md:px-margin-desktop py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left Column: Checkout Details */}
        <div className="lg:col-span-7 space-y-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <h1 className="font-h1 text-5xl md:text-6xl text-primary">Checkout</h1>
            <p className="text-secondary font-body-md italic">Refine your selection and secure your order with our encrypted gateway.</p>
          </motion.div>

          {/* 1. Shipping Address Selection */}
          <section className="space-y-8">
            <div className="flex justify-between items-end border-b border-stone-200 pb-4">
              <h2 className="font-h2 text-xl uppercase tracking-widest">01 Shipping</h2>
              <button className="font-label-caps text-[10px] text-primary hover:opacity-70 transition-opacity border-b border-primary pb-1 uppercase tracking-widest">+ Add New</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Saved Address Card */}
              <div className="p-8 bg-white border-2 border-primary shadow-xl flex flex-col justify-between h-56 cursor-pointer relative group">
                <div className="flex justify-between items-start">
                  <span className="font-label-caps text-[8px] bg-primary text-white px-2 py-1 tracking-widest uppercase">Default</span>
                  <span className="material-symbols-outlined text-primary scale-125">check_circle</span>
                </div>
                <div className="space-y-2">
                  <p className="font-h3 text-lg">Evelyn Harper</p>
                  <p className="text-xs text-secondary leading-relaxed italic">
                    248 Brutalist Avenue, Unit 4B<br/>
                    London, E1 6AN<br/>
                    United Kingdom
                  </p>
                </div>
              </div>
              {/* Secondary Address Card */}
              <div className="p-8 bg-stone-50 border border-stone-200 hover:border-stone-400 transition-all flex flex-col justify-between h-56 cursor-pointer grayscale opacity-60 hover:opacity-100 hover:grayscale-0">
                <div className="flex justify-between items-start">
                  <span className="font-label-caps text-[8px] text-secondary tracking-widest uppercase">Office</span>
                  <span className="material-symbols-outlined text-stone-300">radio_button_unchecked</span>
                </div>
                <div className="space-y-2">
                  <p className="font-h3 text-lg">Evelyn Harper</p>
                  <p className="text-xs text-secondary leading-relaxed italic">
                    Design Quarter, Suite 12<br/>
                    London, EC1M 4JQ<br/>
                    United Kingdom
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Payment Method Gateway */}
          <section className="space-y-8">
            <div className="flex justify-between items-end border-b border-stone-200 pb-4">
              <h2 className="font-h2 text-xl uppercase tracking-widest">02 Payment</h2>
            </div>
            <div className="flex gap-4">
              <button className="flex-1 py-5 border border-primary bg-primary text-white flex items-center justify-center gap-3 font-label-caps text-[10px] tracking-widest uppercase shadow-lg">
                <span className="material-symbols-outlined text-xl">credit_card</span>
                Credit Card
              </button>
              <button className="flex-1 py-5 border border-stone-200 bg-white text-stone-400 flex items-center justify-center gap-3 font-label-caps text-[10px] tracking-widest uppercase hover:border-stone-400 transition-colors">
                <span className="material-symbols-outlined text-xl">account_balance_wallet</span>
                PayPal
              </button>
            </div>

            <div className="space-y-10 pt-4 max-w-md">
              <div className="relative group">
                <input className="w-full bg-transparent border-0 border-b border-stone-200 focus:ring-0 focus:border-primary py-4 px-0 font-body-md placeholder:text-stone-300 outline-none transition-all text-sm" placeholder="Cardholder Name" type="text"/>
              </div>
              <div className="relative group">
                <input className="w-full bg-transparent border-0 border-b border-stone-200 focus:ring-0 focus:border-primary py-4 px-0 font-body-md placeholder:text-stone-300 outline-none transition-all text-sm" placeholder="Card Number" type="text"/>
                <div className="absolute right-0 top-4">
                  <span className="material-symbols-outlined text-stone-300 font-light">credit_score</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <input className="w-full bg-transparent border-0 border-b border-stone-200 focus:ring-0 focus:border-primary py-4 px-0 font-body-md placeholder:text-stone-300 outline-none transition-all text-sm" placeholder="Expiry (MM/YY)" type="text"/>
                <input className="w-full bg-transparent border-0 border-b border-stone-200 focus:ring-0 focus:border-primary py-4 px-0 font-body-md placeholder:text-stone-300 outline-none transition-all text-sm" placeholder="CVV" type="text"/>
              </div>
              <div className="flex items-center gap-4 pt-2">
                <input className="w-4 h-4 border-stone-300 text-primary focus:ring-0 rounded-none" id="save-card" type="checkbox"/>
                <label className="text-[10px] font-label-caps cursor-pointer uppercase tracking-widest text-stone-500" htmlFor="save-card">Save for future orders</label>
              </div>
            </div>
          </section>

          {/* Security Assurance */}
          <div className="p-8 bg-stone-100/50 flex items-center gap-8 border border-stone-200/30">
            <span className="material-symbols-outlined text-primary text-5xl font-light">encrypted</span>
            <div className="space-y-2">
              <p className="font-bold text-xs uppercase tracking-[0.2em] text-primary">Secure Checkout</p>
              <p className="text-[10px] text-stone-500 leading-relaxed italic max-w-sm">
                Your transaction is secured with 256-bit SSL encryption. We do not store full credit card numbers on our servers.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary (Sticky) */}
        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-32 bg-white p-10 shadow-[0_30px_100px_rgba(0,0,0,0.05)] border border-stone-50 space-y-10">
            <h3 className="font-label-caps text-xs uppercase tracking-[0.3em] border-b border-stone-50 pb-6">Order Summary</h3>
            
            <div className="space-y-8 max-h-[40vh] overflow-y-auto pr-4 scrollbar-hide">
              {cartItems.length > 0 ? cartItems.map((item, idx) => (
                <div key={idx} className="flex gap-6 group">
                  <div className="w-20 aspect-[3/4] bg-stone-100 overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0" />
                  </div>
                  <div className="flex flex-col justify-between py-1 flex-grow">
                    <div>
                      <h4 className="font-h3 text-sm">{item.name}</h4>
                      <p className="text-[9px] text-secondary font-label-caps mt-1 uppercase tracking-widest">{item.material} / Qty: {item.quantity}</p>
                    </div>
                    <p className="font-h1 text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              )) : (
                <p className="text-secondary italic text-sm">Your bag is empty.</p>
              )}
            </div>

            <div className="pt-10 border-t border-stone-50 space-y-5">
              <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-secondary italic">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-secondary italic">
                <span>Shipping (Express)</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="pt-6 flex justify-between items-end">
                <span className="font-label-caps text-xs uppercase tracking-widest">Total</span>
                <span className="font-h1 text-4xl">${(total + shipping).toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full bg-primary text-white py-6 font-label-caps text-xs uppercase tracking-[0.3em] hover:bg-stone-800 transition-all shadow-xl flex items-center justify-center gap-4 group">
              Complete Purchase
              <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
            <p className="text-center">
               <a className="text-[9px] text-stone-400 font-label-caps hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1 uppercase tracking-widest" href="#">Policies & Terms</a>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
