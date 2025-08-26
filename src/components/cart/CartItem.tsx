import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem as CartItemType } from '../../types';
import { useCartStore } from '../../store/useStore';
import { formatPrice, calculateDiscount } from '../../utils/helpers';
import { Rating } from '../common/Rating';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeItem } = useCartStore();
  const { product, quantity } = item;

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity > 0) {
      updateQuantity(product.id, newQuantity);
    }
  };

  const handleRemove = () => {
    removeItem(product.id);
  };

  const itemTotal = product.price * quantity;
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-sm transition-all duration-200">
      <div className="flex items-center gap-4">
        {/* Product Image */}
        <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
          <img 
            src={product.images[0]} 
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-gray-900 text-sm line-clamp-1 mb-1">
                {product.name}
              </h3>
              <p className="text-gray-500 text-xs mb-1">{product.brand}</p>
              
              {/* Price */}
              <div className="flex items-center gap-2">
                {hasDiscount && (
                  <span className="text-xs text-gray-400 line-through">
                    {formatPrice(product.originalPrice!)}
                  </span>
                )}
                <span className="font-semibold text-gray-900 text-sm">
                  {formatPrice(product.price)}
                </span>
              </div>
            </div>

            {/* Remove Button */}
            <button
              onClick={handleRemove}
              className="p-1 text-gray-400 hover:text-red-500 transition-colors"
              title="Remove item"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* Quantity Controls and Total */}
          <div className="flex items-center justify-between">
            {/* Quantity Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleQuantityChange(quantity - 1)}
                disabled={quantity <= 1}
                className={`w-7 h-7 rounded border flex items-center justify-center text-sm ${
                  quantity <= 1
                    ? 'border-gray-200 text-gray-300 cursor-not-allowed'
                    : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Minus className="w-3 h-3" />
              </button>
              
              <span className="w-8 text-center font-medium text-sm">
                {quantity}
              </span>
              
              <button
                onClick={() => handleQuantityChange(quantity + 1)}
                className="w-7 h-7 rounded border border-gray-300 text-gray-600 hover:bg-gray-50 flex items-center justify-center"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>

            {/* Item Total */}
            <div className="text-right">
              <div className="font-semibold text-gray-900 text-sm">
                {formatPrice(itemTotal)}
              </div>
              {quantity > 1 && (
                <div className="text-xs text-gray-500">
                  {quantity} × {formatPrice(product.price)}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
