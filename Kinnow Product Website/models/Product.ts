import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  subtitle: string;
  description: string;
  price: number;
  oldPrice?: number;
  category: string;
  images: string[];
  weight: string;
  quantity: string;
  origin: string;
  season: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  stockCount: number;
  features: string[];
  specifications: Record<string, string>;
  badge: string;
  badgeColor: string;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, 'Please provide product name'],
    },
    subtitle: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: [true, 'Please provide product price'],
    },
    oldPrice: Number,
    category: {
      type: String,
      enum: ['fresh', 'premium', 'gift'],
      default: 'fresh',
    },
    images: [
      {
        type: String,
        required: true,
      },
    ],
    weight: String,
    quantity: String,
    origin: {
      type: String,
      default: 'Punjab, Pakistan',
    },
    season: {
      type: String,
      default: 'December - March',
    },
    rating: {
      type: Number,
      default: 5,
      min: 0,
      max: 5,
    },
    reviews: {
      type: Number,
      default: 0,
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    stockCount: {
      type: Number,
      default: 100,
    },
    features: [String],
    specifications: {
      type: Map,
      of: String,
    },
    badge: String,
    badgeColor: String,
  },
  { timestamps: true }
);

// Index for search
productSchema.index({ name: 'text', description: 'text' });

export const Product = mongoose.model<IProduct>('Product', productSchema);