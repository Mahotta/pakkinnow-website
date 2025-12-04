import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Package, Truck, Mail, Phone, Facebook, ArrowRight } from 'lucide-react';

export default function ThankYou() {
  // Get order details from location state or generate mock data
  const orderNumber = `PK${Date.now().toString().slice(-8)}`;
  const estimatedDelivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const shareUrl = 'https://pakkinnow.com';
  const shareText = 'I just ordered fresh kinnow from Pak Kinnow! 🍊';

  return (
    <div className="pt-20 pb-16 md:pb-24 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 bg-green-50 rounded-full mb-6">
            <CheckCircle className="w-12 h-12 md:w-14 md:h-14 text-green-500" strokeWidth={2} />
          </div>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-4 font-semibold tracking-tight">
            Order Confirmed! 🎉
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Thank you for your order! We're preparing your fresh kinnow mandarin oranges for delivery.
          </p>
        </div>

        {/* Order Summary Card */}
        <div className="bg-gray-50 rounded-2xl p-6 md:p-8 mb-8 border border-gray-100">
          <div className="grid sm:grid-cols-2 gap-6 mb-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Order Number</p>
              <p className="text-xl text-gray-900 font-semibold tracking-tight">{orderNumber}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Estimated Delivery</p>
              <p className="text-xl text-gray-900 font-semibold tracking-tight">{estimatedDelivery}</p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <p className="text-sm text-gray-600 mb-3">We've sent a confirmation email to your inbox with order details.</p>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Mail className="w-4 h-4 text-gray-500" />
              <span>Check your email for tracking information</span>
            </div>
          </div>
        </div>

        {/* What's Next */}
        <div className="mb-12">
          <h2 className="text-2xl text-gray-900 mb-6 font-semibold tracking-tight">What Happens Next?</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-50 rounded-2xl">
                <Package className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-lg text-gray-900 font-medium">We Pack</h3>
              <p className="text-sm text-gray-600">Your kinnow is carefully packed with love</p>
            </div>
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-50 rounded-2xl">
                <Truck className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-lg text-gray-900 font-medium">We Ship</h3>
              <p className="text-sm text-gray-600">Fast delivery within 2-4 business days</p>
            </div>
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-50 rounded-2xl">
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-lg text-gray-900 font-medium">You Enjoy</h3>
              <p className="text-sm text-gray-600">Fresh, sweet kinnow at your doorstep!</p>
            </div>
          </div>
        </div>

        {/* Share Section */}
        <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 rounded-2xl p-6 md:p-8 mb-8 border border-orange-200">
          <h3 className="text-xl text-gray-900 mb-4 font-semibold tracking-tight">Share the Sweetness! 🍊</h3>
          <p className="text-gray-600 mb-6">Tell your friends about Pak Kinnow and help them discover fresh kinnow too!</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-900 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200"
            >
              <Facebook className="w-5 h-5" />
              <span>Share on Facebook</span>
            </a>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span>Share on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Contact Support */}
        <div className="bg-gray-50 rounded-2xl p-6 md:p-8 mb-8 border border-gray-100">
          <h3 className="text-xl text-gray-900 mb-4 font-semibold tracking-tight">Need Help?</h3>
          <p className="text-gray-600 mb-6">Our team is here to assist you with any questions about your order.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <a
              href="tel:+923464127010"
              className="flex items-center gap-3 px-5 py-3 bg-white rounded-lg hover:bg-gray-100 transition-colors border border-gray-200"
            >
              <Phone className="w-5 h-5 text-orange-500" />
              <div>
                <p className="text-sm text-gray-600">Call Us</p>
                <p className="text-gray-900 font-medium">03464127010</p>
              </div>
            </a>
            <a
              href="mailto:pakkinnow10@gmail.com"
              className="flex items-center gap-3 px-5 py-3 bg-white rounded-lg hover:bg-gray-100 transition-colors border border-gray-200"
            >
              <Mail className="w-5 h-5 text-orange-500" />
              <div>
                <p className="text-sm text-gray-600">Email Us</p>
                <p className="text-gray-900 font-medium">pakkinnow10@gmail.com</p>
              </div>
            </a>
          </div>
        </div>

        {/* Continue Shopping */}
        <div className="text-center">
          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors text-base sm:text-lg min-h-[56px]"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-sm text-gray-600 mt-4">
            Want to order more? <Link to="/" className="text-orange-600 hover:text-orange-700 underline">Go to homepage</Link>
          </p>
        </div>

        {/* Print Button */}
        <div className="mt-8 text-center print:hidden">
          <button
            onClick={() => window.print()}
            className="text-sm text-gray-600 hover:text-gray-900 underline"
          >
            Print Order Confirmation
          </button>
        </div>
      </div>
    </div>
  );
}
