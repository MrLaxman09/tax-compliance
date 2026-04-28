const FilingRequest = require('../models/FilingRequest');

exports.createFilingRequest = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      servicePlan,
      businessType,
      businessName = '',
      filingPeriod = '',
      notes = '',
    } = req.body;

    if (!name || !email || !phone || !servicePlan || !businessType) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, phone, service plan, and business type are required',
      });
    }

    const filingRequest = await FilingRequest.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      servicePlan,
      businessType,
      businessName: businessName.trim(),
      filingPeriod: filingPeriod.trim(),
      notes: notes.trim(),
    });

    return res.status(201).json({
      success: true,
      message: 'Filing request submitted successfully',
      filingRequest,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to submit filing request',
    });
  }
};

exports.getAllFilingRequests = async (req, res) => {
  try {
    const filingRequests = await FilingRequest.find()
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: filingRequests.length,
      filingRequests,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to load filing requests',
    });
  }
};
