import type { ReactNode } from 'react';

import type { Holiday } from '@/types/holiday';

export function holidayLabel(item: Holiday) {
  return (
    (item.status === 'holiday' ? 'Libur nasional' : 'Cuti bersama') +
    ' · ' +
    item.description
  );
}

export function MonthGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{children}</div>
  );
}

export function MonthCard({
  name,
  events,
  children,
}: {
  name: string;
  events: Holiday[];
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border p-3 shadow-sm sm:p-4">
      <h2 className="mb-4 text-center font-heading text-xl font-semibold">
        {name}
      </h2>
      {children}
      {events.length > 0 && (
        <ul className="mt-3 space-y-1 border-t pt-3 text-xs leading-relaxed">
          {events.map((item) => (
            <li
              key={item.day}
              className={
                item.status === 'holiday' ? 'text-red-800' : 'text-emerald-800'
              }
            >
              {item.day} · {holidayLabel(item)}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
