const crypto = require('crypto');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
});

exports.verifyAadhaarMock = async (aadhaarNumber, details) => {
  // Mock: accept 12-digit numeric Aadhaar only for dev
  if (!/^\d{12}$/.test(aadhaarNumber)) return { valid: false, reason: 'format' };
  return { valid: true };
};

exports.sendOTP = async (emailOrMobile, otp) => {
  // For college project: email OTP via nodemailer
  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: emailOrMobile,
    subject: 'Your OLP OTP',
    text: `Your OTP: ${otp}`
  });
};

exports.generateOTP = () => {
  const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit
  const otpHash = crypto.createHash('sha256').update(otp).digest('hex');
  return { otp, otpHash };
};