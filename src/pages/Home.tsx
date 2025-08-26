import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Star, Shield, Truck, Award, Heart } from 'lucide-react';
import { ProductCard } from '../components/product/ProductCard';
import { Product } from '../types';
import { useProductsQuery } from '../hooks/useProducts';

export const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { data: productsApi } = useProductsQuery('all');
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  useEffect(() => {
    if (productsApi && productsApi.length) {
      setFeaturedProducts(productsApi.slice(0, 8));
    }
  }, [productsApi]);

  // Auto-advance hero carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const heroSlides = [
    {
      title: "Discover Quality Products",
      subtitle: "Curated collections for modern living",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1400&h=800&fit=crop",
      cta: "Shop Now",
      secondaryCta: "Learn More"
    },
    {
      title: "Premium Shopping Experience", 
      subtitle: "Fast shipping, easy returns, exceptional service",
      image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1400&h=800&fit=crop",
      cta: "Explore Products",
      secondaryCta: "View Categories"
    },
    {
      title: "Trusted by Thousands",
      subtitle: "Join our community of satisfied customers",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1400&h=800&fit=crop",
      cta: "Start Shopping", 
      secondaryCta: "Read Reviews"
    }
  ];

  const features = [
    { icon: Shield, title: "Premium Quality", description: "Carefully selected products" },
    { icon: Truck, title: "Fast Shipping", description: "Free shipping on orders over $50" },
    { icon: Award, title: "Best Prices", description: "Competitive pricing guaranteed" },
    { icon: Heart, title: "Customer Love", description: "99% satisfaction rate" }
  ];

  const categories = [
    { name: "Electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop", count: 12 },
    { name: "Clothing", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop", count: 18 },
    { name: "Home & Garden", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop", count: 15 },
    { name: "Sports & Outdoors", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop", count: 10 }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroSlides[currentSlide].image} 
            alt="Hero background"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30"></div>
        </div>
        
        <div className="relative z-10 flex items-center h-full px-4">
          <div className="max-w-6xl mx-auto w-full">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white leading-tight">
                {heroSlides[currentSlide].title}
              </h1>
              <p className="text-lg md:text-xl mb-8 text-white/90 leading-relaxed">
                {heroSlides[currentSlide].subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                                 <button className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg">
                  {heroSlides[currentSlide].cta}
                </button>
                <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all">
                  {heroSlides[currentSlide].secondaryCta}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Navigation Dots */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white scale-110' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>


      {/* Product Features Bar */}
      <section className="py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                                 <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-3">
                   <feature.icon className="w-6 h-6 text-sky-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Showcase */}
      <section className="py-10 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold text-center text-gray-900 mb-8">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <Link 
                key={index} 
                to={`/category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="group block"
              >
                <div className="relative overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-all duration-200">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <h3 className="font-semibold">{category.name}</h3>
                    <p className="text-sm opacity-90">{category.count} products</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-10 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold text-center text-gray-900 mb-8">
            Featured Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link 
              to="/category/all"
              className="inline-flex items-center bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              View All Products
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
