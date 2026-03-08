const API_URL = 'http://localhost:3000/api';
let currentUser = null;

// Mock data for demo (replace with API calls)
const mockUsers = {
    'jane.employee@company.com': { id: 3, name: 'Jane Employee', role: 'Employee', password: 'password123' },
    'john.manager@company.com': { id: 2, name: 'John Manager', role: 'Manager', password: 'password123' }
};

let mockLeaveRequests = [
    {
        id: 1,
        employeeId: 3,
        employeeName: 'Jane Employee',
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
        showScreen(user.role === 'Manager' ? 'managerScreen' : 'employeeScreen');
        if (user.role === 'Employee') {
            loadEmployeeDashboard();
        } else {
            loadManagerDashboard();
        }
    } else {
        alert('Invalid credentials');
    }
});

// Submit leave request
document.getElementById('leaveForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const leaveData = {
        employeeId: currentUser.id,
        employeeName: currentUser.name,
        leaveType: document.getElementById('leaveType').value,
        startDate: document.getElementById('startDate').value,
        endDate: document.getElementById('endDate').value,
        reason: document.getElementById('reason').value,
        status: 'Pending',
        createdAt: new Date().toISOString()
    };
    
    // Add to mock data
    mockLeaveRequests.push({ ...leaveData, id: mockLeaveRequests.length + 1 });
    
    alert('Leave request submitted successfully!');
    document.getElementById('leaveForm').reset();
    loadEmployeeDashboard();
});

function loadEmployeeDashboard() {
    // Load leave history
    const userRequests = mockLeaveRequests.filter(r => r.employeeId === currentUser.id);
    const historyDiv = document.getElementById('leaveHistory');
    
    if (userRequests.length === 0) {
        historyDiv.innerHTML = '<div class="empty-state">No leave requests yet</div>';
    } else {
        historyDiv.innerHTML = userRequests.map(req => `
            <div class="leave-item">
                <div class="leave-item-header">
                    <span class="leave-type">${getLeaveTypeName(req.leaveType)}</span>
                    <span class="status ${req.status.toLowerCase()}">${req.status}</span>
                </div>
                <div class="leave-dates">${formatDate(req.startDate)} - ${formatDate(req.endDate)}</div>
                <div class="leave-reason">${req.reason}</div>
            </div>
        `).join('');
    }
}

function loadManagerDashboard() {
    const pendingRequests = mockLeaveRequests.filter(r => r.status === 'Pending');
    const pendingDiv = document.getElementById('pendingRequests');
    
    if (pendingRequests.length === 0) {
        pendingDiv.innerHTML = '<div class="empty-state">No pending requests</div>';
    } else {
        pendingDiv.innerHTML = pendingRequests.map(req => `
            <div class="leave-item">
                <div class="leave-item-header">
                    <div>
                        <div class="leave-type">${req.employeeName}</div>
                        <div style="font-size: 14px; color: #666;">${getLeaveTypeName(req.leaveType)}</div>
                    </div>
                    <span class="status ${req.status.toLowerCase()}">${req.status}</span>
                </div>
                <div class="leave-dates">${formatDate(req.startDate)} - ${formatDate(req.endDate)}</div>
                <div class="leave-reason">${req.reason}</div>
                <div class="approval-actions">
                    <button class="btn-approve" onclick="approveLeave(${req.id})">Approve</button>
                    <button class="btn-reject" onclick="rejectLeave(${req.id})">Reject</button>
                </div>
            </div>
        `).join('');
    }
}

function approveLeave(id) {
    const request = mockLeaveRequests.find(r => r.id === id);
    if (request) {
        request.status = 'Approved';
        loadManagerDashboard();
        alert('Leave request approved');
    }
}

function rejectLeave(id) {
    const request = mockLeaveRequests.find(r => r.id === id);
    if (request) {
        request.status = 'Rejected';
        loadManagerDashboard();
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

// Set minimum date to today
const today = new Date().toISOString().split('T')[0];
document.getElementById('startDate')?.setAttribute('min', today);
document.getElementById('endDate')?.setAttribute('min', today);
