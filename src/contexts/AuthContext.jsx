import { useState } from 'react';
import AuthContext from './auth-context';
import { storage } from '../utils/api';
import { users } from '../data/products';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => storage.get('user'));
  const loading = false;

  const login = async (email, password) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const foundUser = users.find(u => u.email === email);
    
    if (foundUser) {
      setUser(foundUser);
      storage.set('user', foundUser);
      return { success: true, user: foundUser };
    }
    
    if (email === 'admin@furnitureco.com' && password === 'admin123') {
      const adminUser = { ...users[2], token: 'admin-token-123' };
      setUser(adminUser);
      storage.set('user', adminUser);
      return { success: true, user: adminUser };
    }
    
    return { success: false, error: 'Invalid credentials' };
  };

  const loginWithGoogle = async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const googleUser = {
      id: Date.now(),
      name: 'Google User',
      email: 'user@gmail.com',
      role: 'customer',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      orders: 0,
      totalSpent: 0,
      joined: new Date().toISOString().split('T')[0],
      status: 'active'
    };
    setUser(googleUser);
    storage.set('user', googleUser);
    return { success: true, user: googleUser };
  };

  const signup = async (name, email) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const exists = users.find(u => u.email === email);
    if (exists) {
      return { success: false, error: 'Email already registered' };
    }
    
    const newUser = {
      id: Date.now(),
      name,
      email,
      role: 'customer',
      orders: 0,
      totalSpent: 0,
      joined: new Date().toISOString().split('T')[0],
      status: 'active'
    };
    
    setUser(newUser);
    storage.set('user', newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setUser(null);
    storage.remove('user');
  };

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    storage.set('user', updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, loginWithGoogle, signup, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}
