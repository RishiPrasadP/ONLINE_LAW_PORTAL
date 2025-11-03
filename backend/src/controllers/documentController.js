const multer = require('multer');
const upload = multer();
const crypto = require('crypto');
const Document = require('../models/Document');
const { uploadBuffer } = require('../services/ipfsService');
const { registerDocumentOnChain } = require('../services/blockchainService');

exports.uploadMiddleware = upload.single('file');

exports.uploadDocument = async (req, res) => {
  try {
    const file = req.file;
    const caseId = req.body.caseId;
    if (!file) return res.status(400).json({ msg: 'No file' });

    // 1. IPFS
    const ipfsCid = await uploadBuffer(file.buffer);

    // 2. compute keccak256 or sha256 and convert to 0x... hex32
    const docHashHex = '0x' + crypto.createHash('sha256').update(file.buffer).digest('hex');
    // If contract expects keccak256, use ethers.utils.keccak256(Buffer.from(...))

    // 3. register on chain
    const tx = await registerDocumentOnChain(docHashHex, ipfsCid);

    // 4. store metadata
    const doc = await Document.create({
      filename: file.originalname,
      ipfsCid,
      docHash: docHashHex,
      uploadedBy: req.user.id,
      caseId,
      blockchainTx: tx.txHash,
      verifiedOnChain: true,
      metadata: { mimeType: file.mimetype, size: file.size }
    });

    res.json({ doc });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Upload error' });
  }
};