'use client'
import useResponsive from '@/lib/useResponsive';
import { cn } from '@/lib/utils';
import { FC, ReactNode } from 'react';

interface ISectionDivider {
  className?: string;
  children:ReactNode
  title:string
}

export const SectionDivider:FC<ISectionDivider> = ({ className,children,title }) => {
  const {isDesktop} = useResponsive()
 if(isDesktop) return (
    <fieldset className={cn('border-t py-5',className)}>
        <legend className='pe-2 font-semibold text-grayscale-900'>{title}</legend>
      {children}
    </fieldset>
  );

  return <div className={cn('py-5' ,className)}>
    <p className='font-bold text-lg text-grayscale-900'>{title}</p>
    {children}
  </div>
};
