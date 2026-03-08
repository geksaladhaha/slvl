const express = require('express');
const cors = require('cors');
const sql = require('mssql');
const path = require('path');

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0'; // Listen on all network interfaces

// Middleware
app.use(cors());
app.use(express.json());

// Serve mobile app
app.use('/mobile', express.static(path.join(__dirname, '../mobile')));

// Serve admin dashboard
app.use('/admin', express.static(path.join(__dirname, '../admin')));

// MSSQL Configuration
const dbConfig = {
  server: 'localhost\\SQLEXPRESS',
  database: 'LeaveManagement',
  options: {
    encrypt: true,
    trustServerCertificate: true,
    trustedConnection: true
  },
  authentication: {
    type: 'default'
  }
};

// Test database connection
sql.connect(dbConfig).then(pool => {
  console.log('Connected to MSSQL database');
  return pool;
}).catch(err => {
  console.error('Database connection failed:', err);
});

// Routes
// Root route - information page
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Leave Management System</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          max-width: 800px;
          margin: 50px auto;
          padding: 20px;
          background: #f5f5f5;
        }
        .card {
          background: white;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          margin-bottom: 20px;
        }
        h1 { color: #667eea; }
        h2 { color: #2c3e50; margin-top: 20px; }
        a {
          display: inline-block;
          background: #667eea;
          color: white;
          padding: 12px 24px;
          text-decoration: none;
          border-radius: 8px;
          margin: 10px 10px 10px 0;
        }
        a:hover { background: #5568d3; }
        .info { color: #666; margin-top: 10px; }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>Leave Management System</h1>
        <p>Welcome to the Leave Management System. Choose your application:</p>
        
        <h2>For Employees:</h2>
        <a href="/mobile">Mobile App</a>
        <p class="info">Submit and track your leave requests</p>
        
        <h2>For Administrators:</h2>
        <a href="/admin">Admin Dashboard</a>
        <p class="info">Manage leave requests and employees</p>
      </div>
      
      <div class="card">
        <h2>Network Access</h2>
        <p>Employees can access the mobile app from their devices using:</p>
        <p class="info"><strong>http://[YOUR_COMPUTER_IP]:3000/mobile</strong></p>
        <p class="info">Replace [YOUR_COMPUTER_IP] with your actual IP address (find it using 'ipconfig' command)</p>
      </div>
    </body>
    </html>
  `);
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Get all employees
app.get('/api/employees', async (req, res) => {
  try {
    const pool = await sql.connect(dbConfig);
    const result = await pool.request().query('SELECT * FROM Employees');
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Submit leave request
app.post('/api/leave/submit', async (req, res) => {
  try {
    const { employeeId, leaveType, startDate, endDate, reason } = req.body;
    const pool = await sql.connect(dbConfig);
    
    const result = await pool.request()
      .input('employeeId', sql.Int, employeeId)
      .input('leaveType', sql.VarChar, leaveType)
      .input('startDate', sql.Date, startDate)
      .input('endDate', sql.Date, endDate)
      .input('reason', sql.VarChar, reason)
      .input('status', sql.VarChar, 'Pending')
      .query(`
        INSERT INTO LeaveRequests (EmployeeId, LeaveType, StartDate, EndDate, Reason, Status, CreatedAt)
        VALUES (@employeeId, @leaveType, @startDate, @endDate, @reason, @status, GETDATE())
      `);
    
    res.json({ success: true, message: 'Leave request submitted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get leave requests by employee
app.get('/api/leave/employee/:id', async (req, res) => {
  try {
    const pool = await sql.connect(dbConfig);
    const result = await pool.request()
      .input('employeeId', sql.Int, req.params.id)
      .query('SELECT * FROM LeaveRequests WHERE EmployeeId = @employeeId ORDER BY CreatedAt DESC');
    
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get pending leave requests (for managers)
app.get('/api/leave/pending', async (req, res) => {
  try {
    const pool = await sql.connect(dbConfig);
    const result = await pool.request()
      .query(`
        SELECT lr.*, e.Name as EmployeeName, e.Email
        FROM LeaveRequests lr
        JOIN Employees e ON lr.EmployeeId = e.Id
        WHERE lr.Status = 'Pending'
        ORDER BY lr.CreatedAt DESC
      `);
    
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Approve/Reject leave
app.put('/api/leave/:id/status', async (req, res) => {
  try {
    const { status, managerId } = req.body;
    const pool = await sql.connect(dbConfig);
    
    await pool.request()
      .input('id', sql.Int, req.params.id)
      .input('status', sql.VarChar, status)
      .input('managerId', sql.Int, managerId)
      .query(`
        UPDATE LeaveRequests 
        SET Status = @status, ApprovedBy = @managerId, ApprovedAt = GETDATE()
        WHERE Id = @id
      `);
    
    res.json({ success: true, message: `Leave ${status}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get leave balance
app.get('/api/leave/balance/:employeeId', async (req, res) => {
  try {
    const pool = await sql.connect(dbConfig);
    const result = await pool.request()
      .input('employeeId', sql.Int, req.params.employeeId)
      .query('SELECT * FROM LeaveBalances WHERE EmployeeId = @employeeId');
    
    res.json(result.recordset[0] || { SickLeave: 0, VacationLeave: 0 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
  console.log(`Mobile app: http://localhost:${PORT}/mobile`);
  console.log(`Admin dashboard: http://localhost:${PORT}/admin`);
  console.log(`\nFor mobile access from other devices, use your computer's IP address:`);
  console.log(`Example: http://192.168.1.100:${PORT}/mobile`);
});
