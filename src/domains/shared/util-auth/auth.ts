import { redirect } from 'react-router';
import { create } from 'zustand';

interface AuthState {
  isLoggedIn: boolean;
}

export const useAuthStore = create<AuthState>()(() => ({
  isLoggedIn: true,
}));

export function requireLogin() {
  if (!useAuthStore.getState().isLoggedIn) {
    throw redirect('/home');
  }
  return null;
}
