import { apiPost } from './api';
import type {
  ForgotPasswordFormValues,
  LoginFormValues,
  ResetPasswordFormValues,
} from '@/schemas';
import type { LoginResponse, MessageResponse, UserRole } from '@/types';

export async function login({
  email,
  password,
}: LoginFormValues): Promise<LoginResponse> {
  const response = await apiPost<LoginResponse>(
    '/auth/login',
    { email, password },
  );

  if (typeof window !== 'undefined') {
    localStorage.setItem('access_token', response.access_token);
    localStorage.setItem('user_role', response.role);
  }

  return response;
}

export function logout() {
  if (typeof window !== 'undefined')
    localStorage.clear();
}

export async function forgot({
  email,
}: ForgotPasswordFormValues): Promise<MessageResponse> {
  const response = await apiPost<MessageResponse>(
    '/auth/forgot-password',
    { email },
  );

  return response;
}

export async function reset({
  email,
  otp_code,
  new_password,
}: ResetPasswordFormValues): Promise<MessageResponse> {
  const response = await apiPost<MessageResponse>(
    '/reset-password',
    { email, otp_code, new_password },
  );

  return response;
}

export function getUserRole(): UserRole | null {
  if (typeof window !== 'undefined') {
    const role = localStorage.getItem('user_role') as UserRole | null;
    if (role && (role === 'admin' || role === 'employee')) return role;
  }

  return null;
}
