import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { EmptyCart } from '../components/EmptyCart';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, CheckCircle, CreditCard, Truck, Package } from 'lucide-react';

export default function Checkout() {
  const { cart, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    notes: '',
    paymentMethod: 'cod' // Default payment method
  });

  const shippingCost = cart.length > 0 ? 200 : 0;
  const totalPrice = getTotalPrice() + shippingCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (orderPlaced) {
    return (
      <div className="pt-32 pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[2.5rem] shadow-2xl p-12 text-center border border-gray-100">
            <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl text-gray-900 mb-4">Order Placed Successfully!</h1>
            <p className="text-xl text-gray-600 mb-8">
              Thank you for your order. We'll contact you shortly to confirm your delivery details.
            </p>
            <div className="space-y-4">
              <p className="text-gray-600">
                Order confirmation has been sent to: <span className="text-gray-900">{formData.email}</span>
              </p>
              <p className="text-gray-600">
                We'll call you at: <span className="text-gray-900">{formData.phone}</span>
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
              <Link
                to="/products"
                className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:scale-105"
              >
                Continue Shopping
              </Link>
              <Link
                to="/"
                className="px-8 py-4 border-2 border-orange-500 text-orange-600 rounded-2xl hover:bg-orange-50 transition-all"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="pt-32 pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <EmptyCart />
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-12">
          <Link to="/products" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </Link>
          <h1 className="text-5xl text-gray-900">Checkout</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Cart Items & Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Cart Items */}
            <div className="bg-white rounded-[2.5rem] shadow-xl p-8 border border-gray-100">
              <h2 className="text-2xl text-gray-900 mb-6">Your Cart ({cart.length})</h2>
              <div className="space-y-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-6 p-6 bg-gradient-to-br from-orange-50 to-green-50 rounded-2xl border border-orange-100">
                    <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 border-4 border-white shadow-lg">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg text-gray-900 mb-2">{item.name}</h3>
                      <p className="text-orange-600 mb-4">Rs {item.price.toLocaleString()} per box</p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center bg-white rounded-xl shadow-sm">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 hover:bg-gray-100 rounded-l-xl transition-colors"
                          >
                            <Minus className="w-4 h-4 text-gray-700" />
                          </button>
                          <span className="px-6 text-gray-900">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 hover:bg-gray-100 rounded-r-xl transition-colors"
                          >
                            <Plus className="w-4 h-4 text-gray-700" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600 mb-2">Subtotal</p>
                      <p className="text-2xl text-gray-900">Rs {(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Form */}
            <div className="bg-white rounded-[2.5rem] shadow-xl p-8 border border-gray-100">
              <h2 className="text-2xl text-gray-900 mb-6">Delivery Information</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 mb-2">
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
                    <label htmlFor="phone" className="block text-gray-700 mb-2">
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
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-700 mb-2">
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
                  <label htmlFor="address" className="block text-gray-700 mb-2">
                    Delivery Address *
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    placeholder="Street address, apartment, suite, etc."
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="city" className="block text-gray-700 mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                      placeholder="City"
                    />
                  </div>
                  <div>
                    <label htmlFor="postalCode" className="block text-gray-700 mb-2">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      id="postalCode"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleChange}
                      className="w-full px-5 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                      placeholder="Postal code"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="notes" className="block text-gray-700 mb-2">
                    Order Notes (Optional)
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-5 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none transition-all"
                    placeholder="Any special delivery instructions..."
                  />
                </div>

                {/* Payment Method Section */}
                <div className="pt-6 border-t-2 border-gray-100">
                  <h3 className="text-xl text-gray-900 mb-4 flex items-center gap-2">
                    <CreditCard className="w-6 h-6 text-orange-500" />
                    Payment Method *
                  </h3>
                  <div className="space-y-3">
                    {/* Cash on Delivery */}
                    <label className="relative flex items-start p-5 bg-gradient-to-br from-orange-50 to-orange-50/30 border-2 border-orange-200 rounded-2xl cursor-pointer hover:border-orange-400 transition-all group">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={formData.paymentMethod === 'cod'}
                        onChange={handleChange}
                        className="mt-1 w-5 h-5 text-orange-500 border-gray-300 focus:ring-orange-500"
                        required
                      />
                      <div className="ml-4 flex-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Package className="w-5 h-5 text-orange-600" />
                            <span className="text-gray-900">Cash on Delivery</span>
                          </div>
                          <span className="px-3 py-1 bg-orange-600 text-white text-xs rounded-full">Recommended</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Pay when you receive your order</p>
                      </div>
                    </label>

                    {/* JazzCash / EasyPaisa */}
                    <label className="relative flex items-start p-5 bg-gray-50 border-2 border-gray-200 rounded-2xl cursor-pointer hover:border-orange-400 transition-all group">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="mobile_wallet"
                        checked={formData.paymentMethod === 'mobile_wallet'}
                        onChange={handleChange}
                        className="mt-1 w-5 h-5 text-orange-500 border-gray-300 focus:ring-orange-500"
                      />
                      <div className="ml-4 flex-1">
                        <div className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M7 10h10v4H7z"/>
                            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8h16v10z"/>
                          </svg>
                          <span className="text-gray-900">JazzCash / EasyPaisa</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Pay via mobile wallet (Instructions will be sent after order)</p>
                      </div>
                    </label>

                    {/* Bank Transfer */}
                    <label className="relative flex items-start p-5 bg-gray-50 border-2 border-gray-200 rounded-2xl cursor-pointer hover:border-orange-400 transition-all group">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="bank_transfer"
                        checked={formData.paymentMethod === 'bank_transfer'}
                        onChange={handleChange}
                        className="mt-1 w-5 h-5 text-orange-500 border-gray-300 focus:ring-orange-500"
                      />
                      <div className="ml-4 flex-1">
                        <div className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M11.5 1L2 6v2h19V6m-5 4v7h3v-7M2 22h19v-3H2m8-9v7h3v-7m-9 0v7h3v-7z"/>
                          </svg>
                          <span className="text-gray-900">Bank Transfer</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Direct bank transfer (Details will be provided after order)</p>
                      </div>
                    </label>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              <div className="bg-white rounded-[2.5rem] shadow-xl p-8 border border-gray-100">
                <h2 className="text-2xl text-gray-900 mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>Rs {getTotalPrice().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>Rs {shippingCost.toLocaleString()}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-xl text-gray-900">Total</span>
                      <span className="text-3xl text-gray-900">Rs {totalPrice.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full group relative px-8 py-5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all hover:scale-105 mb-6"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-orange-600 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span className="relative flex items-center justify-center gap-2 text-lg">
                    <CreditCard className="w-6 h-6" />
                    Place Order
                  </span>
                </button>

                <div className="space-y-3 pt-6 border-t border-gray-200">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Package className="w-5 h-5 text-orange-500" />
                    <span>Secure packaging</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Truck className="w-5 h-5 text-orange-500" />
                    <span>Fast delivery within 2-4 days</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <CheckCircle className="w-5 h-5 text-orange-500" />
                    <span>100% quality guarantee</span>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl text-white text-center shadow-xl">
                <p className="mb-2">Need help with your order?</p>
                <a href="tel:+923464127010" className="text-lg hover:underline">
                  📞 03464127010
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}