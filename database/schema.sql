-- Create Database
CREATE DATABASE LeaveManagement;
GO

USE LeaveManagement;
GO

-- Employees Table
CREATE TABLE Employees (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(100) NOT NULL,
    Email NVARCHAR(100) UNIQUE NOT NULL,
    Password NVARCHAR(255) NOT NULL,
    Role NVARCHAR(20) NOT NULL DEFAULT 'Employee', -- Employee, Manager, Admin
    Department NVARCHAR(50),
    ManagerId INT NULL,
    CreatedAt DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (ManagerId) REFERENCES Employees(Id)
);

-- Leave Types Table
CREATE TABLE LeaveTypes (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(50) NOT NULL,
    Code NVARCHAR(10) NOT NULL, -- SL, VL, etc.
    Description NVARCHAR(255)
);

-- Leave Balances Table
CREATE TABLE LeaveBalances (
    Id INT PRIMARY KEY IDENTITY(1,1),
    EmployeeId INT NOT NULL,
    SickLeave INT DEFAULT 15,
    VacationLeave INT DEFAULT 15,
    PersonalLeave INT DEFAULT 5,
    Year INT NOT NULL,
    FOREIGN KEY (EmployeeId) REFERENCES Employees(Id)
);

-- Leave Requests Table
CREATE TABLE LeaveRequests (
    Id INT PRIMARY KEY IDENTITY(1,1),
    EmployeeId INT NOT NULL,
    LeaveType NVARCHAR(20) NOT NULL, -- SL, VL, PL
    StartDate DATE NOT NULL,
    EndDate DATE NOT NULL,
    Reason NVARCHAR(500),
    Status NVARCHAR(20) DEFAULT 'Pending', -- Pending, Approved, Rejected
    ApprovedBy INT NULL,
    ApprovedAt DATETIME NULL,
    CreatedAt DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (EmployeeId) REFERENCES Employees(Id),
    FOREIGN KEY (ApprovedBy) REFERENCES Employees(Id)
);

-- Insert sample leave types
INSERT INTO LeaveTypes (Name, Code, Description) VALUES
('Sick Leave', 'SL', 'For medical reasons'),
('Vacation Leave', 'VL', 'For vacation and personal time'),
('Personal Leave', 'PL', 'For personal matters');

-- Insert sample employees (password: 'password123' - should be hashed in production)
INSERT INTO Employees (Name, Email, Password, Role, Department) VALUES
('Admin User', 'admin@company.com', 'password123', 'Admin', 'HR'),
('John Manager', 'john.manager@company.com', 'password123', 'Manager', 'IT'),
('Jane Employee', 'jane.employee@company.com', 'password123', 'Employee', 'IT');

-- Insert leave balances for current year
INSERT INTO LeaveBalances (EmployeeId, SickLeave, VacationLeave, PersonalLeave, Year) VALUES
(1, 15, 15, 5, YEAR(GETDATE())),
(2, 15, 15, 5, YEAR(GETDATE())),
(3, 15, 15, 5, YEAR(GETDATE()));
