import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import API, { formatApiError } from '@/lib/api';

const AuthContext = createContext(null);
const SESSION_KEY = 'mm_session';
const readFlag = () => { try { return localStorage.getItem(SESSION_KEY); } catch { return null; } };
const setFlag = (on) => { try { localStorage.setItem(SESSION_KEY, on ? '1' : '0'); } catch { /* */ } };

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = useCallback(async () => {
    // Skip the network round-trip for visitors who never logged in (saves backend CPU).
    if (readFlag() === '0') { setUser(false); setLoading(false); return; }
    try {
      const { data } = await API.get('/auth/me');
      setUser(data);
      setFlag(true);
    } catch {
      setUser(false);
      setFlag(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { checkAuth(); }, [checkAuth]);

  useEffect(() => {
    const onExpired = () => { setUser(false); setFlag(false); };
    window.addEventListener('auth:expired', onExpired);
    return () => window.removeEventListener('auth:expired', onExpired);
  }, []);

  const signedIn = (data) => { setUser(data); setFlag(true); return data; };

  const login = async (email, password) => {
    const { data } = await API.post('/auth/login', { email, password });
    return signedIn(data);
  };

  const register = async (formData) => {
    const { data } = await API.post('/auth/register', formData);
    return signedIn(data);
  };

  // Sign in with Google: receives the id_token returned by Google Identity
  // Services (front-end) and exchanges it for our JWT cookie pair.
  // REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
  const googleLogin = async (credential) => {
    const { data } = await API.post('/auth/google', { credential });
    return signedIn(data);
  };

  const logout = async () => {
    await API.post('/auth/logout');
    setUser(false);
    setFlag(false);
  };

  const updateProfile = async (profileData) => {
    const { data } = await API.put('/auth/profile', profileData);
    setUser(data);
    return data;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, googleLogin, logout, updateProfile, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export { formatApiError };
