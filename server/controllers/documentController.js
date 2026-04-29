const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const Document = require('../models/Document');
const User = require('../models/User');
const { sendUploadConfirmation } = require('../services/notificationService');

const VALID_CATEGORIES = [
  'GST Documents',
  'Purchase Register',
  'Sales Register',
  'Bank Statements',
  'ITR Papers',
  'TDS Documents',
];
const VALID_STATUSES = ['Pending', 'In Process', 'Filed'];
const uploadsDirectory = path.join(__dirname, '..', 'uploads');
const CATEGORY_TO_TYPE = {
  'GST Documents': 'GST',
  'Purchase Register': 'GST',
  'Sales Register': 'GST',
  'Bank Statements': 'Finance',
  'ITR Papers': 'ITR',
  'TDS Documents': 'TDS',
};

const buildStats = (documents) => ({
  total: documents.length,
  pending: documents.filter((document) => document.status === 'Pending').length,
  inProcess: documents.filter((document) => document.status === 'In Process').length,
  filed: documents.filter((document) => document.status === 'Filed').length,
});

exports.uploadDocument = async (req, res) => {
  try {
    const { category, documentMonth, notes = '' } = req.body;
    const files = req.files?.files || req.files?.file || [];

    if (files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please upload at least one PDF or image file',
      });
    }

    if (!VALID_CATEGORIES.includes(category)) {
      return res.status(400).json({
        success: false,
        message: 'Please select a valid upload category',
      });
    }

    if (!documentMonth || !/^\d{4}-\d{2}$/.test(documentMonth)) {
      return res.status(400).json({
        success: false,
        message: 'Please select a valid month for the upload',
      });
    }

    const batchReference = crypto.randomUUID();
    const documentType = CATEGORY_TO_TYPE[category];
    const trimmedNotes = typeof notes === 'string' ? notes.trim() : '';

    const documents = await Document.insertMany(
      files.map((file) => ({
        userId: req.user._id,
        documentType,
        category,
        documentMonth,
        batchReference,
        fileName: file.originalname,
        filePath: `/uploads/${file.filename}`,
        fileMimeType: file.mimetype,
        fileSize: file.size,
        notes: trimmedNotes,
        status: 'Pending',
      })),
    );

    const notifications = await sendUploadConfirmation({
      user: req.user,
      documents,
      category,
      documentMonth,
      notes: trimmedNotes,
      batchReference,
    });

    return res.status(201).json({
      success: true,
      message:
        documents.length === 1
          ? '1 document uploaded successfully'
          : `${documents.length} documents uploaded successfully`,
      batchReference,
      notifications,
      documents,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to upload documents',
    });
  }
};

exports.getUserDocuments = async (req, res) => {
  try {
    const documents = await Document.find({ userId: req.user._id })
      .sort({ uploadedAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: documents.length,
      documents,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to load documents',
    });
  }
};

exports.getAllDocuments = async (req, res) => {
  try {
    const documents = await Document.find()
      .populate('userId', 'name email role')
      .sort({ uploadedAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      stats: buildStats(documents),
      documents,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to load documents',
    });
  }
};

exports.updateDocumentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminNotes = '' } = req.body;

    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be Pending, In Process, or Filed',
      });
    }

    const document = await Document.findByIdAndUpdate(
      id,
      {
        status,
        adminNotes: typeof adminNotes === 'string' ? adminNotes.trim() : '',
      },
      {
        new: true,
        runValidators: true,
      },
    ).populate('userId', 'name email role');

    if (!document) {
      return res.status(404).json({
        success: false,
        message: 'Document not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Document status updated successfully',
      document,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to update document status',
    });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const [totalUsers, totalDocuments, pendingDocuments, processedDocuments] =
      await Promise.all([
        User.countDocuments({ role: 'client' }),
        Document.countDocuments(),
        Document.countDocuments({ status: 'Pending' }),
        Document.countDocuments({ status: 'Filed' }),
      ]);

    return res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalDocuments,
        pendingDocuments,
        processedDocuments,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to load dashboard statistics',
    });
  }
};

exports.deleteDocument = async (req, res) => {
  try {
    const { id } = req.params;
    const document = await Document.findById(id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: 'Document not found',
      });
    }

    const isOwner = String(document.userId) === String(req.user._id);
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to delete this document',
      });
    }

    const absoluteFilePath = path.join(
      uploadsDirectory,
      path.basename(document.filePath),
    );

    if (fs.existsSync(absoluteFilePath)) {
      await fs.promises.unlink(absoluteFilePath);
    }

    await document.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Document deleted successfully',
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to delete document',
    });
  }
};

exports.getClientDashboard = async (
  req,
  res
) => {
  try {

    const documents =
      await Document.find({
        userId: req.user._id,
      })
        .sort({ uploadedAt: -1 })
        .lean();

    // RECENT ACTIVITIES
    const recentActivities =
      documents.slice(0, 5);

    // FILED COUNT
    const filedCount =
      documents.filter(
        (doc) => doc.status === "Filed"
      ).length;

    // PENDING COUNT
    const pendingCount =
      documents.filter(
        (doc) => doc.status === "Pending"
      ).length;

    // LAST FILING
    const latestFiled =
      documents.find(
        (doc) => doc.status === "Filed"
      );

    // NEXT DUE DATE LOGIC
    const today = new Date();

    const currentMonth =
      today.toLocaleString("default", {
        month: "long",
      });

    const nextDueDate =
      "20 " + currentMonth + " 2026";

    return res.status(200).json({
      success: true,

      stats: {
        totalDocuments:
          documents.length,

        filedCount,

        pendingCount,
      },

      filingStatus:
        latestFiled || null,

      nextDueDate,

      recentActivities,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message:
        "Unable to load dashboard",
    });
  }
};