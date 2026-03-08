# Requirements Document

## Introduction

This document specifies the requirements for a Leave Management System consisting of two separate applications: a mobile application for employees to submit and track leave requests, and a web-based admin dashboard for HR managers to approve requests and manage the system. Both applications connect to a centralized MSSQL database hosted on the company server.

## Glossary

- **Employee Mobile App**: A mobile application (Progressive Web App) that employees use to submit leave requests and check their leave balance from anywhere
- **Admin Dashboard**: A web-based application running on the host computer for HR managers and administrators to manage leave requests, employees, and system settings
- **Leave Request**: A formal request by an employee to take time off work
- **Leave Balance**: The number of remaining leave days available to an employee for each leave type
- **Leave Type**: Categories of leave such as Sick Leave (SL), Vacation Leave (VL), or Personal Leave (PL)
- **Host Server**: The company computer that runs the admin dashboard and hosts the MSSQL database
- **Approval Workflow**: The process by which managers review and approve or reject leave requests

## Requirements

### Requirement 1

**User Story:** As an employee, I want to access a mobile app from anywhere, so that I can submit leave requests even when I'm not in the office.

#### Acceptance Criteria

1. WHEN an employee accesses the mobile app URL from any device THEN the system SHALL display a mobile-optimized login interface
2. WHEN an employee logs in with valid credentials THEN the system SHALL authenticate against the MSSQL database and grant access to employee features
3. WHEN an employee is on a mobile network or WiFi THEN the system SHALL connect to the host server database to retrieve and submit data
4. WHEN an employee adds the app to their home screen THEN the system SHALL function as a standalone Progressive Web App
5. WHEN an employee submits a leave request THEN the system SHALL save the request to the centralized MSSQL database immediately

### Requirement 2

**User Story:** As an employee, I want to view my current leave balance, so that I know how many days I have available before requesting leave.

#### Acceptance Criteria

1. WHEN an employee logs into the mobile app THEN the system SHALL display their current Sick Leave balance
2. WHEN an employee logs into the mobile app THEN the system SHALL display their current Vacation Leave balance
3. WHEN an employee logs into the mobile app THEN the system SHALL display their current Personal Leave balance
4. WHEN leave balances are displayed THEN the system SHALL retrieve real-time data from the MSSQL database
5. WHEN an employee's leave request is approved THEN the system SHALL automatically deduct the days from their balance

### Requirement 3

**User Story:** As an employee, I want to submit leave requests with dates and reasons, so that my manager can review and approve my time off.

#### Acceptance Criteria

1. WHEN an employee selects a leave type THEN the system SHALL display options for Sick Leave, Vacation Leave, and Personal Leave
2. WHEN an employee selects start and end dates THEN the system SHALL validate that the end date is not before the start date
3. WHEN an employee enters a reason for leave THEN the system SHALL require a minimum of 10 characters
4. WHEN an employee submits a leave request THEN the system SHALL create a new record in the LeaveRequests table with status "Pending"
5. WHEN a leave request is submitted THEN the system SHALL display a confirmation message to the employee

### Requirement 4

**User Story:** As an employee, I want to view the status of my leave requests, so that I know whether my requests have been approved or rejected.

#### Acceptance Criteria

1. WHEN an employee views their leave history THEN the system SHALL display all their leave requests ordered by submission date
2. WHEN displaying leave requests THEN the system SHALL show the leave type, dates, reason, and current status
3. WHEN a leave request status is "Pending" THEN the system SHALL display it with a yellow indicator
4. WHEN a leave request status is "Approved" THEN the system SHALL display it with a green indicator
5. WHEN a leave request status is "Rejected" THEN the system SHALL display it with a red indicator

### Requirement 5

**User Story:** As an HR manager, I want to access an admin dashboard on the host computer, so that I can manage all leave requests and employee data from a central location.

#### Acceptance Criteria

1. WHEN an HR manager accesses the admin dashboard URL THEN the system SHALL display a login interface
2. WHEN an HR manager logs in with admin credentials THEN the system SHALL authenticate their role and grant access to admin features
3. WHEN the admin dashboard loads THEN the system SHALL display on the host computer's web browser
4. WHEN the admin dashboard is accessed THEN the system SHALL connect to the local MSSQL database instance
5. WHEN the admin dashboard is running THEN the system SHALL remain accessible to mobile app users simultaneously

### Requirement 6

**User Story:** As an HR manager, I want to view all pending leave requests, so that I can review and process them efficiently.

#### Acceptance Criteria

1. WHEN an HR manager opens the pending requests page THEN the system SHALL display all leave requests with status "Pending"
2. WHEN displaying pending requests THEN the system SHALL show employee name, leave type, dates, and reason
3. WHEN pending requests are displayed THEN the system SHALL order them by submission date with oldest first
4. WHEN new leave requests are submitted by employees THEN the system SHALL update the pending requests list in real-time
5. WHEN there are no pending requests THEN the system SHALL display a message indicating no requests await approval

### Requirement 7

**User Story:** As an HR manager, I want to approve or reject leave requests, so that I can manage employee time off according to company policies.

#### Acceptance Criteria

1. WHEN an HR manager clicks approve on a leave request THEN the system SHALL update the request status to "Approved" in the database
2. WHEN an HR manager clicks reject on a leave request THEN the system SHALL update the request status to "Rejected" in the database
3. WHEN a leave request is approved THEN the system SHALL record the manager's ID and approval timestamp
4. WHEN a leave request is approved THEN the system SHALL deduct the requested days from the employee's leave balance
5. WHEN a leave request is rejected THEN the system SHALL not modify the employee's leave balance

### Requirement 8

**User Story:** As an HR manager, I want to manage employee accounts, so that I can add new employees and update their leave balances.

#### Acceptance Criteria

1. WHEN an HR manager accesses the employee management page THEN the system SHALL display a list of all employees
2. WHEN an HR manager clicks add employee THEN the system SHALL display a form to enter employee details
3. WHEN an HR manager creates a new employee THEN the system SHALL insert the employee record into the Employees table
4. WHEN a new employee is created THEN the system SHALL automatically create a leave balance record with default values
5. WHEN an HR manager updates an employee's leave balance THEN the system SHALL save the changes to the LeaveBalances table

### Requirement 9

**User Story:** As an HR manager, I want to view reports on leave usage, so that I can analyze patterns and plan for staffing needs.

#### Acceptance Criteria

1. WHEN an HR manager accesses the reports page THEN the system SHALL display leave statistics for the current year
2. WHEN viewing reports THEN the system SHALL show total leave days taken by leave type
3. WHEN viewing reports THEN the system SHALL show leave usage by department
4. WHEN viewing reports THEN the system SHALL show employees with low leave balances
5. WHEN an HR manager selects a date range THEN the system SHALL filter the report data accordingly

### Requirement 10

**User Story:** As a system administrator, I want both applications to connect to the same MSSQL database, so that data is consistent and centralized.

#### Acceptance Criteria

1. WHEN the mobile app submits data THEN the system SHALL write to the MSSQL database on the host server
2. WHEN the admin dashboard queries data THEN the system SHALL read from the same MSSQL database
3. WHEN an employee submits a leave request THEN the system SHALL immediately make it visible in the admin dashboard
4. WHEN an HR manager approves a request THEN the system SHALL immediately update the status visible in the mobile app
5. WHEN database connection fails THEN the system SHALL display an appropriate error message to the user

### Requirement 11

**User Story:** As a system administrator, I want the host server to be accessible on the company network, so that employees can access the mobile app from their devices.

#### Acceptance Criteria

1. WHEN the backend server starts THEN the system SHALL listen on all network interfaces not just localhost
2. WHEN an employee enters the host server IP address THEN the system SHALL serve the mobile app
3. WHEN the admin dashboard is accessed via localhost THEN the system SHALL serve the admin interface
4. WHEN multiple employees access the mobile app simultaneously THEN the system SHALL handle concurrent connections
5. WHEN the host server IP changes THEN the system SHALL continue functioning with the new IP address

### Requirement 12

**User Story:** As an employee, I want my login session to persist, so that I don't have to log in every time I open the mobile app.

#### Acceptance Criteria

1. WHEN an employee logs in successfully THEN the system SHALL store authentication credentials securely in browser storage
2. WHEN an employee reopens the mobile app THEN the system SHALL automatically authenticate using stored credentials
3. WHEN an employee logs out THEN the system SHALL clear all stored authentication data
4. WHEN authentication credentials expire THEN the system SHALL prompt the employee to log in again
5. WHEN stored credentials are invalid THEN the system SHALL redirect to the login screen
