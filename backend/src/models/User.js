const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobile: { type: String, required: true },
  aadhaarHash: { type: String, required: true, unique: true },
  role: { type: String, enum: ['client','lawyer','admin'], default: 'client' },
  passwordHash: { type: String, required: true },
  aadhaarVerified: { type: Boolean, default: false },
  profile: {
    qualification: String,
    licenseNumber: String,
    approved: { type: Boolean, default: false }
  }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);