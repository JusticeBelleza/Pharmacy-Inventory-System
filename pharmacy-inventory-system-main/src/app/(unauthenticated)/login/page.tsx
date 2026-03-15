'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircleIcon,
  LockPasswordIcon,
  Mail01Icon,
  ViewIcon,
  ViewOffSlashIcon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import Image from 'next/image';
import Link from 'next/link';
import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  Field,
  FieldLabel,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  Typography,
} from '@/components/ui';
import { useAuth } from '@/contexts';
import { LOGIN_FORM_DEFAULT_VALUES, loginFormSchema } from '@/schemas';
import type { LoginFormValues } from '@/schemas';

export default function Page() {
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading } = useAuth();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: LOGIN_FORM_DEFAULT_VALUES,
  });

  function onSubmit(data: LoginFormValues) {
    try {
      login({ email: data.email, password: data.password });
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <Card className='
        w-full max-w-md mx-auto rounded-xl
        bg-neutral-100 border border-neutral-900 shadow-md
        gap-7
      '>
      <CardHeader className='flex flex-col items-center gap-2'>
        <Image
          src='/logo.webp'
          alt='App logo'
          height={64}
          width={64}
          priority
          className='w-fill object-cover'
        />
        <Typography variant='heading2' weight='bold' className='h-10'>Welcome back</Typography>
        <Typography variant='paragraph' weight='medium'>Log in to your JBBMC account</Typography>
      </CardHeader>
      <CardContent>
        <form id='rhf-login' onSubmit={form.handleSubmit(onSubmit)} className='w-full space-y-6'>
          <Controller
            name='email'
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name} className='h-5'>Email</FieldLabel>
                <InputGroup className='rounded-md bg-white border-neutral-400 h-12 gap-1'>
                  <InputGroupInput
                    {...field}
                    id={field.name}
                    type='email'
                    autoComplete='email'
                    placeholder='your.email@jbbmc.com'
                    disabled={!!isLoading}
                    required={true}
                    aria-disabled={!!isLoading}
                    aria-invalid={fieldState.invalid}
                    aria-required={true}
                  />
                  <InputGroupAddon align='inline-start'>
                    <HugeiconsIcon icon={Mail01Icon} strokeWidth={2} aria-label='Email'/>
                  </InputGroupAddon>
                  {
                    fieldState.invalid && fieldState.error &&
                    <InputGroupAddon align='inline-end'>
                      <Tooltip>
                        <TooltipTrigger>
                          <InputGroupButton variant='destructive' asChild>
                            <HugeiconsIcon icon={AlertCircleIcon} strokeWidth={2} aria-label='Alert' />
                          </InputGroupButton>
                        </TooltipTrigger>
                        <TooltipContent>
                          {fieldState.error.message}
                        </TooltipContent>
                      </Tooltip>
                    </InputGroupAddon>
                  }
                </InputGroup>
              </Field>
            )}
          />
          <Controller
            name='password'
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <div className='w-full flex justify-between'>
                  <FieldLabel htmlFor={field.name} className='w-full'>Password</FieldLabel>
                  <Button variant='link' className='p-0 h-5' aria-disabled={!!isLoading}>
                    <Link href='/reset'>
                      Forgot your password?
                    </Link>
                  </Button>
                </div>
                <InputGroup className='rounded-md bg-white border-neutral-400 h-12 gap-1'>
                  <InputGroupInput
                    {...field}
                    id={field.name}
                    type={showPassword ? 'text' : 'password'}
                    autoComplete='current-password'
                    placeholder='•••••••••••'
                    disabled={!!isLoading}
                    required={true}
                    aria-disabled={!!isLoading}
                    aria-invalid={fieldState.invalid}
                    aria-required={true}
                  />
                  <InputGroupAddon align='inline-start'>
                    <HugeiconsIcon icon={LockPasswordIcon} strokeWidth={2} aria-label='Password' />
                  </InputGroupAddon>
                  <InputGroupAddon align='inline-end'>
                    <InputGroupButton
                      className='cursor-pointer'
                      variant={showPassword ? 'outline' : 'ghost'}
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-disabled={!!isLoading}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      asChild
                    >
                      <HugeiconsIcon
                        icon={showPassword ? ViewIcon : ViewOffSlashIcon}
                        strokeWidth={2}
                        aria-label= {showPassword ? 'Show password' : 'Hide password'}
                      />
                    </InputGroupButton>
                  </InputGroupAddon>
                  {
                    fieldState.invalid && fieldState.error &&
                    <InputGroupAddon align='inline-end'>
                      <Tooltip>
                        <TooltipTrigger>
                          <InputGroupButton className='pointer-events-none' variant='destructive' asChild>
                            <HugeiconsIcon icon={AlertCircleIcon} strokeWidth={2} aria-label='Alert' />
                          </InputGroupButton>
                        </TooltipTrigger>
                        <TooltipContent>
                          {fieldState.error.message}
                        </TooltipContent>
                      </Tooltip>
                    </InputGroupAddon>
                  }
                </InputGroup>
              </Field>
            )}
          />
        </form>
      </CardContent>
      <CardFooter>
        <Button
          size='lg'
          type='submit'
          form='rhf-login'
          className='w-full h-12 rounded-lg py-6 border-blue-900'
          disabled={!!isLoading}
        >
          Log in
        </Button>
      </CardFooter>
    </Card>
  );
}
