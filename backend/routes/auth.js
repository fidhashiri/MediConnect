import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../config/db.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ message: 'Name, email and password are required.' });
    }
    if (password.length < 8) return res.status(400).json({ message: 'Password must contain at least 8 characters.' });
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email.toLowerCase()]);
    if (existing.length) return res.status(409).json({ message: 'This email is already registered.' });
    const hash = await bcrypt.hash(password, 12);
    const [result] = await pool.query(
      'INSERT INTO users (name,email,password_hash,role,phone) VALUES (?,?,?,"patient",?)',
      [name.trim(), email.toLowerCase().trim(), hash, phone || null]
    );
    res.status(201).json({ message: 'Registration successful. You can now log in.', userId: result.insertId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not register user.' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password || !['patient','admin'].includes(role)) {
      return res.status(400).json({ message: 'Email, password and account type are required.' });
    }
    const [rows] = await pool.query('SELECT id,name,email,password_hash,role FROM users WHERE email=?', [email.toLowerCase().trim()]);
    const user = rows[0];
    if (!user || user.role !== role || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ message: 'Invalid email, password or account type.' });
    }
    const token = jwt.sign({ id:user.id, name:user.name, email:user.email, role:user.role }, process.env.JWT_SECRET, { expiresIn:'1d' });
    res.json({ token, user:{ id:user.id, name:user.name, email:user.email, role:user.role } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Login failed.' });
  }
});

router.get('/me', authenticate, async (req,res) => {
  const [rows] = await pool.query('SELECT id,name,email,role,phone,created_at FROM users WHERE id=?',[req.user.id]);
  if (!rows.length) return res.status(404).json({ message:'User not found.' });
  res.json({ user:rows[0] });
});

export default router;
