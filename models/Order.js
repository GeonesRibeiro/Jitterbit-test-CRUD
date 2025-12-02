import mongoose from 'mongoose';

const ItemSchema = new mongoose.Schema({
  productId: { type: Number, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
}, { _id: true });

const OrderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  value: { type: Number, required: true },
  creationDate: { type: Date, required: true },
  items: { type: [ItemSchema], default: [] },
}, { timestamps: true });

const Order = mongoose.model('Order', OrderSchema);

export default Order;
