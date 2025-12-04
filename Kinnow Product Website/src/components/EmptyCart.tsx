import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';

export function EmptyCart() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto text-center">
        {/* Empty Cart Icon */}
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 md:w-32 md:h-32 bg-gray-50 rounded-full mb-6">
            <ShoppingBag className="w-12 h-12 md:w-16 md:h-16 text-gray-300" strokeWidth={1.5} />
          </div>
          <div className="text-6xl mb-4">🍊</div>
        </div>

        <div className="space-y-4 md:space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-gray-900 font-semibold tracking-tight">
              Your Cart is Empty
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Start adding some fresh, juicy kinnow mandarin oranges to your cart!
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors text-base sm:text-lg min-h-[56px] mt-2"
          >
            <span>Browse Products</span>
            <ArrowRight className="w-5 h-5" />
          </Link>

          {/* Quick Links */}
          <div className="pt-6 border-t border-gray-100 mt-8">
            <p className="text-sm text-gray-500 mb-3">Need help?</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/about" className="text-sm text-gray-600 hover:text-orange-600 transition-colors underline">
                About Us
              </Link>
              <Link to="/benefits" className="text-sm text-gray-600 hover:text-orange-600 transition-colors underline">
                Health Benefits
              </Link>
              <Link to="/contact" className="text-sm text-gray-600 hover:text-orange-600 transition-colors underline">
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
