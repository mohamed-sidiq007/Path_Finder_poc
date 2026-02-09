'use client' 

import ErrorComponent from '@/components/ui/error';
import { ErrorPropsType } from '@/types/common-types';

export default function ErrorPage({ error, reset }: ErrorPropsType) {
  return (
    <ErrorComponent error={error} reset={reset} />
  )
}