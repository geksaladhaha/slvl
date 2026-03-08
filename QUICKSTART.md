# Quick Start Guide

## What You Have Now

A complete leave management system with:
- Mobile-responsive web interface
- Employee and Manager dashboards
- Leave request submission (SL/VL/PL)
- Approval workflow
- MSSQL database integration

## Try It Now (Demo Mode)

The app works with mock data first, so you can test it immediately:

1. Start the server:
```
npm start
```

2. Open browser: http://localhost:3000

3. Login with demo credentials:
   - Employee: jane.employee@company.com / password123
   - Manager: john.manager@company.com / password123

## Connect to Your MSSQL Database

### Step 1: Create Database

1. Open SQL Server Management Studio (SSMS)
2. Connect to your server
3. Open `database/schema.sql`
4. Execute the script (F5)

### Step 2: Update Connection

Edit `backend/server.js` line 15-22:

```javascript
const dbConfig = {
  user: 'YOUR_SQL_USERNAME',
  password: 'YOUR_SQL_PASSWORD',
  server: 'localhost',  // or your server IP/name
  database: 'LeaveManagement',
  options: {
    encrypt: true,
    trustServerCertificate: true
  }
};
```

### Step 3: Test Connection

Restart server and check console for "Connected to MSSQL database"

## How to Use

### As Employee:
1. Login
2. View your leave balance (SL/VL days)
3. Click "Submit Leave Request"
4. Fill in dates and reason
5. Submit
6. Check status in "My Leave Requests"

### As Manager:
1. Login with manager account
2. See all pending requests
3. Click Approve or Reject
4. Employee sees updated status

## Next Steps

1. Test with demo data first
2. Set up MSSQL database
3. Update connection settings
4. Add real employees to database
5. Customize leave types and balances

## Troubleshooting

**Server won't start:**
- Check if port 3000 is available
- Run: `npm install` again

**Can't connect to database:**
- Verify MSSQL is running
- Check username/password
- Check server name/IP
- Enable TCP/IP in SQL Server Configuration Manager

**App not loading:**
- Check console for errors (F12 in browser)
- Verify server is running
- Try http://localhost:3000 (not https)

## Mobile Access

On your phone:
1. Find your computer's IP address: `ipconfig` (look for IPv4)
2. On phone browser: http://YOUR_IP:3000
3. Works on any device on same network

## What Beats Google Forms

✓ Automatic leave balance tracking
✓ Instant approval workflow  
✓ Role-based dashboards
✓ Real-time status updates
✓ Historical records
✓ Mobile-optimized interface
✓ No manual data entry for managers
