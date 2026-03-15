import type {
  ForgotPasswordFormValues,
  LoginFormValues,
  ResetPasswordFormValues,
} from '@/schemas';
import type { UserRole } from './user';

export interface AuthState {
  role: UserRole | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
  isLoading: number;
}

export interface AuthContextType extends AuthState {
  login: ({ email, password }: LoginFormValues) => Promise<void>;
  logout: () => void;
  forgot: ({ email }: ForgotPasswordFormValues) => Promise<boolean>;
  reset: ({ email, otp_code, new_password }: ResetPasswordFormValues) => Promise<boolean>;
  refresh: () => void;
}

export interface LoginResponse {
  access_token: string;
  role: UserRole;
}
