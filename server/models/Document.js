const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    documentType: {
      type: String,
      enum: ['GST', 'ITR', 'TDS', 'Finance'],
      required: true,
    },
    category: {
      type: String,
      enum: [
        'GST Documents',
        'Purchase Register',
        'Sales Register',
        'Bank Statements',
        'ITR Papers',
        'TDS Documents',
      ],
      required: true,
    },
    documentMonth: {
      type: String,
      required: true,
      match: [/^\d{4}-\d{2}$/, 'Document month must be in YYYY-MM format'],
    },
    batchReference: {
      type: String,
      required: true,
      trim: true,
    },
    fileName: {
      type: String,
      required: true,
      trim: true,
    },
    filePath: {
      type: String,
      required: true,
    },
    fileMimeType: {
      type: String,
      required: true,
    },
    fileSize: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['Pending', 'In Process', 'Filed'],
      default: 'Pending',
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
    adminNotes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: {
      createdAt: 'uploadedAt',
      updatedAt: 'updatedAt',
    },
  },
);

module.exports = mongoose.model('Document', documentSchema);
