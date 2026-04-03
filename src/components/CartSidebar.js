"use client";
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, X, Plus, Minus, Send, Trash2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartSidebar() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, isCartOpen, setIsCartOpen, checkoutWhatsApp } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] cursor-pointer"
          />

          {/* Sidebar */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-[101] flex flex-col pt-20"
          >
            {/* Header */}
            <div className="p-6 border-b flex justify-between items-center bg-primary text-white">
              <div className="flex items-center gap-3">
                <ShoppingCart className="w-6 h-6" />
                <h2 className="text-xl font-display font-bold">Your Order</h2>
                <span className="bg-secondary text-black text-xs font-bold px-2 py-1 rounded-full">{cartItems.length} items</span>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="text-center py-20 opacity-40">
                  <ShoppingCart className="w-20 h-20 mx-auto mb-4" />
                  <p className="text-lg font-bold">Your cart is empty.</p>
                  <p className="text-sm">Start adding some delicious food!</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item._id} className="flex gap-4 group">
                    <div className="w-20 h-20 bg-gray-100 rounded-2xl flex-shrink-0 relative overflow-hidden">
                       <img src={item.image} alt={item.name} className="w-full h-full object-contain p-2" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800 line-clamp-1 group-hover:text-primary transition">{item.name}</h3>
                      <p className="text-primary font-black mb-2">{item.price}</p>
                      
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                          <button 
                            onClick={() => updateQuantity(item._id, -1)}
                            className="p-1 hover:bg-white rounded-md transition hover:shadow-sm"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item._id, 1)}
                            className="p-1 hover:bg-white rounded-md transition hover:shadow-sm"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item._id)}
                          className="text-gray-400 hover:text-red-500 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t bg-gray-50 space-y-6">
                <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-inner border border-gray-100">
                  <span className="text-gray-500 font-bold uppercase text-xs tracking-widest">Grand Total</span>
                  <span className="text-3xl font-black text-primary">{totalPrice} Rs.</span>
                </div>
                
                <button 
                  onClick={checkoutWhatsApp}
                  className="w-full bg-[#25D366] text-white py-4 rounded-[1.5rem] font-bold text-lg flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition shadow-xl shadow-green-200"
                >
                  <Send className="w-5 h-5" />
                  Order via WhatsApp
                </button>
                <p className="text-[10px] text-center text-gray-400 font-medium px-4">
                  By clicking, you will be redirected to WhatsApp to confirm your order details and delivery address.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
