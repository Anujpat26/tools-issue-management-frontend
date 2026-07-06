'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { clearAuth } from '@/lib/api';
import { useStoredUser } from '@/hooks/useStoredUser';

export default function Nav({ title }) {
  const router = useRouter();
  const user = useStoredUser();

  const handleLogout = () => {
    clearAuth();
    router.push('/');
  };

  return (
    <nav className="nav">
      <span className="nav-brand">{title}</span>
      <div>
        {user && <span>Hello, {user.name}</span>}
        <button
          onClick={handleLogout}
          style={{ marginLeft: '16px', background: 'transparent', border: '1px solid #fff' }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export { useAuthGuard } from '@/hooks/useAuthGuard';
