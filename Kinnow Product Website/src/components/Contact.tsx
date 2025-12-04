import React, { useState } from 'react';
import { Phone, Mail, MapPin, Facebook, MessageCircle, Send, Clock, CheckCircle } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    quantity: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your order! We will contact you shortly.');
    setFormData({ name: '', email: '', phone: '', quantity: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-amber-50/40 to-orange-50/60"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full mb-4">
            <span className="text-sm tracking-widest text-orange-700">GET IN TOUCH</span>
          </div>
          <h2 className="text-5xl lg:text-6xl text-gray-900 mb-6">
            Order Your Fresh <span className="gradient-text">Kinnow</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ready to enjoy the freshest kinnow mandarin oranges? Contact us today to place your order.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="relative bg-white rounded-[2.5rem] shadow-2xl p-10 lg:p-12 border border-gray-100">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-orange-50 to-transparent rounded-full opacity-50"></div>
            
            <div className="relative">
              <h3 className="text-3xl text-gray-900 mb-8">Place Your Order</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-700 mb-3">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-700 mb-3">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-gray-700 mb-3">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    placeholder="+92 300 1234567"
                  />
                </div>

                <div>
                  <label htmlFor="quantity" className="block text-gray-700 mb-3">
                    Quantity *
                  </label>
                  <select
                    id="quantity"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  >
                    <option value="">Select quantity</option>
                    <option value="5kg">5 kg</option>
                    <option value="10kg">10 kg</option>
                    <option value="20kg">20 kg</option>
                    <option value="custom">Custom (specify in message)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-700 mb-3">
                    Additional Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-5 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none transition-all"
                    placeholder="Any special requests or delivery instructions..."
                  />
                </div>

                <button
                  type="submit"
                  className="group w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-5 rounded-2xl hover:shadow-2xl transition-all hover:scale-105 flex items-center justify-center gap-3 shadow-xl"
                >
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  <span>Submit Order Request</span>
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Contact Details */}
            <div className="relative bg-white rounded-[2.5rem] shadow-2xl p-10 lg:p-12 border border-gray-100">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-amber-50 to-transparent rounded-full opacity-50"></div>
              
              <div className="relative">
                <h3 className="text-3xl text-gray-900 mb-8">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-5 group">
                    <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h5 className="text-gray-900 mb-2">Phone</h5>
                      <a href="tel:+923001234567" className="text-gray-600 hover:text-orange-600 transition block">
                        +92 300 1234567
                      </a>
                      <a href="tel:+923211234567" className="text-gray-600 hover:text-orange-600 transition block">
                        +92 321 1234567
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 group">
                    <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h5 className="text-gray-900 mb-2">Email</h5>
                      <a href="mailto:info@pakkinnow.com" className="text-gray-600 hover:text-orange-600 transition block">
                        info@pakkinnow.com
                      </a>
                      <a href="mailto:orders@pakkinnow.com" className="text-gray-600 hover:text-orange-600 transition block">
                        orders@pakkinnow.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 group">
                    <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h5 className="text-gray-900 mb-2">Location</h5>
                      <p className="text-gray-600">
                        Punjab, Pakistan
                        <br />
                        Fresh from our farms
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media & Hours */}
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600"></div>
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtNi42MjcgNS4zNzMtMTIgMTItMTJzMTIgNS4zNzMgMTIgMTItNS4zNzMgMTItMTIgMTItMTItNS4zNzMtMTItMTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40"></div>
              
              <div className="relative p-10 lg:p-12 text-white">
                <h3 className="text-3xl mb-8">Connect With Us</h3>
                
                <div className="space-y-4 mb-8">
                  <a 
                    href="https://www.facebook.com/people/Pakk-Kinnow/61571944439924/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-all p-5 rounded-2xl border border-white/20 hover:scale-105 duration-300"
                  >
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <Facebook className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-orange-100">Follow us on</p>
                      <p className="text-lg">Facebook</p>
                    </div>
                  </a>

                  <a 
                    href="https://wa.me/923001234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-all p-5 rounded-2xl border border-white/20 hover:scale-105 duration-300"
                  >
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <MessageCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-orange-100">Chat with us on</p>
                      <p className="text-lg">WhatsApp</p>
                    </div>
                  </a>
                </div>

                <div className="pt-8 border-t border-white/20">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="w-5 h-5" />
                    <p className="text-lg">Business Hours</p>
                  </div>
                  <div className="space-y-2 text-orange-100">
                    <p>Monday - Saturday: 8:00 AM - 8:00 PM</p>
                    <p>Sunday: 9:00 AM - 5:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
