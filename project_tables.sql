-- ================= CREATE DATABASE =================
CREATE DATABASE snehil_project;
USE snehil_project;


-- ================= STUDENT TABLE =================
CREATE TABLE student (
    student_id INT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100),
    password VARCHAR(100),
    contact_no VARCHAR(15),
    course VARCHAR(50),
    year INT
);


-- ================= DEPARTMENT TABLE =================
CREATE TABLE department (
    dept_id INT PRIMARY KEY,
    dept_name VARCHAR(100)
);


-- ================= ADMIN TABLE =================
CREATE TABLE administrator (
    admin_id INT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100),
    password VARCHAR(100),
    dept_id INT,
    FOREIGN KEY (dept_id) REFERENCES department(dept_id)
);


-- ================= COMPLAINT TABLE =================
CREATE TABLE complaint (
    complaint_id INT AUTO_INCREMENT PRIMARY KEY,
    description TEXT,
    date DATE,
    status VARCHAR(50),
    category VARCHAR(50),

    student_id INT,
    dept_id INT,
    admin_id INT,

    FOREIGN KEY (student_id) REFERENCES student(student_id),
    FOREIGN KEY (dept_id) REFERENCES department(dept_id),
    FOREIGN KEY (admin_id) REFERENCES administrator(admin_id)
);


-- ================= INSERT DEPARTMENTS =================
INSERT INTO department VALUES
(10, 'IT Department'),
(20, 'Library'),
(30, 'Administration');


-- ================= INSERT STUDENTS =================
INSERT INTO student (student_id, name, email, password, contact_no, course, year) VALUES
(1, 'Rahul Sharma', 'rahul@gmail.com', '1234', '9876543210', 'BTech', 2),
(2, 'Priya Singh', 'priya@gmail.com', '1234', '8765432109', 'BBA', 1),
(3, 'Amit Kumar', 'amit@gmail.com', '1234', '7654321098', 'BTech', 3),
(4, 'Snehil Dhiman', 'snehildhiman7@gmail.com', '1234', '9999999999', 'BTech', 2);


-- ================= INSERT ADMINS =================
INSERT INTO administrator (admin_id, name, email, password, dept_id) VALUES
(100, 'Admin IT', 'adminit@gmail.com', 'admin123', 10),
(101, 'Admin Library', 'adminlib@gmail.com', 'admin123', 20),
(102, 'Admin Office', 'adminoffice@gmail.com', 'admin123', 30);


-- ================= INSERT COMPLAINTS =================
INSERT INTO complaint (description, date, status, category, student_id, dept_id, admin_id) VALUES
('WiFi not working', '2026-04-01', 'Pending', 'Technical', 1, 10, 100),
('Books not available', '2026-04-02', 'Pending', 'Academic', 2, 20, 101),
('Fee issue', '2026-04-03', 'Resolved', 'Administrative', 3, 30, 102);


-- ================= VERIFY =================
SELECT * FROM student;
SELECT * FROM administrator;
SELECT * FROM administrator;
SELECT * FROM complaint;
