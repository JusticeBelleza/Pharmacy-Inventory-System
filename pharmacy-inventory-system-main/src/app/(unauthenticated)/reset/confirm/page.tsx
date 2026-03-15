'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircleIcon,
  ArrowLeft02Icon,
  LockPasswordIcon,
  ViewIcon,
  ViewOffSlashIcon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import Image from 'next/image';
import Link from 'next/link';
import { redirect, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  Field,
  FieldLabel,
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
import {
  newPasswordFormSchema,
  NEW_PASSWORD_FORM_DEFAULT_VALUES,
} from '@/schemas';
import type { NewPasswordFormValues } from '@/schemas';

export default function Page() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const otp = searchParams.get('otp');
  const router = useRouter();
  const { reset, isLoading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<NewPasswordFormValues>({
    resolver: zodResolver(newPasswordFormSchema),
    defaultValues: NEW_PASSWORD_FORM_DEFAULT_VALUES,
  });

  if (!email || !otp) return redirect('/reset');

  async function onSubmit(data: NewPasswordFormValues) {
    const success = await reset({
      email: email!,
      otp_code: otp!,
      new_password: data.new_password,
    });

    if (success) router.push('/login');
  }

  function handleRetry() {
    router.push('/reset');
  }

  return (
    <Card className='
      min-h-122 max-h-122 w-full max-w-md mx-auto rounded-xl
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
        <Button variant='link' className='self-start px-0 py-2' asChild>
          <Link href='/login'>
            <HugeiconsIcon icon={ArrowLeft02Icon} strokeWidth={2} />
            Go log in instead
          </Link>
        </Button>
        <Typography variant='heading4' weight='bold' className='py-2'>
          Reset your JBBMC password
        </Typography>
      </CardHeader>
      <CardContent>
        <form
          id='rhf-reset'
          onSubmit={form.handleSubmit(onSubmit)}
          className='w-full flex flex-col gap-3'
        >
          <Field>
            <FieldLabel className='h-5'>Email</FieldLabel>
            <InputGroup className='rounded-md bg-white border-neutral-400 h-12 gap-1'>
              <InputGroupInput
                value={email}
                disabled={true}
                readOnly
                aria-disabled={true}
              />
            </InputGroup>
          </Field>
          <Controller
            name='new_password'
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name} className='h-5'>New password</FieldLabel>
                <InputGroup className='rounded-md bg-white border-neutral-400 h-12 gap-1'>
                  <InputGroupInput
                    {...field}
                    id={field.name}
                    type={showPassword ? 'text' : 'password'}
                    autoComplete='new-password'
                    placeholder='•••••••••••'
                    disabled={!!isLoading}
                    required={true}
                    aria-disabled={!!isLoading}
                    aria-invalid={fieldState.invalid}
                    aria-required={true}
                  />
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
                        aria-label={showPassword ? 'Show password' : 'Hide password'}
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
      <CardFooter className='flex gap-3'>
        <Button
          size='lg'
          variant='outline'
          className='h-12 rounded-lg bg-white border-neutral-600 shadow-sm'
          onClick={handleRetry}
          disabled={!!isLoading}
        >
          <HugeiconsIcon icon={ArrowLeft02Icon} strokeWidth={2} />
          Retry
        </Button>
        <Button
          size='lg'
          type='submit'
          form='rhf-reset'
          variant='destructive'
          className='flex-1 h-12 rounded-lg bg-red-600 text-red-100 border-red-900 shadow-sm hover:bg-red-700'
          disabled={!!isLoading}
        >
          Reset password
        </Button>
      </CardFooter>
    </Card>
  );
}
