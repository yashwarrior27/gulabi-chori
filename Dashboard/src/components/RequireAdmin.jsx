import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { authRequest } from '../auth';

export default function RequireAdmin({ children }) {
  const [status, setStatus] = useState('checking');

  useEffect(() => {
    let active = true;
    async function check() {
      try {
        await authRequest('me');
        if (active) setStatus('authenticated');
      } catch {
        if (active) setStatus('anonymous');
      }
    }
    check();
    const timer = setInterval(check, 60000);
    window.addEventListener('focus', check);
    return () => {
      active = false;
      clearInterval(timer);
      window.removeEventListener('focus', check);
    };
  }, []);

  if (status === 'checking') return <p role="status">Checking session…</p>;
  if (status === 'anonymous') return <Navigate to="/login" replace />;
  return children;
}
