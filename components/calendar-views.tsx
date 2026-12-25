'use client';

import { Suspense, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

import type { Holiday } from '@/types/holiday';

const Imlek = dynamic(() => import('./imlek'), {
  loading: () => <p role="status">Memuat almanak…</p>,
});

interface Props {
  year: string;
  holidays: Holiday[];
  children: ReactNode;
}

function ViewSelector({ year, holidays, children }: Props) {
  const imlek = useSearchParams().get('view') === 'imlek';
  return (
    <>
      <nav
        aria-label="Tampilan kalender"
        className="mb-6 inline-flex rounded-xl bg-muted p-1 text-sm font-medium"
      >
        {['Nasional', 'Imlek & Feng Shui'].map((label, index) => (
          <Link
            key={label}
            href={index ? `/${year}?view=imlek` : `/${year}`}
            scroll={false}
            aria-current={imlek === Boolean(index) ? 'page' : undefined}
            className="rounded-lg px-4 py-2 text-muted-foreground hover:text-foreground aria-[current=page]:bg-background aria-[current=page]:text-foreground aria-[current=page]:shadow-sm"
          >
            {label}
          </Link>
        ))}
      </nav>
      {imlek ? <Imlek holidays={holidays} /> : children}
    </>
  );
}

export default function CalendarViews(props: Props) {
  if (props.year !== '2027') return props.children;
  return (
    <Suspense fallback={props.children}>
      <ViewSelector {...props} />
    </Suspense>
  );
}
