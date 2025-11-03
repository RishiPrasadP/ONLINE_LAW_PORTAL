const mongoose = require('mongoose');

const DocumentSchema = new mongoose.Schema({
  filename: String,
  ipfsCid: String,
  docHash: String,
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  caseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Case' },
  blockchainTx: String,
  verifiedOnChain: { type: Boolean, default: false },
  metadata: {
    mimeType: String,
    size: Number,
    uploadTime: { type: Date, default: Date.now }
  }
});

module.exports = mongoose.model('Document', DocumentSchema);