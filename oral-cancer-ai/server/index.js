require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

// Middleware to verify JWT
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.doctorId = payload.doctorId;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// --- AUTHENTICATION ---

app.post('/api/auth/signup', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const existingDoctor = await prisma.doctor.findUnique({ where: { email } });
    if (existingDoctor) {
      return res.status(400).json({ error: 'Email already in use' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const doctor = await prisma.doctor.create({
      data: { email, passwordHash, name }
    });

    // Automatically create some dummy patients for this new doctor so the dashboard isn't empty
    await prisma.patient.createMany({
      data: [
        { patientId: 'P-0042', name: 'Rahul Mehta', age: 52, risk: 82, dateStr: '2 hrs ago', status: 'Review', doctorId: doctor.id },
        { patientId: 'P-0040', name: 'Priya Singh', age: 45, risk: 54, dateStr: '5 hrs ago', status: 'Done', doctorId: doctor.id },
        { patientId: 'P-0039', name: 'Arun Kumar', age: 61, risk: 76, dateStr: 'Yesterday', status: 'Review', doctorId: doctor.id },
        { patientId: 'P-0038', name: 'Lakshmi Nair', age: 38, risk: 18, dateStr: 'Yesterday', status: 'Done', doctorId: doctor.id },
        { patientId: 'P-0037', name: 'Vikram Joshi', age: 57, risk: 61, dateStr: '2 days ago', status: 'Done', doctorId: doctor.id }
      ]
    });

    const token = jwt.sign({ doctorId: doctor.id }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user: { id: doctor.id, email: doctor.email, name: doctor.name } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const doctor = await prisma.doctor.findUnique({ where: { email } });

    if (!doctor || !(await bcrypt.compare(password, doctor.passwordHash))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ doctorId: doctor.id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: doctor.id, email: doctor.email, name: doctor.name } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// --- PATIENTS ---

// Get patients for the logged-in doctor
app.get('/api/patients', authenticate, async (req, res) => {
  try {
    const patients = await prisma.patient.findMany({
      where: { doctorId: req.doctorId },
      orderBy: { createdAt: 'desc' }
    });
    res.json(patients);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
