'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircleIcon,
  ArrowLeft02Icon,
  ArrowRight02Icon,
  Mail01Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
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
  FORGOT_PASSWORD_FORM_DEFAULT_VALUES,
  forgotPasswordFormSchema,
} from '@/schemas';
import type { ForgotPasswordFormValues } from '@/schemas';

export default function Page() {
  const { forgot, isLoading } = useAuth();
  const router = useRouter();

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordFormSchema),
    defaultValues: FORGOT_PASSWORD_FORM_DEFAULT_VALUES,
  });

  async function onSubmit(data: ForgotPasswordFormValues) {
    router.push(`/reset/verify?email=${encodeURIComponent(data.email)}`);
    forgot({ email: data.email });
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
        <div className='w-full flex flex-col gap-2'>
          <Typography variant='small' className='self-start'>
            To reset your account password, enter your registered email address below.
          </Typography>
          <Typography variant='small' className='self-start'>
            You will receive a one-time verification code{' '}
            <span className='font-bold'>(OTP)</span>.
          </Typography>
        </div>
      </CardHeader>
      <CardContent>
        <form
          id='rhf-forgot'
          onSubmit={form.handleSubmit(onSubmit)}
          className='w-full space-y-6'
        >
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
        </form>
      </CardContent>
      <CardFooter>
        <Button
          size='lg'
          type='submit'
          form='rhf-forgot'
          className='w-full h-12 rounded-lg py-6 border-blue-900'
          disabled={!!isLoading}
        >
          Next
          <HugeiconsIcon icon={ArrowRight02Icon} strokeWidth={2} />
        </Button>
      </CardFooter>
    </Card>
  );
}
