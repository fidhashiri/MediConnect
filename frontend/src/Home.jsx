import { useEffect,useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from './api';

export default function Home() {
  const [doctors,setDoctors] = useState([]);
  useEffect(()=>{ api('/doctors').then(d=>setDoctors(d.doctors)).catch(()=>{}); },[]);
  return <main>
    <section className="hero">
      <div className="hero-copy"><span className="eyebrow">EXPERT CARE. EVERY TIME.</span>
        <h1>Compassionate Care.<br/>Better Every Day.</h1><div className="line"/>
        <p>Advanced technology. Expert doctors. Personalized care. Here for you and your family, every step of the way.</p>
        <Link className="primary" to="/login">BOOK AN APPOINTMENT →</Link>
        <div className="features"><div><b>✚ PATIENT FIRST</b><small>Your health comes first</small></div><div><b>✧ EXPERT TEAM</b><small>Qualified medical staff</small></div><div><b>♡ ADVANCED CARE</b><small>Modern facilities</small></div></div>
      </div>
      <img className="hero-photo" src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1000" alt="Healthcare professional"/>
    </section>
    <section className="stats"><div><strong>50,000+</strong><small>Patients</small></div><div><strong>250+</strong><small>Expert Doctors</small></div><div><strong>20+</strong><small>Departments</small></div><div><strong>15+</strong><small>Years of Excellence</small></div></section>
    <section className="section about"><span className="eyebrow">ABOUT MEDICONNECT</span><h2>Dedicated to Your Health and Well-being</h2><p>Our experienced medical professionals combine modern facilities with compassionate care to support you and your family.</p></section>
    <section className="section" id="doctors"><span className="eyebrow">OUR MEDICAL TEAM</span><h2>Expert Doctors at Your Service</h2><p>Meet our experienced healthcare professionals.</p>
      <div className="doctor-grid">{doctors.map(d=><article className="doctor-card" key={d.id}><img src={d.image_url || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500'} alt={d.name}/><div><h3>{d.name}</h3><b>{d.specialty}</b><p>{d.qualification} · {d.experience}</p><Link className="secondary" to="/login">Book Appointment</Link></div></article>)}</div>
      {!doctors.length && <p className="notice">Doctor details will appear here when the backend and database are running.</p>}
    </section>
    <footer>✚ MediConnect · Your health, our commitment. · © 2026</footer>
  </main>;
}
