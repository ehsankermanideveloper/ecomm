import { cn } from '@/lib/utils';
import { FC, ReactNode } from 'react';

interface ISectionDivider {
  className?: string;
  children:ReactNode
  title:string
}

export const SectionDivider:FC<ISectionDivider> = ({ className,children,title }) => {
  return (
    <fieldset className={cn('border-t py-5',className)}>
        <legend className='pe-2 font-semibold text-grayscale-900'>{title}</legend>
      {children}
    </fieldset>
  );
};
