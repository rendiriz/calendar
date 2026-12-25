'use client';

import { useRef, useState } from 'react';
import localFont from 'next/font/local';

import { X } from 'lucide-react';

import { almanac } from '@/data/almanac-2027';
import { cn } from '@/lib/utils';
import type { AlmanacDay } from '@/types/almanac';
import type { Holiday } from '@/types/holiday';

// Noto Sans SC subset for the lunar date characters.
const lunarFont = localFont({
  src: './fonts/lunar.woff2',
  preload: false,
  adjustFontFallback: false,
});

const colors = {
  Baik: 'bg-red-600',
  Biasa: 'bg-green-600',
  'Kurang baik': 'bg-neutral-950',
};

const months = Array.from({ length: 12 }, (_, i) => {
  const start = new Date(2027, i, 1);
  return {
    name: start.toLocaleString('id-ID', { month: 'long' }),
    offset: start.getDay(),
    days: almanac.filter((day) => Number(day.date.slice(5, 7)) === i + 1),
  };
});

function holidayLabel(item: Holiday) {
  return (
    (item.status === 'holiday' ? 'Libur nasional' : 'Cuti bersama') +
    ' · ' +
    item.description
  );
}

function Dot({ rating }: { rating: AlmanacDay['rating'] }) {
  return (
    <span
      aria-hidden
      className={cn(
        'inline-block size-1.5 shrink-0 rounded-full',
        colors[rating],
      )}
    />
  );
}

function Details({ day, holiday }: { day: AlmanacDay; holiday?: Holiday }) {
  const date = new Date(day.date + 'T00:00:00');
  return (
    <>
      <h2
        id="date-title"
        className="pr-8 font-serif text-2xl font-bold"
      >
        {date.toLocaleDateString('id-ID', { dateStyle: 'full' })}
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        <span
          className={lunarFont.className}
          lang="zh-Hans"
        >
          {day.lunar}
        </span>{' '}
        · {day.date < '2027-02-06' ? 'Kuda Api' : 'Kambing Api'}
      </p>
      <p className="mt-3 flex items-center gap-2 text-sm font-medium">
        <Dot rating={day.rating} /> Hari {day.rating.toLowerCase()}
      </p>
      {holiday && (
        <p className="mt-3 rounded-lg bg-muted p-3 text-sm">
          {holidayLabel(holiday)}
        </p>
      )}
      <div className="mt-5 space-y-4 border-t pt-5 text-sm leading-relaxed">
        <div>
          <h3 className="font-semibold text-emerald-800">Dianjurkan</h3>
          <p>{day.recommended}</p>
        </div>
        <div>
          <h3 className="font-semibold text-red-800">Sebaiknya dihindari</h3>
          <p>{day.avoid}</p>
        </div>
      </div>
    </>
  );
}

export default function Imlek({ holidays }: { holidays: Holiday[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selection, setSelection] = useState<{
    day: AlmanacDay;
    holiday?: Holiday;
  }>();
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="text-slate-600">
          Pilih tanggal untuk melihat anjuran dan pantangan.
        </p>
        <div className="flex gap-4">
          {Object.entries(colors).map(([rating, color]) => (
            <span
              key={rating}
              className="flex items-center gap-2"
            >
              <span className={cn('size-2 rounded-full', color)} />
              {rating}
            </span>
          ))}
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {months.map(({ name, offset, days }, i) => {
          const events = holidays.filter((item) => item.month === i + 1);
          return (
            <section
              key={name}
              className="rounded-2xl border p-3 shadow-sm sm:p-4"
            >
              <h2 className="mb-4 text-center font-serif text-xl font-semibold">
                {name}
              </h2>
              <div className="grid grid-cols-7 gap-y-1 text-center">
                {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((d) => (
                  <span
                    className="pb-1 text-xs text-slate-500"
                    key={d}
                  >
                    {d}
                  </span>
                ))}
                {days.map((day, index) => {
                  const number = Number(day.date.slice(-2));
                  const event = events.find((item) => item.day === number);
                  return (
                    <button
                      type="button"
                      key={day.date}
                      aria-label={`${number} ${name} 2027, hari ${day.rating.toLowerCase()}${event ? ', ' + holidayLabel(event) : ''}`}
                      aria-haspopup="dialog"
                      style={
                        index === 0
                          ? { gridColumnStart: offset + 1 }
                          : undefined
                      }
                      className={cn(
                        'flex flex-col items-center rounded-lg py-1.5 text-sm font-semibold hover:bg-slate-100 focus-visible:outline-slate-700',
                        event?.status === 'holiday' && 'bg-red-50 text-red-800',
                        event?.status === 'massLeave' &&
                          'bg-emerald-50 text-emerald-800',
                      )}
                      onClick={() => {
                        setSelection({ day, holiday: event });
                        dialog.current?.showModal();
                      }}
                    >
                      <span className="flex items-center gap-1">
                        {number}
                        <Dot rating={day.rating} />
                      </span>
                      <span
                        lang="zh-Hans"
                        className={cn(
                          lunarFont.className,
                          'text-xs font-normal text-slate-600',
                        )}
                      >
                        {day.lunar.slice(-2)}
                      </span>
                    </button>
                  );
                })}
              </div>
              {events.length > 0 && (
                <ul className="mt-3 space-y-1 border-t pt-3 text-xs leading-relaxed">
                  {events.map((item) => (
                    <li
                      key={item.day}
                      className={
                        item.status === 'holiday'
                          ? 'text-red-800'
                          : 'text-emerald-800'
                      }
                    >
                      {item.day} · {holidayLabel(item)}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
      <p className="mt-6 text-center text-xs text-slate-600">
        Sumber almanak · Sinar Mas Land Calendar 2027
      </p>
      <dialog
        ref={dialog}
        aria-labelledby="date-title"
        className="fixed inset-0 m-auto mb-0 max-h-[85dvh] w-full max-w-none rounded-t-2xl text-foreground backdrop:bg-slate-950/40 sm:mb-auto sm:max-w-md sm:rounded-2xl"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="p-6">
          <button
            type="button"
            aria-label="Tutup"
            className="absolute right-3 top-3 rounded-full p-3 hover:bg-muted"
            onClick={() => dialog.current?.close()}
          >
            <X size={18} />
          </button>
          {selection && <Details {...selection} />}
        </div>
      </dialog>
    </>
  );
}
