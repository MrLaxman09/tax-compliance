const express = require('express');
const {
  createFilingRequest,
  getAllFilingRequests,
} = require('../controllers/filingRequestController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', createFilingRequest);
router.get('/', protect, adminOnly, getAllFilingRequests);

module.exports = router;
