const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { verifyAadhaarMock, generateOTP, sendOTP } = require('../services/aadhaarService');
const crypto = require('crypto');

const hashAadhaar = (aadhaar) => crypto.createHash('sha256').update(aadhaar).digest('hex');

exports.register = async (req, res) => {
  try {
    const { name, email, mobile, aadhaar, password, role } = req.body;
    if (!name || !email || !aadhaar || !password) return res.status(400).json({ msg: 'Missing fields' });

    const aadhaarRes = await verifyAadhaarMock(aadhaar);
    if (!aadhaarRes.valid) return res.status(400).json({ msg: 'Invalid Aadhaar' });

    const aadhaarHash = hashAadhaar(aadhaar);
    const existing = await User.findOne({ aadhaarHash });
    if (existing) return res.status(400).json({ msg: 'User exists' });

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, mobile, aadhaarHash, role, passwordHash, aadhaarVerified: true });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, role: user.role }});
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { aadhaar, password } = req.body;
    const aadhaarHash = hashAadhaar(aadhaar);
    const user = await User.findOne({ aadhaarHash });
    if (!user) return res.status(404).json({ msg: 'User not found' });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ msg: 'Invalid credentials' });

    // optionally: issue 2FA OTP here and verify in separate endpoint
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, role: user.role }});
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};