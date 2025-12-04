import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Gift, Heart, Package, Sparkles, CheckCircle, ShoppingBag, ArrowRight, Calendar, User, Mail, MessageSquare, Phone } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function SendGift() {
  const { addToCart } = useCart();
  const [selectedPackage, setSelectedPackage] = useState('two-boxes');
  const [formData, setFormData] = useState({
    recipientName: '',
    recipientPhone: '',
    recipientEmail: '',
    deliveryDate: '',
    giftMessage: '',
    senderName: '',
  });

  const giftPackages = [
    {
      id: 'one-box',
      name: 'One Box',
      description: '10kg Premium Kinnow Oranges',
      price: 3499,
      features: [
        '50-55 fresh oranges',
        'Elegant gift packaging',
        'Personalized gift card',
        'Safe delivery guarantee'
      ],
      recommended: false
    },
    {
      id: 'two-boxes',
      name: 'Two Boxes',
      description: '20kg Premium Kinnow Oranges',
      price: 6499,
      features: [
        '100-110 fresh oranges',
        'Premium luxury packaging',
        'Personalized gift cards',
        'Priority delivery',
        'Best value for families'
      ],
      recommended: true
    },
    {
      id: 'three-boxes',
      name: 'Three Boxes',
      description: '30kg Premium Kinnow Oranges',
      price: 9499,
      features: [
        '150-165 fresh oranges',
        'Triple gift packaging',
        'Personalized gift cards',
        'Premium presentation',
        'Free delivery'
      ],
      recommended: false
    }
  ];

  const occasions = [
    { name: 'Birthday', icon: '🎂' },
    { name: 'Anniversary', icon: '💐' },
    { name: 'Thank You', icon: '🙏' },
    { name: 'Get Well Soon', icon: '🌸' },
    { name: 'Congratulations', icon: '🎉' },
    { name: 'Just Because', icon: '💝' }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddToCart = () => {
    const selectedGiftPackage = giftPackages.find(pkg => pkg.id === selectedPackage);
    if (!selectedGiftPackage) return;

    // Add gift package to cart with special gift data
    addToCart({
      id: `gift-${selectedPackage}`,
      name: selectedGiftPackage.name,
      description: selectedGiftPackage.description,
      price: selectedGiftPackage.price,
      image: 'https://images.unsplash.com/photo-1605723937077-66a33776015c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG1hbmRhcmluJTIwb3Jhbmdlc3xlbnwxfHx8fDE3NjQ3NTY2MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      isGift: true,
      giftData: formData
    });

    // Scroll to top and show success message
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isFormValid = () => {
    return formData.recipientName && formData.recipientPhone && formData.senderName;
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-orange-50 to-amber-50"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-orange-200/40 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-pink-200/40 to-transparent rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-md border border-orange-100 mb-6">
              <Sparkles className="w-4 h-4 text-orange-500" />
              <span className="text-sm tracking-wide text-gray-700">Spread Joy & Health</span>
            </div>

            <h1 className="text-5xl lg:text-7xl text-gray-900 mb-6">
              Send a <span className="gradient-text">Sweet Gift</span>
            </h1>
            <div className="h-1 w-24 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full mx-auto mb-6"></div>
            
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Share the natural goodness of premium kinnow oranges with your loved ones. 
              Perfect for any occasion - fresh, healthy, and delivered with love.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {occasions.map((occasion, index) => (
                <div key={index} className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md border border-orange-100 hover:border-orange-300 transition-colors">
                  <span className="text-xl">{occasion.icon}</span>
                  <span className="text-sm text-gray-700">{occasion.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gift Packages Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-gray-900 mb-4">
              Choose Your <span className="gradient-text">Gift Package</span>
            </h2>
            <p className="text-xl text-gray-600">Select the perfect gift package for your loved ones</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {giftPackages.map((pkg) => (
              <div
                key={pkg.id}
                onClick={() => setSelectedPackage(pkg.id)}
                className={`relative cursor-pointer rounded-3xl p-8 border-2 transition-all hover-lift ${
                  selectedPackage === pkg.id
                    ? 'border-orange-500 bg-orange-50 shadow-2xl'
                    : 'border-gray-200 bg-white shadow-lg hover:border-orange-300'
                }`}
              >
                {pkg.recommended && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="px-4 py-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full text-sm shadow-lg">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl mx-auto mb-6">
                  <Gift className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl text-gray-900 text-center mb-2">{pkg.name}</h3>
                <p className="text-gray-600 text-center mb-4">{pkg.description}</p>

                <div className="text-center mb-6">
                  <p className="text-4xl text-gray-900">Rs {pkg.price.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">Including gift packaging</p>
                </div>

                <div className="space-y-3 mb-6">
                  {pkg.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {selectedPackage === pkg.id && (
                  <div className="flex items-center justify-center gap-2 text-orange-600">
                    <CheckCircle className="w-5 h-5" />
                    <span>Selected</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Gift Details Form */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-8 shadow-xl border-2 border-orange-100">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl text-gray-900">Gift Details</h3>
                  <p className="text-gray-600">Add a personal touch to your gift</p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Recipient Information */}
                <div>
                  <h4 className="text-lg text-gray-900 mb-4 flex items-center gap-2">
                    <Package className="w-5 h-5 text-orange-600" />
                    Recipient Information
                  </h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        Recipient Name <span className="text-orange-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          name="recipientName"
                          value={formData.recipientName}
                          onChange={handleInputChange}
                          placeholder="Enter recipient's name"
                          className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        Recipient Phone <span className="text-orange-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="tel"
                          name="recipientPhone"
                          value={formData.recipientPhone}
                          onChange={handleInputChange}
                          placeholder="03XX XXXXXXX"
                          className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        Recipient Email (Optional)
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="email"
                          name="recipientEmail"
                          value={formData.recipientEmail}
                          onChange={handleInputChange}
                          placeholder="email@example.com"
                          className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        Preferred Delivery Date (Optional)
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="date"
                          name="deliveryDate"
                          value={formData.deliveryDate}
                          onChange={handleInputChange}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Gift Message */}
                <div>
                  <h4 className="text-lg text-gray-900 mb-4 flex items-center gap-2">
                    <Heart className="w-5 h-5 text-orange-600" />
                    Personal Message
                  </h4>
                  <textarea
                    name="giftMessage"
                    value={formData.giftMessage}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Write a heartfelt message to your loved one... (Optional)"
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors resize-none"
                  />
                  <p className="text-sm text-gray-600 mt-2">This message will be included on a beautiful gift card</p>
                </div>

                {/* Sender Information */}
                <div>
                  <h4 className="text-lg text-gray-900 mb-4 flex items-center gap-2">
                    <User className="w-5 h-5 text-orange-600" />
                    Your Information
                  </h4>
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">
                      Your Name <span className="text-orange-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="senderName"
                        value={formData.senderName}
                        onChange={handleInputChange}
                        placeholder="Your name"
                        className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <div className="pt-6">
                  {isFormValid() ? (
                    <Link
                      to="/checkout"
                      onClick={handleAddToCart}
                      className="group w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:scale-105"
                    >
                      <ShoppingBag className="w-5 h-5" />
                      <span className="text-lg">Add to Cart & Proceed</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gray-300 text-gray-500 rounded-2xl cursor-not-allowed"
                    >
                      <ShoppingBag className="w-5 h-5" />
                      <span className="text-lg">Please fill required fields</span>
                    </button>
                  )}
                  <p className="text-sm text-gray-600 text-center mt-4">
                    * Required fields must be filled to proceed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Send Kinnow Section */}
      <section className="py-16 bg-gradient-to-b from-white to-orange-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-gray-900 mb-4">
              Why Send <span className="gradient-text">Kinnow as a Gift</span>?
            </h2>
            <p className="text-xl text-gray-600">A unique and healthy gift that shows you care</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: 'Healthy & Thoughtful',
                description: 'Show you care about their health and wellbeing',
                color: 'from-pink-500 to-pink-600'
              },
              {
                icon: Sparkles,
                title: 'Unique & Memorable',
                description: 'Stand out with a fresh, natural gift',
                color: 'from-orange-500 to-orange-600'
              },
              {
                icon: Package,
                title: 'Beautiful Presentation',
                description: 'Elegantly packaged for a premium feel',
                color: 'from-amber-500 to-orange-500'
              },
              {
                icon: Gift,
                title: 'Perfect for Any Occasion',
                description: 'Birthdays, anniversaries, or just because',
                color: 'from-orange-400 to-orange-600'
              }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all hover-lift border border-gray-100">
                  <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative group hover-lift rounded-3xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1605723937077-66a33776015c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG1hbmRhcmluJTIwb3Jhbmdlc3xlbnwxfHx8fDE3NjQ3NTY2MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Fresh Kinnow Oranges"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6">
                <p className="text-white text-xl">Premium Quality</p>
              </div>
            </div>

            <div className="relative group hover-lift rounded-3xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1549220282-a351f6ab2915?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnaWZ0JTIwYm94fGVufDF8fHx8MTczMzA3MDg4OXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Gift Packaging"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6">
                <p className="text-white text-xl">Beautiful Packaging</p>
              </div>
            </div>

            <div className="relative group hover-lift rounded-3xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBmYXJtJTIwaGFydmVzdHxlbnwxfHx8fDE3NjQ3NTY2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Farm Fresh"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6">
                <p className="text-white text-xl">Farm Fresh</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}