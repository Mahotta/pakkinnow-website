import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ShoppingCart, Star, CheckCircle, Minus, Plus, Package, Truck, Shield, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  const product = {
    id: 'kinnow-10kg',
    name: 'Premium Kinnow Mandarin Oranges',
    subtitle: '10kg Box',
    price: 2999,
    rating: 5,
    reviews: 127,
    inStock: true,
    images: [
      'https://images.unsplash.com/photo-1605723937077-66a33776015c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG1hbmRhcmluJTIwb3Jhbmdlc3xlbnwxfHx8fDE3NjQ3NTY2MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1611417735561-d8b5bc7c6e61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5kYXJpbiUyMG9yYW5nZXMlMjB0cmVlfGVufDF8fHx8MTc2NDc1NjYxNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBmYXJtJTIwaGFydmVzdHxlbnwxfHx8fDE3NjQ3NTY2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1758810741776-893cb528a61a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXRydXMlMjBmcnVpdHMlMjBiYXNrZXR8ZW58MXx8fHwxNzY0NzU2NjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    description: 'Experience the finest quality kinnow mandarin oranges, carefully hand-picked from our organic farms in Punjab, Pakistan. Each 10kg box contains approximately 50-55 premium oranges, selected for their exceptional sweetness, vibrant color, and natural flavor.',
    features: [
      '100% Organic - No synthetic pesticides or chemicals',
      'Hand-picked at peak ripeness for maximum flavor',
      'Rich in Vitamin C and antioxidants',
      'Easy to peel with naturally sweet, juicy segments',
      'Freshly harvested and delivered within days',
      'Perfect for fresh juice, snacking, or desserts'
    ],
    specifications: [
      { label: 'Weight', value: '10 kg' },
      { label: 'Quantity', value: '50-55 oranges' },
      { label: 'Origin', value: 'Punjab, Pakistan' },
      { label: 'Season', value: 'December - March' },
      { label: 'Storage', value: 'Cool, dry place' },
      { label: 'Shelf Life', value: '2-3 weeks' }
    ]
  };

  const handleAddToCart = () => {
    addToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0]
      },
      quantity
    );
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 3000);
  };

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link to="/products" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Products</span>
          </Link>
        </div>

        {/* Product Section */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Image Gallery */}
          <div className="space-y-6">
            {/* Main Image */}
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white bg-gradient-to-br from-orange-50 to-green-50">
              <ImageWithFallback
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full aspect-square object-cover"
              />
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative rounded-2xl overflow-hidden border-4 transition-all hover-lift ${
                    selectedImage === index
                      ? 'border-orange-500 shadow-lg'
                      : 'border-gray-200 hover:border-orange-300'
                  }`}
                >
                  <ImageWithFallback
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full aspect-square object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            {/* Stock Status */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-700">In Stock - Ready to Ship</span>
            </div>

            {/* Title and Rating */}
            <div>
              <h1 className="text-4xl lg:text-5xl text-gray-900 mb-3">{product.name}</h1>
              <p className="text-xl text-orange-600 mb-4">{product.subtitle}</p>
              <div className="flex items-center gap-4">
                <div className="flex gap-1">
                  {[...Array(product.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-orange-400 text-orange-400" />
                  ))}
                </div>
                <span className="text-gray-600">{product.reviews} reviews</span>
              </div>
            </div>

            {/* Price */}
            <div className="p-6 bg-gradient-to-br from-orange-50 to-green-50 rounded-3xl border border-orange-100">
              <p className="text-sm text-gray-600 mb-2">Price per box</p>
              <p className="text-5xl text-gray-900 mb-2">Rs {product.price.toLocaleString()}</p>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-2xl text-gray-900 mb-4">About This Product</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-2xl text-gray-900 mb-4">Key Features</h3>
              <div className="space-y-3">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div>
              <label className="block text-gray-900 mb-3">Quantity</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center bg-gray-100 rounded-2xl">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-4 hover:bg-gray-200 rounded-l-2xl transition-colors"
                  >
                    <Minus className="w-5 h-5 text-gray-700" />
                  </button>
                  <span className="px-8 text-xl text-gray-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-4 hover:bg-gray-200 rounded-r-2xl transition-colors"
                  >
                    <Plus className="w-5 h-5 text-gray-700" />
                  </button>
                </div>
                <p className="text-gray-600">
                  Total: <span className="text-2xl text-gray-900">Rs {(product.price * quantity).toLocaleString()}</span>
                </p>
              </div>
            </div>

            {/* Add to Cart Button */}
            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                className={`flex-1 group relative px-8 py-5 rounded-2xl overflow-hidden shadow-xl transition-all ${
                  addedToCart
                    ? 'bg-green-500'
                    : 'bg-gradient-to-r from-orange-500 to-orange-600 hover:shadow-2xl hover:scale-105'
                }`}
              >
                {!addedToCart && (
                  <span className="absolute inset-0 bg-gradient-to-r from-orange-600 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                )}
                <span className="relative flex items-center justify-center gap-3 text-white text-lg">
                  {addedToCart ? (
                    <>
                      <CheckCircle className="w-6 h-6" />
                      <span>Added to Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-6 h-6" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </span>
              </button>
              <Link
                to="/checkout"
                className="px-8 py-5 border-2 border-orange-500 text-orange-600 rounded-2xl hover:bg-orange-50 transition-all text-lg text-center"
              >
                Buy Now
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <Package className="w-6 h-6 text-orange-600" />
                </div>
                <p className="text-sm text-gray-600">Secure Packaging</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <Truck className="w-6 h-6 text-orange-600" />
                </div>
                <p className="text-sm text-gray-600">Fast Delivery</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <Shield className="w-6 h-6 text-orange-600" />
                </div>
                <p className="text-sm text-gray-600">Quality Guarantee</p>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl p-12 border border-gray-100">
          <h2 className="text-3xl text-gray-900 mb-8">Product Specifications</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {product.specifications.map((spec, index) => (
              <div key={index} className="p-6 bg-gradient-to-br from-orange-50 to-green-50 rounded-2xl border border-orange-100">
                <p className="text-sm text-gray-600 mb-2">{spec.label}</p>
                <p className="text-xl text-gray-900">{spec.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}