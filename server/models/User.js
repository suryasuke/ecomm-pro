import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, default: 'user' },
  status: { type: String, default: 'Active' },
  password: { type: String, required: true },
  phone: { type: String, default: null },
  isPhoneVerified: { type: Boolean, default: false },
  profileImage: { type: String, default: null },
  dob: { type: String, default: null },
  gender: { type: String, default: null },
  bio: { type: String, default: null },
  alternateEmail: { type: String, default: null },
  addresses: { type: [Object], default: [] }, // Array of address objects
  paymentMethods: { type: [Object], default: [] }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
export default User;
