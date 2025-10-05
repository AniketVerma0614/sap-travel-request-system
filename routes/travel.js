const express = require('express');
const router = express.Router();
const travelController = require('../controllers/travelController');

router.get('/', travelController.renderEmployeeForm);

router.get('/admin', travelController.renderAdminDashboard);

router.post('/create', travelController.createTravelRequest);

router.get('/api/requests', travelController.getAllRequests);

router.get('/api/requests/:id', travelController.getRequestById);

router.put('/approve/:id', travelController.approveRequest);

router.put('/reject/:id', travelController.rejectRequest);

module.exports = router;
