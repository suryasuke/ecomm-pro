import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, default: 'user' },
  status: { type: String, default: 'Active' },
  password: { type: String, required: true },
  paymentMethods: { type: [Object], default: [] }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
export default User;
