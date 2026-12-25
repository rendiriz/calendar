'use client';

import { id } from 'date-fns/locale';

import { MonthCard } from '@/components/month-card';
import { Calendar } from '@/components/ui/calendar';
import { weekendDates } from '@/lib/weekendDates';
import type { Holiday } from '@/types/holiday';

interface Props {
  readonly year: number;
  readonly month: number;
  readonly holiday: Holiday[];
}

export default function Month({ year, month, holiday }: Props) {
  const start = new Date(year, month);
  const datesFor = (status: Holiday['status']) =>
    holiday
      .filter((item) => item.status === status)
      .map((item) => new Date(year, month, item.day));

  return (
    <MonthCard
      name={start.toLocaleString('id-ID', { month: 'long' })}
      events={holiday}
    >
      <Calendar
        disableNavigation
        showOutsideDays={false}
        mode="multiple"
        defaultMonth={start}
        className="p-0"
        locale={id}
        weekStartsOn={0}
        classNames={{
          month: 'w-full',
          caption: 'sr-only',
          table: 'w-full table-fixed',
          head_row: 'table-row',
          head_cell: 'pb-1 text-xs font-normal text-slate-500',
          row: 'h-[52px]',
          cell: 'p-0 text-center',
          day: 'h-12 w-full rounded-lg text-sm font-semibold hover:bg-slate-100 focus-visible:outline-slate-700',
          day_selected: 'ring-2 ring-inset ring-slate-500',
          day_today: 'underline underline-offset-4',
        }}
        modifiers={{
          weekend: weekendDates(year, month + 1),
          nationalHoliday: datesFor('holiday'),
          massLeave: datesFor('massLeave'),
        }}
        modifiersClassNames={{
          weekend: 'text-red-600',
          nationalHoliday: 'bg-red-50 !text-red-800',
          massLeave: 'bg-emerald-50 !text-emerald-800',
        }}
      />
    </MonthCard>
  );
}
