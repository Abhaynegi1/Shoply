import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">S</span>
              </div>
              <span className="text-lg font-bold text-gray-900">Shoply</span>
            </div>
            <p className="text-sm text-gray-600">
              Your premium shopping destination for quality products.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/category/electronics" className="text-gray-600 hover:text-gray-900">Electronics</Link></li>
              <li><Link to="/category/clothing" className="text-gray-600 hover:text-gray-900">Clothing</Link></li>
              <li><Link to="/category/home-garden" className="text-gray-600 hover:text-gray-900">Home & Garden</Link></li>
              <li><Link to="/category/sports-outdoors" className="text-gray-600 hover:text-gray-900">Sports</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/help" className="text-gray-600 hover:text-gray-900">Help Center</Link></li>
              <li><Link to="/shipping" className="text-gray-600 hover:text-gray-900">Shipping Info</Link></li>
              <li><Link to="/returns" className="text-gray-600 hover:text-gray-900">Returns</Link></li>
              <li><Link to="/contact" className="text-gray-600 hover:text-gray-900">Contact Us</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-gray-600 hover:text-gray-900">About Us</Link></li>
              <li><Link to="/careers" className="text-gray-600 hover:text-gray-900">Careers</Link></li>
              <li><Link to="/privacy" className="text-gray-600 hover:text-gray-900">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-gray-600 hover:text-gray-900">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-6 pt-6 text-center">
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} Shoply. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
