'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { toast } from 'sonner';
import * as lib from '@/lib';
import type { ReactNode } from 'react';
import type {
  LoginFormValues,
  ForgotPasswordFormValues,
  ResetPasswordFormValues,
} from '@/schemas';
import type { AuthContextType, AuthState } from '@/types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    role: null,
    isAuthenticated: false,
    isInitialized: false,
    isLoading: 0,
  });

  const login = useCallback(async ({ email, password }: LoginFormValues) => {
    setState(prev => ({ ...prev, isLoading: prev.isLoading + 1 }));

    try {
      const response = await lib.login({ email, password });

      setState(prev => ({
        role: response.role,
        isAuthenticated: true,
        isInitialized: true,
        isLoading: Math.max(0, prev.isLoading - 1),
      }));

      toast.success('Logged in successfully');
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error
          ? error.message
          : 'Login failed. Please try again.'
      );
    } finally {
      setState(prev => ({ ...prev, isLoading: Math.max(0, prev.isLoading - 1) }));
    }
  }, []);

  const logout = useCallback((toasts = true) => {
    setState(prev => ({ ...prev, isLoading: prev.isLoading + 1 }));

    lib.logout();

    if (toasts) toast.success('Logged out successfully.');

    setState(prev => ({
      role: null,
      isAuthenticated: false,
      isInitialized: true,
      isLoading: Math.max(0, prev.isLoading - 1),
    }));
  }, []);

  const forgot = useCallback(async ({ email }: ForgotPasswordFormValues): Promise<boolean> => {
    setState(prev => ({ ...prev, isLoading: prev.isLoading + 1 }));

    try {
      await lib.forgot({ email });

      toast.success('OTP Code sent. Please check your inbox.');

      return true;
    } catch (error) {
      console.error(error);

      toast.error(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      );

      return false;
    } finally {
      setState(prev => ({ ...prev, isLoading: Math.max(0, prev.isLoading - 1) }));
    }
  }, []);

  const reset = useCallback(async ({
    email,
    otp_code,
    new_password
  }: ResetPasswordFormValues): Promise<boolean> => {
    setState(prev => ({ ...prev, isLoading: prev.isLoading + 1 }));

    try {
      await lib.reset({ email, otp_code, new_password });

      toast.success('Your password has been reset');

      return true;
    } catch (error) {
      console.error(error);

      toast.error(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      );

      return false;
    } finally {
      setState(prev => ({ ...prev, isLoading: Math.max(0, prev.isLoading - 1) }));
    }
  }, []);

  useEffect(() => {
    const handleTokenExpired = () => {
      if (state.isAuthenticated) {
        logout(false);
        toast.error('Your session has expired. Please log in again.');
      }
    };

    window.addEventListener('auth:expired', handleTokenExpired);

    return () => window.removeEventListener('auth:expired', handleTokenExpired);
  }, [state.isAuthenticated, logout]);

  const refresh = useCallback(() => {
    setState(prev => ({ ...prev, isLoading: prev.isLoading + 1 }));

    const role = lib.getUserRole();

    if (role) setState(prev => ({
      role,
      isAuthenticated: !!role,
      isInitialized: true,
      isLoading: Math.max(0, prev.isLoading - 1),
    }));
    else {
      setState(prev => ({
        role: null,
        isAuthenticated: false,
        isInitialized: true,
        isLoading: Math.max(0, prev.isLoading - 1),
      }));
      logout(false);
    }
  }, [logout]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <AuthContext.Provider value={{
      login,
      logout,
      forgot,
      reset,
      refresh,
      ...state,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined)
    throw new Error('useAuth must be used within an AuthProvider');

  return context;
}
