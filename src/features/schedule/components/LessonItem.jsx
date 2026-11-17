// Utils
import { cn } from "@/shared/utils/cn";

// Data
import { SCHEDULE_TEXT } from "../data/schedule.data";

const teacherName = (teacher) =>
  teacher ? [teacher.lastName, teacher.firstName].filter(Boolean).join(" ") : "";

/**
 * Jadvaldagi bitta dars. `sheetDiffers` bo'lsa — sheet'da bu dars
 * boshqacha (fan/o'qituvchi/vaqt o'zgaradi yoki olib tashlanadi).
 */
const LessonItem = ({ lesson }) => {
  const time = [lesson.startTime, lesson.endTime].filter(Boolean).join(" – ");

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-2xl bg-white p-4",
        lesson.sheetDiffers && "ring-1 ring-amber-300",
      )}
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 font-semibold text-blue-700">
        {lesson.order}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-gray-900">
          {lesson.subject?.name || "—"}
        </p>
        <p className="truncate text-sm text-gray-500">
          {teacherName(lesson.teacher) || "—"}
        </p>
      </div>

      <div className="shrink-0 text-right">
        {time && <p className="text-sm tabular-nums text-gray-700">{time}</p>}
        {lesson.sheetDiffers && (
          <span className="mt-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
            {SCHEDULE_TEXT.lessonChanged}
          </span>
        )}
      </div>
    </div>
  );
};

export default LessonItem;
