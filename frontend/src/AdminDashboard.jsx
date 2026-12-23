
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from './api';
import { useAuth } from './AuthContext';

const empty = {
  name: '',
  specialty: '',
  qualification: '',
  experience: '',
  image_url: '',
  description: ''
};

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [summary, setSummary] = useState({});
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  async function load() {
    try {
      setError('');

      const [s, d, p, a] = await Promise.all([
        api('/admin/summary'),
        api('/doctors'),
        api('/admin/patients'),
        api('/appointments')
      ]);

      setSummary(s);
      setDoctors(d.doctors);
      setPatients(p.patients);
      setAppointments(a.appointments);

    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  async function save(e) {
    e.preventDefault();
    setError('');

    try {
      if (editing) {
        await api(`/doctors/${editing}`, {
          method: 'PUT',
          body: JSON.stringify(form)
        });
      } else {
        await api('/doctors', {
          method: 'POST',
          body: JSON.stringify(form)
        });
      }

      setForm(empty);
      setEditing(null);
      await load();

    } catch (e) {
      setError(e.message);
    }
  }

  async function remove(id) {
    if (!window.confirm('Remove this doctor from the active list?')) {
      return;
    }

    try {
      await api(`/doctors/${id}`, {
        method: 'DELETE'
      });

      await load();

    } catch (e) {
      setError(e.message);
    }
  }

  async function status(id, value) {
    try {
      await api(`/appointments/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: value })
      });

      await load();

    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <main className="dashboard">

      <div className="dashboard-heading">
        <div>
          <span className="eyebrow">ADMINISTRATION</span>
          <h1>Admin Dashboard</h1>
          <p>Welcome, {user?.name}. Manage hospital operations.</p>
        </div>

        <button
          type="button"
          className="secondary"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      {error && <p className="error" role="alert">{error}</p>}

      {/* Hospital Summary */}

      <div className="summary-grid">

        {[
          ['Patients', summary.patients],
          ['Doctors', summary.doctors],
          ['Appointments', summary.appointments],
          ['Pending', summary.pending]
        ].map(x => (
          <div className="summary-card" key={x[0]}>
            <strong>{x[1] ?? '—'}</strong>
            <span>{x[0]}</span>
          </div>
        ))}

      </div>

      {/* Doctor Management */}

      <section className="panel">

        <h2>{editing ? 'Edit Doctor' : 'Add Doctor'}</h2>

        <form className="doctor-form" onSubmit={save}>

          {[
            ['name', 'Doctor name'],
            ['specialty', 'Specialty'],
            ['qualification', 'Qualification'],
            ['experience', 'Experience'],
            ['image_url', 'Image URL'],
            ['description', 'Description']
          ].map(([key, label]) => (
            <label key={key}>
              {label}

              <input
                required={!['image_url', 'description'].includes(key)}
                value={form[key]}
                onChange={e =>
                  setForm({
                    ...form,
                    [key]: e.target.value
                  })
                }
              />
            </label>
          ))}

          <button className="primary" type="submit">
            {editing ? 'Save Changes' : 'Add Doctor'}
          </button>

          {editing && (
            <button
              type="button"
              className="secondary"
              onClick={() => {
                setEditing(null);
                setForm(empty);
              }}
            >
              Cancel Edit
            </button>
          )}

        </form>

        <div className="table-wrap">

          <table>
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Specialty</th>
                <th>Experience</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {doctors.map(d => (
                <tr key={d.id}>

                  <td>{d.name}</td>
                  <td>{d.specialty}</td>
                  <td>{d.experience}</td>

                  <td>
                    <button
                      className="text-button"
                      onClick={() => {
                        setEditing(d.id);

                        setForm({
                          name: d.name,
                          specialty: d.specialty,
                          qualification: d.qualification,
                          experience: d.experience,
                          image_url: d.image_url || '',
                          description: d.description || ''
                        });
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="text-button danger"
                      onClick={() => remove(d.id)}
                    >
                      Remove
                    </button>
                  </td>

                </tr>
              ))}

            </tbody>
          </table>

        </div>

      </section>

      {/* Appointment Management */}

      <section className="panel">

        <h2>Appointment Management</h2>

        <div className="table-wrap">

          <table>

            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date / Time</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>

            <tbody>

              {appointments.map(a => (
                <tr key={a.id}>

                  <td>
                    {a.patient_name}
                    <small>{a.patient_email}</small>
                  </td>

                  <td>{a.doctor_name}</td>

                  <td>
                    {a.appointment_date}{' '}
                    {String(a.appointment_time).slice(0, 5)}
                  </td>

                  <td>{a.status}</td>

                  <td>
                    <select
                      value={a.status}
                      onChange={e => status(a.id, e.target.value)}
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approve</option>
                      <option value="rejected">Reject</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

          {!appointments.length && (
            <p className="muted">No appointments yet.</p>
          )}

        </div>

      </section>

      {/* Registered Patients */}

      <section className="panel">

        <h2>Registered Patients</h2>

        <div className="table-wrap">

          <table>

            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
              </tr>
            </thead>

            <tbody>

              {patients.map(p => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.email}</td>
                  <td>{p.phone || '—'}</td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </section>

    </main>
  );
}
