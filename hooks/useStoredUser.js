'use client';

import { useState, useEffect } from 'react';
import { getStoredUser } from '@/lib/api';

export function useStoredUser() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(getStoredUser());
  }, []);

  return user;
}
