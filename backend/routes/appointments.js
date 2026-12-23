import { Router } from 'express';
import pool from '../config/db.js';
import { authenticate, allowRoles } from '../middleware/auth.js';

const router = Router();
router.use(authenticate);

router.post('/', allowRoles('patient'), async (req,res) => {
  try {
    const { doctor_id, appointment_date, appointment_time, reason } = req.body;
    if (!doctor_id || !appointment_date || !appointment_time) return res.status(400).json({message:'Doctor, date and time are required.'});
    if (appointment_date < new Date().toISOString().slice(0,10)) return res.status(400).json({message:'Please choose a future date.'});
    const [result] = await pool.query(
      'INSERT INTO appointments (patient_id,doctor_id,appointment_date,appointment_time,reason) VALUES (?,?,?,?,?)',
      [req.user.id,doctor_id,appointment_date,appointment_time,reason || null]
    );
    res.status(201).json({message:'Appointment request submitted.',id:result.insertId});
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({message:'That doctor time slot is already booked. Please choose another.'});
    console.error(error);
    res.status(500).json({message:'Could not book appointment.'});
  }
});

router.get('/mine', allowRoles('patient'), async (req,res) => {
  const [rows] = await pool.query(
    `SELECT a.id,a.appointment_date,a.appointment_time,a.reason,a.status,d.name AS doctor_name,d.specialty
     FROM appointments a JOIN doctors d ON d.id=a.doctor_id WHERE a.patient_id=? ORDER BY a.appointment_date DESC,a.appointment_time DESC`,
    [req.user.id]
  );
  res.json({appointments:rows});
});

router.patch('/:id/cancel', allowRoles('patient'), async (req,res) => {
  const [result] = await pool.query(
    "UPDATE appointments SET status='cancelled' WHERE id=? AND patient_id=? AND status IN ('pending','approved')",
    [req.params.id,req.user.id]
  );
  if (!result.affectedRows) return res.status(400).json({message:'Appointment cannot be cancelled.'});
  res.json({message:'Appointment cancelled.'});
});

router.get('/', allowRoles('admin'), async (req,res) => {
  const [rows] = await pool.query(
    `SELECT a.id,a.appointment_date,a.appointment_time,a.reason,a.status,
     u.name AS patient_name,u.email AS patient_email,d.name AS doctor_name,d.specialty
     FROM appointments a JOIN users u ON u.id=a.patient_id JOIN doctors d ON d.id=a.doctor_id
     ORDER BY a.appointment_date DESC,a.appointment_time DESC`
  );
  res.json({appointments:rows});
});

router.patch('/:id/status', allowRoles('admin'), async (req,res) => {
  const allowed = ['approved','rejected','completed','cancelled'];
  if (!allowed.includes(req.body.status)) return res.status(400).json({message:'Invalid appointment status.'});
  const [result] = await pool.query('UPDATE appointments SET status=? WHERE id=?',[req.body.status,req.params.id]);
  if (!result.affectedRows) return res.status(404).json({message:'Appointment not found.'});
  res.json({message:'Appointment status updated.'});
});

export default router;
