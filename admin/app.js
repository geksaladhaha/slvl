// Get API URL from current location
const API_URL = `${window.location.protocol}//${window.location.host}/api`;
let currentUser = null;

// Mock data for demo
const mockUsers = {
    'john.manager@company.com': { id: 2, name: 'John Manager', role: 'Manager', password: 'password123' }
};

let mockLeaveRequests = [
    {
        id: 1,
        employeeId: 3,
        employeeName: 'Jane Employee',
        email: 'jane.employee@company.com',
        leaveType: 'SL',
        startDate: '2026-03-15',
        endDate: '2026-03-16',
        reason: 'Medical checkup',
        status: 'Pending',
        createdAt: '2026-03-08'
    }
];

// Login
document.getElementById('loginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const user = mockUsers[email];
    if (user && user.password === password) {
        currentUser = user;
        showScreen('adminScreen');
        loadPendingRequests();
    } else {
        alert('Invalid credentials');
    }
});

// Navigation
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const view = e.target.dataset.view;
        
        // Update active nav item
        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
        e.target.classList.add('active');
        
        // Show corresponding view
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.getElementById(`${view}View`).classList.add('active');
        
        // Load data for the view
        if (view === 'pending') {
            loadPendingRequests();
        } else if (view === 'employees') {
            loadEmployees();
        } else if (view === 'reports') {
            loadReports();
        }
    });
});

function loadPendingRequests() {
    const pendingRequests = mockLeaveRequests.filter(r => r.status === 'Pending');
    const container = document.getElementById('pendingRequests');
    const countBadge = document.getElementById('pendingCount');
    
    countBadge.textContent = pendingRequests.length;
    
    if (pendingRequests.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <h3>No Pending Requests</h3>
                <p>All leave requests have been processed</p>
            </div>
        `;
    } else {
        container.innerHTML = pendingRequests.map(req => `
            <div class="request-card">
                <div class="request-header">
                    <div class="employee-info">
                        <h3>${req.employeeName}</h3>
                        <p>${req.email}</p>
                    </div>
                    <span class="status ${req.status.toLowerCase()}">${req.status}</span>
                </div>
                
                <div class="request-details">
                    <div class="detail-item">
                        <span class="detail-label">Leave Type</span>
                        <span class="detail-value">${getLeaveTypeName(req.leaveType)}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Start Date</span>
                        <span class="detail-value">${formatDate(req.startDate)}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">End Date</span>
                        <span class="detail-value">${formatDate(req.endDate)}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Submitted</span>
                        <span class="detail-value">${formatDate(req.createdAt)}</span>
                    </div>
                </div>
                
                <div class="request-reason">
                    <p><strong>Reason:</strong> ${req.reason}</p>
                </div>
                
                <div class="approval-actions">
                    <button class="btn-approve" onclick="approveLeave(${req.id})">Approve</button>
                    <button class="btn-reject" onclick="rejectLeave(${req.id})">Reject</button>
                </div>
            </div>
        `).join('');
    }
}

function loadEmployees() {
    const container = document.getElementById('employeesList');
    container.innerHTML = `
        <div class="empty-state">
            <h3>Employee Management</h3>
            <p>Employee management features will be implemented in the next task</p>
        </div>
    `;
}

function loadReports() {
    document.getElementById('leaveByType').innerHTML = '<p>Reports will be implemented in upcoming tasks</p>';
    document.getElementById('leaveByDepartment').innerHTML = '<p>Reports will be implemented in upcoming tasks</p>';
    document.getElementById('lowBalanceEmployees').innerHTML = '<p>Reports will be implemented in upcoming tasks</p>';
}

function approveLeave(id) {
    const request = mockLeaveRequests.find(r => r.id === id);
    if (request) {
        request.status = 'Approved';
        request.approvedBy = currentUser.id;
        request.approvedAt = new Date().toISOString();
        loadPendingRequests();
        alert('Leave request approved successfully');
    }
}

function rejectLeave(id) {
    const request = mockLeaveRequests.find(r => r.id === id);
    if (request) {
        request.status = 'Rejected';
        request.approvedBy = currentUser.id;
        request.approvedAt = new Date().toISOString();
        loadPendingRequests();
        alert('Leave request rejected');
    }
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function logout() {
    currentUser = null;
    showScreen('loginScreen');
    document.getElementById('loginForm').reset();
}

function getLeaveTypeName(code) {
    const types = {
        'SL': 'Sick Leave',
        'VL': 'Vacation Leave',
        'PL': 'Personal Leave'
    };
    return types[code] || code;
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function showAddEmployeeForm() {
    alert('Add employee functionality will be implemented in the next task');
}
