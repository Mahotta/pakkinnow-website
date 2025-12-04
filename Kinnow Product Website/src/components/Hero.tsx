import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight, CheckCircle, Star, Sparkles } from 'lucide-react';

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const scrollToProduct = () => {
    const element = document.getElementById('product');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-32 pb-24 overflow-hidden">
      {/* Elegant Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-amber-50/50 to-white"></div>
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-orange-100/40 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-amber-100/40 to-transparent rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fadeIn">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-md border border-orange-100">
              <Sparkles className="w-4 h-4 text-orange-500" />
              <span className="text-sm tracking-wide text-gray-700">Farm Fresh & Organic</span>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-orange-400 text-orange-400" />
                ))}
              </div>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl leading-tight">
                <span className="block text-gray-900">Premium</span>
                <span className="block gradient-text text-6xl lg:text-8xl">Kinnow</span>
                <span className="block text-gray-800">Mandarin Oranges</span>
              </h1>
              <div className="h-1 w-24 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full"></div>
            </div>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
              Experience the sweetest, juiciest kinnow mandarin oranges harvested fresh from our farms in Pakistan. 
              100% natural, no chemicals, straight to your doorstep.
            </p>
            
            <div className="space-y-4 pt-4">
              {[
                'Farm Fresh - Picked at Peak Ripeness',
                '100% Natural - No Chemicals or Pesticides',
                'Direct from Farm - Best Prices Guaranteed'
              ].map((text, index) => (
                <div key={index} className="flex items-center gap-4 group">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-gray-700">{text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button 
                onClick={scrollToContact}
                className="group relative px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all hover:scale-105"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-orange-600 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                <span className="relative flex items-center justify-center gap-3">
                  <ShoppingBag className="w-5 h-5" />
                  <span>Order Now</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button 
                onClick={scrollToProduct}
                className="px-8 py-4 bg-white border-2 border-orange-200 text-orange-600 rounded-2xl hover:bg-orange-50 hover:border-orange-300 transition-all shadow-md hover:shadow-lg"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-72 h-72 bg-gradient-to-br from-orange-300 to-orange-500 rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute -bottom-6 -left-6 w-72 h-72 bg-gradient-to-br from-amber-300 to-orange-400 rounded-full opacity-20 blur-3xl"></div>
            
            {/* Main Image Container */}
            <div className="relative hover-lift">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-600 rounded-[2.5rem] transform rotate-3"></div>
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl transform -rotate-1 hover:rotate-0 transition-transform duration-500 border-8 border-white">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1605723937077-66a33776015c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG1hbmRhcmluJTIwb3Jhbmdlc3xlbnwxfHx8fDE3NjQ3NTY2MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Fresh Kinnow Mandarin Oranges"
                  className="w-full h-auto"
                />
              </div>
            </div>
            
            {/* Floating Badges */}
            <div className="absolute -bottom-8 -left-8 bg-white rounded-3xl shadow-2xl p-6 border-4 border-orange-100 hover-lift">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center">
                  <span className="text-3xl">🏆</span>
                </div>
                <div>
                  <p className="text-2xl text-gray-900">Premium</p>
                  <p className="text-sm text-gray-600">Quality Assured</p>
                </div>
              </div>
            </div>

            <div className="absolute -top-8 -right-8 bg-white rounded-3xl shadow-2xl p-6 border-4 border-orange-100 hover-lift">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center">
                  <span className="text-3xl">🌱</span>
                </div>
                <div>
                  <p className="text-2xl text-gray-900">100%</p>
                  <p className="text-sm text-gray-600">Organic</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShoppingBag(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
