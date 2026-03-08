// Get API URL from current location
const API_URL = `${window.location.protocol}//${window.location.host}/api`;
let currentUser = null;

// Mock data for demo (replace with API calls)
const mockUsers = {
    'jane.employee@company.com': { id: 3, name: 'Jane Employee', role: 'Employee', password: 'password123' }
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
        // Store session
        localStorage.setItem('currentUser', JSON.stringify(user));
        showScreen('employeeScreen');
        loadEmployeeDashboard();
    } else {
        alert('Invalid credentials');
    }
});

// Submit leave request
document.getElementById('leaveForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const reason = document.getElementById('reason').value;
    
    // Validate reason length
    if (reason.length < 10) {
        alert('Reason must be at least 10 characters long');
        return;
    }
    
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    // Validate dates
    if (new Date(endDate) < new Date(startDate)) {
        alert('End date cannot be before start date');
        return;
    }
    
    const leaveData = {
        employeeId: currentUser.id,
        employeeName: currentUser.name,
        leaveType: document.getElementById('leaveType').value,
        startDate: startDate,
        endDate: endDate,
        reason: reason,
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

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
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

// Check for stored session on load
window.addEventListener('DOMContentLoaded', () => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
        currentUser = JSON.parse(storedUser);
        showScreen('employeeScreen');
        loadEmployeeDashboard();
    }
});
