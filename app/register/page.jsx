'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api, saveAuth } from '@/lib/api';

const LEVELS = [
  { value: 'EXPERT', label: 'Expert' },
  { value: 'MEDIUM', label: 'Medium' },
  { value: 'NEW_RECRUIT', label: 'New Recruit' },
  { value: 'TRAINEE', label: 'Trainee' },
];

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    level: 'TRAINEE',
  });
  const [picture, setPicture] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('name', form.name);
      formData.append('email', form.email);
      formData.append('mobile', form.mobile);
      formData.append('password', form.password);
      formData.append('level', form.level);
      if (picture) formData.append('picture', picture);

      const { token, user } = await api.register(formData);
      saveAuth(token, user);
      router.push('/mechanic');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="center-page">
      <div className="card auth-card">
        <h1>Mechanic Registration</h1>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Mobile No. (max 10 digits)</label>
            <input
              type="tel"
              maxLength={10}
              value={form.mobile}
              onChange={(e) =>
                setForm({ ...form, mobile: e.target.value.replace(/\D/g, '') })
              }
              required
            />
          </div>
          <div className="form-group">
            <label>Password (alphanumeric + special character)</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Level of Mechanic</label>
            <select
              value={form.level}
              onChange={(e) => setForm({ ...form, level: e.target.value })}
            >
              {LEVELS.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Picture</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setPicture(e.target.files?.[0] || null)}
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p className="links">
          Already registered? <Link href="/login">Login here</Link>
        </p>
        <p className="links">
          <Link href="/">Back to Home</Link>
        </p>
      </div>
    </div>
  );
}
