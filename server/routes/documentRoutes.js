const express = require('express');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const {
  uploadDocument,
  getUserDocuments,
  getAllDocuments,
  updateDocumentStatus,
  getDashboardStats,
  deleteDocument,
  getClientDashboard,
} = require('../controllers/documentController');

const router = express.Router();

router.post(
  '/upload',
  protect,
  upload.fields([
    { name: 'files', maxCount: 10 },
    { name: 'file', maxCount: 1 },
  ]),
  uploadDocument,
);
router.get('/', protect, getUserDocuments);
router.get('/my-documents', protect, getUserDocuments);
router.get(
  "/client/dashboard",
  protect,
  getClientDashboard
);
router.get('/all', protect, adminOnly, getAllDocuments);
router.get('/stats', protect, adminOnly, getDashboardStats);
router.get('/admin/all', protect, adminOnly, getAllDocuments);
router.get('/admin/stats', protect, adminOnly, getDashboardStats);
router.put('/:id', protect, adminOnly, updateDocumentStatus);
router.put('/admin/:id/status', protect, adminOnly, updateDocumentStatus);
router.delete('/:id', protect, deleteDocument);

module.exports = router;
