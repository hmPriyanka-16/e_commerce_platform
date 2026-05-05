import React from 'react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cartItems, total, removeFromCart, updateQuantity } = useCart();

  return (
    <div className="max-w-2xl mx-auto px-margin-mobile py-12">
      <header className="mb-16">
        <h1 className="font-h1 text-5xl mb-4">Your Bag</h1>
        <p className="font-body-md text-secondary italic">Selected items for your archive</p>
      </header>

      <div className="space-y-12">
        <AnimatePresence mode="popLayout">
          {cartItems.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-12 border-t border-stone-200"
            >
              <p className="font-body-md text-stone-500 mb-8">Your bag is currently empty.</p>
              <Link to="/collection" className="inline-block px-10 py-4 bg-primary text-white font-label-caps text-[10px] tracking-widest uppercase">
                Return to Collection
              </Link>
            </motion.div>
          ) : (
            cartItems.map(item => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex gap-6 pb-12 border-b border-stone-100 items-center"
              >
                <div className="w-24 aspect-[3/4] overflow-hidden bg-stone-100 flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow space-y-2">
                  <div className="flex justify-between items-start">
                    <h3 className="font-h3 text-xl">{item.name}</h3>
                    <button onClick={() => removeFromCart(item.id)} className="material-symbols-outlined text-stone-400 hover:text-red-500 transition-colors">close</button>
                  </div>
                  <p className="font-label-caps text-[10px] text-secondary tracking-widest uppercase">{item.material}</p>
                  <div className="flex justify-between items-end pt-4">
                    <div className="flex items-center border border-stone-200">
                      <button 
                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="px-3 py-1 hover:bg-stone-100 transition-colors"
                      >-</button>
                      <span className="px-4 font-body-md text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 hover:bg-stone-100 transition-colors"
                      >+</button>
                    </div>
                    <p className="font-body-md text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {cartItems.length > 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-16 space-y-8"
        >
          <div className="flex justify-between items-end border-t-2 border-stone-900 pt-8">
            <span className="font-label-caps text-sm tracking-widest uppercase">Subtotal</span>
            <span className="font-h2 text-3xl font-bold">${total.toFixed(2)}</span>
          </div>
          <p className="font-body-md text-stone-500 text-xs text-right italic">Shipping and taxes calculated at checkout.</p>
          <Link to="/checkout" className="block w-full bg-primary text-white text-center py-6 font-label-caps text-[12px] tracking-[0.3em] uppercase hover:bg-stone-800 transition-colors">
            Proceed to Checkout
          </Link>
        </motion.div>
      )}
    </div>
  );
}
