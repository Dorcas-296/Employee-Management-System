# Employee Management System

## 📌 Project Overview

The Employee Management System is a full-stack web application designed to manage employees, tasks, and loans within an organization.

The system provides two types of users:
- *Admin*
- *Employee*

Admins have full control over the system, while employees have limited access to their personal dashboard.

---

## 🚀 Features

### 🔐 Authentication & Authorization
- Secure login system using JWT (JSON Web Token)
- Role-based access control (Admin / Employee)
- Password hashing using bcrypt

---

### 👨‍💼 Admin Dashboard
- View total employees
- View total activities
- View total loans
- Add new employees
- Edit employee details
- Delete employees
- Record completed tasks
- Assign and manage loans
- Automatic calculation of task earnings

---

### 👩‍💻 Employee Dashboard
- View personal profile
- Upload profile image
- View completed activities
- View total earnings (calculated automatically)
- View active loans
- View loan deductions

---

### 💰 Task & Loan Management
- Store amount per task
- Automatically calculate total earnings
- Deduct loan amounts from earnings
- Store loan history

---

## 🛠️ Technologies Used

### Frontend
- React.js
- React Router DOM
- Axios
- React Toastify
- Tailwind CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- dotenv
- cors
- multer (for image upload)

---

## 📂 Project Structure

employee-management-system/
│
├── frontend/ # React application
│
├── server/ # Node.js + Express backend
│ ├── models/
│ ├── routes/
│ ├── controllers/
│ ├── middleware/
│ └── server.js
│
└── README.md

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Dorcas-296/Employee-Management-System
cd employee-management-system

Backend Setup

cd server
npm install
npm run dev

Server runs on:

http://localhost:5000

Frontend Setup

cd frontend
npm install
npm run dev

Frontend runs on:

http://localhost:5173

        🔐 Environment Variables

Create a .env file inside the server folder and add:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

📊 System Logic

Employees are paid based on completed tasks.

Total earnings are calculated dynamically.

Loan amounts are stored and reflected in the employee dashboard.

Admin controls all data operations (CRUD).

🧪 API Endpoints (Sample)
Authentication

POST /api/auth/login

POST /api/auth/register

Employees

GET /api/employees

POST /api/employees

PUT /api/employees/:id

DELETE /api/employees/:id
Tasks

POST /api/activities

GET /api/activities/:employeeId

Loans

POST /api/loans

GET /api/loans/:employeeId

📱 Responsive Design

The system is fully responsive:

Desktop view (Admin & Employee dashboards)

Mobile view optimized with stacked layout and hamburger menu

🎯 Project Goal

The goal of this project is to demonstrate:

Full-stack development skills

RESTful API design

Authentication and authorization

CRUD operations

Responsive UI design

Real-world business logic implementation

👩‍💻 Author

Dorcas Okeleji
ALX Capstone Project
2026