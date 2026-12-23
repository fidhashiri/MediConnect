import { Router } from 'express';
import pool from '../config/db.js';
import { authenticate, allowRoles } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req,res) => {
  const { search='', specialty='' } = req.query;
  const [rows] = await pool.query(
    `SELECT id,name,specialty,qualification,experience,image_url,description
     FROM doctors WHERE active=1 AND name LIKE ? AND specialty LIKE ? ORDER BY name`,
    [`%${search}%`,`%${specialty}%`]
  );
  res.json({ doctors:rows });
});

router.post('/', authenticate, allowRoles('admin'), async (req,res) => {
  const { name,specialty,qualification,experience,image_url,description } = req.body;
  if (!name || !specialty || !qualification || !experience) return res.status(400).json({message:'Please fill all required doctor fields.'});
  const [result] = await pool.query(
    'INSERT INTO doctors (name,specialty,qualification,experience,image_url,description) VALUES (?,?,?,?,?,?)',
    [name,specialty,qualification,experience,image_url || null,description || null]
  );
  res.status(201).json({ message:'Doctor added.', id:result.insertId });
});

router.put('/:id', authenticate, allowRoles('admin'), async (req,res) => {
  const { name,specialty,qualification,experience,image_url,description } = req.body;
  await pool.query(
    'UPDATE doctors SET name=?,specialty=?,qualification=?,experience=?,image_url=?,description=? WHERE id=?',
    [name,specialty,qualification,experience,image_url || null,description || null,req.params.id]
  );
  res.json({ message:'Doctor updated.' });
});

router.delete('/:id', authenticate, allowRoles('admin'), async (req,res) => {
  await pool.query('UPDATE doctors SET active=0 WHERE id=?',[req.params.id]);
  res.json({ message:'Doctor removed.' });
});

export default router;
