import { Spinner } from '@/components/ui';

export default function Loading() {
  return (
    <div className='flex h-full w-full items-center justify-center'>
      <Spinner />
    </div>
  );
}
