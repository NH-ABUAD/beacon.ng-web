import { createContext, useContext, useState, useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import apiClient from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('access_token');
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const storeSession = (data) => {
    localStorage.setItem('access_token', data.access);
    localStorage.setItem('refresh_token', data.refresh);
    localStorage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
  };

  const adminLoginMutation = useMutation({
    mutationFn: async ({ email, password }) => {
      const response = await apiClient.post('/auth/admin-login/', { email, password });
      return response.data;
    },
    onSuccess: storeSession,
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      const refresh = localStorage.getItem('refresh_token');
      if (refresh) {
        await apiClient.post('/auth/logout/', { refresh });
      }
    },
    onSettled: () => {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('user');
      setUser(null);
    },
  });

  const adminLogin = (email, password) => adminLoginMutation.mutateAsync({ email, password });
  const logout = () => logoutMutation.mutateAsync();

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        adminLogin,
        logout,
        adminLoginPending: adminLoginMutation.isPending,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}