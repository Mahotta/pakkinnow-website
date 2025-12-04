import mongoose, { Schema, Document } from 'mongoose';

export interface ICartItem {
  productId: mongoose.Types.ObjectId;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface ICart extends Document {
  userId: mongoose.Types.ObjectId;
  items: ICartItem[];
  totalPrice: number;
  createdAt: Date;
  updatedAt: Date;
}

const cartSchema = new Schema<ICart>(
  {
    userId: {
      type: Schema.Types. ObjectId,
      ref: 'User',
      required: true,
      unique: true,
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
    totalPrice: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Calculate total price
cartSchema.methods. calculateTotal = function () {
  this.totalPrice = this.items. reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
};

export const Cart = mongoose.model<ICart>('Cart', cartSchema);