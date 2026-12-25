import { Info } from 'lucide-react';

import CalendarViews from '@/components/calendar-views';
import Footer from '@/components/footer';
import Month from '@/components/month';
import { MonthGrid } from '@/components/month-card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { year } from '@/data/year';
import type { Holiday } from '@/types/holiday';
import { getHolidayData } from '@/utils/holidayLoader';

interface Props {
  readonly params: Promise<{
    slug: string;
  }>;
}

export const generateMetadata = async (props: Props) => {
  const params = await props.params;
  return {
    title: `Kalender ${params.slug} - Rendi Riz`,
    description: `Kalender ${params.slug} lengkap beserta libur nasional`,
  };
};

export async function generateStaticParams() {
  const years = year;

  return years.map((item) => ({
    slug: item.year.toString(),
  }));
}

function monthHoliday(holidays: Holiday[], year: number, month: number) {
  return holidays.filter((item) => item.year === year && item.month === month);
}

export default async function CalendarPage(props: Props) {
  const params = await props.params;
  const month = Array.from({ length: 12 }, (_, i) => i);
  const holiday = await getHolidayData(params.slug);

  const todayYear = new Date().getFullYear();
  const todayMonth = new Date().getMonth() + 1;
  const todayDay = new Date().getDate();

  const currentHoliday = holiday.find(
    (item: Holiday) =>
      item.year === todayYear &&
      item.month === todayMonth &&
      item.day === todayDay,
  );

  return (
    <>
      <main className="mx-auto w-full max-w-7xl px-4 py-8">
        <h1 className="mb-8 font-heading text-5xl font-extrabold">
          Kalender {params.slug}
        </h1>

        <CalendarViews
          year={params.slug}
          holidays={holiday}
        >
          {currentHoliday && (
            <Alert
              variant="info"
              className="mb-8"
            >
              <Info className="h-4 w-4" />
              <AlertTitle>
                Hari ini adalah hari{' '}
                {currentHoliday.status === 'holiday' ? 'libur' : 'cuti bersama'}
              </AlertTitle>
              <AlertDescription>{currentHoliday.description}</AlertDescription>
            </Alert>
          )}

          <div className="mb-5 flex flex-wrap gap-4 text-sm">
            <span className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-red-600" />
              Libur nasional
            </span>
            <span className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-600" />
              Cuti bersama
            </span>
          </div>
          <MonthGrid>
            {month.map((item: number) => (
              <Month
                key={item}
                year={Number(params.slug)}
                month={item}
                holiday={monthHoliday(holiday, Number(params.slug), item + 1)}
              />
            ))}
          </MonthGrid>
        </CalendarViews>
      </main>

      <div className="mt-8 border-t">
        <div className="mx-auto w-full max-w-7xl p-4">
          <Footer />
        </div>
      </div>
    </>
  );
}
