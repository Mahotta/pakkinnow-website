import React from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Leaf, Heart, Award, Truck, Users } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: Leaf,
      title: '100% Organic',
      description: 'Grown without synthetic pesticides or chemicals, naturally ripened under the sun.',
      gradient: 'from-green-500 to-emerald-600'
    },
    {
      icon: Heart,
      title: 'Health Benefits',
      description: 'Rich in Vitamin C, antioxidants, and essential nutrients for your wellbeing.',
      gradient: 'from-red-500 to-pink-600'
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Hand-picked at peak ripeness for maximum flavor and natural sweetness.',
      gradient: 'from-orange-500 to-orange-600'
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Quick and reliable delivery to ensure ultimate freshness upon arrival.',
      gradient: 'from-blue-500 to-cyan-600'
    }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-orange-50/30 to-white"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full mb-4">
              <span className="text-sm tracking-widest text-orange-700">ABOUT US</span>
            </div>
            <h1 className="text-5xl lg:text-6xl text-gray-900 mb-6">
              Why Choose <span className="gradient-text">Pak Kinnow</span>?
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We're passionate about bringing you the finest quality kinnow mandarin oranges, 
              grown with care and harvested with love from the fertile lands of Pakistan.
            </p>
          </div>

          {/* Story Section */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <div className="relative hover-lift">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-600 rounded-[2.5rem] transform -rotate-2"></div>
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1611417735561-d8b5bc7c6e61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5kYXJpbiUyMG9yYW5nZXMlMjB0cmVlfGVufDF8fHx8MTc2NDc1NjYxNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Kinnow farm"
                  className="w-full h-[500px] object-cover"
                />
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-4xl text-gray-900 mb-6">Our Story</h2>
                <div className="h-1 w-20 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mb-6"></div>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Pak Kinnow is dedicated to delivering the freshest, most flavorful kinnow mandarin oranges 
                  directly from our family-owned farms. With generations of farming expertise, we understand 
                  what it takes to grow the perfect citrus fruit.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Our kinnows are grown in the ideal climate of Pakistan, where the perfect combination of 
                  soil, sunshine, and traditional farming methods produces oranges that are bursting with 
                  natural sweetness and packed with nutrients.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  We proudly export our premium kinnows to international markets including Russia, Ukraine, 
                  Indonesia, Dubai, and many other countries, bringing the authentic taste of Sargodha to 
                  customers around the world.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="relative overflow-hidden bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl p-8 text-white text-center shadow-xl hover-lift">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                  <div className="relative">
                    <div className="flex items-center justify-center mb-2">
                      <Leaf className="w-8 h-8" />
                    </div>
                    <p className="text-5xl mb-2">100%</p>
                    <p className="text-orange-100">Natural</p>
                  </div>
                </div>
                <div className="relative overflow-hidden bg-gradient-to-br from-amber-500 to-orange-500 rounded-3xl p-8 text-white text-center shadow-xl hover-lift">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                  <div className="relative">
                    <div className="flex items-center justify-center mb-2">
                      <Users className="w-8 h-8" />
                    </div>
                    <p className="text-5xl mb-2">27+</p>
                    <p className="text-orange-100">Years Experience</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index}
                  className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover-lift"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative">
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl text-gray-900 mb-3">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}