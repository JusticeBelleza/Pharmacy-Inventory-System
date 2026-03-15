'use client';

import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { redirect, useRouter, useSearchParams } from 'next/navigation';
import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  Field,
  FieldLabel,
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  Typography,
} from '@/components/ui';
import { useAuth } from '@/contexts';

export default function Page() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const router = useRouter();
  const { isLoading } = useAuth();
  const [otp, setOtp] = useState('');

  if (!email) return redirect('/reset');

  function handleGoBack() {
    router.push('/reset');
  }

  function handleNext() {
    if (otp.length !== 8) return;

    router.push(
      `/reset/confirm?email=${encodeURIComponent(email!)}&otp=${encodeURIComponent(otp)}`
    );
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
            Enter the OTP Code that we sent to your email{' '}
            <span className='font-bold'>{email}</span>.
          </Typography>
          <Typography variant='small' className='self-start'>
            If the email is wrong, go back and try again.
          </Typography>
        </div>
      </CardHeader>
      <CardContent>
        <div className='w-full space-y-6'>
          <Field>
            <FieldLabel className='h-5' htmlFor='otp'>OTP Code</FieldLabel>
            <InputOTP
              id='otp'
              maxLength={8}
              value={otp}
              onChange={setOtp}
              disabled={!!isLoading}
            >
              <InputOTPGroup className='h-12 w-full'>
                <InputOTPSlot className='h-full w-full bg-white border-neutral-400' index={0} />
                <InputOTPSlot className='h-full w-full bg-white border-neutral-400' index={1} />
                <InputOTPSlot className='h-full w-full bg-white border-neutral-400' index={2} />
                <InputOTPSlot className='h-full w-full bg-white border-neutral-400' index={3} />
              </InputOTPGroup>
              <InputOTPSeparator />
              <InputOTPGroup className='h-12 w-full'>
                <InputOTPSlot className='h-full w-full bg-white border-neutral-400' index={4} />
                <InputOTPSlot className='h-full w-full bg-white border-neutral-400' index={5} />
                <InputOTPSlot className='h-full w-full bg-white border-neutral-400' index={6} />
                <InputOTPSlot className='h-full w-full bg-white border-neutral-400' index={7} />
              </InputOTPGroup>
            </InputOTP>
          </Field>
        </div>
      </CardContent>
      <CardFooter className='flex gap-3'>
        <Button
          size='lg'
          variant='outline'
          className='h-12 rounded-lg bg-white border-neutral-600 shadow-sm'
          onClick={handleGoBack}
          disabled={!!isLoading}
        >
          <HugeiconsIcon icon={ArrowLeft02Icon} strokeWidth={2} />
          Go back
        </Button>
        <Button
          size='lg'
          className='flex-1 h-12 rounded-lg border-blue-900 shadow-sm'
          onClick={handleNext}
          disabled={!!isLoading || otp.length !== 8}
        >
          Next
          <HugeiconsIcon icon={ArrowRight02Icon} strokeWidth={2} />
        </Button>
      </CardFooter>
    </Card>
  );
}
