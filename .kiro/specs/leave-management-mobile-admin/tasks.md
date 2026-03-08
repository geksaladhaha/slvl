# Implementation Plan

- [x] 1. Restructure project for separate mobile and admin apps





  - Create separate directories for mobile app and admin dashboard
  - Update backend to serve both apps from different routes
  - Configure server to listen on all network interfaces (0.0.0.0)
  - _Requirements: 11.1, 11.2, 11.3_

- [ ] 2. Implement authentication system with role-based access
  - Create authentication middleware for API routes
  - Implement login endpoint with role verification
  - Add session token generation and validation
  - Implement password hashing with bcrypt
  - _Requirements: 1.2, 5.2_

- [ ] 2.1 Write property test for employee authentication
  - **Property 1: Employee authentication with valid credentials**
  - **Validates: Requirements 1.2**

- [ ] 2.2 Write property test for admin authentication
  - **Property 9: Admin role authentication**
  - **Validates: Requirements 5.2**

- [ ] 3. Build employee mobile app interface
  - Create mobile-optimized login page
  - Build employee dashboard with leave balance display
  - Create leave request submission form
  - Implement leave history view
  - Add PWA manifest and service worker
  - _Requirements: 1.1, 1.4, 2.1, 2.2, 2.3, 3.1, 4.1, 4.2_

- [ ] 3.1 Write property test for complete balance display
  - **Property 3: Complete leave balance display**
  - **Validates: Requirements 2.1, 2.2, 2.3, 2.4**

- [ ] 3.2 Write property test for leave request data completeness
  - **Property 8: Leave request data completeness**
  - **Validates: Requirements 4.2**

- [ ] 4. Implement leave request submission with validation
  - Add date validation (end date not before start date)
  - Add reason length validation (minimum 10 characters)
  - Implement leave type selection
  - Create API endpoint for leave submission
  - Add confirmation message on successful submission
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [ ] 4.1 Write property test for date validation
  - **Property 5: Date validation**
  - **Validates: Requirements 3.2**

- [ ] 4.2 Write property test for reason length validation
  - **Property 6: Reason minimum length validation**
  - **Validates: Requirements 3.3**

- [ ] 4.3 Write property test for leave request persistence
  - **Property 2: Leave request database persistence**
  - **Validates: Requirements 1.5, 3.4**

- [ ] 5. Build admin dashboard interface
  - Create admin login page
  - Build pending requests view with employee details
  - Create employee management page
  - Build reports page with filters
  - Add desktop-optimized layout
  - _Requirements: 5.1, 6.1, 6.2, 8.1, 9.1_

- [ ] 5.1 Write property test for pending requests filtering
  - **Property 11: Pending requests filtering**
  - **Validates: Requirements 6.1**

- [ ] 5.2 Write property test for pending requests data completeness
  - **Property 12: Pending requests data completeness**
  - **Validates: Requirements 6.2**

- [ ] 6. Implement leave approval workflow
  - Create approve endpoint with status update
  - Create reject endpoint with status update
  - Add manager ID and timestamp recording on approval
  - Implement balance deduction on approval
  - Ensure balance unchanged on rejection
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 2.5_

- [ ] 6.1 Write property test for approval status update
  - **Property 14: Approval status update**
  - **Validates: Requirements 7.1**

- [ ] 6.2 Write property test for rejection status update
  - **Property 15: Rejection status update**
  - **Validates: Requirements 7.2**

- [ ] 6.3 Write property test for approval metadata recording
  - **Property 16: Approval metadata recording**
  - **Validates: Requirements 7.3**

- [ ] 6.4 Write property test for balance deduction on approval
  - **Property 4: Balance deduction on approval**
  - **Validates: Requirements 2.5, 7.4**

- [ ] 6.5 Write property test for balance preservation on rejection
  - **Property 17: Balance preservation on rejection**
  - **Validates: Requirements 7.5**

- [ ] 7. Implement employee management features
  - Create endpoint to list all employees
  - Create endpoint to add new employee
  - Implement automatic balance initialization for new employees
  - Create endpoint to update employee details
  - Create endpoint to update leave balances
  - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

- [ ] 7.1 Write property test for employee creation
  - **Property 18: Employee creation**
  - **Validates: Requirements 8.3**

- [ ] 7.2 Write property test for automatic balance initialization
  - **Property 19: Automatic balance initialization**
  - **Validates: Requirements 8.4**

- [ ] 7.3 Write property test for balance update persistence
  - **Property 20: Balance update persistence**
  - **Validates: Requirements 8.5**

- [ ] 8. Build reporting system
  - Create endpoint for leave usage by type
  - Create endpoint for leave usage by department
  - Implement low balance employee filtering
  - Add date range filtering for reports
  - Build report UI with data visualization
  - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_

- [ ] 8.1 Write property test for leave usage calculation
  - **Property 21: Leave usage calculation by type**
  - **Validates: Requirements 9.2**

- [ ] 8.2 Write property test for department aggregation
  - **Property 22: Leave usage by department**
  - **Validates: Requirements 9.3**

- [ ] 8.3 Write property test for low balance filtering
  - **Property 23: Low balance filtering**
  - **Validates: Requirements 9.4**

- [ ] 8.4 Write property test for date range filtering
  - **Property 24: Report date range filtering**
  - **Validates: Requirements 9.5**

- [ ] 9. Implement session persistence for mobile app
  - Store authentication tokens in localStorage
  - Implement automatic re-authentication on app open
  - Add logout functionality with storage cleanup
  - Handle token expiration with re-login prompt
  - _Requirements: 12.1, 12.2, 12.3, 12.4_

- [ ] 9.1 Write property test for session persistence
  - **Property 27: Session persistence**
  - **Validates: Requirements 12.1**

- [ ] 9.2 Write property test for automatic re-authentication
  - **Property 28: Automatic re-authentication**
  - **Validates: Requirements 12.2**

- [ ] 9.3 Write property test for logout cleanup
  - **Property 29: Logout cleanup**
  - **Validates: Requirements 12.3**

- [ ] 9.4 Write property test for token expiration handling
  - **Property 30: Token expiration handling**
  - **Validates: Requirements 12.4**

- [ ] 10. Ensure cross-app data consistency
  - Verify mobile submissions appear in admin dashboard
  - Verify admin approvals update mobile app status
  - Test concurrent access from multiple users
  - Add real-time data refresh mechanisms
  - _Requirements: 10.1, 10.2, 10.3, 10.4, 5.5_

- [ ] 10.1 Write property test for cross-app data consistency
  - **Property 25: Cross-app data consistency**
  - **Validates: Requirements 10.3**

- [ ] 10.2 Write property test for status update propagation
  - **Property 26: Status update propagation**
  - **Validates: Requirements 10.4**

- [ ] 10.3 Write property test for concurrent access
  - **Property 10: Concurrent access support**
  - **Validates: Requirements 5.5**

- [ ] 11. Implement leave history with proper ordering
  - Create endpoint to fetch employee leave history
  - Implement ordering by submission date
  - Add status indicators (pending/approved/rejected)
  - Display complete request information
  - _Requirements: 4.1, 4.2, 6.3_

- [ ] 11.1 Write property test for leave history ordering
  - **Property 7: Leave history ordering**
  - **Validates: Requirements 4.1**

- [ ] 11.2 Write property test for pending requests ordering
  - **Property 13: Pending requests ordering**
  - **Validates: Requirements 6.3**

- [ ] 12. Add comprehensive error handling
  - Implement client-side network error handling
  - Add server-side database error handling
  - Create validation error responses
  - Add authentication error handling
  - Display user-friendly error messages
  - _Requirements: 10.5_

- [ ] 13. Configure network accessibility
  - Update server configuration to bind to 0.0.0.0
  - Test access from mobile devices on company network
  - Configure Windows Firewall rules
  - Document host server IP for employee access
  - _Requirements: 11.1, 11.2, 11.3_

- [ ] 14. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
