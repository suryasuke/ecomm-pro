import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  email: { type: String, required: true },
  totalAmount: { type: Number, required: true },
  itemsCount: { type: Number, required: true },
  items: { type: [Object], default: [] }, // Array for storing purchased product details
  date: { type: Date, default: Date.now },
  status: { type: String, default: 'Completed' }
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);
export default Order;
