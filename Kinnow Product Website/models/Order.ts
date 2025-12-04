import mongoose, { Schema, Document } from 'mongoose';

export interface IOrderItem {
  productId: mongoose.Types.ObjectId;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface IOrder extends Document {
  orderNumber: string;
  userId: mongoose.Types.ObjectId;
  items: IOrderItem[];
  recipientName?: string;
  recipientPhone?: string;
  recipientEmail?: string;
  deliveryAddress: string;
  city: string;
  postalCode?: string;
  notes?: string;
  subtotal: number;
  shippingCost: number;
  tax: number;
  totalAmount: number;
  paymentMethod: 'cod' | 'card' | 'mobile_wallet' | 'bank_transfer';
  paymentStatus: 'pending' | 'completed' | 'failed';
  orderStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  giftMessage?: string;
  giftCard: boolean;
  trackingNumber?: string;
  estimatedDelivery: Date;
  deliveredAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const orderSchema = new Schema<IOrder>(
  {
    orderNumber: {
      type: String,
      unique: true,
      required: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    items: [
      {
        productId: Schema.Types.ObjectId,
        name: String,
        price: Number,
        quantity: Number,
        image: String,
      },
    ],
    recipientName: String,
    recipientPhone: String,
    recipientEmail: String,
    deliveryAddress: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    postalCode: String,
    notes: String,
    subtotal: {
      type: Number,
      required: true,
    },
    shippingCost: {
      type: Number,
      default: 200,
    },
    tax: {
      type: Number,
      default: 0,
    },
    totalAmount: {
      type: Number,
      required: true,
    },
    paymentMethod: {
      type: String,
      enum: ['cod', 'card', 'mobile_wallet', 'bank_transfer'],
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'completed', 'failed'],
      default: 'pending',
    },
    orderStatus: {
      type: String,
      enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
      default: 'pending',
    },
    giftMessage: String,
    giftCard: {
      type: Boolean,
      default: false,
    },
    trackingNumber: String,
    estimatedDelivery: Date,
    deliveredAt: Date,
  },
  { timestamps: true }
);

// Generate order number before save
orderSchema.pre('save', async function (next) {
  if (!this.orderNumber) {
    const count = await mongoose.model<IOrder>('Order').countDocuments();
    this.orderNumber = `PK${Date.now().toString(). slice(-8)}`;
  }
  next();
});

export const Order = mongoose.model<IOrder>('Order', orderSchema);