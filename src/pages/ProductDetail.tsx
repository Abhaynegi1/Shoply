import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star, ChevronLeft, ChevronRight, Share2, Truck, Shield, RotateCcw } from 'lucide-react';
import { ProductCard } from '../components/product/ProductCard';
import { Rating } from '../components/common/Rating';
import { useCartStore, useWishlistStore } from '../store/useStore';
import { formatPrice, calculateDiscount } from '../utils/helpers';
import { useProductQuery, useProductsQuery } from '../hooks/useProducts';
import { Product } from '../types';

export const ProductDetail: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { addItem } = useCartStore();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();

  const { data, isLoading, isError } = useProductQuery(productId);
  useEffect(() => {
    setProduct(data ?? null);
    setLoading(isLoading);
    setError(isError ? 'Failed to load product' : null);
  }, [data, isLoading, isError]);

  const handleAddToCart = () => {
    if (product) {
      addItem(product, quantity);
    }
  };

  const handleWishlistToggle = () => {
    if (product) {
      if (isInWishlist(product.id)) {
        removeFromWishlist(product.id);
      } else {
        addToWishlist(product);
      }
    }
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity > 0) {
      setQuantity(newQuantity);
    }
  };

  const { data: allProducts } = useProductsQuery('all');
  const getRelatedProducts = () => {
    if (!product || !allProducts) return [];
    return allProducts
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Image skeleton */}
              <div className="aspect-square bg-gray-200 rounded-xl animate-pulse"></div>
              
              {/* Content skeleton */}
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="bg-gray-200 h-8 rounded animate-pulse"></div>
                  <div className="bg-gray-200 h-6 rounded w-3/4 animate-pulse"></div>
                  <div className="bg-gray-200 h-6 rounded w-1/2 animate-pulse"></div>
                </div>
                <div className="bg-gray-200 h-12 rounded animate-pulse"></div>
                <div className="bg-gray-200 h-32 rounded animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-[#2D3748] mb-4">Product Not Found</h1>
          <p className="text-lg text-[#718096] mb-8">{error || 'The product you are looking for does not exist.'}</p>
          <Link
            to="/"
            className="inline-flex items-center bg-[#5BA4B0] hover:bg-[#4A8A94] text-white px-8 py-4 rounded-lg font-medium text-lg shadow-lg transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <ol className="flex items-center space-x-2 text-sm text-[#718096]">
              <li>
                <Link to="/" className="hover:text-[#5BA4B0] transition-colors">
                  Home
                </Link>
              </li>
              <li className="flex items-center">
                <ChevronLeft className="w-4 h-4 mx-1" />
                <Link to={`/category/${product.category.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-[#5BA4B0] transition-colors">
                  {product.category}
                </Link>
              </li>
              <li className="flex items-center">
                <ChevronLeft className="w-4 h-4 mx-1" />
                <span className="text-[#2D3748]">{product.name}</span>
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="aspect-square bg-white rounded-xl border border-gray-100 overflow-hidden">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnail Gallery */}
              {product.images.length > 1 && (
                <div className="grid grid-cols-5 gap-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`aspect-square bg-white rounded-lg border-2 overflow-hidden transition-all duration-200 ${
                        index === selectedImage
                          ? 'border-[#5BA4B0] ring-2 ring-[#5BA4B0]/20'
                          : 'border-gray-200 hover:border-[#5BA4B0]/50'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Header */}
              <div>
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-sm text-[#718096]">{product.brand}</span>
                  <div className="w-1 h-1 bg-[#718096] rounded-full"></div>
                  <span className="text-sm text-[#718096]">{product.category}</span>
                </div>
                
                <h1 className="text-3xl font-bold text-[#2D3748] mb-4 leading-tight">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center space-x-3 mb-4">
                  <Rating rating={product.rating} size="lg" showNumber />
                  <span className="text-[#718096]">({product.reviewCount} reviews)</span>
                </div>
              </div>

              {/* Price */}
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl font-bold text-[#2D3748]">
                    {formatPrice(product.price)}
                  </span>
                  {hasDiscount && (
                    <>
                      <span className="text-xl text-[#718096] line-through">
                        {formatPrice(product.originalPrice!)}
                      </span>
                      <span className="bg-[#F5D547] text-[#2D3748] px-3 py-1 rounded-full text-sm font-semibold">
                        Save {calculateDiscount(product.originalPrice!, product.price)}%
                      </span>
                    </>
                  )}
                </div>
                
                {hasDiscount && (
                  <p className="text-sm text-[#48BB78] font-medium">
                    Limited time offer! Save {formatPrice(product.originalPrice! - product.price)} today.
                  </p>
                )}
              </div>

              {/* Stock Status */}
              <div className={`inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium ${
                product.inStock 
                  ? 'bg-[#48BB78]/10 text-[#48BB78]' 
                  : 'bg-red-100 text-red-600'
              }`}>
                {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
              </div>

              {/* Description */}
              <div>
                <h3 className="font-semibold text-[#2D3748] mb-2">Description</h3>
                <p className="text-[#718096] leading-relaxed">{product.description}</p>
              </div>

              {/* Features */}
              {product.features.length > 0 && (
                <div>
                  <h3 className="font-semibold text-[#2D3748] mb-3">Key Features</h3>
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-[#5BA4B0] rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-[#718096]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Quantity and Actions */}
              <div className="space-y-4">
                {/* Quantity Selector */}
                <div className="flex items-center space-x-4">
                  <label className="font-medium text-[#2D3748]">Quantity:</label>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleQuantityChange(quantity - 1)}
                      disabled={quantity <= 1}
                      className={`w-10 h-10 rounded-lg border transition-all duration-200 flex items-center justify-center ${
                        quantity <= 1
                          ? 'border-gray-200 text-gray-300 cursor-not-allowed'
                          : 'border-[#5BA4B0] text-[#5BA4B0] hover:bg-[#5BA4B0] hover:text-white'
                      }`}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    
                    <span className="w-16 text-center font-medium text-[#2D3748]">
                      {quantity}
                    </span>
                    
                    <button
                      onClick={() => handleQuantityChange(quantity + 1)}
                      className="w-10 h-10 rounded-lg border border-[#5BA4B0] text-[#5BA4B0] hover:bg-[#5BA4B0] hover:text-white transition-all duration-200 flex items-center justify-center"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                  <button
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                    className={`flex-1 py-4 px-6 rounded-lg font-medium text-lg transition-all duration-200 flex items-center justify-center space-x-2 ${
                      product.inStock
                        ? 'bg-[#5BA4B0] text-white hover:bg-[#4A8A94] shadow-lg transform hover:scale-[1.02]'
                        : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
                  </button>
                  
                  <button
                    onClick={handleWishlistToggle}
                    className={`px-6 py-4 rounded-lg border-2 transition-all duration-200 flex items-center justify-center space-x-2 ${
                      isWishlisted
                        ? 'border-red-500 text-red-500 hover:bg-red-50'
                        : 'border-[#5BA4B0] text-[#5BA4B0] hover:bg-[#5BA4B0] hover:text-white'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                    <span>{isWishlisted ? 'Saved' : 'Save'}</span>
                  </button>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#48BB78]/10 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Truck className="w-6 h-6 text-[#48BB78]" />
                  </div>
                  <p className="text-xs text-[#718096]">Free Shipping</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#48BB78]/10 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Shield className="w-6 h-6 text-[#48BB78]" />
                  </div>
                  <p className="text-xs text-[#718096]">Secure Payment</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#48BB78]/10 rounded-full flex items-center justify-center mx-auto mb-2">
                    <RotateCcw className="w-6 h-6 text-[#48BB78]" />
                  </div>
                  <p className="text-xs text-[#718096]">Easy Returns</p>
                </div>
              </div>
            </div>
          </div>

          {/* Specifications */}
          {Object.keys(product.specifications).length > 0 && (
            <div className="bg-white rounded-xl border border-gray-100 p-8 mb-16">
              <h2 className="text-2xl font-semibold text-[#2D3748] mb-6">Specifications</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-3 border-b border-gray-100 last:border-b-0">
                    <span className="font-medium text-[#2D3748]">{key}</span>
                    <span className="text-[#718096]">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related Products */}
          <div>
            <h2 className="text-2xl font-semibold text-[#2D3748] mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {getRelatedProducts().map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
