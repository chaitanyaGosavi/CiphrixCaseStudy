# Task Manager Full-Stack App

A **full-stack task management application** built with React, TailwindCSS, Node.js, Express, and MongoDB.  
Supports **role-based authentication**, **task CRUD operations**, and **dark/light theme**.

## 📁 Project Structure
├── client/ # React frontend
│ ├── src/
│ ├── package.json
│ └── vite.config.js
├── server/ # Node.js backend
│ ├── src/
│ ├── package.json
│ └── server.js
├── .gitignore
└── README.md

## 🛠️ Tech Stack

**Frontend:**  
- React + Vite  
- TailwindCSS  
- Iconoir for icons  
- Axios for API calls  
- React Router v6 for routing  

**Backend:**  
- Node.js + Express  
- MongoDB + Mongoose  
- bcryptjs for password hashing  
- JWT for authentication  

## ⚡ Features

- User signup/login with **Admin** and **Normal User** roles  
- **Dashboard** to view all tasks  
- **Add / Edit / Delete tasks** (delete restricted to Admin)  
- Responsive UI with **TailwindCSS**  
- **Dark/Light theme toggle**  
- Protected routes for authentication  

📌 Usage
Sign up as Admin or User
Login to access dashboard
Add new tasks via Add Task button
Edit tasks using edit icon
Admin users can delete tasks using delete icon

