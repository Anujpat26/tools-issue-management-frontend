import Link from 'next/link';

export default function Home() {
  return (
    <div className="center-page">
      <div className="card auth-card">
        <h1>Tools Issue Management</h1>
        <p style={{ marginBottom: '20px' }}>
          Manage tool inventory, issue tools to mechanics, and track returns.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <Link href="/login" className="btn" style={{ textAlign: 'center' }}>
            Mechanic Login
          </Link>
          <Link href="/register" className="btn btn-secondary" style={{ textAlign: 'center' }}>
            Mechanic Registration
          </Link>
          <Link href="/admin/login" className="btn btn-secondary" style={{ textAlign: 'center' }}>
            Admin Login
          </Link>
        </div>
      </div>
    </div>
  );
}
