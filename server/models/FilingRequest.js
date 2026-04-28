const mongoose = require('mongoose');

const filingRequestSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    servicePlan: {
      type: String,
      enum: ['GST Filing', 'ITR Filing', 'TDS Filing', 'Full Compliance Plans'],
      required: true,
    },
    businessType: {
      type: String,
      enum: ['Individual', 'Proprietorship', 'Partnership', 'LLP', 'Company'],
      required: true,
    },
    businessName: {
      type: String,
      trim: true,
      default: '',
    },
    filingPeriod: {
      type: String,
      trim: true,
      default: '',
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'In Progress', 'Closed'],
      default: 'New',
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model('FilingRequest', filingRequestSchema);
