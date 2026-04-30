import { createContext, useContext, useState } from 'react';
import axios from 'axios';

const AuthContext = createContext();
export const API = 'http://localhost:5000/api';

export const AuthProvider = ({ children }) => {
  const [user,  setUser]  = useState(JSON.parse(localStorage.getItem('recroix_user')) || null);
  const [token, setToken] = useState(localStorage.getItem('recroix_token') || null);

  const saveAuth = (token, user) => {
    localStorage.setItem('recroix_token', token);
    localStorage.setItem('recroix_user', JSON.stringify(user));
    setToken(token); setUser(user);
  };

  const register = async (name, email, password, role, company) => {
    const { data } = await axios.post(`${API}/auth/register`, { name, email, password, role, company });
    saveAuth(data.token, data.user);
    return data.user;
  };

  const login = async (email, password) => {
    const { data } = await axios.post(`${API}/auth/login`, { email, password });
    saveAuth(data.token, data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('recroix_token');
    localStorage.removeItem('recroix_user');
    setToken(null); setUser(null);
  };

  const authHeader = () => ({ Authorization: `Bearer ${token}` });

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, authHeader }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);