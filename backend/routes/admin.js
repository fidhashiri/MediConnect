import { Router } from 'express';
import pool from '../config/db.js';
import { authenticate, allowRoles } from '../middleware/auth.js';

const router = Router();
router.use(authenticate, allowRoles('admin'));

router.get('/summary', async (req,res) => {
  const [[patients]] = await pool.query("SELECT COUNT(*) AS count FROM users WHERE role='patient'");
  const [[doctors]] = await pool.query("SELECT COUNT(*) AS count FROM doctors WHERE active=1");
  const [[appointments]] = await pool.query("SELECT COUNT(*) AS count FROM appointments");
  const [[pending]] = await pool.query("SELECT COUNT(*) AS count FROM appointments WHERE status='pending'");
  res.json({ patients:patients.count, doctors:doctors.count, appointments:appointments.count, pending:pending.count });
});

router.get('/patients', async (req,res) => {
  const [rows] = await pool.query("SELECT id,name,email,phone,created_at FROM users WHERE role='patient' ORDER BY created_at DESC");
  res.json({patients:rows});
});

export default router;
