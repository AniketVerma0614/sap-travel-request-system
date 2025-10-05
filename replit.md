# SAP Travel Request System

## Overview
A full-stack SAP Travel Request System prototype built with Node.js, Express, EJS, and MongoDB Atlas. The application features an employee travel request form and an admin approval dashboard with a SAP Fiori-inspired Bootstrap 5 interface.

## Project Architecture

### Backend Stack
- **Node.js** with Express.js framework
- **MongoDB** with Mongoose ODM for data persistence
- **EJS** templating engine for server-side rendering
- RESTful API structure with dedicated controllers

### Frontend Stack
- **Bootstrap 5** for SAP Fiori-style UI
- Responsive design with clean, professional, enterprise look
- Custom SAP blue color scheme matching SAP Fiori design system

### Project Structure
```
/models/travelModel.js - Mongoose schema for travel requests
/controllers/travelController.js - Business logic layer
/routes/travel.js - RESTful API routes
/views/employee-form.ejs - Employee travel request form
/views/admin-dashboard.ejs - Admin approval dashboard
server.js - Application entry point
```

## Features

### Employee Features
- Create travel requests with fields: employeeName, destination, startDate, endDate, purpose
- Clean, intuitive form interface with SAP Fiori styling
- Automatic status assignment (Pending)

### Admin Features
- View all travel requests in a dashboard
- Statistics cards showing Total Requests, Pending, and Approved counts
- Approve or reject travel requests with one click
- Status tracking (Pending, Approved, Rejected)

### Microservice Integration Simulation
- `/api/expense` endpoint returns static expense reimbursement data
- Simulates integration with Spring Boot microservice architecture
- Returns JSON data with employee expenses, categories, and statuses

## Configuration

### Environment Variables
- `MONGODB_URI` - MongoDB Atlas connection string (required for data persistence)
- `PORT` - Server port (defaults to 3000, set to 5000 in workflow)

### Database
The application gracefully handles MongoDB connection states:
- When connected: Full CRUD operations with data persistence
- When disconnected: Displays empty state, prevents request hangs
- Connection timeout: 3 seconds to prevent blocking

## Running the Application
The app runs automatically via the configured workflow on port 5000.

## Recent Changes
- 2025-10-05: Initial project setup with complete CRUD functionality
- 2025-10-05: Added MongoDB connection state checks for graceful degradation
- 2025-10-05: Implemented SAP Fiori-style UI with Bootstrap 5
