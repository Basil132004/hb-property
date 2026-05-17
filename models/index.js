const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// User Schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'user'], default: 'user' },
  createdAt: { type: Date, default: Date.now }
});

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

// Property Schema
const propertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  type: { type: String, enum: ['rent', 'sale'], required: true },
  category: { type: String, enum: ['house', 'apartment', 'plot', 'commercial', 'villa', 'shop'], required: true },
  price: { type: Number, required: true },
  priceUnit: { type: String, enum: ['PKR', 'USD'], default: 'PKR' },
  priceLabel: { type: String, default: '' }, // e.g. "per month", "total"
  commission: { type: Number, required: true }, // commission percentage
  commissionNote: { type: String, default: '' },
  location: { type: String, required: true },
  city: { type: String, required: true },
  area: { type: String, default: '' }, // area in marla/kanal
  bedrooms: { type: Number, default: 0 },
  bathrooms: { type: Number, default: 0 },
  features: [String],
  images: [String], // file paths
  isFeatured: { type: Boolean, default: false },
  isAvailable: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
const Property = mongoose.model('Property', propertySchema);

module.exports = { User, Property };
