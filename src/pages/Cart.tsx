import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import { CartItem } from '../components/cart/CartItem';
import { useCartStore } from '../store/useStore';
import { formatPrice } from '../utils/helpers';

export const Cart: React.FC = () => {
  const { items, clearCart, getTotalItems, getTotalPrice } = useCartStore();
  
  const subtotal = getTotalPrice();
  const tax = subtotal * 0.08; // 8% tax
  const shipping = subtotal > 50 ? 0 : 5.99; // Free shipping over $50
  const total = subtotal + tax + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-24 h-24 bg-[#5BA4B0]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-12 h-12 text-[#5BA4B0]" />
            </div>
            <h1 className="text-3xl font-bold text-[#2D3748] mb-4">Your cart is empty</h1>
            <p className="text-lg text-[#718096] mb-8">
              Looks like you haven't added any products to your cart yet. 
              Start shopping to discover amazing products!
            </p>
            <Link
              to="/"
              className="inline-flex items-center bg-[#5BA4B0] hover:bg-[#4A8A94] text-white px-8 py-4 rounded-lg font-medium text-lg shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Start Shopping
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#2D3748] mb-2">Shopping Cart</h1>
            <p className="text-[#718096]">
              {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
              
              {/* Clear Cart Button */}
              <div className="flex justify-end">
                <button
                  onClick={clearCart}
                  className="inline-flex items-center px-4 py-2 text-[#718096] hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Cart Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl border border-gray-100 p-6 sticky top-24">
                <h2 className="text-xl font-semibold text-[#2D3748] mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-[#718096]">
                    <span>Subtotal ({getTotalItems()} items)</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  
                  <div className="flex justify-between text-[#718096]">
                    <span>Tax (8%)</span>
                    <span>{formatPrice(tax)}</span>
                  </div>
                  
                  <div className="flex justify-between text-[#718096]">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? 'text-[#48BB78] font-medium' : ''}>
                      {shipping === 0 ? 'Free' : formatPrice(shipping)}
                    </span>
                  </div>
                  
                  {shipping > 0 && (
                    <div className="text-sm text-[#48BB78] bg-[#48BB78]/10 p-3 rounded-lg">
                      🚚 Add {formatPrice(50 - subtotal)} more for free shipping!
                    </div>
                  )}
                  
                  <hr className="border-gray-200" />
                  
                  <div className="flex justify-between text-lg font-bold text-[#2D3748]">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <button className="w-full bg-[#5BA4B0] hover:bg-[#4A8A94] text-white py-4 px-6 rounded-lg font-medium text-lg shadow-lg transition-all duration-300 transform hover:scale-[1.02] mb-4">
                  Proceed to Checkout
                </button>
                
                {/* Continue Shopping */}
                <Link
                  to="/"
                  className="block w-full text-center py-3 px-6 border border-[#5BA4B0] text-[#5BA4B0] rounded-lg font-medium hover:bg-[#5BA4B0] hover:text-white transition-all duration-200"
                >
                  Continue Shopping
                </Link>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center justify-center space-x-4 text-xs text-[#718096]">
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-[#48BB78] rounded-full mr-2"></div>
                      Secure Checkout
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-[#48BB78] rounded-full mr-2"></div>
                      Free Returns
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
