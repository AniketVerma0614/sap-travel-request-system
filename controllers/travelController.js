const TravelRequest = require('../models/travelModel');
const mongoose = require('mongoose');

exports.renderEmployeeForm = (req, res) => {
  res.render('employee-form', { title: 'Travel Request Form' });
};

exports.renderAdminDashboard = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.render('admin-dashboard', { title: 'Admin Dashboard', requests: [] });
    }
    const requests = await TravelRequest.find().sort({ createdAt: -1 });
    res.render('admin-dashboard', { title: 'Admin Dashboard', requests });
  } catch (error) {
    res.render('admin-dashboard', { title: 'Admin Dashboard', requests: [] });
  }
};

exports.createTravelRequest = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'Database not connected. Please configure MONGODB_URI.' });
    }
    const { employeeName, destination, startDate, endDate, purpose } = req.body;
    
    const travelRequest = new TravelRequest({
      employeeName,
      destination,
      startDate,
      endDate,
      purpose,
      status: 'Pending'
    });

    await travelRequest.save();
    res.redirect('/admin');
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getAllRequests = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'Database not connected' });
    }
    const requests = await TravelRequest.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getRequestById = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'Database not connected' });
    }
    const request = await TravelRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ error: 'Travel request not found' });
    }
    res.json(request);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.approveRequest = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'Database not connected' });
    }
    const request = await TravelRequest.findByIdAndUpdate(
      req.params.id,
      { status: 'Approved' },
      { new: true }
    );
    if (!request) {
      return res.status(404).json({ error: 'Travel request not found' });
    }
    res.redirect('/admin');
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.rejectRequest = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'Database not connected' });
    }
    const request = await TravelRequest.findByIdAndUpdate(
      req.params.id,
      { status: 'Rejected' },
      { new: true }
    );
    if (!request) {
      return res.status(404).json({ error: 'Travel request not found' });
    }
    res.redirect('/admin');
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
