'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getStoredUser } from '@/lib/api';

export function useAuthGuard(role) {
  const router = useRouter();

  useEffect(() => {
    const user = getStoredUser();
    if (!user) {
      router.replace(role === 'ADMIN' ? '/admin/login' : '/login');
    } else if (user.role !== role) {
      router.replace(user.role === 'ADMIN' ? '/admin' : '/mechanic');
    }
  }, [router, role]);
}
