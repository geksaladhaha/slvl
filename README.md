# Leave Management System

A mobile-responsive web application for managing employee leave requests with MSSQL database.

## Features

- Employee login
- Submit leave requests (SL/VL/PL)
- View leave balance
- View leave history
- Manager approval workflow
- Real-time status updates

## Tech Stack

- Frontend: HTML, CSS, JavaScript (mobile-responsive)
- Backend: Node.js + Express
- Database: Microsoft SQL Server (MSSQL)

## Setup Instructions

### 1. Database Setup

1. Open SQL Server Management Studio (SSMS)
2. Run the script in `database/schema.sql`
3. This will create the database, tables, and sample data

### 2. Backend Setup

1. Install dependencies:
```
npm install express cors mssql
```

2. Update database credentials in `backend/server.js`:
```javascript
const dbConfig = {
  user: 'your_username',
  password: 'your_password',
  server: 'localhost',
  database: 'LeaveManagement'
};
```

3. Start the server:
```
npm start
```

Server will run on http://localhost:3000

### 3. Access the App

Open your browser and go to: http://localhost:3000

## Demo Credentials

**Employee:**
- Email: jane.employee@company.com
- Password: password123

**Manager:**
- Email: john.manager@company.com
- Password: password123

## How It Works

### Employee Flow:
1. Login with credentials
2. View leave balance (SL/VL days remaining)
3. Submit leave request with dates and reason
4. View request status (Pending/Approved/Rejected)

### Manager Flow:
1. Login with manager credentials
2. View all pending leave requests
3. Approve or reject requests
4. Employees get updated status

## API Endpoints

- `GET /api/employees` - Get all employees
- `POST /api/leave/submit` - Submit leave request
- `GET /api/leave/employee/:id` - Get employee's leave requests
- `GET /api/leave/pending` - Get pending requests (for managers)
- `PUT /api/leave/:id/status` - Approve/reject leave
- `GET /api/leave/balance/:employeeId` - Get leave balance

## Mobile Usage

The app is fully responsive and works on mobile browsers. Users can:
- Add to home screen for app-like experience
- Submit leave requests on the go
- Managers can approve from anywhere

## Next Steps

To make this production-ready:
1. Add password hashing (bcrypt)
2. Add JWT authentication
3. Add email notifications
4. Add file upload for medical certificates
5. Add calendar integration
6. Deploy to cloud (Azure/AWS)
7. Create native mobile apps (React Native)

## Competing with Google Forms

This system beats Google Forms by offering:
- Automatic leave balance tracking
- Instant approval workflow
- Role-based access
- Real-time notifications
- Historical data and reports
- Mobile-optimized interface
- Integration with HR systems
