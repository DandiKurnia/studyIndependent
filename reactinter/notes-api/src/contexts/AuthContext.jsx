import { useEffect, useState } from 'react';
import {
  getAccessToken,
  putAccessToken,
  getUserLogged,
} from '../utils/network-data';
import { AuthContext } from './auth';

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const token = getAccessToken();
      if (token) {
        const result = await getUserLogged();
        if (!result.error) {
          setUser(result.data);
          setIsAuthenticated(true);
        } else {
          // Token invalid, remove it
          localStorage.removeItem('accessToken');
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = (token, userData) => {
    putAccessToken(token);
    setUser(userData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    setUser(null);
    setIsAuthenticated(false);
  };

  const value = {
    isAuthenticated,
    user,
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
