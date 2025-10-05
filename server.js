require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const travelRoutes = require('./routes/travel');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(methodOverride('_method'));
app.use(express.static('public'));

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 3000,
    socketTimeoutMS: 3000
  })
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => console.error('❌ MongoDB connection error:', err.message));
} else {
  console.log('⚠️  MongoDB URI not provided. Running without database connection.');
  console.log('   Please add MONGODB_URI to your environment variables to enable data persistence.');
}

app.use('/', travelRoutes);

app.get('/api/expense', (req, res) => {
  const expenseData = {
    message: 'Simulated Spring Boot Microservice Integration',
    service: 'Expense Reimbursement API',
    data: [
      {
        id: 'EXP-001',
        employeeName: 'John Doe',
        amount: 1250.00,
        currency: 'USD',
        category: 'Transportation',
        status: 'Approved',
        submittedDate: '2025-09-15'
      },
      {
        id: 'EXP-002',
        employeeName: 'Jane Smith',
        amount: 850.50,
        currency: 'USD',
        category: 'Accommodation',
        status: 'Pending',
        submittedDate: '2025-09-20'
      },
      {
        id: 'EXP-003',
        employeeName: 'Michael Johnson',
        amount: 450.75,
        currency: 'USD',
        category: 'Meals',
        status: 'Approved',
        submittedDate: '2025-09-18'
      }
    ],
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  };
  
  res.json(expenseData);
});

app.use((req, res) => {
  res.status(404).send('Page not found');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 SAP Travel Request System running on port ${PORT}`);
  console.log(`📍 Server URL: http://localhost:${PORT}`);
  console.log(`👤 Employee Form: http://localhost:${PORT}/`);
  console.log(`🔧 Admin Dashboard: http://localhost:${PORT}/admin`);
  console.log(`💰 Expense API (Microservice Simulation): http://localhost:${PORT}/api/expense`);
});
