import React from 'react';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Star, ArrowRight, Package, Clock, Truck } from 'lucide-react';

export default function Products() {
  const product = {
    id: 'kinnow-10kg',
    name: 'Premium Kinnow Mandarin Oranges',
    subtitle: '10kg Box - 50-55 Oranges',
    price: 3499,
    rating: 5,
    reviews: 127,
    badge: 'Fresh Harvest',
    badgeColor: 'bg-green-500',
    deliveryDays: '2-4 Days',
    inStock: true,
    stockCount: 'In Stock',
    images: [
      'https://images.unsplash.com/photo-1605723937077-66a33776015c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG1hbmRhcmluJTIwb3Jhbmdlc3xlbnwxfHx8fDE3NjQ3NTY2MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBmYXJtJTIwaGFydmVzdHxlbnwxfHx8fDE3NjQ3NTY2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1758810741776-893cb528a61a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXRydXMlMjBmcnVpdHMlMjBiYXNrZXR8ZW58MXx8fHwxNzY0NzU2NjE3fDA&ixlib=rb-4.1.0&q=80&w=1080'
    ]
  };

  const products = [product, product, product];

  return (
    <div className="pt-20 bg-white">
      {/* Hero Section - Better Typography & Mobile Spacing */}
      <section className="bg-gray-50 py-16 md:py-24 lg:py-32 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-gray-900 mb-6 md:mb-8 font-semibold tracking-tight leading-tight">
              Authentic Sargodha <span className="gradient-text">Kinnow</span>
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 leading-relaxed">
              Discover the sweet, juicy taste of genuine Sargodha kinnow mandarin oranges. 
              Handpicked from premium orchards in Punjab.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid - Enhanced Cards */}
      <section className="py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-gray-900 mb-3 font-semibold tracking-tight">Our Products</h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600">Premium quality kinnow mandarin oranges</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {products.map((item, idx) => (
              <Link 
                key={idx}
                to={`/product/${item.id}`}
                className="group bg-white border-2 border-gray-200 rounded-2xl overflow-hidden hover:border-orange-300 hover-lift transition-all"
              >
                <div className="aspect-square overflow-hidden bg-gray-50 relative">
                  {/* Badge */}
                  <div className={`absolute top-4 left-4 ${item.badgeColor} text-white text-xs sm:text-sm px-3 py-1.5 rounded-full z-10 font-medium`}>
                    {item.badge}
                  </div>
                  
                  {/* Stock Status */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-gray-900 text-xs sm:text-sm px-3 py-1.5 rounded-full z-10 font-medium border border-gray-200">
                    {item.stockCount}
                  </div>
                  
                  <ImageWithFallback
                    src={item.images[idx % 3]}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                
                <div className="p-5 sm:p-6 space-y-4">
                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-lg sm:text-xl text-gray-900 mb-1.5 group-hover:text-orange-600 transition-colors font-medium tracking-tight">
                      {item.name}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600">{item.subtitle}</p>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-gray-900 text-gray-900" />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">({item.reviews} reviews)</span>
                  </div>

                  {/* Features */}
                  <div className="flex items-center gap-4 pt-2 border-t border-gray-100">
                    <div className="flex items-center gap-1.5 text-gray-600">
                      <Package className="w-4 h-4" />
                      <span className="text-xs sm:text-sm">50-55 pcs</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-600">
                      <Truck className="w-4 h-4" />
                      <span className="text-xs sm:text-sm">{item.deliveryDays}</span>
                    </div>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <p className="text-2xl sm:text-3xl text-gray-900 font-semibold tracking-tight">Rs {item.price.toLocaleString()}</p>
                      <p className="text-xs sm:text-sm text-green-600 font-medium">Free Delivery</p>
                    </div>
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-50 group-hover:bg-orange-500 flex items-center justify-center transition-colors">
                      <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Info Banner - Better Mobile Layout */}
          <div className="mt-16 md:mt-24 bg-gray-50 rounded-2xl sm:rounded-3xl p-8 md:p-12 text-center border border-gray-100">
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl border border-gray-200 mb-2">
                <Package className="w-8 h-8 md:w-10 md:h-10 text-orange-500" />
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl text-gray-900 font-semibold tracking-tight">Looking for Bulk Orders?</h3>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed">
                We offer special pricing for bulk orders. Perfect for events, businesses, or large families.
              </p>
              <Link 
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors text-base sm:text-lg min-h-[56px] mt-2"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
