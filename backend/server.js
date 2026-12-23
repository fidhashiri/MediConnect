import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './config/db.js';
import authRoutes from './routes/auth.js';
import doctorRoutes from './routes/doctors.js';
import appointmentRoutes from './routes/appointments.js';
import adminRoutes from './routes/admin.js';

dotenv.config();
const app = express();
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:5174'
  ]
}));
app.use(express.json());

app.get('/api/health', async (_req,res) => {
  try {
     await pool.query('SELECT 1'); 
     res.json({
      status:'ok',database:'connected'
    }); }
  catch(error) { 
    console.error('Database error:',error);
    res.status(500).json({
      status:'error',database:'disconnected'}); }
});
app.use('/api/auth',authRoutes);
app.use('/api/doctors',doctorRoutes);
app.use('/api/appointments',appointmentRoutes);
app.use('/api/admin',adminRoutes);

app.use((err,_req,res,_next) => {
  console.error(err);
  res.status(500).json({message:'Unexpected server error.'});
});

const port = process.env.PORT || 5000;
app.listen(port,() => console.log(`MediConnect API running at http://localhost:${port}`));
