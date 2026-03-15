import * as zod from 'zod';

export const loginFormSchema = zod.object({
  email: zod.email('Must be a valid email'),
  password: zod.string().min(6, 'Must be at least 6 characters'),
});

export type LoginFormValues = zod.infer<typeof loginFormSchema>;

export const LOGIN_FORM_DEFAULT_VALUES: LoginFormValues = {
  email: '',
  password: '',
};

export const forgotPasswordFormSchema = zod.object({
  email: zod.email('Must be a valid email'),
});

export type ForgotPasswordFormValues = zod.infer<typeof forgotPasswordFormSchema>;

export const FORGOT_PASSWORD_FORM_DEFAULT_VALUES: ForgotPasswordFormValues = {
  email: '',
};

export const newPasswordFormSchema = zod.object({
  new_password: zod.string().min(6, 'Must be at least 6 characters'),
});

export type NewPasswordFormValues = zod.infer<typeof newPasswordFormSchema>;

export const NEW_PASSWORD_FORM_DEFAULT_VALUES: NewPasswordFormValues = {
  new_password: '',
};

export const resetPasswordFormSchema = zod.object({
  email: zod.email('Must be a valid email'),
  otp_code: zod.string().min(1, 'OTP code is required').max(8, 'OTP code must be at most 8 characters'),
  new_password: zod.string().min(6, 'Must be at least 6 characters'),
});

export type ResetPasswordFormValues = zod.infer<typeof resetPasswordFormSchema>;

export const RESET_PASSWORD_FORM_DEFAULT_VALUES: ResetPasswordFormValues = {
  email: '',
  otp_code: '',
  new_password: '',
};

export const createUserFormSchema = zod.object({
  email: zod.email('Must be a valid email'),
  password: zod.string().min(6, 'Must be at least 6 characters'),
  first_name: zod.string().min(1, 'First name is required'),
  last_name: zod.string().min(1, 'Last name is required'),
  telephone: zod.string().optional().default(''),
  phone_number: zod.string().optional().default(''),
  role: zod.enum(['admin', 'employee'], {
    error: 'Role is required',
  }),
});

export type CreateUserFormValues = zod.infer<typeof createUserFormSchema>;

export const CREATE_USER_FORM_DEFAULT_VALUES: CreateUserFormValues = {
  email: '',
  password: '',
  first_name: '',
  last_name: '',
  telephone: '',
  phone_number: '',
  role: 'employee',
};

export const editUserFormSchema = zod.object({
  email: zod.email('Must be a valid email'),
  password: zod.union([
    zod.string().min(6, 'Must be at least 6 characters'),
    zod.literal(''),
  ]).default(''),
  first_name: zod.string().min(1, 'First name is required'),
  last_name: zod.string().min(1, 'Last name is required'),
  telephone: zod.string().optional().default(''),
  phone_number: zod.string().optional().default(''),
  role: zod.enum(['admin', 'employee'], {
    error: 'Role is required',
  }),
});

export type EditUserFormValues = zod.infer<typeof editUserFormSchema>;
