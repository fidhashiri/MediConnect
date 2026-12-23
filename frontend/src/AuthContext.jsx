import { createContext, useContext, useEffect, useState } from 'react';
import { api } from './api';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user,setUser] = useState(null);
  const [loading,setLoading] = useState(true);
  useEffect(() => {
    if (localStorage.getItem('mc_token')) {
      api('/auth/me').then(data => setUser(data.user)).catch(() => localStorage.removeItem('mc_token')).finally(() => setLoading(false));
    } else setLoading(false);
  },[]);
  const login = async (email,password,role) => {
    const data = await api('/auth/login',{method:'POST',body:JSON.stringify({email,password,role})});
    localStorage.setItem('mc_token',data.token); setUser(data.user); return data.user;
  };
  const logout = () => { localStorage.removeItem('mc_token'); setUser(null); };
  return <AuthContext.Provider value={{user,loading,login,logout}}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
