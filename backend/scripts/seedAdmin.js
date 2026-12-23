import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import pool from '../config/db.js';
dotenv.config();

try {
  const email = 'admin@mediconnect.local';
  const password = 'Admin@12345';
  const [rows] = await pool.query('SELECT id FROM users WHERE email=?',[email]);
  if (!rows.length) {
    const hash = await bcrypt.hash(password,12);
    await pool.query('INSERT INTO users (name,email,password_hash,role) VALUES (?,?,?,?)',['MediConnect Admin',email,hash,'admin']);
    console.log('Admin created:',email,'password:',password);
  } else {
    console.log('Admin already exists:',email);
  }
} catch (error) {
  console.error('Could not seed admin:',error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
