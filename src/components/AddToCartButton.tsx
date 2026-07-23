import React, { useState } from 'react';
import { ShoppingCart, Check, Zap } from 'lucide-react';
import type { Product } from '../types';
import { CartProvider, useCart } from '../context/CartContext';

interface AddToCartButtonProps {
  product: Product;
}

const AddToCartContent: React.FC<AddToCartButtonProps> = ({ product }) => {
  const { addToCart, cartItems } = useCart();
  const [quantity, setQuantity] = useState(1);

  const isInCart = cartItems.some((item) => item.product.id === product.id);

  const handleBuyNow = () => {
    addToCart(product, quantity);
    window.location.href = '/cart';
  };

  return (
    <div className="space-y-4 pt-4 border-t border-slate-800">
      <div className="flex items-center space-x-4">
        <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Quantity</span>
        <div className="flex items-center space-x-2 bg-slate-900 border border-slate-800 rounded-xl p-1">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-3 py-1 text-slate-400 hover:text-white font-bold"
          >
            -
          </button>
          <span className="w-8 text-center text-sm font-bold text-white">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="px-3 py-1 text-slate-400 hover:text-white font-bold"
          >
            +
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => addToCart(product, quantity)}
          className={`py-3.5 px-6 rounded-xl text-sm font-extrabold transition-all flex items-center justify-center gap-2 ${
            isInCart
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
              : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-glow-cyan'
          }`}
        >
          {isInCart ? <Check className="w-5 h-5" /> : <ShoppingCart className="w-5 h-5" />}
          <span>{isInCart ? 'In Cart (Add More)' : 'Add to Shopping Cart'}</span>
        </button>

        <button
          onClick={handleBuyNow}
          className="py-3.5 px-6 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-sm border border-slate-700 transition-all flex items-center justify-center gap-2"
        >
          <Zap className="w-5 h-5 text-cyan-400" />
          <span>Buy Now & Checkout</span>
        </button>
      </div>
    </div>
  );
};

export const AddToCartButton: React.FC<AddToCartButtonProps> = (props) => {
  return (
    <CartProvider>
      <AddToCartContent {...props} />
    </CartProvider>
  );
};

export default AddToCartButton;
