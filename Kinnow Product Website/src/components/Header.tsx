import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import logo from 'figma:asset/c6e4e47389b00c154723e4ea848353d07a467563.png';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { getTotalItems } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Send Gift', path: '/send-gift' },
    { name: 'Benefits', path: '/benefits' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md border-b border-gray-100' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 md:py-5">
          {/* Logo - Better Touch Target */}
          <Link to="/" className="flex items-center gap-3 group min-h-[44px]">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-white border border-gray-200 group-hover:border-orange-500 transition-colors flex-shrink-0">
              <img src={logo} alt="Pak Kinnow" className="w-full h-full object-cover" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg sm:text-xl tracking-tight text-gray-900 font-semibold">
                Pak Kinnow
              </h1>
              <p className="text-[10px] sm:text-xs text-gray-500 tracking-wider">Premium Citrus</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-4 py-2.5 transition-colors min-h-[44px] flex items-center ${
                  location.pathname === item.path
                    ? 'text-gray-900 font-medium'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Actions - Better Touch Targets */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link 
              to="/checkout"
              className="relative p-2.5 sm:p-3 text-gray-600 hover:text-gray-900 transition-colors rounded-lg hover:bg-gray-50 min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
              {getTotalItems() > 0 && (
                <span className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 w-5 h-5 bg-gray-900 text-white text-xs rounded-full flex items-center justify-center font-medium">
                  {getTotalItems()}
                </span>
              )}
            </Link>
            <Link 
              to="/products"
              className="hidden sm:inline-flex items-center px-5 sm:px-6 py-2.5 sm:py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm sm:text-base min-h-[44px] font-medium"
            >
              Shop Now
            </Link>

            {/* Mobile Menu Button - Larger Touch Target */}
            <button
              className="lg:hidden p-2.5 sm:p-3 text-gray-600 hover:text-gray-900 transition-colors rounded-lg hover:bg-gray-50 min-h-[44px] min-w-[44px] flex items-center justify-center"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu - Better Spacing */}
        {isMenuOpen && (
          <div className="lg:hidden py-6 border-t border-gray-100">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-4 py-3.5 rounded-lg transition-colors text-base min-h-[48px] flex items-center ${
                    location.pathname === item.path
                      ? 'text-gray-900 bg-gray-50 font-medium'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <Link 
                to="/checkout"
                className="flex items-center gap-3 px-4 py-3.5 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors mt-2 min-h-[48px]"
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="text-base">Cart ({getTotalItems()})</span>
              </Link>
              <Link 
                to="/products"
                className="mt-3 px-6 py-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors text-center text-base font-medium min-h-[56px] flex items-center justify-center"
              >
                Shop Now
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}