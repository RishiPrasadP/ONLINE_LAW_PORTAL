const mongoose = require('mongoose');

const TimelineSchema = new mongoose.Schema({
  status: String,
  note: String,
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  timestamp: { type: Date, default: Date.now }
});

const CaseSchema = new mongoose.Schema({
  caseId: { type: String, required: true, unique: true },
  title: String,
  description: String,
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  lawyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, default: 'Filed' },
  timeline: [TimelineSchema],
  documents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Document' }]
}, { timestamps: true });

module.exports = mongoose.model('Case', CaseSchema);