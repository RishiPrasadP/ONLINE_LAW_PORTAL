const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { uploadMiddleware, uploadDocument } = require('../controllers/documentController');

router.post('/upload', auth, uploadMiddleware, uploadDocument);

module.exports = router;