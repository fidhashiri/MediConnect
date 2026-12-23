
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { api } from './api';
import { useAuth } from './AuthContext';

export default function PatientDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const bookingRef = useRef(null);

  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);

  const selectedDoctorId = searchParams.get('doctor');

  const [form, setForm] = useState({
    doctor_id: selectedDoctorId || '',
    appointment_date: '',
    appointment_time: '10:00',
    reason: ''
  });

  // Load doctors and appointments
  async function load() {
    try {
      setError('');

      const [d, a] = await Promise.all([
        api('/doctors'),
        api('/appointments/mine')
      ]);

      setDoctors(d.doctors || []);
      setAppointments(a.appointments || []);

    } catch (e) {
      setError(e.message || 'Unable to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  // Select doctor received from homepage
  useEffect(() => {
    if (selectedDoctorId) {
      setForm(prev => ({
        ...prev,
        doctor_id: selectedDoctorId
      }));

      setTimeout(() => {
        bookingRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }, 400);
    }
  }, [selectedDoctorId]);

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  // Book appointment
  async function book(e) {
    e.preventDefault();

    setError('');
    setBooking(true);

    try {
      await api('/appointments', {
        method: 'POST',
        body: JSON.stringify(form)
      });

      setForm(prev => ({
        ...prev,
        reason: ''
      }));

      await load();

      window.alert('Appointment request submitted successfully.');

    } catch (e) {
      setError(e.message || 'Unable to submit appointment.');
    } finally {
      setBooking(false);
    }
  }

  // Cancel appointment
  async function cancel(id) {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this appointment?'
    );

    if (!confirmed) return;

    try {
      setError('');

      await api(`/appointments/${id}/cancel`, {
        method: 'PATCH'
      });

      await load();

    } catch (e) {
      setError(e.message || 'Unable to cancel appointment.');
    }
  }

  return (
    <main className="dashboard">

      {/* DASHBOARD HEADER */}

      <div className="dashboard-heading">

        <div>
          <span className="eyebrow">PATIENT PORTAL</span>

          <h1>My Dashboard</h1>

          <p>
            Welcome, {user?.name || 'Patient'}.
            Book and manage your appointments.
          </p>
        </div>

        <div className="dashboard-actions">

          <Link to="/" className="secondary">
            ← Back to Home
          </Link>

          <button
            type="button"
            className="secondary"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </div>

      {/* ERROR MESSAGE */}

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      {/* BOOK APPOINTMENT */}

      <section className="panel" ref={bookingRef} id="book">

        <span className="section-label">APPOINTMENT</span>

        <h2>Book an Appointment</h2>

        <p className="muted">
          Choose your preferred doctor and appointment schedule.
        </p>

        <form className="booking-form" onSubmit={book}>

          <label>
            Choose Doctor

            <select
              required
              value={form.doctor_id}
              onChange={e =>
                setForm({
                  ...form,
                  doctor_id: e.target.value
                })
              }
            >

              <option value="">Select a doctor</option>

              {doctors.map(d => (
                <option value={d.id} key={d.id}>
                  {d.name} — {d.specialty}
                </option>
              ))}

            </select>

          </label>

          <label>
            Date

            <input
              type="date"
              min={new Date().toISOString().slice(0, 10)}
              required
              value={form.appointment_date}
              onChange={e =>
                setForm({
                  ...form,
                  appointment_date: e.target.value
                })
              }
            />

          </label>

          <label>
            Time

            <select
              required
              value={form.appointment_time}
              onChange={e =>
                setForm({
                  ...form,
                  appointment_time: e.target.value
                })
              }
            >

              {[
                '09:00',
                '09:30',
                '10:00',
                '10:30',
                '11:00',
                '11:30',
                '14:00',
                '14:30',
                '15:00',
                '15:30'
              ].map(t => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}

            </select>

          </label>

          <label>
            Reason (optional)

            <input
              value={form.reason}
              onChange={e =>
                setForm({
                  ...form,
                  reason: e.target.value
                })
              }
              placeholder="Brief reason for visit"
            />

          </label>

          <button
            className="primary"
            type="submit"
            disabled={booking || loading || doctors.length === 0}
          >
            {booking ? 'Submitting...' : 'Request Appointment'}
          </button>

        </form>

      </section>

      {/* MY APPOINTMENTS */}

      <section className="panel">

        <span className="section-label">YOUR BOOKINGS</span>

        <h2>My Appointments</h2>

        {loading ? (

          <p className="muted">Loading appointments...</p>

        ) : (

          <div className="table-wrap">

            <table>

              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {appointments.map(a => (
                  <tr key={a.id}>

                    <td>
                      {a.doctor_name}
                      <small>{a.specialty}</small>
                    </td>

                    <td>{a.appointment_date}</td>

                    <td>
                      {String(a.appointment_time).slice(0, 5)}
                    </td>

                    <td>
                      <span className={`status ${a.status}`}>
                        {a.status}
                      </span>
                    </td>

                    <td>

                      {['pending', 'approved'].includes(a.status) && (

                        <button
                          type="button"
                          className="text-button"
                          onClick={() => cancel(a.id)}
                        >
                          Cancel
                        </button>

                      )}

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

            {!appointments.length && (
              <p className="muted">
                You have no appointments yet.
              </p>
            )}

          </div>

        )}

      </section>

    </main>
  );
}

