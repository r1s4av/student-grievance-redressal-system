# Student Grievance Redressal System

A web-based grievance management system developed for handling and tracking student complaints digitally. The platform enables students to submit grievances online while allowing administrators to manage, monitor, and resolve complaints efficiently through a centralized dashboard.

---

## Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript
- AngularJS

### Backend
- Node.js
- Express.js

### Database
- MySQL

---

## Features

- Student complaint submission system
- Complaint tracking and status updates
- Admin dashboard for grievance management
- Student and Admin modules
- Form validation
- Database integration
- Complaint monitoring panel
- User-friendly interface

---

## Project Modules

### Student Module
- Login system
- Submit complaints
- View submitted complaints
- Track complaint status
- Student dashboard

### Admin Module
- Admin login
- Manage complaints
- View complaint statistics
- Update complaint status
- Dashboard overview

---

## Installation & Setup
### 1. Clone the Repository
git clone https://github.com/r1s4av/student-grievance-redressal-system.git

### 2. Navigate to Project Directory
cd student-grievance-redressal-system

### 3. Install Dependencies
npm install

### 4. Configure Database
Update your MySQL database credentials in server.js.

Example:
const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'your_password',
    database: 'student_grievance'
});

### 5. Run the Application
node server.js

The application will run at:
http://localhost:3000

---

## Screenshots

### Home Page
![Home Page](screenshots/home1.jpeg)
![Home Page](screenshots/home2.jpeg)
![Home Page](screenshots/home3.jpeg)
l

### Login Page
![Login Page](screenshots/login.jpeg)

### Student Dashboard
![Student Dashboard](screenshots/student-dashboard.jpeg)

### Submit Complaint
![Submit Complaint](screenshots/submit-complaint.jpeg)

### View Complaints
![View Complaints](screenshots/view-complaints.jpeg)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.jpeg)

### Admin Management Panel
![Admin Management Panel](screenshots/admin-manage.jpeg)

### Admin Statistics
![Admin Statistics](screenshots/admin-stats.jpeg)

---

## Future Enhancements
- Email notifications
- OTP authentication
- File upload support
- Complaint priority system
- Search and filter functionality
- Responsive mobile design
- Role-based authentication

---

## Contributors
- Yashvi Singh
- Snehil Dhiman
- Rishav Thakur
- Arnav Kumar Sharma

---

## GitHub Repository
https://github.com/r1s4av/student-grievance-redressal-system

---

## License
This project is developed for educational purposes.

---