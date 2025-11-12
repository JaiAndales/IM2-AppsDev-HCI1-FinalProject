const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Mock user data
const users = [
  {
    id: 1,
    studentId: '2024-0123',
    password: 'password123',
    role: 'student',
    name: 'John Student'
  },
  {
    id: 2,
    studentId: 'CL-2024-001',
    password: 'password123',
    role: 'clubLeader',
    name: 'Jane Club Leader',
    club: 'Tech Club'
  },
  {
    id: 3,
    studentId: 'ADMIN-001',
    password: 'admin123',
    role: 'admin',
    name: 'Admin User'
  }
];

// Sample API route
app.get('/api', (req, res) => {
  res.json({ message: 'Hello from Express backend!' });
});

// Login API with automatic role detection
app.post('/api/auth/login', (req, res) => {
  const { studentId, password } = req.body;

  console.log('Login attempt:', { studentId, password });

  // Find user by studentId and password
  const user = users.find(u => 
    u.studentId === studentId && 
    u.password === password
  );

  if (user) {
    const { password, ...userWithoutPassword } = user;
    console.log('Login successful for:', userWithoutPassword);
    res.json({
      success: true,
      message: 'Login successful',
      user: userWithoutPassword
    });
  } else {
    console.log('Login failed for studentId:', studentId);
    res.status(401).json({
      success: false,
      message: 'Invalid Student ID or password'
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});