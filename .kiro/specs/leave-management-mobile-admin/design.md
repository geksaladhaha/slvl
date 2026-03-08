# Design Document

## Overview

The Leave Management System consists of two separate web applications sharing a common backend API and MSSQL database:

1. **Employee Mobile App**: A Progressive Web App (PWA) optimized for mobile devices that employees access from anywhere to submit and track leave requests
2. **Admin Dashboard**: A desktop web application running on the host server for HR managers to approve requests, manage employees, and view reports

Both applications communicate with a Node.js/Express REST API backend that connects to a centralized MSSQL database hosted on the company server.

## Architecture

### System Architecture Diagram

```
┌─────────────────────┐         ┌─────────────────────┐
│  Employee Mobile    │         │  Admin Dashboard    │
│  (PWA - Any Device) │         │  (Host Computer)    │
└──────────┬──────────┘         └──────────┬──────────┘
           │                               │
           │ HTTP/REST API                 │ HTTP/REST API
           │                               │
           └───────────┬───────────────────┘
                       │
                       ▼
           ┌───────────────────────┐
           │   Node.js Backend     │
           │   (Express API)       │
           │   Port: 3000          │
           └───────────┬───────────┘
                       │
                       │ SQL Queries
                       ▼
           ┌───────────────────────┐
           │   MSSQL Database      │
           │   (Host Server)       │
           │   localhost\SQLEXPRESS│
           └───────────────────────┘
```

### Deployment Architecture

```
Company Network (192.168.x.x)
│
├─ Host Server (e.g., 192.168.1.100)
│  ├─ MSSQL Database (localhost\SQLEXPRESS)
│  ├─ Node.js Backend (0.0.0.0:3000)
│  └─ Admin Dashboard (http://localhost:3000/admin)
│
└─ Employee Devices (WiFi/Mobile)
   └─ Mobile App (http://192.168.1.100:3000/mobile)
```

## Components and Interfaces

### 1. Employee Mobile App

**Technology**: HTML5, CSS3, JavaScript (Vanilla), Progressive Web App

**Routes**:
- `/mobile` - Mobile app entry point
- `/mobile/login` - Employee login
- `/mobile/dashboard` - Employee dashboard with leave balance
- `/mobile/submit` - Leave request submission form
- `/mobile/history` - Leave request history

**Key Features**:
- Mobile-first responsive design
- Offline capability (PWA)
- Add to home screen
- Session persistence via localStorage
- Touch-optimized UI

### 2. Admin Dashboard

**Technology**: HTML5, CSS3, JavaScript (Vanilla)

**Routes**:
- `/admin` - Admin dashboard entry point
- `/admin/login` - Admin login
- `/admin/pending` - Pending leave requests
- `/admin/employees` - Employee management
- `/admin/reports` - Leave usage reports

**Key Features**:
- Desktop-optimized layout
- Data tables with sorting/filtering
- Real-time updates
- Bulk operations
- Export functionality

### 3. Backend API

**Technology**: Node.js, Express.js, mssql package

**API Endpoints**:

**Authentication**:
- `POST /api/auth/login` - User login (employee or admin)
- `POST /api/auth/logout` - User logout
- `GET /api/auth/verify` - Verify session token

**Leave Requests**:
- `POST /api/leave/submit` - Submit new leave request
- `GET /api/leave/employee/:id` - Get employee's leave requests
- `GET /api/leave/pending` - Get all pending requests (admin only)
- `PUT /api/leave/:id/approve` - Approve leave request (admin only)
- `PUT /api/leave/:id/reject` - Reject leave request (admin only)

**Leave Balances**:
- `GET /api/balance/:employeeId` - Get employee leave balance
- `PUT /api/balance/:employeeId` - Update leave balance (admin only)

**Employees**:
- `GET /api/employees` - Get all employees (admin only)
- `POST /api/employees` - Create new employee (admin only)
- `PUT /api/employees/:id` - Update employee (admin only)
- `DELETE /api/employees/:id` - Delete employee (admin only)

**Reports**:
- `GET /api/reports/usage` - Leave usage statistics (admin only)
- `GET /api/reports/by-department` - Leave by department (admin only)
- `GET /api/reports/low-balance` - Employees with low balance (admin only)

### 4. Database Layer

**Technology**: Microsoft SQL Server Express

**Tables** (already created):
- `Employees` - Employee information and credentials
- `LeaveTypes` - Leave type definitions
- `LeaveBalances` - Employee leave balances by year
- `LeaveRequests` - Leave request records

## Data Models

### Employee
```javascript
{
  id: number,
  name: string,
  email: string,
  password: string (hashed),
  role: 'Employee' | 'Manager' | 'Admin',
  department: string,
  managerId: number | null,
  createdAt: datetime
}
```

### Leave Balance
```javascript
{
  id: number,
  employeeId: number,
  sickLeave: number,
  vacationLeave: number,
  personalLeave: number,
  year: number
}
```

### Leave Request
```javascript
{
  id: number,
  employeeId: number,
  leaveType: 'SL' | 'VL' | 'PL',
  startDate: date,
  endDate: date,
  reason: string,
  status: 'Pending' | 'Approved' | 'Rejected',
  approvedBy: number | null,
  approvedAt: datetime | null,
  createdAt: datetime
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property Reflection

After reviewing all testable properties from the prework, I've identified the following redundancies:

- Properties 2.1, 2.2, 2.3 can be combined into one property about complete balance display
- Property 7.4 is identical to 2.5 (balance deduction on approval) - will use 2.5
- Properties 10.1 and 10.2 are covered by other specific properties - will omit
- Properties about UI styling (4.3, 4.4, 4.5) are not testable and will be omitted

The following properties provide unique validation value and will be included:

Property 1: Employee authentication with valid credentials
*For any* employee with valid credentials in the database, logging in should succeed and return employee role access
**Validates: Requirements 1.2**

Property 2: Leave request database persistence
*For any* leave request submitted by an employee, the request should be immediately saved to the MSSQL database with status "Pending"
**Validates: Requirements 1.5, 3.4**

Property 3: Complete leave balance display
*For any* employee, retrieving their leave balance should return all three leave types: Sick Leave, Vacation Leave, and Personal Leave with current values from the database
**Validates: Requirements 2.1, 2.2, 2.3, 2.4**

Property 4: Balance deduction on approval
*For any* leave request that is approved, the system should automatically deduct the number of days from the employee's corresponding leave balance
**Validates: Requirements 2.5, 7.4**

Property 5: Date validation
*For any* leave request where the end date is before the start date, the system should reject the submission with a validation error
**Validates: Requirements 3.2**

Property 6: Reason minimum length validation
*For any* leave request with a reason shorter than 10 characters, the system should reject the submission with a validation error
**Validates: Requirements 3.3**

Property 7: Leave history ordering
*For any* employee with multiple leave requests, retrieving their history should return all requests ordered by submission date (newest first)
**Validates: Requirements 4.1**

Property 8: Leave request data completeness
*For any* leave request retrieved from the system, the response should include leave type, start date, end date, reason, and current status
**Validates: Requirements 4.2**

Property 9: Admin role authentication
*For any* user with admin role credentials, logging in should succeed and grant access to admin-only features
**Validates: Requirements 5.2**

Property 10: Concurrent access support
*For any* number of simultaneous users (employee and admin), the system should handle all connections without conflicts or data corruption
**Validates: Requirements 5.5**

Property 11: Pending requests filtering
*For any* set of leave requests in the database, querying pending requests should return only those with status "Pending" and exclude all approved or rejected requests
**Validates: Requirements 6.1**

Property 12: Pending requests data completeness
*For any* pending leave request, the response should include employee name, leave type, start date, end date, and reason
**Validates: Requirements 6.2**

Property 13: Pending requests ordering
*For any* set of pending leave requests, they should be ordered by submission date with oldest requests first
**Validates: Requirements 6.3**

Property 14: Approval status update
*For any* leave request that is approved by a manager, the request status should be updated to "Approved" in the database
**Validates: Requirements 7.1**

Property 15: Rejection status update
*For any* leave request that is rejected by a manager, the request status should be updated to "Rejected" in the database
**Validates: Requirements 7.2**

Property 16: Approval metadata recording
*For any* leave request that is approved, the system should record the approving manager's ID and the approval timestamp
**Validates: Requirements 7.3**

Property 17: Balance preservation on rejection
*For any* leave request that is rejected, the employee's leave balance should remain unchanged
**Validates: Requirements 7.5**

Property 18: Employee creation
*For any* new employee data submitted by an admin, the system should insert a complete employee record into the Employees table
**Validates: Requirements 8.3**

Property 19: Automatic balance initialization
*For any* newly created employee, the system should automatically create a leave balance record with default values (15 SL, 15 VL, 5 PL)
**Validates: Requirements 8.4**

Property 20: Balance update persistence
*For any* leave balance update submitted by an admin, the changes should be saved to the LeaveBalances table
**Validates: Requirements 8.5**

Property 21: Leave usage calculation by type
*For any* date range, the leave usage report should correctly calculate total days taken for each leave type
**Validates: Requirements 9.2**

Property 22: Leave usage by department
*For any* date range, the leave usage report should correctly aggregate leave days by department
**Validates: Requirements 9.3**

Property 23: Low balance filtering
*For any* threshold value, the low balance report should return only employees whose leave balance falls below that threshold
**Validates: Requirements 9.4**

Property 24: Report date range filtering
*For any* date range selected, the report should include only leave requests within that range
**Validates: Requirements 9.5**

Property 25: Cross-app data consistency
*For any* leave request submitted via the mobile app, it should immediately appear in the admin dashboard's pending requests list
**Validates: Requirements 10.3**

Property 26: Status update propagation
*For any* leave request approved or rejected via the admin dashboard, the updated status should immediately be visible in the mobile app
**Validates: Requirements 10.4**

Property 27: Session persistence
*For any* employee who logs in successfully, their authentication credentials should be stored in browser storage for automatic re-authentication
**Validates: Requirements 12.1**

Property 28: Automatic re-authentication
*For any* employee with valid stored credentials, reopening the mobile app should automatically authenticate them without requiring login
**Validates: Requirements 12.2**

Property 29: Logout cleanup
*For any* employee who logs out, all authentication data should be cleared from browser storage
**Validates: Requirements 12.3**

Property 30: Token expiration handling
*For any* expired authentication token, the system should prompt the user to log in again
**Validates: Requirements 12.4**

## Error Handling

### Client-Side Error Handling

**Network Errors**:
- Display user-friendly message when server is unreachable
- Retry mechanism for failed requests
- Offline indicator in PWA

**Validation Errors**:
- Inline form validation with clear error messages
- Prevent submission of invalid data
- Highlight problematic fields

**Authentication Errors**:
- Clear error messages for invalid credentials
- Automatic redirect to login on session expiration
- Secure handling of authentication failures

### Server-Side Error Handling

**Database Errors**:
- Catch and log all database connection errors
- Return appropriate HTTP status codes (500 for server errors)
- Graceful degradation when database is unavailable

**Validation Errors**:
- Validate all input data before database operations
- Return 400 Bad Request with detailed error messages
- Prevent SQL injection through parameterized queries

**Authorization Errors**:
- Verify user roles before allowing admin operations
- Return 403 Forbidden for unauthorized access
- Log security-related errors

### Error Response Format

```javascript
{
  success: false,
  error: {
    code: 'ERROR_CODE',
    message: 'User-friendly error message',
    details: 'Technical details (dev mode only)'
  }
}
```

## Testing Strategy

### Unit Testing

Unit tests will verify specific functionality of individual components:

**Backend API Tests**:
- Authentication endpoint behavior
- Leave request CRUD operations
- Balance calculation logic
- Report generation functions
- Input validation functions

**Database Tests**:
- Connection establishment
- Query execution
- Transaction handling
- Data integrity constraints

**Frontend Tests**:
- Form validation logic
- API client functions
- Session management
- Date calculation utilities

### Property-Based Testing

Property-based tests will verify universal properties across all inputs using **fast-check** (JavaScript property testing library):

**Configuration**:
- Each property test will run a minimum of 100 iterations
- Tests will use random data generation to cover edge cases
- Each test will be tagged with the format: `**Feature: leave-management-mobile-admin, Property {number}: {property_text}**`

**Test Organization**:
- Each correctness property from the design document will be implemented as a single property-based test
- Tests will be placed close to implementation to catch errors early
- Property tests will complement unit tests by verifying behavior across many inputs

**Example Property Test Structure**:
```javascript
// **Feature: leave-management-mobile-admin, Property 5: Date validation**
test('end date must not be before start date', () => {
  fc.assert(
    fc.property(
      fc.date(), // generate random start date
      fc.date(), // generate random end date
      (start, end) => {
        if (end < start) {
          const result = validateLeaveRequest({ startDate: start, endDate: end });
          return result.isValid === false;
        }
        return true;
      }
    ),
    { numRuns: 100 }
  );
});
```

### Integration Testing

Integration tests will verify that components work together correctly:

- Mobile app → API → Database flow
- Admin dashboard → API → Database flow
- Cross-app data consistency
- Concurrent user scenarios
- Session management across requests

### Testing Tools

- **Unit Tests**: Jest or Mocha
- **Property-Based Tests**: fast-check
- **API Tests**: Supertest
- **Database Tests**: Direct MSSQL queries with test database
- **E2E Tests**: Playwright or Cypress (optional)

## Security Considerations

### Authentication

- Passwords stored as bcrypt hashes (not plain text)
- Session tokens with expiration
- HTTPS recommended for production
- Rate limiting on login attempts

### Authorization

- Role-based access control (Employee, Manager, Admin)
- Verify user role on every admin API request
- Employees can only access their own data
- Admins can access all data

### Data Protection

- SQL injection prevention via parameterized queries
- Input sanitization and validation
- CORS configuration for allowed origins
- Secure session storage (httpOnly cookies recommended)

### Network Security

- Run on company internal network only
- Firewall rules to restrict external access
- Consider VPN for remote employee access
- Regular security updates for dependencies

## Deployment

### Prerequisites

- Windows Server or Windows 10/11 computer (host server)
- SQL Server Express installed
- Node.js installed
- Company network with static IP or DHCP reservation

### Installation Steps

1. **Database Setup**:
   - Run schema.sql in Azure Data Studio
   - Verify tables and sample data created
   - Note connection string

2. **Backend Configuration**:
   - Update database connection in server.js
   - Configure server to listen on 0.0.0.0 (all interfaces)
   - Set environment variables for production

3. **Start Server**:
   ```
   npm install
   npm start
   ```

4. **Network Access**:
   - Find host server IP: `ipconfig`
   - Configure Windows Firewall to allow port 3000
   - Test access from another device

5. **Employee Access**:
   - Share URL: `http://[HOST_IP]:3000/mobile`
   - Employees add to home screen
   - Provide login credentials

6. **Admin Access**:
   - Access on host: `http://localhost:3000/admin`
   - Or via IP: `http://[HOST_IP]:3000/admin`

### Production Considerations

- Use process manager (PM2) to keep server running
- Set up automatic startup on system boot
- Configure regular database backups
- Monitor server logs
- Plan for server maintenance windows

## Future Enhancements

- Email notifications for leave approvals/rejections
- Push notifications for mobile app
- Calendar integration (Google Calendar, Outlook)
- File upload for medical certificates
- Multi-language support
- Advanced reporting with charts
- Leave request comments/notes
- Bulk approval operations
- Employee self-service (update profile)
- Manager delegation
