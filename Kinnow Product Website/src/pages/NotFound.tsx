import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto text-center">
        {/* Animated 404 with Kinnow Theme */}
        <div className="mb-8 md:mb-12">
          <div className="relative inline-block">
            <h1 className="text-9xl sm:text-[12rem] lg:text-[14rem] font-bold text-gray-100 tracking-tight select-none">
              404
            </h1>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-6xl sm:text-7xl lg:text-8xl animate-bounce">
                🍊
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6 md:space-y-8">
          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 font-semibold tracking-tight">
              Oops! Page Not Found
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-xl mx-auto">
              Looks like this kinnow rolled away! The page you're looking for doesn't exist or has been moved.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors text-base sm:text-lg min-h-[56px]"
            >
              <Home className="w-5 h-5" />
              <span>Go Home</span>
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-gray-300 text-gray-900 rounded-xl hover:border-gray-400 transition-colors text-base sm:text-lg min-h-[56px]"
            >
              <Search className="w-5 h-5" />
              <span>Browse Products</span>
            </Link>
          </div>

          {/* Helpful Links */}
          <div className="pt-8 md:pt-12">
            <p className="text-sm text-gray-500 mb-4">You might be looking for:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'Products', path: '/products' },
                { name: 'About Us', path: '/about' },
                { name: 'Contact', path: '/contact' },
              ].map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-sm text-gray-600 hover:text-orange-600 transition-colors underline"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
