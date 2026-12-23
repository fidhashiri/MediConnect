CREATE DATABASE IF NOT EXISTS mediconnect;
USE mediconnect;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('patient','admin') NOT NULL DEFAULT 'patient',
  phone VARCHAR(30),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS doctors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  specialty VARCHAR(100) NOT NULL,
  qualification VARCHAR(140) NOT NULL,
  experience VARCHAR(40) NOT NULL,
  image_url TEXT,
  description TEXT,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  patient_id INT NOT NULL,
  doctor_id INT NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  reason VARCHAR(500),
  status ENUM('pending','approved','rejected','cancelled','completed') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_appointment_patient FOREIGN KEY (patient_id) REFERENCES users(id),
  CONSTRAINT fk_appointment_doctor FOREIGN KEY (doctor_id) REFERENCES doctors(id),
  UNIQUE KEY unique_doctor_slot (doctor_id, appointment_date, appointment_time)
);

INSERT INTO doctors (name, specialty, qualification, experience, image_url, description)
SELECT 'Dr. Victoria Parker','Gynecologist','MD Gynecology','6+ years','https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500','Women’s health and reproductive healthcare.'
WHERE NOT EXISTS (SELECT 1 FROM doctors WHERE name='Dr. Victoria Parker');
INSERT INTO doctors (name, specialty, qualification, experience, image_url, description)
SELECT 'Dr. Paul Malone','Endocrinologist','MD Endocrinology','8+ years','https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500','Diabetes, hormones and metabolic health.'
WHERE NOT EXISTS (SELECT 1 FROM doctors WHERE name='Dr. Paul Malone');
INSERT INTO doctors (name, specialty, qualification, experience, image_url, description)
SELECT 'Dr. Pedro Gonzales','General Surgeon','MD General Surgery','10+ years','https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500','General surgical consultation and care.'
WHERE NOT EXISTS (SELECT 1 FROM doctors WHERE name='Dr. Pedro Gonzales');
INSERT INTO doctors (name, specialty, qualification, experience, image_url, description)
SELECT 'Dr. Michael Reynolds','Pediatrician','MD Pediatrics','7+ years','https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500','Healthcare for infants, children and adolescents.'
WHERE NOT EXISTS (SELECT 1 FROM doctors WHERE name='Dr. Michael Reynolds');
INSERT INTO doctors (name, specialty, qualification, experience, image_url, description)
SELECT 'Dr. Emily Adams','Dermatologist','MD Dermatology','6+ years','https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=500','Skin, hair and nail health.'
WHERE NOT EXISTS (SELECT 1 FROM doctors WHERE name='Dr. Emily Adams');
INSERT INTO doctors (name, specialty, qualification, experience, image_url, description)
SELECT 'Dr. Michael Robert','Orthopedician','MD Orthopedics','9+ years','https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=500','Bone, joint and mobility care.'
WHERE NOT EXISTS (SELECT 1 FROM doctors WHERE name='Dr. Michael Robert');
