import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { useAuth } from './AuthContext.jsx';
import { api } from './api.js';

import Login from './LoginPage.jsx';
import Register from './Register.jsx';
import AdminDashboard from './AdminDashboard.jsx';
import PatientDashboard from './PatientDashboard.jsx';

import './App.css';

// Protect dashboard routes
function ProtectedRoute({ allowedRole, children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="dashboard">Checking login session...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== allowedRole) {
    return (
      <Navigate
        to={user.role === 'admin' ? '/admin-dashboard' : '/user-dashboard'}
        replace
      />
    );
  }

  return children;
}

const fallbackDoctorImages = [
  'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500',
  'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500',
  'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500',
  'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500',
  'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=500',
  'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=500'
];

function App() {
  const { user, loading } = useAuth();

  const [doctors, setDoctors] = useState([]);
  const [doctorsLoading, setDoctorsLoading] = useState(true);
  const [doctorError, setDoctorError] = useState('');

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const result = await api('/doctors');

        const doctorList = Array.isArray(result)
          ? result
          : result.doctors || [];

        setDoctors(doctorList);
      } catch (error) {
        setDoctorError(error.message || 'Unable to load doctors.');
      } finally {
        setDoctorsLoading(false);
      }
    }

    fetchDoctors();
  }, []);

  function handleBookAppointment(doctorId) {
    if (!user) {
      window.location.href = '/login';
      return;
    }

    if (user.role === 'admin') {
      window.location.href = '/admin-dashboard';
      return;
    }

    window.location.href =
      `/user-dashboard?doctor=${doctorId}#book`;
  }

  return (
    <BrowserRouter>
      <Routes>

        {/* HOMEPAGE - ORIGINAL DESIGN PRESERVED */}

        <Route path="/" element={
          <div className="website">

            {/* NAVIGATION */}
            <header className="navbar">

              <a href="#home" className="brand">
                <span className="brand-icon">✚</span>
                <span>
                  <strong>MEDICONNECT</strong>
                  <small>HOSPITAL & HEALTHCARE</small>
                </span>
              </a>

              <nav className="nav-links">
                <a href="#home">HOME</a>
                <a href="#about">ABOUT US</a>
                <a href="#services">SERVICES</a>
                <a href="#doctors">DOCTORS</a>
                <a href="#contact">CONTACT</a>
              </nav>

              <a href="#doctors" className="nav-btn">
                ▦ BOOK APPOINTMENT
              </a>

            </header>

            {/* HERO SECTION */}
            <section className="hero" id="home">

              <div className="hero-content">

                <span className="eyebrow">
                  EXPERT CARE. EVERY TIME.
                </span>

                <h1>
                  Compassionate Care.
                  <br />
                  Better Every Day.
                </h1>

                <div className="heading-line"></div>

                <p>
                  Advanced technology. Expert doctors. Personalized care.
                  Here for you and your family, every step of the way.
                </p>

                <a href="#doctors" className="hero-btn">
                  BOOK AN APPOINTMENT <span>→</span>
                </a>

              </div>

              <div className="features">

                <div className="feature">
                  <img src="/images/patient-first.png" alt="Patient First" />
                  <h4>PATIENT FIRST</h4>
                  <p>Your health and well-being come first</p>
                </div>

                <div className="feature">
                  <img src="/images/expert-team.png" alt="Expert Team" />
                  <h4>EXPERT TEAM</h4>
                  <p>Highly qualified doctors and medical staff</p>
                </div>

                <div className="feature">
                  <img src="/images/medical-shield.png" alt="Advanced Care" />
                  <h4>ADVANCED CARE</h4>
                  <p>Modern technology and medical facilities</p>
                </div>

                <div className="feature">
                  <img src="/images/heart-pulse.png" alt="24/7 Support" />
                  <h4>24/7 SUPPORT</h4>
                  <p>Round-the-clock care when you need it most</p>
                </div>

              </div>

              <div className="hero-image">
                <img
                  src="/hero-doctor.webp"
                  alt="MediConnect doctor"
                />
                <div className="image-gradient"></div>
              </div>

            </section>

            {/* HOSPITAL STATISTICS */}
            <section className="stats">

              <div className="stat-item">
                <span className="stat-icon">♡</span>
                <div>
                  <small>Trusted by</small>
                  <h2>50,000+</h2>
                  <p>Patients</p>
                </div>
              </div>

              <div className="stat-item">
                <span className="stat-icon">♧</span>
                <div>
                  <h2>250+</h2>
                  <p>Expert Doctors</p>
                </div>
              </div>

              <div className="stat-item">
                <span className="stat-icon">✚</span>
                <div>
                  <h2>20+</h2>
                  <p>Departments</p>
                </div>
              </div>

              <div className="stat-item">
                <span className="stat-icon">☆</span>
                <div>
                  <h2>15+</h2>
                  <p>Years of Excellence</p>
                </div>
              </div>

              <div className="stat-message">
                <h3>Your health.<br />Our commitment.</h3>
                <p>Together, for a healthier tomorrow.</p>
              </div>

            </section>

            {/* ABOUT US */}
            <section className="about" id="about">

              <div className="about-content">
                <span className="section-label">ABOUT MEDICONNECT</span>

                <h2>Dedicated to Your Health and Well-being</h2>

                <p>
                  At MediConnect, we believe everyone deserves access to
                  quality healthcare. Our experienced medical professionals
                  combine advanced technology with compassionate care to
                  support you and your family.
                </p>

                <p>
                  From routine check-ups to specialized treatments, we are
                  committed to making your healthcare journey comfortable,
                  reliable and personalized.
                </p>

                <a href="#doctors" className="about-btn">
                  MEET OUR DOCTORS →
                </a>
              </div>

              <div className="about-highlights">

                <div className="about-card">
                  <span>✚</span>
                  <h3>Quality Healthcare</h3>
                  <p>Reliable medical services focused on your well-being.</p>
                </div>

                <div className="about-card">
                  <span>♡</span>
                  <h3>Patient-centered Care</h3>
                  <p>Every patient receives attention and personalized care.</p>
                </div>

                <div className="about-card">
                  <span>✧</span>
                  <h3>Modern Facilities</h3>
                  <p>Advanced technology for better healthcare experiences.</p>
                </div>

                <div className="about-card">
                  <span>◷</span>
                  <h3>Always Available</h3>
                  <p>Healthcare support whenever you need assistance.</p>
                </div>

              </div>

            </section>

            {/* MEDICAL SPECIALTIES */}
            <section className="services" id="services">

              <span className="section-label">WHAT WE OFFER</span>

              <h2>Our Medical Specialties</h2>

              <p>
                Comprehensive healthcare services delivered by experienced specialists.
              </p>

              <div className="service-container">

                <div className="service-card">
                  <span>❤️</span>
                  <h3>Cardiology</h3>
                  <p>Advanced diagnosis and treatment for heart-related conditions.</p>
                </div>

                <div className="service-card">
                  <span>🧠</span>
                  <h3>Neurology</h3>
                  <p>Expert care for brain, spinal cord and nervous system disorders.</p>
                </div>

                <div className="service-card">
                  <span>🦷</span>
                  <h3>Dentistry</h3>
                  <p>Complete dental care, oral health and smile treatments.</p>
                </div>

                <div className="service-card">
                  <span>👶</span>
                  <h3>Pediatrics</h3>
                  <p>Specialized medical care for infants, children and adolescents.</p>
                </div>

                <div className="service-card">
                  <span>🩺</span>
                  <h3>Dermatology</h3>
                  <p>Diagnosis and treatment of skin, hair and nail conditions.</p>
                </div>

                <div className="service-card">
                  <span>🦴</span>
                  <h3>Orthopedics</h3>
                  <p>Treatment for bone, joint, muscle and mobility problems.</p>
                </div>

                <div className="service-card">
                  <span>🤰</span>
                  <h3>Gynecology</h3>
                  <p>Women's health, pregnancy and reproductive healthcare.</p>
                </div>

                <div className="service-card">
                  <span>🫁</span>
                  <h3>Pulmonology</h3>
                  <p>Specialized treatment for lung and respiratory conditions.</p>
                </div>

                <div className="service-card">
                  <span>🧬</span>
                  <h3>Endocrinology</h3>
                  <p>Expert care for diabetes, hormones and metabolic disorders.</p>
                </div>

              </div>

            </section>

{/* DOCTORS */}
<section className="doctors" id="doctors">

  <span className="section-label">OUR MEDICAL TEAM</span>
  <h2>Expert Doctors at Your Service</h2>
  <p>Meet our experienced healthcare professionals.</p>

  <div className="doctor-container">

    {doctorsLoading ? (
      <p>Loading our doctors...</p>
    ) : doctorError ? (
      <p>{doctorError}</p>
    ) : doctors.length === 0 ? (
      <p>No doctors are currently available.</p>
    ) : (

      doctors.map((doctor, index) => (
        <div className="doctor-card" key={doctor.id}>

          <img
            src={
              doctor.image_url ||
              doctor.image ||
              fallbackDoctorImages[index % fallbackDoctorImages.length]
            }
            alt={doctor.name}
            onError={(e) => {
              e.currentTarget.src =
                fallbackDoctorImages[index % fallbackDoctorImages.length];
            }}
          />

          <div className="doctor-info">

            <h3>{doctor.name}</h3>

            <p className="specialty">
              {doctor.specialty}
            </p>

            <small>
              {doctor.qualification || 'Qualified Medical Professional'}
            </small>

            <div className="doctor-tags">
              <span>✚ Professional care</span>
              <span>♡ Consultation</span>
            </div>

            <div className="doctor-details">

              <div>
                <span>⭐</span>
                <small>Rating</small>
                <strong>4.8 out of 5</strong>
              </div>

              <div>
                <span>▣</span>
                <small>Experience</small>
                <strong>
                  {doctor.experience || 'Experienced'}
                </strong>
              </div>

            </div>

            <button
              className="doctor-btn"
              onClick={() => handleBookAppointment(doctor.id)}
            >
              Book Appointment →
            </button>

          </div>
        </div>
      ))

    )}

  </div>

</section>

            {/* FOOTER */}
            <footer id="contact">
              <h2>✚ MediConnect</h2>
              <p>Your health, our commitment.</p>
              <p>Contact us | About us | Privacy Policy</p>
              <small>© 2026 MediConnect. All Rights Reserved.</small>
            </footer>

          </div>
        } />

        {/* LOGIN */}
        <Route path="/login" element={<Login />} />

        {/* REGISTRATION */}
        <Route path="/register" element={<Register />} />

        {/* PATIENT DASHBOARD */}
        <Route
          path="/user-dashboard"
          element={
            <ProtectedRoute allowedRole="patient">
              <PatientDashboard />
            </ProtectedRoute>
          }
        />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* UNKNOWN ROUTES */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
