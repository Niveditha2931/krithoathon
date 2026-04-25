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

// --- HEALTH CHECK ---
app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', service: 'OncoVision AI Auth Server', version: '1.0.0' });
});

// --- AUTHENTICATION ---

app.post('/api/auth/signup', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Validate email format
    const emailRegex = /^[\w\.-]+@[\w\.-]+\.\w+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Validate password length
    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters' });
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
    res.status(201).json({ 
      token, 
      user: { id: doctor.id, email: doctor.email, name: doctor.name },
      access_token: token,
      token_type: 'bearer',
      expires_in: 604800
    });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const doctor = await prisma.doctor.findUnique({ where: { email } });

    if (!doctor || !(await bcrypt.compare(password, doctor.passwordHash))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ doctorId: doctor.id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ 
      token, 
      user: { id: doctor.id, email: doctor.email, name: doctor.name },
      access_token: token,
      token_type: 'bearer',
      expires_in: 604800
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update existing patient
app.put('/api/patients/:id', authenticate, async (req, res) => {
  try {
    const { 
      patientId, name, age, gender, phone,
      // Risk factors
      tobaccoUse, alcoholConsumption, hpvInfection, betelQuidUse,
      chronicSunExposure, poorOralHygiene, dietFruitsVegetables,
      familyHistoryCancer, compromisedImmuneSystem,
      // Symptoms
      oralLesions, unexplainedBleeding, difficultySwallowing, whiteRedPatches,
      // Lesion details
      lesionSite, lesionSize, lesionDuration, painPresent, bleedingPresent, lymphNodes,
      // Genomic and imaging
      genomicData, imageUrl,
      // Metadata
      risk, status
    } = req.body;

    // Verify patient belongs to this doctor
    const existing = await prisma.patient.findFirst({
      where: { 
        id: req.params.id,
        doctorId: req.doctorId 
      }
    });

    if (!existing) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    const patient = await prisma.patient.update({
      where: { id: req.params.id },
      data: {
        patientId,
        name,
        age: age ? parseInt(age) : existing.age,
        gender: gender || existing.gender,
        phone: phone || existing.phone,
        risk: risk !== undefined ? risk : existing.risk,
        status: status || existing.status,
        // Risk factors
        tobaccoUse: tobaccoUse !== undefined ? !!tobaccoUse : existing.tobaccoUse,
        alcoholConsumption: alcoholConsumption !== undefined ? !!alcoholConsumption : existing.alcoholConsumption,
        hpvInfection: hpvInfection !== undefined ? !!hpvInfection : existing.hpvInfection,
        betelQuidUse: betelQuidUse !== undefined ? !!betelQuidUse : existing.betelQuidUse,
        chronicSunExposure: chronicSunExposure !== undefined ? !!chronicSunExposure : existing.chronicSunExposure,
        poorOralHygiene: poorOralHygiene !== undefined ? !!poorOralHygiene : existing.poorOralHygiene,
        dietFruitsVegetables: dietFruitsVegetables || existing.dietFruitsVegetables,
        familyHistoryCancer: familyHistoryCancer !== undefined ? !!familyHistoryCancer : existing.familyHistoryCancer,
        compromisedImmuneSystem: compromisedImmuneSystem !== undefined ? !!compromisedImmuneSystem : existing.compromisedImmuneSystem,
        // Symptoms
        oralLesions: oralLesions !== undefined ? !!oralLesions : existing.oralLesions,
        unexplainedBleeding: unexplainedBleeding !== undefined ? !!unexplainedBleeding : existing.unexplainedBleeding,
        difficultySwallowing: difficultySwallowing !== undefined ? !!difficultySwallowing : existing.difficultySwallowing,
        whiteRedPatches: whiteRedPatches !== undefined ? !!whiteRedPatches : existing.whiteRedPatches,
        // Lesion details
        lesionSite: lesionSite || existing.lesionSite,
        lesionSize: lesionSize ? parseInt(lesionSize) : existing.lesionSize,
        lesionDuration: lesionDuration || existing.lesionDuration,
        painPresent: painPresent !== undefined ? !!painPresent : existing.painPresent,
        bleedingPresent: bleedingPresent !== undefined ? !!bleedingPresent : existing.bleedingPresent,
        lymphNodes: lymphNodes !== undefined ? !!lymphNodes : existing.lymphNodes,
        // Genomic and imaging
        genomicData: genomicData ? JSON.stringify(genomicData) : existing.genomicData,
        imageUrl: imageUrl || existing.imageUrl,
      }
    });

    res.json(patient);
  } catch (err) {
    console.error('Update patient error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// --- PATIENTS ---

// Create new patient with full clinical data
app.post('/api/patients', authenticate, async (req, res) => {
  try {
    const { 
      patientId, name, age, gender, phone,
      // Risk factors
      tobaccoUse, alcoholConsumption, hpvInfection, betelQuidUse,
      chronicSunExposure, poorOralHygiene, dietFruitsVegetables,
      familyHistoryCancer, compromisedImmuneSystem,
      // Symptoms
      oralLesions, unexplainedBleeding, difficultySwallowing, whiteRedPatches,
      // Lesion details
      lesionSite, lesionSize, lesionDuration, painPresent, bleedingPresent, lymphNodes,
      // Genomic and imaging
      genomicData, imageUrl,
      // Metadata
      risk, status
    } = req.body;

    const patient = await prisma.patient.create({
      data: {
        patientId,
        name,
        age: parseInt(age),
        gender,
        phone,
        risk: risk || 0,
        dateStr: 'Just now',
        status: status || 'Draft',
        doctorId: req.doctorId,
        // Risk factors
        tobaccoUse: !!tobaccoUse,
        alcoholConsumption: !!alcoholConsumption,
        hpvInfection: !!hpvInfection,
        betelQuidUse: !!betelQuidUse,
        chronicSunExposure: !!chronicSunExposure,
        poorOralHygiene: !!poorOralHygiene,
        dietFruitsVegetables,
        familyHistoryCancer: !!familyHistoryCancer,
        compromisedImmuneSystem: !!compromisedImmuneSystem,
        // Symptoms
        oralLesions: !!oralLesions,
        unexplainedBleeding: !!unexplainedBleeding,
        difficultySwallowing: !!difficultySwallowing,
        whiteRedPatches: !!whiteRedPatches,
        // Lesion details
        lesionSite,
        lesionSize: lesionSize ? parseInt(lesionSize) : null,
        lesionDuration,
        painPresent: !!painPresent,
        bleedingPresent: !!bleedingPresent,
        lymphNodes: !!lymphNodes,
        // Genomic and imaging
        genomicData: genomicData ? JSON.stringify(genomicData) : null,
        imageUrl,
      }
    });

    res.status(201).json(patient);
  } catch (err) {
    console.error('Create patient error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get patients for the logged-in doctor
app.get('/api/patients', authenticate, async (req, res) => {
  try {
    const patients = await prisma.patient.findMany({
      where: { doctorId: req.doctorId },
      orderBy: { createdAt: 'desc' }
    });
    res.json(patients);
  } catch (err) {
    console.error('Get patients error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single patient by ID
app.get('/api/patients/:id', authenticate, async (req, res) => {
  try {
    const patient = await prisma.patient.findFirst({
      where: { 
        id: req.params.id,
        doctorId: req.doctorId 
      }
    });
    
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    
    // Parse genomic data if it exists
    if (patient.genomicData) {
      patient.genomicData = JSON.parse(patient.genomicData);
    }
    
    res.json(patient);
  } catch (err) {
    console.error('Get patient error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
