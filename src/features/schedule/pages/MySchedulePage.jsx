// React
import { useState } from "react";

// TanStack Query
import { useQuery } from "@tanstack/react-query";

// Icons
import { CalendarDays } from "lucide-react";

// Utils
import { cn } from "@/shared/utils/cn";

// Components
import Card from "@/shared/components/ui/Card";
import LoaderCard from "@/shared/components/ui/LoaderCard";
import BackHeader from "@/shared/components/layout/BackHeader";
import LessonItem from "../components/LessonItem";
import SheetNotice, { SheetDayChanges } from "../components/SheetNotice";

// Queries
import { scheduleQueries } from "../queries/schedule.queries";

// Data
import {
  FALLBACK_DAY,
  SCHEDULE_DAY_SHORT,
  SCHEDULE_TEXT,
} from "../data/schedule.data";

/**
 * DARS JADVALI — o'quvchining O'Z sinfi(lari) haftalik jadvali.
 *
 * Sinf serverda TOKENDAN aniqlanadi (`GET /api/schedules/my-class`).
 * Ekrandagi jadval — AMALDAGI jadval. Google Sheets'da tasdiqlanmagan
 * o'zgarish bo'lsa server `sheetDiffers` belgisini beradi: sinf
 * darajasida ogohlantirish, kun tugmasida nuqta, o'zgaradigan darsda
 * belgi va kunning kutilayotgan o'zgarishlari ro'yxati.
 */
const MySchedulePage = () => {
  const { data, isLoading } = useQuery(scheduleQueries.myClass());

  const [classId, setClassId] = useState(null);
  const [day, setDay] = useState(null);

  const classes = data?.classes ?? [];
  const current = classes.find((c) => c.classId === classId) ?? classes[0];

  // Sukut: bugungi kun (server Toshkent bo'yicha beradi), yakshanba — birinchi kun
  const defaultDay = SCHEDULE_DAY_SHORT[data?.today] ? data.today : FALLBACK_DAY;
  const activeDay = day ?? defaultDay;
  const schedule = current?.schedules.find((s) => s.day === activeDay);

  return (
    <div className="min-h-screen bg-gray-100 pb-28 animate__animated animate__fadeIn">
      <BackHeader href="/dashboard" title={SCHEDULE_TEXT.title} />

      <div className="container space-y-4 pt-4">
        {isLoading ? (
          <LoaderCard />
        ) : !current ? (
          <Card className="py-10 text-center">
            <CalendarDays
              className="mx-auto size-10 text-gray-300"
              strokeWidth={1.5}
            />
            <p className="mt-3 font-medium text-gray-900">
              {SCHEDULE_TEXT.noClass}
            </p>
            <p className="mx-auto mt-1 max-w-xs text-sm text-gray-500">
              {SCHEDULE_TEXT.noClassHint}
            </p>
          </Card>
        ) : (
          <>
            {/* Bir nechta sinfda o'qisa — sinf tanlash */}
            {classes.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {classes.map((cls) => (
                  <button
                    key={cls.classId}
                    type="button"
                    onClick={() => setClassId(cls.classId)}
                    className={cn(
                      "shrink-0 rounded-full px-4 py-1.5 text-sm font-medium",
                      cls.classId === current.classId
                        ? "bg-primary text-white"
                        : "bg-white text-gray-700",
                    )}
                  >
                    {cls.className}
                  </button>
                ))}
              </div>
            )}

            {current.sheetDiffers && <SheetNotice sheet={data.sheet} />}

            {/* Hafta kunlari — o'zgarishi bor kunda nuqta */}
            <div className="grid grid-cols-6 gap-1.5 rounded-2xl bg-white p-1.5">
              {current.schedules.map((item) => (
                <button
                  key={item.day}
                  type="button"
                  onClick={() => setDay(item.day)}
                  title={item.dayLabel}
                  className={cn(
                    "relative rounded-xl py-2 text-sm font-medium",
                    item.day === activeDay
                      ? "bg-primary text-white"
                      : "text-gray-700",
                  )}
                >
                  {SCHEDULE_DAY_SHORT[item.day]}
                  {item.sheetDiffers && (
                    <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-amber-500" />
                  )}
                </button>
              ))}
            </div>

            <p className="px-1 text-sm font-medium text-gray-500">
              {current.className} · {schedule?.dayLabel}
            </p>

            {schedule?.subjects.length ? (
              <div className="space-y-2">
                {schedule.subjects.map((lesson) => (
                  <LessonItem key={lesson.id} lesson={lesson} />
                ))}
              </div>
            ) : (
              <Card className="py-8 text-center text-sm text-gray-500">
                {SCHEDULE_TEXT.emptyDay}
              </Card>
            )}

            <SheetDayChanges changes={schedule?.sheetChanges} />
          </>
        )}
      </div>
    </div>
  );
};

export default MySchedulePage;
