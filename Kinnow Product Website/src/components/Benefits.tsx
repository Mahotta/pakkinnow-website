import React from 'react';
import { Sparkles, Shield, Smile, Zap, Sun, Droplets, ArrowRight } from 'lucide-react';

export function Benefits() {
  const benefits = [
    {
      icon: Shield,
      title: 'Immunity Boost',
      description: 'High Vitamin C content strengthens your immune system and helps fight off infections.',
      gradient: 'from-blue-500 to-cyan-600'
    },
    {
      icon: Smile,
      title: 'Healthy Skin',
      description: 'Antioxidants and vitamins promote collagen production for glowing, youthful skin.',
      gradient: 'from-pink-500 to-rose-600'
    },
    {
      icon: Zap,
      title: 'Energy Boost',
      description: 'Natural sugars provide quick, sustained energy without the crash.',
      gradient: 'from-yellow-500 to-orange-600'
    },
    {
      icon: Sun,
      title: 'Better Mood',
      description: 'The fresh, citrus aroma has been shown to reduce stress and improve mood.',
      gradient: 'from-amber-500 to-orange-600'
    },
    {
      icon: Droplets,
      title: 'Hydrating',
      description: '85% water content helps maintain optimal hydration levels throughout the day.',
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      icon: Sparkles,
      title: 'Low Calorie',
      description: 'Perfect healthy snack with only 40-50 calories per fruit. Guilt-free!',
      gradient: 'from-purple-500 to-pink-600'
    }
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
    <section id="benefits" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-orange-50/30 to-white"></div>
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-orange-600" />
            <span className="text-sm tracking-widest text-orange-700">HEALTH BENEFITS</span>
          </div>
          <h2 className="text-5xl lg:text-6xl text-gray-900 mb-6">
            Why <span className="gradient-text">Kinnow</span> is Good for You
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Kinnow mandarin oranges are not just delicious—they're packed with nutrients 
            that support your overall health and wellbeing.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div 
                key={index}
                className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover-lift overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-orange-50 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="relative">
                  <div className={`w-16 h-16 bg-gradient-to-br ${benefit.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-2xl text-gray-900 mb-4">{benefit.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="relative rounded-[2.5rem] overflow-hidden elegant-shadow">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtNi42MjcgNS4zNzMtMTIgMTItMTJzMTIgNS4zNzMgMTIgMTItNS4zNzMgMTItMTIgMTItMTItNS4zNzMtMTItMTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40"></div>
          
          <div className="relative px-8 py-16 lg:py-20 text-center text-white">
            <div className="max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
                <span className="text-sm tracking-wider">SPECIAL OFFER</span>
              </div>
              
              <h3 className="text-4xl lg:text-5xl mb-6">
                Start Your Healthy Journey Today
              </h3>
              <p className="text-xl mb-10 text-orange-100 max-w-2xl mx-auto leading-relaxed">
                Experience the natural goodness of farm-fresh kinnow mandarin oranges. 
                Perfect for the whole family!
              </p>
              
              <button 
                onClick={scrollToContact}
                className="group inline-flex items-center gap-3 px-10 py-5 bg-white text-orange-600 rounded-2xl hover:bg-orange-50 transition-all shadow-2xl hover:scale-105 text-lg"
              >
                <span>Order Your Fresh Kinnow Now</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </button>
              
              <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 text-orange-100">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  <span>100% Money Back Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  <span>Premium Quality Assured</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
