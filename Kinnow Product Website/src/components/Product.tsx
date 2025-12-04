import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Package, Scale, MapPin, Calendar, Droplets, Sun, Sparkles, TrendingUp } from 'lucide-react';

export function Product() {
  const specs = [
    { icon: Package, title: 'Packaging Options', description: 'Available in 5kg, 10kg, and 20kg boxes. Custom orders welcome.', color: 'from-blue-500 to-cyan-600' },
    { icon: Scale, title: 'Average Weight', description: 'Each kinnow weighs approximately 80-120 grams. Sweet and juicy.', color: 'from-purple-500 to-pink-600' },
    { icon: MapPin, title: 'Origin', description: 'Grown in the finest citrus regions of Punjab, Pakistan.', color: 'from-green-500 to-emerald-600' },
    { icon: Calendar, title: 'Peak Season', description: 'December to March. Best quality and exceptional flavor.', color: 'from-orange-500 to-amber-600' }
  ];

  const nutrition = [
    { icon: '💪', title: 'Vitamin C', description: 'Boosts immune system and promotes healthy skin', gradient: 'from-orange-400 to-orange-600' },
    { icon: '✨', title: 'Antioxidants', description: 'Fights free radicals and reduces inflammation', gradient: 'from-purple-400 to-purple-600' },
    { icon: '💧', title: 'Hydration', description: 'High water content keeps you hydrated', gradient: 'from-blue-400 to-cyan-600' },
    { icon: '🌿', title: 'Fiber', description: 'Supports digestive health and regularity', gradient: 'from-green-400 to-emerald-600' }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="product" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-amber-50/20 to-white"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span className="text-sm tracking-widest text-amber-700">OUR PRODUCT</span>
          </div>
          <h2 className="text-5xl lg:text-6xl text-gray-900 mb-6">
            Premium <span className="gradient-text">Kinnow</span> Mandarin Oranges
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            The finest quality kinnow oranges, known for their exceptional sweetness, 
            easy-to-peel skin, and naturally juicy segments.
          </p>
        </div>

        {/* Product Showcase */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Product Images */}
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-6">
              <div className="relative group hover-lift">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
                <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1605723937077-66a33776015c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG1hbmRhcmluJTIwb3Jhbmdlc3xlbnwxfHx8fDE3NjQ3NTY2MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Fresh Kinnow"
                    className="w-full h-72 object-cover"
                  />
                </div>
              </div>
              <div className="relative group hover-lift">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
                <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBmYXJtJTIwaGFydmVzdHxlbnwxfHx8fDE3NjQ3NTY2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Kinnow harvest"
                    className="w-full h-72 object-cover"
                  />
                </div>
              </div>
              <div className="col-span-2 relative group hover-lift">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-amber-600 rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
                <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1758810741776-893cb528a61a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXRydXMlMjBmcnVpdHMlMjBiYXNrZXR8ZW58MXx8fHwxNzY0NzU2NjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Kinnow basket"
                    className="w-full h-72 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <h3 className="text-4xl text-gray-900 mb-4">Product Specifications</h3>
              <div className="h-1 w-20 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mb-6"></div>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our kinnow mandarin oranges are carefully selected and graded to ensure you receive 
                only the best quality fruit. Each orange is a perfect balance of sweetness and tanginess.
              </p>
            </div>

            <div className="space-y-4">
              {specs.map((spec, index) => {
                const Icon = spec.icon;
                return (
                  <div key={index} className="group flex items-start gap-5 p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover-lift">
                    <div className={`flex-shrink-0 w-14 h-14 bg-gradient-to-br ${spec.color} rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h5 className="text-xl text-gray-900 mb-2">{spec.title}</h5>
                      <p className="text-gray-600 leading-relaxed">{spec.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button 
              onClick={scrollToContact}
              className="group w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:scale-105 flex items-center justify-center gap-2"
            >
              <Package className="w-5 h-5" />
              <span>Get a Quote</span>
              <TrendingUp className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Nutritional Benefits */}
        <div className="relative bg-white rounded-[2.5rem] shadow-2xl p-12 lg:p-16 border border-gray-100">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-orange-100 to-transparent rounded-full opacity-50 blur-3xl"></div>
          
          <div className="relative">
            <div className="text-center mb-16">
              <h3 className="text-4xl lg:text-5xl text-gray-900 mb-4">Nutritional Benefits</h3>
              <div className="h-1 w-20 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mx-auto"></div>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {nutrition.map((item, index) => (
                <div key={index} className="group text-center hover-lift">
                  <div className={`w-24 h-24 bg-gradient-to-br ${item.gradient} rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                    <span className="text-5xl">{item.icon}</span>
                  </div>
                  <h5 className="text-xl text-gray-900 mb-3">{item.title}</h5>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
