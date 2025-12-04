import React from 'react';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ArrowRight, Check, Leaf, Award, Truck, Shield } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: Leaf,
      title: '100% Organic',
      description: 'Grown naturally without harmful chemicals'
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Hand-picked at peak ripeness'
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Fresh delivery within 2-4 days'
    },
    {
      icon: Shield,
      title: 'Quality Guaranteed',
      description: '100% satisfaction or money back'
    }
  ];

  const stats = [
    { number: '27+', label: 'Years Experience' },
    { number: '100%', label: 'Organic' },
    { number: '2-4', label: 'Days Delivery' },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section - Enhanced Typography & Spacing */}
      <section className="pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
            {/* Left Content - Better Mobile Typography */}
            <div className="space-y-8 md:space-y-10">
              <div className="space-y-6 md:space-y-8">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.1] tracking-tight">
                  <span className="block text-gray-900 font-light">Premium</span>
                  <span className="block gradient-text text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-semibold tracking-tighter">Kinnow</span>
                  <span className="block text-gray-700 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light">Mandarin Oranges</span>
                </h1>
                <div className="w-20 h-0.5 bg-gradient-to-r from-orange-500 to-transparent"></div>
              </div>
              
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 leading-relaxed max-w-xl">
                Experience the sweetest, juiciest kinnow mandarin oranges harvested fresh from our farms in Sargodha, Pakistan.
              </p>
              
              <div className="space-y-4 pt-2">
                {[
                  'Farm Fresh - Picked at Peak Ripeness',
                  '100% Natural - No Chemicals',
                  'Direct from Farm - Best Prices'
                ].map((text, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 min-w-[24px] rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                    </div>
                    <span className="text-base sm:text-lg text-gray-700">{text}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Link 
                  to="/products"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors text-base sm:text-lg min-h-[56px]"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link 
                  to="/about"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 text-gray-900 rounded-xl hover:border-gray-400 transition-colors text-base sm:text-lg min-h-[56px]"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* Right Image - Better Mobile Aspect Ratio */}
            <div className="relative order-first lg:order-last">
              <div className="aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] rounded-2xl overflow-hidden elegant-shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1605723937077-66a33776015c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG1hbmRhcmluJTIwb3Jhbmdlc3xlbnwxfHx8fDE3NjQ3NTY2MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Fresh Kinnow Mandarin Oranges"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating Badge - Better Mobile Position */}
              <div className="absolute -bottom-4 sm:-bottom-6 left-4 sm:-left-6 bg-white rounded-xl sm:rounded-2xl elegant-shadow-lg p-4 sm:p-6 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="text-3xl sm:text-4xl">🍊</div>
                  <div>
                    <p className="text-xl sm:text-2xl lg:text-3xl text-gray-900 font-semibold tracking-tight">Rs 3,499</p>
                    <p className="text-xs sm:text-sm text-gray-600">Per 10kg Box</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Better Spacing */}
      <section className="py-16 md:py-24 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl gradient-text mb-2 font-semibold tracking-tight">{stat.number}</p>
                <p className="text-sm sm:text-base lg:text-lg text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - Enhanced Layout */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-gray-900 mb-4 md:mb-6 font-semibold tracking-tight">
              Why Choose <span className="gradient-text">Pak Kinnow</span>
            </h2>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Premium quality kinnow mandarin oranges delivered fresh to your doorstep
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center space-y-4 md:space-y-5">
                  <div className="inline-flex items-center justify-center w-16 h-16 md:w-18 md:h-18 rounded-2xl bg-gray-50 text-orange-500">
                    <Icon className="w-7 h-7 md:w-8 md:h-8" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg sm:text-xl text-gray-900 font-medium">{feature.title}</h3>
                  <p className="text-base text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Showcase - Better Mobile Grid */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <div className="aspect-square rounded-xl sm:rounded-2xl overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1605723937077-66a33776015c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG1hbmRhcmluJTIwb3Jhbmdlc3xlbnwxfHx8fDE3NjQ3NTY2MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Fresh Kinnow"
                  className="w-full h-full object-cover hover-lift"
                />
              </div>
              <div className="aspect-square rounded-xl sm:rounded-2xl overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBmYXJtJTIwaGFydmVzdHxlbnwxfHx8fDE3NjQ3NTY2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Kinnow harvest"
                  className="w-full h-full object-cover hover-lift"
                />
              </div>
              <div className="col-span-2 aspect-[2/1] rounded-xl sm:rounded-2xl overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758810741776-893cb528a61a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXRydXMlMjBmcnVpdHMlMjBiYXNrZXR8ZW58MXx8fHwxNzY0NzU2NjE3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Kinnow basket"
                  className="w-full h-full object-cover hover-lift"
                />
              </div>
            </div>

            <div className="space-y-6 md:space-y-8">
              <div className="space-y-4 md:space-y-6">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 font-semibold tracking-tight">
                  Premium Kinnow <span className="gradient-text">10kg Box</span>
                </h2>
                <div className="w-16 h-0.5 bg-gradient-to-r from-orange-500 to-transparent"></div>
                <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 leading-relaxed">
                  Our signature 10kg box contains 50-55 hand-picked kinnow mandarin oranges, 
                  selected for their exceptional sweetness and freshness.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  '50-55 fresh oranges per box',
                  'Hand-picked at peak ripeness',
                  'Packed with care for safe delivery',
                  'Perfect for families and fresh juice'
                ].map((text, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="w-5 h-5 md:w-6 md:h-6 text-orange-500 flex-shrink-0" strokeWidth={2} />
                    <span className="text-base sm:text-lg text-gray-700">{text}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors text-base sm:text-lg min-h-[56px]"
              >
                <span>Order Now</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Better Mobile Padding */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-900 rounded-2xl sm:rounded-3xl px-6 sm:px-8 md:px-12 py-16 md:py-24 text-center text-white">
            <div className="max-w-3xl mx-auto space-y-8">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-semibold tracking-tight">
                Ready to Taste the Difference?
              </h2>
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 leading-relaxed">
                Order now and experience the natural sweetness of farm-fresh kinnow mandarin oranges.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 md:pt-6">
                <Link 
                  to="/products"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-900 rounded-xl hover:bg-gray-100 transition-colors text-base sm:text-lg min-h-[56px]"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link 
                  to="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-700 text-white rounded-xl hover:border-gray-600 transition-colors text-base sm:text-lg min-h-[56px]"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
